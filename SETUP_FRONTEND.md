# Setup

The `/properties` page (and property detail views) now read live, published listings
straight from the same Supabase project the dashboard writes to. Two things need
doing before it'll actually show anything:

## 1. Install dependencies

`package.json`, `vite.config.js`, and `index.html` weren't in the zip you sent, so
I added minimal versions of the last two (config for the `@tailwindcss/vite` plugin
and the `@components`/`@assets` path aliases your code already uses) so I could
actually build and verify this compiles — if you already have your own locally,
keep yours and just merge in the `@supabase/supabase-js` dependency and the new
`.env` values.

```
npm install
```

## 2. Add the public read policies

**This is the part that actually makes data show up.** Your Supabase project's RLS
policies currently only grant access to the `authenticated` role (i.e. someone
logged into the admin) — per the dashboard's own SETUP.md. The public site calls
Supabase with the same anon key but isn't logged in, so right now every request
from the frontend would silently return zero rows.

Run `supabase/public_read_policies.sql` once in **Supabase Studio → SQL Editor**.
It grants the `anon` role read-only access to categories, amenities,
category↔amenity links, agents, and *published* properties only — drafts stay
invisible to the public, and anon can't write anything.

## Where things are

- `.env` — filled in with the same project URL + anon key the dashboard uses (it's
  the public/publishable key, safe to reuse — the RLS policies above are what
  actually restrict what it can see).
- `src/lib/supabaseClient.js` — same client setup as the dashboard's.
- `src/lib/iconMap.js` — resolves the icon name strings stored in `categories.icon`
  / `amenities.icon` (e.g. `"IoCarSportOutline"`) to real `react-icons/io5`
  components. Mirrors the dashboard's curated icon list — if you add a new icon to
  the admin's icon picker, add it here too or it'll fall back to a house icon.
- `src/lib/garageConvenience.js` — "Garage" isn't a real amenity row (it's the
  numeric `garage` column on `properties`, since your dashboard's property form
  has a dedicated Garage number field, separate from the amenities checklist), so
  it's kept as one synthetic filter entry that's always offered regardless of
  category.
- `src/context/PropertiesContext.jsx` — the new data layer. Fetches published
  properties + their images + amenity links + categories + agents once on mount,
  and normalizes everything into the exact same shape the old mock data used
  (`price`, `beds`, `location`, `agent: { name, avatar, ... }`, etc.) — so
  `PropertyCard`, `PropertyMap`, `PropertyList`, `Lightbox`, and
  `MortgageCalculator` didn't need to change at all.

## What changed

- `BrowsePage.jsx`, `PropertyDetailPage.jsx`, and `PropertyDetailOverlay.jsx` now
  pull from `useProperties()` instead of the static `propertiesData.jsx`, with a
  loading spinner on first load and an error state with a retry button if the
  fetch fails.
- `Filters.jsx` / `FilterChips.jsx`: property types, the rooms toggle, and the
  conveniences checklist are no longer hardcoded — they come from your live
  `categories` (in `sort_order`) and `category_amenities` links. Turning
  `rooms_filter_enabled` off for a category in the dashboard now actually hides
  the rooms filter for that type on the public site, same as intended.
- `PropertyMap.jsx`: since `lat`/`lng` are optional on the property form (only the
  `location` text is required), the map now filters out any property without
  exact coordinates before centering/plotting instead of crashing on a null pin.
  They still show up fine in list/grid view, just not on the map.
- `propertiesData.jsx`, `agents.js`, and `amenities.js` (the old mock data) are
  left in place, untouched — nothing in the properties/detail flow uses them
  anymore, but the landing page's Featured Properties section still does, and
  that's out of scope for this pass.

## Left as-is, on purpose

- **Price slider bounds** (`PRICE_BOUNDS` in `filterDefaults.js`) stay static
  (0–7,000 MAD rent / 0–1.6M MAD sale) rather than computed from your actual
  price range. Computing them live would mean the slider's scale shifts every
  time you add a high- or low-priced listing, which is a worse experience than a
  stable, predictable range — but it does mean you'll want to bump these by hand
  if your real inventory moves outside them.
- I didn't add pagination — everything fetches in one shot, same pattern as your
  dashboard's own `PropertiesContext`. Fine for a boutique agency's inventory;
  worth revisiting if you're ever listing hundreds of properties at once.

## Couldn't verify

I don't have network access to your actual Supabase project from here, so I
couldn't run this against real data — only against a clean `npm run build`, which
compiles successfully. Worth manually checking once you run it: an empty
category's icon/rooms-toggle behavior, a property with no images, and a property
saved without a map pin (location text only).
