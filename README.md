# viswakbuilds

[Viswak Sain Vuppala’s portfolio](https://viswak-builds.vercel.app/) showcases Munafa, Spice & Ember and SpendWise, followed by technical skills, courses and workshops, education, and contact links.

Built with Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Framer Motion, Three.js and React Three Fiber. The page is statically generated. It needs no database, API keys or remote font service.

## Develop

Use Node.js and npm (tested with Node 24 and npm 11). From the repository root, run

```sh
npm ci
npm run dev
```

Open port 3000. Stop the development server before building because the two modes share the same output directory.

```sh
npm run lint
npm run build
npx tsc --noEmit
npm start
```

The build checks types and generates the home page, sitemap and robots file. There is no separate unit test command.

## Edit the site

- **Content** lives in `lib/data.ts`. Keep the production URL there in sync with the canonical domain. Open Graph, Twitter cards, structured data, sitemap and robots directives use it.
- **Design** uses local Syne and DM Mono fonts in `app/fonts.ts`, Tailwind tokens in `tailwind.config.ts`, and layout, motion and interaction rules in `app/globals.css`. The original portrait, résumé and sharing image live in `public/`.
- **Project images** in `public/projects/` are 1500 × 1000 WebP screenshots of local builds of [Munafa](https://github.com/viswaksain-vuppala/munafa/tree/dff39ca5591cb9afc78a2189e7905ae33bcaa694) and [SpendWise](https://github.com/viswaksain-vuppala/Spendwise/tree/c1f4cc8a7004a26ba695756fdfa9bad5b3cdc310) with demo data. SpendWise uses demo sign-in and browser storage. Spice & Ember uses a typographic title card. To replace it, add a 3:2 screenshot and set the project's image and alt fields. Only link code when a public repository is confirmed.
- **Motion** uses shared values in `lib/motion.ts` and CSS custom properties. Magnetic links keep their hit areas fixed. The terminal typewriter and heading effects reserve space for their final text.
- **Particles** load dynamically via `components/Backdrop.tsx`. The Fiber scene uses one points draw and a seeded buffer for up to 2,000 particles. Sustained slow frames lower canvas resolution before trimming the draw range. Recovery requires a longer period of faster frames. A hidden tab or offscreen hero stops rendering. Reduced motion gets a static frame. A CSS star field covers WebGL startup, unavailability and context loss.

## Browser checks

Use a production build for profiling. Compare under the same viewport, device pixel ratio and throttling settings.

1. Check the three name lines, portrait, project frames and contact links at phone, tablet and laptop widths. Verify touch, keyboard navigation, skip link, mobile menu focus, Escape and scroll restoration.
2. Test the résumé download, both Copy Email outcomes, and every project and social link. Clipboard access requires a secure context.
3. Inspect the hero while idle, moving the pointer, rapidly scrolling, and switching tabs. Check that only one canvas is active, rendering pauses offscreen and quality can recover. Try reduced motion, disabled JavaScript and unavailable WebGL.
4. Inspect the canonical and sharing metadata, favicon, robots file and sitemap. Check the branch preview before merging.

## Vercel

Use the Next.js preset and the repository root. Keep production on main and use branch deployments for review. Preview pages retain the production canonical URL.
