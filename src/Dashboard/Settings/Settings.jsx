import { useState } from 'react'
import { useSiteSettings } from '../data/SiteSettingsContext'
import { useToast } from '../shared/ToastContext'
import PageSpinner from '../shared/PageSpinner'

export default function Settings() {
  const { settings, loading, updateSettings } = useSiteSettings()
  const { showToast } = useToast()

  if (loading || !settings) {
    return <PageSpinner />
  }

  return <SettingsForm initialSettings={settings} updateSettings={updateSettings} showToast={showToast} />
}

function SettingsForm({ initialSettings, updateSettings, showToast }) {
  const [priceMin, setPriceMin] = useState(initialSettings.price_min.toString())
  const [priceMax, setPriceMax] = useState(initialSettings.price_max.toString())
  const [whatsappNumber, setWhatsappNumber] = useState(initialSettings.whatsapp_number)
  const [whatsappTemplate, setWhatsappTemplate] = useState(initialSettings.whatsapp_message_template)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = {}
    const minValue = Number(priceMin)
    const maxValue = Number(priceMax)
    if (priceMin === '' || Number.isNaN(minValue) || minValue < 0) nextErrors.priceMin = 'Enter a valid minimum.'
    if (priceMax === '' || Number.isNaN(maxValue) || maxValue < 0) nextErrors.priceMax = 'Enter a valid maximum.'
    if (!nextErrors.priceMin && !nextErrors.priceMax && minValue >= maxValue) {
      nextErrors.priceMax = 'Maximum must be greater than minimum.'
    }
    if (!whatsappNumber.trim()) nextErrors.whatsappNumber = 'Add a WhatsApp number.'
    if (!whatsappTemplate.trim()) nextErrors.whatsappTemplate = 'Add a message template.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setIsSubmitting(true)
    try {
      await updateSettings({
        price_min: minValue,
        price_max: maxValue,
        whatsapp_number: whatsappNumber.trim(),
        whatsapp_message_template: whatsappTemplate.trim(),
      })
      showToast('Settings saved.')
    } catch (error) {
      console.error(error)
      showToast('Could not save settings.', 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-main md:text-2xl">Settings</h2>
        <p className="mt-1 text-sm text-trenary">Site-wide configuration for the public browsing site.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="rounded-[24px] border border-accent-500/10 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
          <div className="border-b border-accent-500/10 px-5 py-4 sm:px-6">
            <h3 className="text-base font-semibold text-main">Price filter range</h3>
            <p className="mt-1 text-sm text-trenary">The min/max bounds for the price slider on the public site.</p>
          </div>
          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 sm:p-6">
            <div>
              <label htmlFor="price-min-input" className="mb-1.5 block text-sm font-medium text-secondary">
                Minimum (MAD)
              </label>
              <input
                id="price-min-input"
                type="number"
                min="0"
                value={priceMin}
                onChange={(event) => {
                  setPriceMin(event.target.value)
                  if (errors.priceMin) setErrors((current) => ({ ...current, priceMin: undefined }))
                }}
                className={`w-full rounded-[12px] border bg-primary-500 px-4 py-3 text-main focus-visible:outline-none focus-visible:ring-2 ${
                  errors.priceMin
                    ? 'border-error-500/50 focus-visible:ring-error-500'
                    : 'border-accent-500/10 focus-visible:ring-accent-500'
                }`}
              />
              {errors.priceMin && <p className="mt-1.5 text-sm text-error-500">{errors.priceMin}</p>}
            </div>
            <div>
              <label htmlFor="price-max-input" className="mb-1.5 block text-sm font-medium text-secondary">
                Maximum (MAD)
              </label>
              <input
                id="price-max-input"
                type="number"
                min="0"
                value={priceMax}
                onChange={(event) => {
                  setPriceMax(event.target.value)
                  if (errors.priceMax) setErrors((current) => ({ ...current, priceMax: undefined }))
                }}
                className={`w-full rounded-[12px] border bg-primary-500 px-4 py-3 text-main focus-visible:outline-none focus-visible:ring-2 ${
                  errors.priceMax
                    ? 'border-error-500/50 focus-visible:ring-error-500'
                    : 'border-accent-500/10 focus-visible:ring-accent-500'
                }`}
              />
              {errors.priceMax && <p className="mt-1.5 text-sm text-error-500">{errors.priceMax}</p>}
            </div>
          </div>
        </div>

        <div className="rounded-[24px] border border-accent-500/10 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
          <div className="border-b border-accent-500/10 px-5 py-4 sm:px-6">
            <h3 className="text-base font-semibold text-main">WhatsApp contact</h3>
            <p className="mt-1 text-sm text-trenary">Used by the &quot;Contact on WhatsApp&quot; button on every listing.</p>
          </div>
          <div className="space-y-4 p-5 sm:p-6">
            <div>
              <label htmlFor="whatsapp-number-input" className="mb-1.5 block text-sm font-medium text-secondary">
                Business number
              </label>
              <input
                id="whatsapp-number-input"
                type="tel"
                value={whatsappNumber}
                onChange={(event) => {
                  setWhatsappNumber(event.target.value)
                  if (errors.whatsappNumber) setErrors((current) => ({ ...current, whatsappNumber: undefined }))
                }}
                placeholder="e.g. +212661234567"
                className={`w-full rounded-[12px] border bg-primary-500 px-4 py-3 text-main placeholder:text-trenary focus-visible:outline-none focus-visible:ring-2 ${
                  errors.whatsappNumber
                    ? 'border-error-500/50 focus-visible:ring-error-500'
                    : 'border-accent-500/10 focus-visible:ring-accent-500'
                }`}
              />
              {errors.whatsappNumber && <p className="mt-1.5 text-sm text-error-500">{errors.whatsappNumber}</p>}
            </div>
            <div>
              <label htmlFor="whatsapp-template-input" className="mb-1.5 block text-sm font-medium text-secondary">
                Pre-filled message
              </label>
              <textarea
                id="whatsapp-template-input"
                value={whatsappTemplate}
                onChange={(event) => {
                  setWhatsappTemplate(event.target.value)
                  if (errors.whatsappTemplate) setErrors((current) => ({ ...current, whatsappTemplate: undefined }))
                }}
                rows={3}
                className={`w-full resize-none rounded-[12px] border bg-primary-500 px-4 py-3 text-main focus-visible:outline-none focus-visible:ring-2 ${
                  errors.whatsappTemplate
                    ? 'border-error-500/50 focus-visible:ring-error-500'
                    : 'border-accent-500/10 focus-visible:ring-accent-500'
                }`}
              />
              {errors.whatsappTemplate && <p className="mt-1.5 text-sm text-error-500">{errors.whatsappTemplate}</p>}
              <p className="mt-1.5 text-xs text-trenary">
                Use <code className="rounded bg-primary-600 px-1 py-0.5">{'{property_title}'}</code> — it gets swapped in
                automatically per listing.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-[12px] bg-accent-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Saving…' : 'Save changes'}
          </button>
        </div>
      </form>
    </div>
  )
}
