# Mabu personal website

[日本語](README.md) | [English](README.en.md)

The personal portfolio site of the creator "Inutsuki Mabu" (戌月まぶ; also active as 戌貓 まふ).

| Item       | Details                                                         |
| ---------- | --------------------------------------------------------------- |
| Version    | v3.0.0                                                          |
| Status     | Live                                                            |
| URL        | https://mabu.vercel.app                                         |
| Built with | Next.js (App Router) / TypeScript, PWA |
| Changelog  | [CHANGELOG.md](CHANGELOG.md) (in Japanese)                      |

## Overview

The site brings together a catalog of the web services Mabu has built, an introduction to the
Discord community "Mabu Saba", and a link collection. The top page carries every section, and
there are also detail pages for the 25 web services (`/<slug>/`) and standalone pages for the
main sections (`/about/`, `/news/`, `/community/`, `/dev/`, `/links/`), plus the slash pages
(`/now/`, `/uses/`, `/colophon/`, `/slashes/`; see https://www.slashpages.net/ for the convention). The design is a moonlit night-sakura theme with a light "dawn" variant: a starfield,
falling petals, a glowing moon and sakura branch, hero entrance effects and count-ups,
scroll-triggered reveals, and a moon-age readout in the footer. See [DESIGN.md](DESIGN.md) (in Japanese) for
design details.

## Technical notes

- Built with Next.js (App Router) and TypeScript (Google TypeScript Style Guide + gts).
  No external fonts are used; text renders with the system Japanese font stack only.
  The GitHub section and Discord member counts are fetched on the server with 6-hour
  revalidation, falling back to a bundled snapshot (or hiding the counts) on failure.
  No secret keys are used.
- The web-service cards (25 services in 4 categories) are sourced from the data in
  `lib/services.ts`. Cards on the top page link to each service's detail page (`/<slug>/`, where
  the slug matches the service's subdomain), and detail pages link out to each service
  (`https://<name>.vercel.app/`) in a new tab. A search box and category chips filter the list.
- News items come from `public/news.json` (the source of truth, also served as-is) and are
  rendered on the server, newest-first, up to 5 items. Formatting logic lives in `lib/news.ts`.
- Shared foundations (theme switching, starfield and petal effects with an on/off toggle,
  reveal effects, count-ups, moon-age readout, command palette, dock navigation, Service
  Worker registration, and so on) are consolidated in `components/site-chrome.tsx`; the
  top-page works explorer lives in `components/services-explorer.tsx`.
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
  running). The operations server is a single ConoHa instance (mabu, 4 GB).
- The theme is a manual dark/light toggle (stored in localStorage under `mabu-theme`,
  compatible with the previous layout). Under `prefers-reduced-motion`, effects are stopped and
  content is shown from the start.

## Layout

- `app/` — App Router pages (top page, 25 service detail pages, section and slash pages,
  `not-found.tsx`, `globals.css`, root layout with metadata)
- `components/` — shared chrome, works explorer, GitHub section, Discord counts, news list,
  service detail
- `lib/` — service catalog (`services.ts`, source of truth), news logic (`news.ts`), GitHub
  fetching/formatting (`github.ts`), Discord counts (`discord.ts`)
- `public/` — PWA manifest, Service Worker (`sw.js`, cache name `mabu-next-v1`), icons,
  `news.json`, `github.json` snapshot, `robots.txt`, `sitemap.xml`
- `tests/` — tests for pure logic and page structure (Node's built-in test runner)
- `scripts/check.mjs` — static checks (syntax, internal links, secret patterns, test presence)
- `scripts/update-github.mjs` — regenerates the `public/github.json` snapshot

## Development and deployment

```bash
npm run dev     # local development
npm run build   # production build
npm test        # tests
npm run check   # static checks + type check
npm run lint    # ESLint (gts)
# formatting follows .prettierrc.json (Prettier) + .editorconfig
```

No build is needed. The Vercel project is connected to this GitHub repository, so pushing to
`main` triggers a production deployment. Do not push to `main` without a decision to publish.

## License

MIT License. See [LICENSE](LICENSE) for details.

## Related documents

- [Contributing](CONTRIBUTING.en.md)
- [Security policy](SECURITY.en.md)
- [Changelog](CHANGELOG.md) (in Japanese)
- [Design notes](DESIGN.md) (in Japanese)
