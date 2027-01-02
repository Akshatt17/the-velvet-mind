# CLAUDE.md — The Velvet Mind

Context for any Claude working in this repo. For how the scene is wired, read [`docs/handoff/scene-architecture.md`](docs/handoff/scene-architecture.md). The other files in `docs/handoff/` are finished plans, kept as history. The visual/motion system (glass panes, palette, typography, scene variants) is specified in [`docs/design/theme.md`](docs/design/theme.md) — apply it to any section or page you touch.

## What this is
Website for **Dr. Niharika**, a psychiatrist, branded "The Velvet Mind" (formerly "Soulful Reflections"). Most visitors come from her established Instagram, so the site is meant to be **visually rich, polished, and calming — deliberately NOT minimal**. The audience includes anxious patients, so motion must stay **"alive but serene"**: slow easings (~1.5–3s), low-frequency movement, soft glow.

Stack: **Vite + React 18.3 + TypeScript + Tailwind + shadcn**, `BrowserRouter` with one prerendered HTML head per page (see "Page addresses").

## Commands
- `npm run dev` — dev server on **port 8080**
- `npm run build` — production build (Vite)
- `npm run lint` — ESLint

## The landing page ("Descent & Metamorphosis")
`src/pages/Index.tsx` renders DOM content over a **full-screen, scroll-scrubbed react-three-fiber "pond descent" scene** fixed behind everything (`z-0`; content is `z-10`). A single normalized scroll-progress value (0→1) drives a camera descending into a pond; **pista-green + rose petals** and warm light motes drift perpetually; soft bloom / vignette / DoF post-processing. When it is switched on, the particle centerpiece travels upper-right → lower-left through the descent. `ReflectionScene` takes `variant`: `"descent"` (landing) or `"ambient"` (all other pages — same water/petals/motes, camera at the surface, no centre object).

### One scene, sliding pages
`App.tsx` mounts the scene, the floating nav bar (`Header`) and `SmoothScrollProvider` **once** for the whole site; pages must never mount their own, or the background reloads on every page change. `src/components/PageStage.tsx` moves only the page content: nav bar pages slide in `src/lib/nav-items.ts` order, passing through the pages in between, and other pages crossfade. The rules for which pages mount during a move are in `src/lib/page-transition.ts`. Reduced motion swaps pages instantly.

### Page addresses, sharing previews and search
- **The site address is set only in `site.config.ts`.** Asset paths, routes, canonical links, `sitemap.xml`, `robots.txt` and share images all follow it.
- `build/page-meta.ts` lists every page's title and description. **Add a new route there as well as in `App.tsx`**, or it opens with a 404 status and no preview. Articles, tools and videos are added from their data files.
- `build/static-pages.ts` (a Vite plugin) writes one HTML file per page, because link previews do not run the app and GitHub Pages has no route fallback, plus `404.html`. Page content itself is still rendered in the browser.
- Share images are 1200x630 in `public/share/`: `<article slug>.jpg`, else `default.jpg`.
- `src/lib/legacy-links.ts` keeps old `/#/about` links working. Do not remove it; they may have been shared.

### Scene stack (react-three-fiber v8 — NOT v9, which needs React 19)
- `src/components/scene/ReflectionScene.tsx` — fixed backdrop + reduced-motion / no-WebGL fallback (`.water-tint`); **lazy-loads** the canvas so three.js stays out of the eager bundle (keep it lazy). `vite.config.ts` adds a low-priority preload for that chunk.
- `src/components/scene/SceneCanvas.tsx` — the `<Canvas linear flat>` + all scene objects. No lights: every material is a custom shader.
- `src/components/scene/CameraRig.tsx` — damped descent, `CAMERA_START [0,2.5,6]` → `CAMERA_END [0,-3.5,4]`.
- `src/components/scene/Centerpiece.tsx` + `src/lib/scene/{beats,morph-targets,centerpiece-shader}.ts` — particle system morphing through 6 beats (dewdrop→release→bud→bloom→scatter→settle); `stageProgressFromP(p)` maps 0..1→stage 0..5; `dropOffsetFromP(p, t)` is the travel path. Landing only, **currently commented out**.
- `src/components/scene/{PetalField,LightMotes,PostFX,WaterSurface}.tsx`; shaders in `src/lib/scene/*.ts`.
- Progress is published by `src/providers/SmoothScrollProvider.tsx` via `src/components/scene/useSceneProgress.ts`. **React context does NOT cross the R3F boundary in fiber v8 — refs are passed as props into `<Canvas>`.**
- **Dev handles** (`import.meta.env.DEV` only) for verifying in the browser: `window.__sceneDebug` `{cameraY, progress}`, `window.__morphDebug` `{stage, beat}`, `window.__forceStage` (force a stage 0..5), `window.__sceneSnap` (make scene damping instant), `window.__lenis` (scripted scroll). To inspect the scene unobstructed, temporarily hide the `z-10` content layer.

