# Admin dashboard merge

The dashboard is no longer a separate project — it now lives inside this one, at
`/admin`. There's one `package.json`, one `.env`, one Supabase client, one dev
server. The standalone `dashboard/` folder you had before is superseded by this;
everything from it now lives under `src/Dashboard/`.

## How the routing actually works

`App.jsx` checks the current path and renders one of two completely separate
trees — nothing is shared between them except the Supabase client and design
tokens:

- Anything starting with `/admin` → `AdminApp.jsx`, which is your dashboard's
  original `App.jsx` routing, **unchanged**. Its routes were already written as
  absolute paths (`/admin/login`, `/admin/properties`, etc.) from when it was
  built, on the assumption it'd eventually sit at `/admin` — so nothing internal
  needed editing, it just needed to be mounted.
- Everything else → the public site, exactly as it was.

Each branch has its own header/chrome (the admin's sidebar+topbar vs. the public
`Header`), and its own data layer — the public site's `PropertiesProvider` never
mounts on `/admin` routes, and vice versa, so neither fetches data it doesn't
need.

## What actually changed in the dashboard's code

Almost nothing — one mechanical, safe substitution:

- Every `import ... from 'react-router-dom'` became `from 'react-router'`. Your
  frontend already used the plain `react-router` package (v7 folds
  `react-router-dom` into it), so this keeps one router package for the whole
  app instead of two. Every export the dashboard used (`Route`, `Routes`,
  `Navigate`, `Outlet`, `NavLink`, `useNavigate`, `useLocation`, `useParams`) is
  identical in both packages — this was a find-and-replace on the import
  source, not a logic change.
- `lib/supabaseClient.js` — now one shared client instead of two nearly-identical
  ones. What each side can read/write is still entirely governed by RLS, not by
  this file.

Nothing inside `src/Dashboard/Properties`, `Agents`, `Categories`,
`Conveniences`, `Settings`, `Overview`, `Login`, or the shared components
changed at all.

## React Compiler — now scoped, not global

Your dashboard was built with React Compiler on (that's where the "optional-chain
everything nullable at mount" rule comes from). The public site predates that
rule and was never checked against the compiler's assumptions, so rather than
flip it on for the whole app, `vite.config.js` scopes it to `src/Dashboard/`
only, via the plugin's `sources` filter:

```js
sources: (filename) => filename.includes('/src/Dashboard/')
```

I confirmed this is actually working (not silently skipped) by checking the
build output for the compiler's `useMemoCache` runtime calls — they're present,
and only a handful, consistent with just the admin code being touched.

## Two same-named contexts — not a bug

`useProperties()` exists in two different files now:
`src/context/PropertiesContext.jsx` (public, read-only, published listings only)
and `src/Dashboard/data/PropertiesContext.jsx` (admin, full CRUD, unchanged from
before). They're never imported into the same component tree — public pages
import the former, admin pages import the latter via their own existing relative
paths — so there's no actual collision, just a naming coincidence worth knowing
about if you're grepping for `useProperties` later.

## Fonts, deliberately not inherited

The admin dashboard's typography (Poppins, via `--font-sans`) now comes from a
plain `body { font-family: var(--font-sans) }` rule in `index.css`. The public
site sets `font-space_grotest` explicitly on its own root wrapper, which (being
a closer ancestor) wins for every public page — so adding that body-level
default doesn't change how the public site looks, it just gives `/admin` a font
now that it's sharing a stylesheet.

## Nothing changes about logging in

Supabase Auth, the login account you already created, `/admin/login` — all of
that is untouched. If you haven't set one up yet, that's still the one manual
step from the original dashboard `SETUP.md` (Studio → Authentication → Users →
Add user).

## Verified

Ran a real `npm install` + `npm run build` (634 modules, no errors) and a dev
server boot in this sandbox against your actual `package.json` contents. Not
verified: an actual login + CRUD flow against your live Supabase project (no
network access to `*.supabase.co` from here) — worth clicking through
`/admin/login` → add a property → confirm it shows up on `/properties` once you
deploy this.
