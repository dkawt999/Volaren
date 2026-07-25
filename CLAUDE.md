# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Volaren is a marketing/waitlist site plus a directory of student extracurricular opportunities ("Discover your path"). It's a small client-side React SPA with no backend — all content is static data bundled into the app.

## Commands

- `npm run dev` — start the Vite dev server with HMR
- `npm run build` — production build (outputs to `dist/`)
- `npm run preview` — serve the production build locally
- `npm run lint` — run Oxlint (config in `.oxlintrc.json`)

There is no test suite configured in this repo.

## Architecture

- **Routing**: `src/main.jsx` sets up `BrowserRouter` with three routes: `/` (landing page), `/opportunities` (browsable directory), `/opportunities/:id` (detail page). Routes are flat and defined directly in `main.jsx` rather than a separate router config file.
- **Data model**: Content lives in two plain JS arrays, not fetched from any API:
  - `src/data/fields.js` — academic/career fields (id, name, description, degrees[])
  - `src/data/opportunities.js` — extracurricular programs/competitions (id, name, fieldIds[] linking to fields, description, whyItMatters, howToStart, whereItLeads, timeCommitment, link)
  - `fieldIds` is a many-to-many relationship: one opportunity can map to multiple fields, and both listing pages build a `fieldNameById` lookup via `Object.fromEntries` to render field badges.
  - When adding a new opportunity or field, follow the exact key shape of existing entries — pages destructure these fields directly with no schema/validation layer.
- **Pages** (`src/pages/`): `Opportunities.jsx` does client-side search + field filtering over the static array with `useMemo`; `OpportunityDetail.jsx` looks up a single opportunity by `useParams().id` and renders a "not found" state if missing.
- **Styling**: Plain CSS per component/page (e.g. `Navbar.css`, `Opportunities.css`, `OpportunityDetail.css`, `App.css`), imported directly into the corresponding `.jsx` file. No CSS-in-JS or utility framework.
- **Icons/illustrations**: Hand-authored inline SVG components in `src/components/Icons.jsx` (e.g. `Sparkle`, `LogoIcon`) and inline in `App.jsx` (`CosmicIllustration`) — no icon library dependency.
- Fonts (`Space Grotesk`, `Inter`) are loaded via Google Fonts `<link>` tags in `index.html`, not self-hosted or imported through CSS/JS.
