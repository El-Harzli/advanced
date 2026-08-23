import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { useToast } from '../shared/ToastContext'

const SiteSettingsContext = createContext(null)

// Postgres `numeric` columns are serialized as strings by PostgREST — coerce
// price_min/price_max back to numbers here.
function normalizeSettings(settings) {
  return { ...settings, price_min: Number(settings.price_min), price_max: Number(settings.price_max) }
}

export function SiteSettingsProvider({ children }) {
  const [settings, setSettings] = useState(null)
  const [loading, setLoading] = useState(true)
  const { showToast } = useToast()

  useEffect(() => {
    let active = true

    async function load() {
      setLoading(true)
      const { data, error } = await supabase.from('site_settings').select('*').eq('id', 1).single()
      if (!active) return
      if (error) {
        console.error(error)
        showToast('Could not load settings.', 'error')
      } else {
        setSettings(normalizeSettings(data))
      }
      setLoading(false)
    }

    load()
    return () => {
      active = false
    }
  }, [])

  async function updateSettings(patch) {
    const { data, error } = await supabase.from('site_settings').update(patch).eq('id', 1).select().single()
    if (error) throw error
    setSettings(normalizeSettings(data))
  }

  const value = useMemo(() => ({ settings, loading, updateSettings }), [settings, loading])

  return <SiteSettingsContext.Provider value={value}>{children}</SiteSettingsContext.Provider>
}

export function useSiteSettings() {
  const context = useContext(SiteSettingsContext)
  if (!context) {
    throw new Error('useSiteSettings must be used within a SiteSettingsProvider')
  }
  return context
}
