import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { useToast } from '../shared/ToastContext'

const NeighborhoodsContext = createContext(null)

export function NeighborhoodsProvider({ children }) {
  const [neighborhoods, setNeighborhoods] = useState([])
  const [loading, setLoading] = useState(true)
  const { showToast } = useToast()

  useEffect(() => {
    let active = true

    async function load() {
      setLoading(true)
      const { data, error } = await supabase
        .from('neighborhoods')
        .select('*')
        .order('sort_order', { ascending: true })
      if (!active) return
      if (error) {
        console.error(error)
        showToast('Could not load neighborhoods.', 'error')
      } else {
        setNeighborhoods(data)
      }
      setLoading(false)
    }

    load()
    return () => {
      active = false
    }
  }, [])

  async function addNeighborhood({ name, description, image_url }) {
    // New entries go to the end of the current order by default — the
    // admin can still drag it wherever it should actually sit.
    const nextOrder = neighborhoods.length
    const { data, error } = await supabase
      .from('neighborhoods')
      .insert({ name, description: description || null, image_url: image_url || null, sort_order: nextOrder })
      .select()
      .single()
    if (error) throw error
    setNeighborhoods((current) => [...current, data])
    return data.id
  }

  async function updateNeighborhood(id, patch) {
    const { data, error } = await supabase.from('neighborhoods').update(patch).eq('id', id).select().single()
    if (error) throw error
    setNeighborhoods((current) => current.map((existing) => (existing.id === id ? data : existing)))
  }

  async function deleteNeighborhood(id) {
    const { error } = await supabase.from('neighborhoods').delete().eq('id', id)
    if (error) throw error
    setNeighborhoods((current) => current.filter((neighborhood) => neighborhood.id !== id))
  }

  // Persists a full reorder in one go — same pattern as the Featured
  // Properties page's updateFeaturedForListingType.
  async function reorderNeighborhoods(orderedIds) {
    const results = await Promise.all(
      orderedIds.map((id, index) => supabase.from('neighborhoods').update({ sort_order: index }).eq('id', id)),
    )
    const firstError = results.find((result) => result.error)?.error
    if (firstError) throw firstError
    setNeighborhoods((current) =>
      current
        .map((neighborhood) => {
          const index = orderedIds.indexOf(neighborhood.id)
          return index === -1 ? neighborhood : { ...neighborhood, sort_order: index }
        })
        .sort((a, b) => a.sort_order - b.sort_order),
    )
  }

  const value = useMemo(
    () => ({
      neighborhoods,
      loading,
      addNeighborhood,
      updateNeighborhood,
      deleteNeighborhood,
      reorderNeighborhoods,
    }),
    [neighborhoods, loading],
  )

  return <NeighborhoodsContext.Provider value={value}>{children}</NeighborhoodsContext.Provider>
}

export function useNeighborhoods() {
  const context = useContext(NeighborhoodsContext)
  if (!context) {
    throw new Error('useNeighborhoods must be used within a NeighborhoodsProvider')
  }
  return context
}
