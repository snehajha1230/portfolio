# 04 — Architecture: Cinematic Scenes

_Rewritten 2026-08-08 after the 3D approach was built, rendered, and rejected._

## The 3D attempt, and why it was abandoned

The first architecture put AI-generated images on planes in real 3D space, with
a perspective camera travelling a CatmullRom curve on all three axes. It was
built, it ran, and it looked wrong.

**The failure is structural, not a tuning problem.** Flat cut-outs standing in a
3D world give themselves away:

- Card edges become visible the moment the camera moves off-axis.
- Each generated image carries its own baked perspective and vanishing point.
  Put two in one space and they disagree; no placement reconciles them.
- Backdrops meet at visible seams, and any shared ground plane fights the floor
  already painted into each image.
- A backdrop laid flat for the aerial shot sprawls across the floor of every
  other scene.

Two rounds of fixes — camera-relative placement, auto-cover sizing, mounting
only nearby stops — each fixed a real bug and the result still read as cardboard
in a box. **The premise was wrong.** Documented here so it isn't retried.

Three.js, `@react-three/fiber` and `@react-three/drei` have been uninstalled.

## What replaced it

**Every scene is a full-bleed frame that always covers the viewport.**

That single constraint is the whole design. A backdrop rendered with
`object-fit: cover` at 1.02–1.14 scale cannot show an edge, cannot misalign,
and cannot disagree with a neighbouring image — because you never see two at
once. Consistency is guaranteed by construction rather than by tuning.

Depth comes from **parallax between layers**, not from moving a camera:

```
backdrop   slow push, scale 1.14 → 1.02, yPercent -1.5 → 1.5
props      yPercent ±4 × depth  (depth 2.4–3.2, so 2–3× the backdrop)
character  enters once, then holds
```

The difference in rate between those layers is the depth cue. It reads as
moving through a place without ever exposing that the place is made of
pictures.

## Structure

All six scenes live in **one** pinned viewport and stack, each sliding over the
one before it.

```
<main>
  <Welcome />                        the society greets you, dismisses on scroll
  <JourneyNav />                     fixed dot rail, jump-to-scene
  <Journey>                          h = 6 × 200vh, owns the master timeline
    <div sticky h=100vh>             the single frame everything happens in
      <SceneLayer> × 6               absolute inset-0, z-index = index
        backdrop   object-cover, oversized
        tint       time-of-day wash, mix-blend-multiply
        vignette   radial, pulls the eye in
        chalkboard skills, on the classroom's own board
        props      bottom-anchored, partly cropped off-frame
        character  bottom-anchored, speech bubble ABOVE it
        caption    ink card — never text directly on the photo
  <ul class="sr-only">               the content spine
```

### Why stacked, not one sticky section per scene

The per-section version was built and it broke in two visible ways:

1. **A horizontal seam** where one sticky stage handed off to the next.
2. **The exit overlay reached full opacity** and left a solid dark block on
   screen instead of a transition.

Stacking removes both by construction: a scene is never uncovered, because the
next one covers it. No exit animation is needed at all.

### Directional entry

Each scene declares which edge it arrives from (`enter` in `lib/journey.ts`).
Varying it is what stops the journey reading as one long vertical column:

| Scene | Enters from | Reads as |
| --- | --- | --- |
| Gate | bottom | walking up to it |
| Shop | right | turning left off the lane |
| Class | left | crossing back the other way |
| Den | bottom | ducking down into the hideout |
| Courtyard | top | rising above the society |
| Hall | right | stepping in the side door |

### Speech bubbles sit **above** the character, never beside

Anchored to the side, the bubble covered whoever was speaking — the one thing a
speech bubble must not do. `bottom-full` puts it clear of the silhouette.

## Why this is also the better engineering call

The 3D version cost ~150–200 KB of JavaScript, needed WebGL, needed a texture
budget, needed a whole separate DOM fallback for accessibility and mobile, and
made the performance phase mandatory. This version:

- ships **no 3D library at all** — GSAP and Lenis were already there;
- is plain DOM, so it is inspectable, styleable, and translatable;
- works on any device that can scroll;
- degrades to a static, fully legible page under `prefers-reduced-motion`,
  because the layout is the same either way — only the animation is skipped;
- lets `next/image` do responsive delivery for free.

## Conventions

- **Text never sits directly on a photograph.** Captions get an ink card;
  cream-on-ink is 14.6:1 and the only reliably accessible pairing here. See
  [01-design-system.md](01-design-system.md).
- **Cut-outs are sized in `vh` with `width: auto`.** Intrinsic dimensions come
  from `lib/assetSizes.ts` so `next/image` reserves the right box — a wrong
  number there is a visibly wrong width, not just a missing optimisation.
- **Every animated property is `transform` or `opacity`.**
- **`prefers-reduced-motion` skips the timelines entirely**, but the scene
  tracking ScrollTrigger still runs so navigation stays accurate.
- GSAP work is wrapped in `gsap.context()` and reverted on unmount.

## Files

| File | Purpose |
| --- | --- |
| `lib/journey.ts` | The six scenes — backdrop, character, props, tint |
| `lib/assetSizes.ts` | Intrinsic pixel dimensions of every cut-out |
| `lib/journeyState.ts` | Active scene, subscribable |
| `components/journey/SceneStage.tsx` | One scene and its scroll timeline |
| `components/journey/JourneyNav.tsx` | Dot rail + jump-to-scene |
| `app/world/page.tsx` | Assembles the journey |

## What this still needs

- Content panels per scene, from `lib/content.ts` (Phase 6)
- Dialogue and character interaction (Phase 5)
- Mobile layout pass — cut-out sizes are `vh`-based and need checking at 375px
- A real transition between scenes; right now they cross-fade through the exit
  overlay, which is serviceable but not memorable
