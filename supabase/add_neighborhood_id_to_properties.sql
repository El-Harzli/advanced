-- Run once in Supabase Studio → SQL Editor.
-- Upgrades neighborhoods from "editorial content linked by name-matching
-- search text" to a real relationship, same as categories: one neighborhood
-- per property, selectable in the property form, filterable on /properties.

alter table properties add column neighborhood_id uuid references neighborhoods(id);

-- Same lesson as featured_order: PostgREST needs to know about the new
-- column before the app can use it. If you hit "Could not find the
-- 'neighborhood_id' column of 'properties' in the schema cache" after
-- running this, run this line by itself (or Project Settings → General →
-- Restart project if that alone doesn't clear it).
NOTIFY pgrst, 'reload schema';
