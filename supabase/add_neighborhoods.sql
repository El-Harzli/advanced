-- Run once in Supabase Studio → SQL Editor.
-- Powers the new /admin/neighborhoods CRUD page and the public
-- /neighborhoods page + homepage teaser.

create table neighborhoods (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  image_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table neighborhoods enable row level security;

-- Admin (logged into the dashboard) can fully manage neighborhoods.
create policy "Authenticated full access to neighborhoods"
on neighborhoods for all
to authenticated
using (true)
with check (true);

-- Public can read — same pattern as categories/amenities/agents in
-- supabase/public_read_policies.sql.
create policy "Public can view neighborhoods"
on neighborhoods for select
to anon
using (true);

-- ---------------------------------------------------------------------
-- Storage bucket for neighborhood photos
-- ---------------------------------------------------------------------
-- 1. In Supabase Studio: Storage → New bucket → name it exactly
--    "neighborhood-images" → toggle "Public bucket" ON → Create.
--    (Same as your existing property-images / agent-avatars buckets.)
-- 2. Then run the two policies below.

create policy "Public read access for neighborhood-images"
on storage.objects for select
to public
using (bucket_id = 'neighborhood-images');

create policy "Authenticated can manage neighborhood-images"
on storage.objects for all
to authenticated
using (bucket_id = 'neighborhood-images')
with check (bucket_id = 'neighborhood-images');
