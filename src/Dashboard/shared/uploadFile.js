import { supabase } from '../../lib/supabaseClient'

// Uploads a File to the given Storage bucket at `path` and returns its
// public URL. Both buckets ('property-images', 'agent-avatars') are public
// read / admin write, per the storage policies set up alongside the schema.
export async function uploadFile(bucket, path, file) {
  const { error: uploadError } = await supabase.storage.from(bucket).upload(path, file, {
    cacheControl: '3600',
    upsert: false,
  })
  if (uploadError) throw uploadError

  const { data } = supabase.storage.from(bucket).getPublicUrl(path)
  return data.publicUrl
}
