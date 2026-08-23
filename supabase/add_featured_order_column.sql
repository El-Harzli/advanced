-- Run once in Supabase Studio → SQL Editor.
--
-- Powers the new "Featured on Homepage" admin page (/admin/featured).
-- null = not featured. Otherwise, it's the display order within its
-- listing_type (rent and sale each sort independently) — the homepage's
-- Featured Properties section reads exactly this: only properties with a
-- value here, ordered ascending.
--
-- No RLS changes needed: this column is just another field on `properties`,
-- already covered by the public_read_policies.sql you ran earlier (anon can
-- read it on published properties) and by the dashboard's existing
-- authenticated-role policies (admin can write it).

alter table properties add column featured_order integer;
