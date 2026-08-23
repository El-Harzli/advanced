import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { useToast } from '../shared/ToastContext'

const PropertiesContext = createContext(null)

function sortImages(images) {
  return images.slice().sort((a, b) => a.sort_order - b.sort_order)
}

// Postgres `numeric` columns (price, area, lat, lng) are serialized as
// strings by PostgREST to avoid float precision loss — coerce them back to
// numbers here so the rest of the app (price formatting, map coordinates,
// form pre-fill math) can keep treating them as numbers.
function normalizeProperty(property) {
  return {
    ...property,
    price: Number(property.price),
    area: Number(property.area),
    lat: property.lat === null ? null : Number(property.lat),
    lng: property.lng === null ? null : Number(property.lng),
  }
}

export function PropertiesProvider({ children }) {
  const [properties, setProperties] = useState([])
  const [propertyAmenities, setPropertyAmenities] = useState([])
  const [loading, setLoading] = useState(true)
  const { showToast } = useToast()

  useEffect(() => {
    let active = true

    async function load() {
      setLoading(true)
      const [propertiesRes, imagesRes, amenityLinksRes] = await Promise.all([
        supabase.from('properties').select('*').order('created_at', { ascending: false }),
        supabase.from('property_images').select('*'),
        supabase.from('property_amenities').select('*'),
      ])

      if (!active) return

      const firstError = propertiesRes.error || imagesRes.error || amenityLinksRes.error
      if (firstError) {
        console.error(firstError)
        showToast('Could not load properties.', 'error')
        setLoading(false)
        return
      }

      const imagesByProperty = {}
      for (const image of imagesRes.data) {
        if (!imagesByProperty[image.property_id]) imagesByProperty[image.property_id] = []
        imagesByProperty[image.property_id].push(image)
      }

      setProperties(
        propertiesRes.data.map((property) => ({
          ...normalizeProperty(property),
          images: sortImages(imagesByProperty[property.id] ?? []),
        })),
      )
      setPropertyAmenities(
        amenityLinksRes.data.map((link) => ({ propertyId: link.property_id, amenityId: link.amenity_id })),
      )
      setLoading(false)
    }

    load()
    return () => {
      active = false
    }
  }, [])

  // ---- properties --------------------------------------------------------

  async function addProperty(fields) {
    const { data, error } = await supabase.from('properties').insert(fields).select().single()
    if (error) throw error
    const property = normalizeProperty(data)
    setProperties((current) => [{ ...property, images: [] }, ...current])
    return property.id
  }

  async function updateProperty(id, patch) {
    const { data, error } = await supabase.from('properties').update(patch).eq('id', id).select().single()
    if (error) throw error
    const property = normalizeProperty(data)
    setProperties((current) =>
      current.map((existing) => (existing.id === id ? { ...property, images: existing.images } : existing)),
    )
  }

  async function deleteProperty(id) {
    const { error } = await supabase.from('properties').delete().eq('id', id)
    if (error) throw error
    setProperties((current) => current.filter((property) => property.id !== id))
    setPropertyAmenities((current) => current.filter((link) => link.propertyId !== id))
  }

  // ---- images --------------------------------------------------------------

  async function setPropertyImages(propertyId, images) {
    const { error: deleteError } = await supabase
      .from('property_images')
      .delete()
      .eq('property_id', propertyId)
    if (deleteError) throw deleteError

    let inserted = []
    if (images.length > 0) {
      const { data, error: insertError } = await supabase
        .from('property_images')
        .insert(
          images.map((image, index) => ({
            property_id: propertyId,
            url: image.url,
            sort_order: index,
          })),
        )
        .select()
      if (insertError) throw insertError
      inserted = data
    }

    setProperties((current) =>
      current.map((property) =>
        property.id === propertyId ? { ...property, images: sortImages(inserted) } : property,
      ),
    )
  }

  // ---- property <-> amenity links --------------------------------------------

  function getAmenityIdsForProperty(propertyId) {
    return propertyAmenities.filter((link) => link.propertyId === propertyId).map((link) => link.amenityId)
  }

  async function setPropertyAmenityIds(propertyId, amenityIds) {
    const { error: deleteError } = await supabase
      .from('property_amenities')
      .delete()
      .eq('property_id', propertyId)
    if (deleteError) throw deleteError

    if (amenityIds.length > 0) {
      const { error: insertError } = await supabase
        .from('property_amenities')
        .insert(amenityIds.map((amenityId) => ({ property_id: propertyId, amenity_id: amenityId })))
      if (insertError) throw insertError
    }

    setPropertyAmenities((current) => [
      ...current.filter((link) => link.propertyId !== propertyId),
      ...amenityIds.map((amenityId) => ({ propertyId, amenityId })),
    ])
  }

  // ---- derived counts (used to block deletes while in use) --------------------

  function getPropertyCountForCategory(categoryId) {
    return properties.filter((property) => property.category_id === categoryId).length
  }

  function getPropertyCountForNeighborhood(neighborhoodId) {
    return properties.filter((property) => property.neighborhood_id === neighborhoodId).length
  }

  function getPropertyCountForSubcategory(subcategoryId) {
    return properties.filter((property) => property.subcategory_id === subcategoryId).length
  }

  function getPropertyCountForAmenity(amenityId) {
    return new Set(
      propertyAmenities.filter((link) => link.amenityId === amenityId).map((link) => link.propertyId),
    ).size
  }

  async function unassignSubcategoryFromProperties(subcategoryId) {
    const { error } = await supabase
      .from('properties')
      .update({ subcategory_id: null })
      .eq('subcategory_id', subcategoryId)
    if (error) throw error
    setProperties((current) =>
      current.map((property) =>
        property.subcategory_id === subcategoryId ? { ...property, subcategory_id: null } : property,
      ),
    )
  }

  // ---- featured on homepage ------------------------------------------------

  // `orderedIds` is the complete, final ordered list of ids that should be
  // featured for this listing type — the Featured admin page always sends
  // its whole current list (after any add/remove/drag), not a diff, which
  // keeps this the single source of truth rather than trying to reconcile
  // partial changes.
  async function updateFeaturedForListingType(listingType, orderedIds) {
    const currentlyFeaturedIds = properties
      .filter((property) => property.listing_type === listingType && property.featured_order !== null)
      .map((property) => property.id)
    const toClear = currentlyFeaturedIds.filter((id) => !orderedIds.includes(id))

    const results = await Promise.all([
      ...orderedIds.map((id, index) =>
        supabase.from('properties').update({ featured_order: index }).eq('id', id),
      ),
      ...toClear.map((id) => supabase.from('properties').update({ featured_order: null }).eq('id', id)),
    ])
    const firstError = results.find((result) => result.error)?.error
    if (firstError) throw firstError

    setProperties((current) =>
      current.map((property) => {
        const index = orderedIds.indexOf(property.id)
        if (index !== -1) return { ...property, featured_order: index }
        if (toClear.includes(property.id)) return { ...property, featured_order: null }
        return property
      }),
    )
  }

  const value = useMemo(
    () => ({
      properties,
      loading,
      addProperty,
      updateProperty,
      deleteProperty,
      setPropertyImages,
      getAmenityIdsForProperty,
      setPropertyAmenityIds,
      getPropertyCountForCategory,
      getPropertyCountForNeighborhood,
      getPropertyCountForSubcategory,
      getPropertyCountForAmenity,
      unassignSubcategoryFromProperties,
      updateFeaturedForListingType,
    }),
    [properties, propertyAmenities, loading],
  )

  return <PropertiesContext.Provider value={value}>{children}</PropertiesContext.Provider>
}

export function useProperties() {
  const context = useContext(PropertiesContext)
  if (!context) {
    throw new Error('useProperties must be used within a PropertiesProvider')
  }
  return context
}
