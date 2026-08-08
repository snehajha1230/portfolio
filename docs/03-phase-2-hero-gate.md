# 03 — Phase 2: Hero Gate Sequence ✅ DONE

_Completed and verified 2026-08-07 — confirmed working in browser_

## Goal

Apple-style scroll-scrubbed frame sequence: the Gokuldham gate swings open as
the visitor scrolls, with the site title fading away as they walk in.

## Verified current state

### Assets

`public/frames/gate/frame_0001.webp` … `frame_0060.webp`

| Property | Value |
| --- | --- |
| Frame count | 60 |
| Dimensions | 1280 × 720 |
| Format | WebP, quality 72 |
| Total size | **3.3 MB** (~57 KB/frame) |
| Source | Google Flow video → ezgif frame export → `sharp` conversion |

Converted from 49.2 MB of PNG — a **93% reduction**. ffmpeg is not installed on
this machine; conversion used a throwaway Node script with `sharp`:

```js
await sharp(src).resize(1280, 720, { fit: "cover" }).webp({ quality: 72 }).toFile(out);
```

**⚠️ The 60 original PNGs are still in `public/frames/gate/` — 49 MB, unused.**
They will be committed and deployed unless deleted. Nothing references them.

Sequence content: closed ornamental black gate in a colourful residential
society → gate swings open → courtyard with rangoli revealed. Warm golden-hour
light. There is a faint AI-generator sparkle watermark bottom-right of every
frame — croppable later if it bothers you.

### `components/ui/ScrollFrameSequence.tsx`

Client component. Canvas + GSAP ScrollTrigger.

**Props:**

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `frameCount` | `number` | — | Required |
| `frameSrc` | `string` | — | URL template; `{i}` → zero-padded 1-based index |
| `pad` | `number` | `4` | Zero-padding width |
| `scrollLength` | `number` | `3` | Runway height as multiple of viewport |
| `overlay` | `ReactNode` | — | Drawn over canvas, fades out as gate opens |
| `className` | `string` | `""` | |

`frameSrc` is a **template string, not a function**, so the parent can stay a
Server Component. Don't "improve" this into a callback.

**Behaviour:**

- Preloads all frames before wiring the scrub, showing a themed progress bar.
  Drawing a partially-loaded sequence is exactly what makes these flicker.
- `img.onerror` counts toward the loaded total so one missing frame can't
  deadlock the loader.
- Cover-fits each frame to the viewport without distortion.
- DPR capped at 2 — uncapped it murders performance on high-density phones.
- `prefers-reduced-motion: reduce` → skips the scrub entirely, draws the final
  open-gate frame.
- Cleanup via `gsap.context().revert()` plus resize listener removal.
- Structure: `300vh` wrapper → `sticky top-0 h-screen` inner → canvas.
- ScrollTrigger: `start: "top top"`, `end: "bottom bottom"`, `scrub: 0.5`,
  `snap: "frame"`, `ease: "none"`.
- Overlay fades and lifts `-60px` over the first half of the runway
  (`end: "50% bottom"`).

### `components/ui/SmoothScroll.tsx`

Client component, renders `null`. Mounted in `app/layout.tsx` so it applies
site-wide.

Lenis at `lerp: 0.1`, driven **from the GSAP ticker**:

```ts
lenis.on("scroll", ScrollTrigger.update);
const raf = (time: number) => lenis.raf(time * 1000);
gsap.ticker.add(raf);
gsap.ticker.lagSmoothing(0);
```

**This coupling is the whole point.** Running Lenis and ScrollTrigger on
separate loops leaves the scrubbed canvas a frame behind the scroll, which is
precisely the jank this was meant to avoid. Don't decouple them.

Disabled entirely under `prefers-reduced-motion`. Teardown restores
`lagSmoothing(500, 33)` and destroys the Lenis instance.

`lenis/dist/lenis.css` is imported in `app/layout.tsx`.

### `components/sections/Hero.tsx`

Server Component. Renders `ScrollFrameSequence` with `frameCount={60}`,
`frameSrc="/frames/gate/frame_{i}.webp"`, `scrollLength={3}`, and an overlay
reading "Welcome to / **Gokuldham Society** / Scroll to open the gate" in
`font-display` cream with ink-tinted drop shadows.

## Definition of done — all met

- [x] `npx tsc --noEmit` clean
- [x] `npm run lint` clean
- [x] `GET /` → 200
- [x] Frames serve: `frame_0001/0030/0060.webp` → 200
- [x] Scrub confirmed working in browser by the user

## Outstanding for this phase

- [ ] **Delete the 49 MB of source PNGs** from `public/frames/gate/`
- [ ] Mobile fallback — 3.3 MB preload is heavy on cellular. Deferred to
      Phase 5; plan is a ~20-frame set below `640px`
- [ ] Optional: crop the AI sparkle watermark from the bottom-right

## Possible refinements

Only if they earn their keep:

- Add a scroll-cue chevron that fades on first scroll
- Parallax the overlay slightly against the gate for depth
- Warm colour-grade the first frames, brightening as the gate opens
- Once through the gate, hand off to a "courtyard" transition into About
