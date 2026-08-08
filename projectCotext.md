# Gokuldham Society (TMKOC) Themed Portfolio — Project Context

> ⚠️ **SUPERSEDED — see [`docs/`](docs/README.md) for the current source of truth.**
>
> This file is kept as a historical record of early planning. Parts of it are
> now out of date:
> - Phase 2 is **complete**, not in progress.
> - The `--font-display` self-reference is **not a bug** — it works; verified in
>   the compiled CSS. See `docs/02-phase-1-foundation.md`.
> - `public/frames/`, `public/images/` and `lib/` are no longer all empty.
> - ffmpeg is **not installed** on this machine; frame conversion uses `sharp`.
>
> Do not plan work from this file. Start at [`docs/README.md`](docs/README.md).

## Overview
Building a personal portfolio website themed around Taarak Mehta Ka Ooltah
Chashmah / Gokuldham Society, using **Next.js 16** (App Router, Tailwind v4,
TypeScript). Project folder: `sneha-portfolio/`.

## Theme Concept
- **Hero** = Gokuldham Society gate, opens via scroll-scrubbed video-frame
  animation
- **About** = Jethalal's Gada Electronics shop (signboard swing on hover)
- **Skills** = Babita ji's board — badge grid of skills
- **Projects** = Tapu Sena — cards pop in on scroll
- **Contact** = Community hall — form with confetti/celebration on submit
- Tone: warm, comic/nostalgic, not overly jokey (leaning toward clean
  visual theming with light easter eggs)
- Palette: mustard yellow, terracotta orange, sky blue, cream, dark ink
  brown — NOT generic Tailwind colors

## Tech Decisions
- **Framer Motion** — section reveals, hover micro-interactions
- **GSAP + ScrollTrigger** — scroll-scrubbing frame sequence animation
- Frame sequence technique (Apple-style scroll scrub): generate short
  video in Google Flow → extract to PNG frame sequence via ffmpeg → GSAP
  ScrollTrigger draws frames to canvas synced to scroll position

## Phase Plan
- **Phase 1 — Foundation** ✅ DONE
  - Next.js 16 app scaffolded, framer-motion + gsap installed
  - Folders created: `components/sections/`, `components/ui/`, `lib/`,
    `public/frames/`, `public/images/`
  - Theme tokens added in `app/globals.css` (Tailwind v4 CSS-based theme,
    no `tailwind.config.ts`):
    - `--gokul-mustard: #E8A93A`
    - `--gokul-terracotta: #C65D2E`
    - `--gokul-skyblue: #3E7CB1`
    - `--gokul-cream: #FDF6E9`
    - `--gokul-ink: #2B2118`
    - background `#FDF6E9`, foreground `#2B2118`
    - dark-mode media query removed (theme should not auto-switch)
  - Fonts: **Baloo 2** (`font-display`, weights 500–800) for headings,
    **Inter** (`font-body`) for body text, via `next/font/google` in
    `app/layout.tsx`
  - ⚠️ Known nit not yet fixed: `next/font` variable names in
    `layout.tsx` are self-referential (`--font-display: var(--font-display)`).
    Works because next/font sets real values on `<body>`, but should be
    renamed to `--font-baloo` / `--font-inter` and mapped in `@theme inline`
    for cleanliness — **not urgent, do this before it causes confusion**
  - 5 section components created (`Hero.tsx`, `About.tsx`, `Skills.tsx`,
    `Projects.tsx`, `Contact.tsx`) with placeholder colored full-height
    sections, stacked in `app/page.tsx`
  - `public/frames/`, `public/images/`, `lib/` are empty — won't be
    tracked by git until files are added (add `.gitkeep` if needed before
    real assets exist)

- **Phase 2 — Hero Scroll Animation** 🔄 IN PROGRESS
  - Plan: generate 2–3 second gate-opening video via **Google Flow**,
    extract ~60 frames via ffmpeg (1280×720, `frame_0001.png`...
    `frame_0060.png`) into `public/frames/gate/`, build
    `components/ui/ScrollFrameSequence.tsx` (client component, canvas +
    GSAP ScrollTrigger scrubbing through frames as user scrolls a 300vh
    tall wrapper), wire into `Hero.tsx` with heading overlay that fades
    out on scroll
  - Decision made: generate real video FIRST, then build scroll logic
    against real frames (skipped placeholder-frame testing route)
  - **Google Flow prompt attempts:**
    - First attempt image reference (school gate) was WRONG — read as
      institutional/school, not residential society, plus gibberish
      AI-generated signage text
    - Finalized text-only prompt (no image reference used):
      ```
      A cinematic front-on shot of the entrance to a modest Indian
      residential apartment society (chawl-style / middle-class housing
      complex, NOT a school or institution), two-story buildings visible
      behind a low compound wall, warm mustard-yellow and terracotta-orange
      building facades, simple black metal gate slowly and smoothly
      swinging open inward, static tripod camera, no camera movement,
      warm golden hour sunlight, potted plants and clotheslines visible
      in the courtyard behind, no signage, no text, no nameplates, no
      people, photorealistic, 2 seconds, smooth continuous motion
      ```
    - Status: awaiting generation result / may need further iteration if
      gate style/mood is off
  - Not yet done: ffmpeg frame extraction, ScrollFrameSequence component,
    Hero.tsx wiring

- **Phase 3 — Content Sections** ⬜ NOT STARTED
  - About (Jethalal's shop) — static card, CSS hover animations
  - Skills (Babita ji's board) — badge grid
  - Projects (Tapu Sena) — scroll-in card pop animations

- **Phase 4 — Contact + Polish** ⬜ NOT STARTED
  - Contact form (community hall styled)
  - Submit micro-animation (confetti/celebration)
  - Optional: sound toggle

- **Phase 5 — Performance + Deploy** ⬜ NOT STARTED
  - Frame/image optimization, lazy loading
  - Mobile fallback for scroll-scrub (heavy on mobile — needs simpler
    fallback, e.g. static image or shorter frame set)
  - Deploy to Vercel

## Immediate Next Steps
1. Review the generated Google Flow gate video — confirm it reads as
   residential society (not school), matches warm color palette, gate
   opens smoothly with static camera
2. If good: extract frames via ffmpeg
   ```bash
   ffmpeg -i gate-video.mp4 -vf "scale=1280:720" public/frames/gate/frame_%04d.png
   ```
   (adjust `-r` flag if frame count needs to be reduced/increased to ~60)
3. Build `components/ui/ScrollFrameSequence.tsx` (canvas + GSAP
   ScrollTrigger, preload frames, scrub on scroll, cleanup on unmount)
4. Wire into `Hero.tsx`: 300vh wrapper, canvas pinned sticky full-screen,
   heading overlay fades out on scroll via GSAP
5. Test scroll scrub feel on desktop, then plan mobile fallback
6. Fix the `--font-display`/`--font-body` self-reference nit (rename to
   `--font-baloo`/`--font-inter`) when convenient

## Working Style Notes
- User is doing all implementation themselves via Claude Code in VS Code
- Prefers being given copy-paste-ready prompts for Claude Code rather
  than doing the coding in this chat
- Prefers concise, step-by-step instruction over long explanations