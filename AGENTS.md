# Rules for editing Bitcoin Roatán (read this first, humans and AI agents)

This file is the single source of truth for how to change this repo. `CLAUDE.md` and
`.github/copilot-instructions.md` only point here. If you are an AI agent: read this whole file
before you edit anything, and follow it even when the person you work for does not mention it.

## What this site is

One public page, **https://bitcoinroatan.info**: a neutral, practical guide to using Bitcoin on
Roatán, Honduras. English only. It shows a hero, a small "marketplace" of local Bitcoin links,
an email signup, one events box, and a full-width map of places that accept Bitcoin.

Stack: Vite + React + TypeScript + Tailwind, hosted on Cloudflare Pages. Three small server
functions in `functions/api/` use a Cloudflare D1 (SQLite) database. Merchant data comes from
[BTCMap](https://btcmap.org) and is synced automatically. More detail: [DEVELOPMENT.md](DEVELOPMENT.md).

## How changes reach the live site

There is **no staging site**. Every merge to `main` deploys to bitcoinroatan.info within a couple
of minutes (GitHub Actions, `.github/workflows/deploy.yml`). So:

1. Never push to `main`. It is protected: changes need a pull request and Tomek's approval.
2. Work on a branch: `git switch -c <your-name>/<short-topic>`, for example `ariana/update-events`.
3. One topic per pull request, a small diff. Do not reformat files you are not changing.
4. Check your work locally (below), then open a PR. Fill in the PR template, and add screenshots
   of the page at phone width (390 px) and desktop width (1440 px) for any visible change.
5. Tomek reviews and merges. Do not merge your own PR.

If something is unclear or risky, ask in the PR instead of guessing.

## Run and check it locally

```bash
npm ci                # once
npm run dev           # http://localhost:8080
npm run lint          # see "Known lint errors" below
npm run build         # must pass; also runs the SEO prerender step
npx tsc -p functions/tsconfig.json   # only when you changed functions/ or server/
```

**Warning: in `npm run dev`, `/api/*` is proxied to the LIVE site** (`vite.config.ts`). Reading
the map and events is safe. **Do not submit the "Notify Me" form**, not even with a test email:
it writes to the real subscriber list and sends Tomek a notification. Judge that form by eye only.

Known lint errors (3, all old and in generated or config files): `src/components/ui/command.tsx`,
`src/components/ui/textarea.tsx`, `tailwind.config.ts`. Do not add new ones.

## Where things are

| You want to change | Edit this |
|---|---|
| Page layout, hero text, the "Coming Soon" badge, signup form | `src/pages/ComingSoon.tsx` |
| The small marketplace links (Blink, AmityAge, ...) | `marketplaceLinks` array at the top of `src/pages/ComingSoon.tsx` |
| The featured event card | `EVENT` object in `src/components/FeaturedEventBlock.tsx` (hides itself after `endsAt`) |
| The "Next Bitcoin Event" box | `src/components/BitcoinEventsBox.tsx` (reads Prospera.Place; do not hand-edit data here) |
| The island map and its filters | `src/components/IslandMap.tsx` (`LazyIslandMap.tsx` only loads it on scroll) |
| Page title, description, share text, sitemap date | `src/data/seoPages.json` |
| Share image (WhatsApp, X, Telegram previews) | `public/og-image.jpg` |
| Text for crawlers without JavaScript | `<noscript>` and JSON-LD in `index.html`, and `public/llms.txt` |
| Colors and fonts | Tailwind classes in the components; `tailwind.config.ts` (fonts) |
| Merchants on the map | Not in this repo. Fix them on [BTCMap](https://btcmap.org/add-location); the site syncs |
| Server code (API, database) | `functions/api/`, `server/`, `db/schema.sql` (ask Tomek first) |

## Design rules (keep the look)

The page is a dark, warm island scene with **orange as the only accent**. Copy the patterns that
already exist in `ComingSoon.tsx` instead of inventing new ones.

- **Background:** the fixed island video with a dark brown-to-navy gradient on top
  (`from-[hsl(25,90%,8%,0.65)] via-[hsl(25,80%,6%,0.7)] to-[hsl(210,60%,8%,0.8)]`). Do not put light
  backgrounds behind sections.
- **Accent orange:** `hsl(25,95%,55%)`. Hover `hsl(25,95%,45%)`. Orange text on dark: `hsl(25,95%,65%)`
  to `hsl(25,95%,70%)`. Do not add a second accent color. The only other color is the green of the
  WhatsApp button (`hsl(142,70%,40%)`) because it is that brand's color.
- **Text on dark:** white at 90% for titles, at least 75% for body (`text-white/90`, `text-white/75`).
  Muted blue-grey `hsl(210,40%,75%)` for the tagline. Never go below that: contrast must stay readable.
- **Tiles and cards ("glass"):** `rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur-sm`,
  hover `bg-white/[0.1]` and an orange border at 40%. Reuse this, do not make solid white cards.
- **Type:** the system font stack from `tailwind.config.ts`. No web fonts (speed matters).
- **Emoji** are part of the style in tiles and chips. One per tile, at the start.
- **Mobile first.** Most visitors are on phones. Check 390 px width before desktop. Tap targets at
  least 44 px. Nothing may scroll sideways.
- Use the existing shadcn components in `src/components/ui/` (Button, Input, toast). Do not edit those
  files by hand; they are generated.
- Animations: keep them subtle. Respect existing ones; do not add autoplay sound or heavy effects.

## Images

- **Where:** `src/assets/` for images used inside components (imported, hashed, cached by the build).
  `public/` only for files that need a fixed URL: the share image, favicon, event images in
  `public/events/<event-name-year>.jpg`.
- **Format and size:** photos as `.webp` or `.jpg`, at most about 1600 px wide and under 150 KB. Logos as
  PNG or SVG. Compress before you commit (for example squoosh.app).
- **File names:** lowercase, hyphens, descriptive: `bitcoin-whitepaper-day-2026.jpg`, not `IMG_2041.jpg`.
- **Always** give `<img>` an `alt` (empty `alt=""` only for pure decoration) and `width` and `height`
  so the page does not jump while loading.
- **Rights:** only use images we made or have permission to use. Do not hotlink images from other
  websites. For an event, use the organizer's own poster or photo and say where it came from in the PR.
- **Share image (`public/og-image.jpg`):** exactly 1200x630, under 150 KB. When you replace it,
  raise the `?v=` number in `site.image` in `src/data/seoPages.json`, otherwise chat apps keep showing the old one.

## SEO rules

All search and share text lives in `src/data/seoPages.json`. The build writes it into the static
HTML (`scripts/prerender.mjs`), and `src/components/Seo.tsx` uses it on the live page.

- **Title:** 60 characters or fewer, keeps "Bitcoin Roatán" in it.
- **Description:** 70 to 160 characters, plain language, one real sentence about what the page offers.
- **Update `lastmod`** in `seoPages.json` (format `YYYY-MM-DD`) whenever the page content changes
  in a way a visitor would notice.
- **Keep the numbers in sync.** The "90+ places" claim appears in `seoPages.json`, `index.html`
  (`<noscript>`), `public/llms.txt` and `README.md`. If you change it, change all four. Only claim what
  the map really shows: the live count is at https://bitcoin-roatan.pages.dev/api/places.
- **One `<h1>` per page.** It is the hidden `sr-only` one in `ComingSoon.tsx`. Use `h2` and below for sections.
- **Do not hand-edit** `sitemap.xml`, `dist/`, or the places JSON-LD. They are generated at build.
- **Do not touch** `public/_headers` (it keeps the `bitcoin-roatan.pages.dev` test copy out of Google),
  `public/robots.txt`, or the search-engine verification files (`public/google*.html`, `public/*.txt` with a hash name).
- **Adding a page** is a bigger change: add the route in `src/components/AnimatedRoutes.tsx`, an entry in
  `seoPages.json`, a line in `public/llms.txt`, and remove that path from `public/_redirects` if it
  is listed there (`/hub /why /use /whatsup /about` currently redirect to `/`). Ask Tomek first.
- After `npm run build`, open `dist/index.html` and check the `<title>`, description and `og:image`.

## Content rules

- Tone: neutral, practical, plain. This is a guide, not an ad. No hype, no price talk, no promises of returns.
- English only. Do not add Spanish or other languages without Tomek's say.
- Every external link: check it opens, use `target="_blank" rel="noopener noreferrer"`.
- Do not add a sponsor, affiliate link, or paid placement without Tomek's explicit OK.
- Do not remove or reorder partner links (Bitcoin District, AmityAge, Próspera, ...) without Tomek's OK.
- Facts about places, ATMs or events must be verifiable. Put the source in the PR description.

## Do not touch (ask Tomek first)

- `public/.well-known/lnurlp/*`: these are **Lightning addresses that receive real money**. A wrong edit sends sats to the wrong place.
- `wrangler.toml`, `db/schema.sql`, `functions/`, `server/`: the database, secrets and notifications.
- `.github/workflows/`, `public/_headers`, `public/_redirects`, `package.json` dependencies.
- Anything with keys, tokens, passwords, wallet seeds, private emails. **Never commit secrets.** There are none in this repo and there must stay none.
- `HANDOFF.md`, `ops/` (Tomek's own notes and DNS exports).

## Code style (so the next person can read it)

- Follow the neighbours: function components, TypeScript, Tailwind utility classes, `@/` import alias
  for `src/`. No new dependencies unless Tomek agrees.
- Comment the **why**, not the what. A short line above a non-obvious block beats a long essay.
- Keep content (texts, links, lists) at the top of the file as plain arrays or objects, separate from markup,
  like `marketplaceLinks`. Do not bury copy inside deeply nested JSX.
- Small files and small functions. If a component passes about 300 lines, say so in the PR before adding more.
- Do not delete "legacy" code in a content PR. Do not build on it either (next section).

## Known leftovers from the old multi-page site (do not extend)

The site used to have pages `/why`, `/use`, `/whatsup`, `/about`. They were removed on 2026-11-01. These
parts remain and are mostly unused:

- `src/contexts/LanguageContext.tsx`: old English and Spanish strings. Only `FeaturedEventBlock` reads the
  language, and there is no language switcher, so it is always English. Do not add new strings here.
- `src/App.css`: not imported anywhere.
- `src/index.css`: the teal, yellow and navy theme tokens, `.theme-*`, `.quick-box`, `.section-header` and
  `.bitcoin-pattern` classes belong to the old pages. The current page uses the orange `hsl(25,...)` values directly.
- `src/components/ui/`: 49 generated shadcn files, about 12 are used.
- `src/components/PageContainer.tsx` and `PageTransition.tsx`: used by the 404 page only.
- `public/placeholder.svg`: unused.

Cleaning these up is welcome as its own PR ("remove dead code"), never mixed with a content change.

## Before you open the PR

- [ ] `npm run build` passes and `npm run lint` shows no new errors.
- [ ] Looked at the result at 390 px and 1440 px width, in a real browser.
- [ ] Did not submit the signup form in dev.
- [ ] Colors, fonts, spacing match the design rules above.
- [ ] Images compressed, named well, with `alt`.
- [ ] SEO text and the "90+" numbers still agree; `lastmod` bumped if content changed.
- [ ] No secrets, no files outside the task, no unrelated reformatting.
