# 05 — Phase 3: The Journey Engine 🔄 BUILT, NOT YET TUNED

_Engine built 2026-08-08. Read [04-architecture.md](04-architecture.md) first._

## Verified current state

Live at **`/world`** (dev-only route, `robots: noindex`). Grey boxes on purpose.

| File | Purpose |
| --- | --- |
| `lib/journey.ts` | Camera + look curves, 6 stop definitions, ranges |
| `lib/journeyState.ts` | Shared progress (outside React) + subscribable active stop |
| `components/world/Scene.tsx` | `<Canvas>` shell, capability gating |
| `components/world/CameraRig.tsx` | Curve follower, damping, stop detection |
| `components/world/PlaceholderWorld.tsx` | Grey-box world — **deleted in Phase 4** |
| `components/world/JourneyHUD.tsx` | Dev readout — **delete before shipping** |
| `app/world/page.tsx` | Test route, 700vh scroll proxy |

Installed: `three@0.185`, `@react-three/fiber@9`, `@react-three/drei@10`,
`@types/three`.

### Decisions made while building

- **Uniform curve parameterisation.** `CatmullRomCurve3.getPoint(t)` places
  control point _i_ exactly at `t = i / (n-1)`, so stop progress values are
  derived (`at(i)`), not hand-tuned guesses. Don't switch to `getPointAt` —
  that's arc-length parameterised and the stops would drift off their markers.
- **`THREE.MathUtils.damp`, not a plain lerp.** A raw `+= (t - s) * 0.08` runs
  faster on a 144Hz display than on 60Hz. `damp` is frame-rate independent.
- **Progress lives outside React** (`journeyState.progress`). It changes every
  frame; in `useState` it would re-render the tree 60×/second. Only `activeStop`
  is subscribable, via `useSyncExternalStore`.
- **Capability check via `useSyncExternalStore`, not `useEffect` + `setState`.**
  It reads an external system, and this way it reacts live if the visitor
  changes their motion preference mid-session.
- WebGL probe result is cached — probing creates a real context each call.

## Still to do in this phase

- [ ] **Verify in a browser** — server render is clean, but WebGL output has
      only been checked as markup, not visually
- [ ] **Tune `DAMPING`** in `CameraRig.tsx` (currently `3.5`). The single most
      important number for feel. Higher = snappier, lower = floatier
- [ ] Tune `TOTAL_SCROLL_VH` (currently `700`) — how much scroll the journey costs
- [ ] Adjust the curve control points once real dioramas exist
- [ ] Confirm 60fps on desktop and check draw-call count

## Goal

Build the engine — camera on a curve, scroll drives it, dioramas load, stops
trigger. **No content, no characters yet.** Grey boxes are fine.

The whole project stands or falls on whether the scroll-through-a-world feel is
right. Get that working with placeholders before a single final asset exists.

## 3.1 — Setup

```bash
npm install three @react-three/fiber @react-three/drei
npm install -D @types/three
```

Files to create:

| File | Purpose |
| --- | --- |
| `components/world/Scene.tsx` | `<Canvas>` shell, fixed full-viewport |
| `components/world/CameraRig.tsx` | Curve follower |
| `components/world/Diorama.tsx` | Renders a stop's image planes |
| `components/world/Character.tsx` | Billboard sprite |
| `lib/journey.ts` | Stop definitions, camera curve points |
| `lib/useJourneyProgress.ts` | Lenis scroll → smoothed 0–1 progress |

## 3.2 — Scroll → progress

A tall empty `ScrollProxy` div generates the scroll distance. Lenis reports
position; normalise to 0–1; **lerp toward it**, never bind directly:

```ts
smoothed += (target - smoothed) * 0.08;
```

That lerp factor is the single most important number for feel. Tune it late,
with real assets. Too low = mud, too high = jitter.

Total scroll length: start at `600vh` for six stops and adjust.

## 3.3 — Camera rig

Two `CatmullRomCurve3` curves — position and look-at — as described in the
architecture doc. Build with placeholder points, visualise both with
`<Line>` helpers while developing, and strip the helpers before shipping.

## 3.4 — Diorama loader

```ts
type LayerSpec = {
  src: string;
  position: [number, number, number];
  scale: [number, number];
  billboard?: boolean;
  opacity?: number;
};
```

Renders each as a `<mesh>` with `meshBasicMaterial`, `transparent`,
`toneMapped={false}`. Basic material, not standard — these are pre-lit painted
images; real lighting on them looks wrong and costs performance.

**Depth sorting:** transparent planes need explicit `renderOrder` by z-depth, or
you get z-fighting artefacts. Set it from the layer's z position.

## 3.5 — Stop detection

Watch smoothed progress; when it enters a stop's range, fire `onEnter` and
expose the active stop through context so the DOM UI can react. Add hysteresis
(~0.02) on the exit boundary so a stop doesn't flicker when the user parks the
scroll exactly on the edge.

## 3.6 — Test world

Six stops of coloured planes at different x/y/z, laid out so the camera clearly
turns, rises and descends. **This is the milestone that matters** — if grey
boxes already feel like moving through a place, the concept works.

## Definition of done

- [ ] Scroll moves a perspective camera along a curve through 3D space
- [ ] Camera visibly moves on all three axes, including a turn and a rise
- [ ] Six placeholder stops detected, with the active stop exposed to the DOM
- [ ] 60fps on desktop with placeholders
- [ ] `dpr` capped, draw calls under 80
- [ ] `prefers-reduced-motion` renders the DOM fallback instead of the canvas
- [ ] WebGL-absent path falls back cleanly
- [ ] `tsc --noEmit` and `lint` clean

## Do not start Phase 4 until the scroll feel is right

Building six real dioramas on top of a camera that feels wrong means rebuilding
six real dioramas. Tune first.
