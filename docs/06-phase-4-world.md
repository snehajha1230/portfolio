# 06 — Phase 4: Building Gokuldham 🔄 BUILT, NEEDS VISUAL TUNING

_Built 2026-08-08. Live at `/world`._

## Verified current state

| File | Purpose |
| --- | --- |
| `lib/dioramas.ts` | Camera-relative layout per stop — **the file you tune** |
| `components/world/Backdrop.tsx` | Scene image, auto-centred and auto-sized to cover |
| `components/world/Prop.tsx` | Foreground cut-out near the lens |
| `components/world/Character.tsx` | Billboard sprite, idle bob, contact shadow |
| `components/world/World.tsx` | Mounts nearest stop ± 1 |
| `components/world/textureConfig.ts` | Shared texture setup |

`PlaceholderWorld.tsx` and `Layer.tsx` are deleted.

### The first version was wrong — here's why, so it isn't repeated

Positions were hand-authored in absolute world coordinates. Three failures
showed up the moment it rendered:

1. **Backdrops weren't centred on the camera's look target**, so they never
   filled the frame — bare ground and sky showed around every scene.
2. **A shared ground plane fought each backdrop's own floor**, leaving a hard
   seam across the middle of every shot.
3. **The courtyard backdrop lies flat for the aerial shot**, and with all six
   stops mounted it sprawled visibly across the floor of the shop and classroom.

The fixes, all structural rather than numeric:

- **Everything is camera-relative now.** `stopFrame(i)` gives the camera's
  parked position and basis vectors; `place(i, {forward, right, up})` resolves
  an offset to world space. No absolute coordinates in `dioramas.ts`.
- **Backdrops auto-size to cover the viewport** from the actual camera
  distance, fov and screen aspect — the 3D equivalent of `object-fit: cover`,
  with 8% overfill. Hand-picked sizes cannot survive a viewport change.
- **Backdrops orient with `lookAt(cameraPosition)`**, which handles the steeply
  pitched courtyard shot with no special case.
- **No global ground plane.** Each backdrop brings its own floor.
- **Only nearest ± 1 stop is mounted**, which fixes the intruding courtyard and
  keeps texture memory down.

### Decisions made while building

- **`meshBasicMaterial`, not standard.** These are pre-lit painted renders;
  lighting them again washes them out and costs draw time for nothing.
- **`depthWrite={false}` on every transparent plane**, or they punch holes
  through whatever is drawn behind them. `renderOrder` is set from depth.
- **Characters get a soft radial contact shadow.** The style test made this
  obvious: sheets are lit in a studio with no ground contact, so composited in
  they read as stickers floating off the floor.
- **Idle bob is 0.02 units.** Breathing, not bouncing — larger reads as a bug.
- **Texture settings applied via `useTexture(src, configureTexture)`**, not by
  mutating the returned texture. Textures are cached and shared between every
  component requesting the same URL, so mutating one during render affects all.

### ⚠️ Positions are an untuned first pass

Every number in `lib/dioramas.ts` was reasoned about, **not seen**. Backdrop
heights, character scale and prop placement all need checking against a real
render. Expect to nudge most of them.

Start with: `BACKDROP_H` (9), character `height` (~2.1), and the courtyard
stop — it lies flat on the ground and Popatlal is placed near the camera so he
reads at all against a 30-unit backdrop.

## Still to do in this phase

## Goal

Replace the placeholder boxes with the real world: six dioramas, lit and graded,
that the camera travels through.

## The six stops

| # | Stop | Camera move | Portfolio content |
| --- | --- | --- | --- |
| 1 | **Society gate** | Push forward through the opening gate (z) | Name, title, hook |
| 2 | **Gada Electronics** | Turn left, dolly into the shop (x + rot-y) | About |
| 3 | **Bhide's tuition class** | Strafe along the lane, settle on blackboard (x) | Skills |
| 4 | **Tapu Sena's den** | Drop to kid's-eye level (y down) | Projects |
| 5 | **Society office** | Rise above the courtyard, look down (y up + pitch) | Experience + education |
| 6 | **Community hall** | Descend into the hall, evening (y down + z) | Contact |

Stop 5 is the payoff shot — the moment the camera lifts and you see the whole
society from above is the screenshot people will share. Design it deliberately.

## Diorama construction

Each stop is **4–6 layers** at different depths:

```
z = -8   sky / far buildings          (slow, huge)
z = -4   mid buildings, balconies
z = -1   the subject (shop front, blackboard, hall)
z =  0   character billboard
z = +2   foreground props — plants, scooter, wall edge
z = +5   framing element — doorway, foliage vignette
```

The foreground layer at +5 matters more than it looks — it's what sells depth
as the camera moves. Without something close to the lens, parallax reads flat.

## Time of day

Light grades across the journey — a strong, cheap payoff:

| Stop | Mood | Overlay |
| --- | --- | --- |
| 1 Gate | Early morning | Cool, soft haze |
| 2 Shop | Mid morning | Neutral warm |
| 3 Class | Afternoon | Bright, high contrast |
| 4 Den | Late afternoon | Golden |
| 5 Office | Dusk | Amber, long shadows |
| 6 Hall | Night | Deep blue with warm lamp pools |

Implement as a full-screen colour overlay plus fog colour interpolated by
journey progress. Generate the source images in neutral light and let the grade
do the work — regenerating six sets per time of day is not worth it.

## Ambient life

What separates a diorama from a place. Cheap, high impact:

- Laundry sways on a line (tiny rotation loop)
- A cycle rickshaw crosses the far lane on a slow loop
- Ceiling fans turn
- Birds cross the sky occasionally
- Warm light flickers from a window at night

All under 1 KB of code each. All disabled under reduced motion.

## Transitions between stops

The camera path is continuous, so there are no hard cuts — but each arrival
should **settle**: a slight ease-out, a small overshoot, then rest. That
micro-settle is what makes it feel like someone stopped walking.

## Definition of done

- [ ] All six dioramas built with real assets
- [ ] Camera path tuned to frame each stop well at rest
- [ ] Time-of-day grade interpolating smoothly
- [ ] Ambient loops running, reduced-motion safe
- [ ] Texture budget under 12 MB decoded
- [ ] 60fps desktop, 30fps+ mid-tier mobile (or fallback engaged)
- [ ] Every diorama readable at 375px width
