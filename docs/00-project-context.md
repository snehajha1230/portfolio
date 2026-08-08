# 00 — Project Context

_Concept rebooted 2026-08-08._

## What this is

A personal portfolio for **Sneha Jha**, built as a **3D world you travel
through** — Gokuldham Society from _Taarak Mehta Ka Ooltah Chashmah_.

Scroll does not move a page down. It drives a perspective camera along a path
through the society: forward through the gate, turning into the shop, dropping
to a child's eye level, rising above the courtyard, descending into the hall at
night. Along the way you **meet characters who talk to you**, and they are how
the portfolio content gets revealed.

**The test for every decision:** does this make it feel more like moving through
a real place and meeting real people? If not, cut it.

This replaced an earlier plan for a themed scrolling page with five stacked
sections. That version was a skin; this one is a concept.

## Decisions already made — do not re-litigate

| Decision | Choice |
| --- | --- |
| Format | 3D world, multi-axis camera on a scroll-driven path |
| Renderer | React Three Fiber, 2D images as planes in 3D space |
| Art direction | **3D cartoon** (Pixar-ish stylised), AI-generated |
| Characters | **Actual TMKOC characters**, names and likenesses |
| IP posture | Owner's call — treated as a personal fun project. Settled; not raised again |
| Content | Extracted from the résumé into `lib/content.ts` |

Because the art direction is now 3D cartoon, the **photoreal gate frames and
shop interior are stylistically out of date.** The gate sequence survives as the
low-end/reduced-motion fallback for stop 1.

## Tone

- Warm, nostalgic, handmade. Think a lovingly painted society wall, not a meme.
- Comic-adjacent, never slapstick. Light easter eggs; the work stays the hero.
- Indian middle-class texture: rangoli, clotheslines, potted plants, hand-painted
  signage, scooter, plastic chairs, marigold, chai.
- **Not** a fan page. A designer's portfolio that happens to live in Gokuldham.

## Intellectual property

Owner's decision: this is a personal, for-fun portfolio project, and TMKOC
characters are used with their real names and likenesses. **Settled — do not
raise it again.**

## The journey — six stops

| # | Stop | Character | Camera move | Content |
| --- | --- | --- | --- | --- |
| 1 | Society gate | Watchman | Push forward (z) | Name, role, hook |
| 2 | Gada Electronics | Jethalal | Turn left into the shop (x + rot-y) | About |
| 3 | Bhide's tuition class | Bhide | Strafe along the lane (x) | Skills |
| 4 | Tapu Sena's den | The gang | Drop to kid height (y down) | Projects |
| 5 | Society courtyard, from above | Popatlal | Rise and pitch down (y up) | Experience + education |
| 6 | Community hall, night | Everyone | Descend into the hall (y down + z) | Contact |

Stop 5 is the payoff shot — the camera lifting to reveal the whole society is
the frame people will screenshot. Design it deliberately.

### Ideas held in reserve

- **The scooter that won't start** → 404 page
- **Society notice board** → résumé download
- **The soda shop** → guestbook
- **Society rules board** → colophon / tech credits

## Stack — verified

| Package | Version | Purpose |
| --- | --- | --- |
| `next` | 16.3.0 | App Router, Turbopack |
| `react` / `react-dom` | 19.2.8 | |
| `tailwindcss` | ^4 | CSS-first theme, **no `tailwind.config.ts`** |
| `@tailwindcss/postcss` | ^4 | |
| `typescript` | ^5 | strict |
| `gsap` | ^3.15.0 | Scroll math, timeline sequencing |
| `framer-motion` | ^13.0.0 | **DOM UI only** — dialogue, map, panels |
| `lenis` | ^1.3.26 | Smooth scroll, feeds the 3D camera |
| `sharp` | ^0.35.3 (dev) | Local image conversion. **Not** a runtime dep |
| `eslint` + `eslint-config-next` | ^9 / 16.3.0 | |

**Not yet installed — Phase 3 adds:** `three`, `@react-three/fiber`,
`@react-three/drei`, `@types/three`. See [04-architecture.md](04-architecture.md).

**ffmpeg is not installed on this machine.** All frame/image processing has been
done with `sharp` via a throwaway Node script. Don't write docs or steps that
assume ffmpeg exists.

## Conventions

- **Tailwind v4 is CSS-first.** Theme tokens live in `app/globals.css` inside
  `@theme inline`. There is no config file and one should not be added.
- **Server Components by default.** Add `"use client"` only where a hook,
  event handler, or browser API demands it. Keep client boundaries as low in
  the tree as possible.
- **Function props cannot cross the server→client boundary.** This already bit
  us once: `ScrollFrameSequence` takes a `frameSrc` *template string*, not a
  builder function, specifically so `Hero.tsx` can stay a Server Component.
- **Animation split:** GSAP + ScrollTrigger for anything scrubbed to scroll
  position; Framer Motion for enter/hover/exit state. Don't drive the same
  property with both.
- **Every GSAP effect cleans up.** Use `gsap.context()` and `.revert()` in the
  `useEffect` teardown, or ScrollTriggers leak across route changes.
- **Respect `prefers-reduced-motion`** in every animated component. Existing
  components already do; match that.
- Path alias `@/*` maps to the project root.

## Open questions

1. **Regenerate the gate in 3D cartoon style?** The existing 60 photoreal frames
   still work as the low-end fallback. Primary stop 1 should probably become a
   real 3D gate that swings open on the camera's approach — better, and
   interactive. Not yet decided.
2. **Sound design.** High upside, needs a mute control and must never autoplay.
   Scoped into Phase 7.
3. **Missing content.** All project URLs, social URLs and 4 real project
   screenshots are still `TODO` in `lib/content.ts`. Blocking Phase 6.

## Known gotchas

- **Dev server stale lock:** Next may report "Another next dev server is
  already running" naming a PID that is dead. It's stale state — just restart.
- **Hydration warning in dev:** a browser extension injects
  `cz-shortcut-listen="true"` onto `<body>`. Not our bug; won't affect visitors.
- **Font variables are self-referential** (`--font-display: var(--font-display)`)
  because `next/font` and the Tailwind theme key share a name. **This works** —
  verified in the compiled CSS, `.font-display { font-family: var(--font-display) }`
  resolves against the value `next/font` sets on `<body>`. The only real limit
  is that `var(--font-display)` would resolve to nothing if used on `<html>`
  itself. An earlier note called this broken; it is not.
