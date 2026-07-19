# AleTrail — Columbus Ale Trail

A mobile-first web app for exploring the Columbus, OH craft brewery scene: browse
breweries, see them on a map, stamp a passport as you visit, and plan a drivable
route between stops. Built as an installable PWA so it can be added to an
iPhone home screen and used like a native app.

## Data source

`src/data/breweries.ts` is sourced from the official Columbus Ale Trail
directory at [cbusaletrail.com/trail](https://www.cbusaletrail.com/trail)
(all 36 participating breweries: name, address, website, and description).
The trail site publishes which days each brewery is open but not specific
opening/closing times, so the `hours` field is `"Open"`/`"Closed"` per day —
check each brewery's own website for exact times. Coordinates were geocoded
from the listed addresses via OpenStreetMap Nominatim. See
`scripts/scrape-notes.md` for the process, and re-run it periodically since
trail participants and hours can change.

## Features

- **Breweries** — searchable list with open/closed status computed from hours.
- **Map** — all breweries plotted on an OpenStreetMap/Leaflet map, stamped
  breweries shown in a different color.
- **Passport** — tap to stamp a brewery you've visited, with a completion
  progress bar and visit dates. Stored locally on-device (`localStorage`).
- **Route Planner** — pick stops, reorder them (or auto-optimize with a
  nearest-neighbor heuristic), optionally start from your current location,
  preview the drivable route on a mini map, and hand off to Apple Maps or
  Google Maps for real turn-by-turn navigation.

## Tech stack

React + TypeScript + Vite, `react-router-dom` (hash routing, so it works on
any static host with no server rewrite rules), `react-leaflet` for maps, and
`vite-plugin-pwa` for installability/offline support. No backend — all state
(stamps, route selection) lives in the browser's `localStorage`.

## Getting started

```bash
npm install
npm run dev      # local dev server
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

## Deployment

Pushes to `main` are built and published to GitHub Pages automatically by
`.github/workflows/deploy.yml`, at `https://<owner>.github.io/AleTrail/`
(one-time setup: in the repo's Settings → Pages, set Source to
"GitHub Actions"). `vite.config.ts` is configured with `base: '/AleTrail/'`
to match that subpath — if you fork/rename the repo or deploy to a custom
domain/root path, update `base` (and the PWA manifest's `start_url`/`scope`)
to match.

To install it on an iPhone: open the deployed URL in Safari, tap Share →
"Add to Home Screen".

## Notes on network calls

- Map tiles come from `tile.openstreetmap.org`.
- Route lines are drawn using the public OSRM demo routing server
  (`router.project-osrm.org`); if that request fails or is unreachable the
  app falls back to a straight dashed line between stops so the map still
  shows something useful.
- Both of the above require the *end user's* device to have normal internet
  access — unrelated to any sandboxing used while developing this app.
