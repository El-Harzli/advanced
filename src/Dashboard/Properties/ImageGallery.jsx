import { useEffect, useRef, useState } from 'react'
import { IoCloudUploadOutline, IoCloseCircle, IoImageOutline } from 'react-icons/io5'

// Only locally-generated object URLs need revoking — remote URLs (from
// editing an existing property, or eventually real Storage URLs) must
// never be passed to revokeObjectURL.
function isLocalUrl(url) {
  return typeof url === 'string' && url.startsWith('blob:')
}

export default function ImageGallery({ images, onChange, preserveOnUnmountRef }) {
  const fileInputRef = useRef(null)
  const [dragIndex, setDragIndex] = useState(null)
  const imagesRef = useRef(images)
  imagesRef.current = images

  // Revoke any local object URLs still held when the gallery unmounts —
  // covers cancelling the form or navigating away without saving.
  useEffect(() => {
    return () => {
      if (preserveOnUnmountRef?.current) return
      imagesRef.current.forEach((image) => {
        if (isLocalUrl(image?.url)) URL.revokeObjectURL(image.url)
      })
    }
  }, [])

  function handleFiles(fileList) {
    const files = Array.from(fileList)
    const newImages = files.map((file, index) => ({
      id: `local-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 8)}`,
      url: URL.createObjectURL(file),
      file,
      sort_order: images.length + index,
    }))
    onChange([...images, ...newImages])
  }

  function handleRemove(id) {
    const removed = images.find((image) => image.id === id)
    if (isLocalUrl(removed?.url)) URL.revokeObjectURL(removed?.url)
    const next = images.filter((image) => image.id !== id).map((image, index) => ({ ...image, sort_order: index }))
    onChange(next)
  }

  function handleDragStart(index) {
    setDragIndex(index)
  }

  function handleDragOver(event, index) {
    event.preventDefault()
    if (dragIndex === null || dragIndex === index) return
    const next = [...images]
    const [moved] = next.splice(dragIndex, 1)
    next.splice(index, 0, moved)
    setDragIndex(index)
    onChange(next.map((image, i) => ({ ...image, sort_order: i })))
  }

  function handleDragEnd() {
    setDragIndex(null)
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {images.map((image, index) => (
          <div
            key={image.id}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragOver={(event) => handleDragOver(event, index)}
            onDragEnd={handleDragEnd}
            className="group relative aspect-square overflow-hidden rounded-[16px] border border-accent-500/10 bg-primary-600"
          >
            <img src={image.url} alt="" className="h-full w-full object-cover" />
            {index === 0 && (
              <span className="absolute left-2 top-2 rounded-full bg-accent-500 px-2.5 py-1 text-xs font-medium text-white">
                Cover
              </span>
            )}
            <button
              type="button"
              onClick={() => handleRemove(image.id)}
              aria-label="Remove image"
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/50 text-white opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <IoCloseCircle size={18} />
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-[16px] border border-dashed border-accent-500/20 text-secondary transition-colors hover:border-accent-500/40 hover:text-accent-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
        >
          <IoCloudUploadOutline size={22} />
          <span className="text-xs font-medium">Add photos</span>
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={(event) => {
          if (event.target.files?.length) handleFiles(event.target.files)
          event.target.value = ''
        }}
        className="hidden"
      />

      <p className="mt-3 flex items-center gap-1.5 text-sm text-trenary">
        <IoImageOutline size={16} />
        {images.length === 0
          ? 'No photos yet — the first photo you add becomes the cover image.'
          : 'Drag to reorder. The first photo is the cover image.'}
      </p>
    </div>
  )
}