# viswakbuilds

Personal portfolio of **Viswak Sain Vuppala** — B.Tech CSE (Generative AI), Hyderabad.
Dark Terminal Luxe aesthetic: Syne / DM Mono / Instrument Serif, lime `#b5ff4d` on near-black `#0a0a0f`, Three.js particle hero, custom cursor, scramble headings, magnetic buttons.

**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion (LazyMotion) · Three.js via @react-three/fiber

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (verified: zero errors)
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel: **Add New Project → Import** the repo. Framework auto-detects as Next.js — no settings needed.
3. After the first deploy, if your production URL differs from `https://viswakbuilds.vercel.app`, update `site.url` in `lib/data.ts` (drives canonical + OG URLs) and redeploy.

## Where things live

- **All copy/links/stats** → `lib/data.ts` (single source of truth — edit content here, never in components)
- **Design tokens** → `app/globals.css` (`:root` RGB triplets) + `tailwind.config.ts`
- **Fonts** → self-hosted woff2 in `app/fonts/`, wired via `next/font/local` in `app/fonts.ts`
- **Global effects** (noise, scanlines, mesh, cursor, shimmer, holo) → `app/globals.css` + `components/ui/CustomCursor.tsx`

## Intentional deviations from the build brief

1. **Syne 800, not 900** — the Syne family's heaviest weight is 800; there is no 900. Used 800 everywhere the brief says 900.
2. **Self-hosted fonts instead of `next/font/google`** — woff2 files are committed to the repo. Same fonts, `display: swap`, but builds are deterministic (no network fetch to Google Fonts at build time, which occasionally flakes on CI).
3. **Project cards are typographic browser-frame mocks**, not screenshots (screenshots couldn't be captured in the build environment). To swap in real screenshots: add `public/projects/spice-ember.png` etc., and replace the inner preview `<div>` in `components/Projects.tsx` with a `next/image`.
4. **`site.url` placeholder** — `https://viswakbuilds.vercel.app` until first deploy confirms the real URL.

## Verified in this build

- `npm run build` — zero errors, zero warnings; ESLint clean
- All 9 sections render server-side with exact brief copy; section ids `#top #about #skills #projects #certifications #education #contact` present
- Static assets serve: `/resume.pdf`, `/avatar.jpg`, `/og.png`, `favicon.ico`
- Metadata: title, description, keywords, OG image (1200×630), Twitter card, `theme-color`
- `prefers-reduced-motion` paths in every animated component; `:focus-visible` styles; `sr-only` text behind scramble/typewriter effects; muted-on-bg contrast ≈ 5.6:1 (AA)
- First Load JS 136 kB (Three.js chunk lazy-loads only with the hero)

## Your remaining checklist (needs a real browser/devices)

- [ ] Lighthouse spot-check (target 90+ Performance/A11y/Best Practices/SEO)
- [ ] Visual pass at 375 / 768 / 1440 widths
- [ ] Cursor: appears on desktop, absent on touch; ring morphs over buttons/text
- [ ] OS-level "reduce motion" toggle kills particles drift, scanlines, scramble
- [ ] Optional: real project screenshots (see deviation 3); make GitHub repos public with READMEs so "See the code →" lands somewhere real
