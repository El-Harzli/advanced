-- Run this once in the Supabase SQL editor (Dashboard → SQL Editor → New query).
--
-- Why this is needed: every table already has RLS enabled, but per your
-- dashboard's SETUP.md, the existing policies only grant access to the
-- `authenticated` role (i.e. someone logged into the admin). The public
-- site calls Supabase with the same anon key but WITHOUT logging in, so it
-- hits Postgres as the `anon` role — which currently has no policies at
-- all, meaning every select returns zero rows (not an error, just silently
-- empty). This script adds public, read-only policies for exactly the data
-- the /properties page needs, and nothing else (no insert/update/delete for
-- anon, and unpublished/draft properties stay invisible to the public).

-- Reference data — fully public, no filtering needed.
create policy "Public can view categories"
on public.categories for select
to anon
using (true);

create policy "Public can view subcategories"
on public.subcategories for select
to anon
using (true);

create policy "Public can view amenities"
on public.amenities for select
to anon
using (true);

create policy "Public can view category_amenities"
on public.category_amenities for select
to anon
using (true);

create policy "Public can view agents"
on public.agents for select
to anon
using (true);

-- Properties — only ever expose published listings to the public.
create policy "Public can view published properties"
on public.properties for select
to anon
using (status = 'published');

-- Images/amenity-links — scoped through their parent property so a draft
-- property's photos can't be read directly even if someone has the id.
create policy "Public can view images of published properties"
on public.property_images for select
to anon
using (
  exists (
    select 1 from public.properties p
    where p.id = property_images.property_id
      and p.status = 'published'
  )
);

create policy "Public can view amenity links of published properties"
on public.property_amenities for select
to anon
using (
  exists (
    select 1 from public.properties p
    where p.id = property_amenities.property_id
      and p.status = 'published'
  )
);
