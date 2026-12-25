# Mabu personal website

[English](README.md) | [日本語](README.ja.md)

The personal portfolio site of the creator "Mabu".

| Item       | Details                                                         |
| ---------- | --------------------------------------------------------------- |
| Version    | v1.5.0                                                          |
| Status     | Live                                                            |
| URL        | https://mabu.vercel.app                                         |
| Built with | Plain HTML / CSS / JavaScript (static site, no build step), PWA |
| Changelog  | [CHANGELOG.md](CHANGELOG.md) (in Japanese)                      |

## Overview

The site brings together a catalog of the web services Mabu has built, an introduction to the
Discord community "Mabu Saba", and a link collection. The top page carries every section, and
there are also detail pages for the 25 web services (`/<slug>/`) and standalone pages for the
main sections (`/about/`, `/news/`, `/community/`, `/dev/`, `/links/`). Animation effects run
throughout the site: an aurora-and-particle background, hero entrance effects and count-ups,
hero mouse parallax, a marquee, scroll-triggered reveals, card tilt and spotlight, and color
transitions on page changes and theme switching. See [DESIGN.md](DESIGN.md) (in Japanese) for
design details.

## Technical notes

- A static file layout with no build step. No external resources (web fonts or libraries) are
  used; text renders with the system Japanese font stack only.
- The web-service cards (25 services in 4 categories) are sourced from the data in
  `js/services.js`. Cards on the top page link to each service's detail page (`/<slug>/`, where
  the slug matches the service's subdomain), and detail pages link out to each service
  (`https://<name>.vercel.app/`) in a new tab. A search box and category chips filter the list.
- News items are loaded in the browser from `news.json` (the source of truth, served as-is) and
  shown newest-first, up to 5 items. Formatting logic lives in `js/news-core.js`.
- Shared foundations (theme switching, background effects, reveal effects, count-ups, parallax,
  tilt, page-transition effects, Service Worker registration, and so on) are consolidated in
  `js/common.js`; top-page search/filtering and news rendering are handled by `js/app.js`. The
  theme toggle icon is SVG, not an emoji.
- Links: X [@xx_mabu_xx](https://x.com/xx_mabu_xx), GitHub personal
  [i-mabu](https://github.com/i-mabu), GitHub org [mabu-works](https://github.com/mabu-works),
  GitHub org [mabu-bots](https://github.com/mabu-bots), GitHub org
  [atlas-earth-signal](https://github.com/atlas-earth-signal), GitHub org
  [trasyi](https://github.com/trasyi).
- Community "Mabu Saba": official site https://mabusaba.vercel.app / join link
  https://discord.gg/GKkW4wCAVp / official X [@mabu_saba](https://x.com/mabu_saba).
- Community "Yanagi Saba": official site https://yanagisaba.pages.dev (live in production).
  The nightcalm bot group runs five bots: 星燈, 言ノ葉, 紡言, 影縫, and 月結.
- Other development: ATLAS (aggregating 34 kinds of disaster and infrastructure information)
  and the Android app T.R.A.S.Y.I (Trasyi) v1.1.1 (published as a GitHub Release, hub v1.1.1
  running). The operations server is a single ConoHa instance (mabu, 2 GB).
- The theme is a manual dark/light toggle (stored in localStorage under `mabu-theme`,
  compatible with the previous layout). Under `prefers-reduced-motion`, effects are stopped and
  content is shown from the start.

## Layout

- `index.html` — top page
- `css/` — stylesheets (`css/style.css`, layered as design tokens → base → layout → components)
- `js/` — JavaScript (`js/common.js`, `js/app.js`, `js/services.js`, `js/news-core.js`)
- `<slug>/index.html` — detail pages for the 25 web services and standalone section pages (`about/`, `news/`, `community/`, `dev/`, `links/`)
- `js/common.js` — foundations shared by all pages
- `js/services.js` — service catalog and section definitions, plus pure search/filter logic (tested)
- `js/news-core.js` — pure logic for news formatting and theme resolution (tested)
- `js/app.js` — top-page search/filtering and news rendering
- `news.json` — news data (source of truth)
- `sw.js` — Service Worker (caches same-origin GET requests; cache name `mabu-static-v4`)
- `manifest.webmanifest` — PWA manifest (name "まぶ（Mabu）個人サイト", short_name "まぶ", standalone)
- `assets/icons/` — icons (192 / 512)
- `tests/` — tests for pure logic and page structure (Node's built-in test runner)
- `scripts/check.mjs` — static checks (syntax, internal links, secret patterns, test presence)

## Development and deployment

```bash
npm test        # tests
npm run check   # static checks
# formatting follows .prettierrc.json (Prettier) + .editorconfig
```

No build is needed. Deployment is via the Vercel CLI only (no Git integration): run
`vercel deploy --prod` in the project directory.

## License

MIT License. See [LICENSE](LICENSE) for details.

## Related documents

- [Contributing](CONTRIBUTING.md)
- [Security policy](SECURITY.md)
- [Changelog](CHANGELOG.md) (in Japanese)
- [Design notes](DESIGN.md) (in Japanese)