### DOM content
`Index.tsx` → `LandingHero`, then sections wrapped in `DepthSection` (a `whileInView` reveal that also spawns a water ripple): `QuoteOfWeek`, `AboutFounder`, `AssessmentTools`, `LatestArticles`, `GalleryPreview`, then `Footer`. Shared motion variants: `src/lib/motion-variants.ts` (framer-motion v12). Fonts: **Playfair Display** (display serif) + **Inter** (body).

### Article sources
`src/data/article-sources.ts` lists each article's citations by slug. They show under its hashtags; an article with none shows no section. Use only sources Dr. Niharika supplies.

### Loading speed
- **Pages:** the main bundle holds the pages people open straight from a link, plus Crisis. Give a new page `lazyPage(...)` in `App.tsx`, and a place in `PRELOADED_PAGES` so it is ready before a slide reaches it, only if it is heavy or rarely opened.
- **Images:** drop originals (1200px wide is enough) into `src/assets/articles` or `src/assets/gallery`; the build makes smaller WebP sizes (`src/lib/responsive-image.ts`). Spread the resolved image onto the `img` and give it `sizes`.
- **Fonts:** self-hosted from `@fontsource-variable`, declared in `src/index.css`. Do not load them from Google.

## Current status
- The redesign is **finished, merged and deployed**: glass panels on every page, the scene site-wide, and the rename.
- The **brain-flower model was removed**, and the morphing petal centerpiece is **commented out** in `SceneCanvas.tsx` until a later redesign.
- The contact form sends to the Google Apps Script set as `CONTACT_ENDPOINT` in `src/lib/contact.ts` (setup in `docs/contact/README.md`). If it is emptied, the page shows a "Messages Open Soon" notice.
- Not wired up yet: the newsletter (`src/components/Newsletter.tsx`) is unmounted. Social and booking addresses live in `src/data/site-links.ts`; an empty one stays hidden. Videos in `media.json` stay hidden until they have a real `youtubeId`.
- Booking links to Dr. Niharika's external consultation page (`SITE_LINKS.booking`).

## Hard constraints (do not break)
- **Do NOT change the background scene's look** — the water shader + tints (`src/lib/scene/water-surface-shader.ts`, `SURFACE_TINT`/`DEEP_TINT`, `WaterSurface.tsx`), the `<Canvas linear flat>` colour pipeline, the pista-green petals, the bloom/glow, and the mote drift are all approved and liked.
- Keep `prefers-reduced-motion` working (the site is wrapped in `<MotionConfig reducedMotion="user">`) and the no-WebGL `.water-tint` fallback intact.
- Production builds carry a Content Security Policy (`security-policy.ts`). It blocks inline scripts and any host it does not list, and it is off in `npm run dev`, so check new embeds, fonts, scripts or requests with `npm run build` + `npm run preview`.
- Keep three.js **lazy-loaded** in the `SceneCanvas` chunk — it now renders on all routes (ambient variant) but must never enter the eager bundle.

## Naming (post-rename)
The site was renamed **Soulful Reflections → The Velvet Mind**. Product surfaces use plain names: long-form posts are **Articles** (`/articles`), the video+image page is the **Gallery** (`/gallery`), the landing pull-quote is **QuoteOfWeek**, assessment CTAs say **Start Assessment**.

The word "reflection" *deliberately survives* where it means optical reflection or the ordinary English noun — do not rename these: `ReflectionScene.tsx`, `Reflected.tsx`, the `reflection-wobble` keyframe and `.reflection` CSS class, and the `reflection: string` field on assessment result bands. `src/data/media.json` also keeps its name; it holds media, not brand.

The repo, the local folder, and the deploy paths were all renamed to `the-velvet-mind` on 2026-08-05. The address in `site.config.ts` must keep matching the GitHub repo name until there is a custom domain (steps in README.md → Deployment).

## Conventions
- Strict TypeScript; type every signature; prefer functional, pure code; keep diffs minimal and scoped.
- Commit messages: imperative mood, subject ≤50 chars, **no AI signatures, no emojis**; one logical change per commit.
- The redesign is merged: `main` is the live site and every push to it deploys. Work on a branch off `main`; do not push to, merge into, or rebase `main` without being asked.
