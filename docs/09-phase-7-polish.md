# 09 — Phase 7: Polish ⬜ PLANNED

_Nothing here is built._

## Goal

The layer that turns "impressive student project" into "Site of the Day". Order
below is by impact per hour.

## 1 — Loading sequence (highest impact)

The first three seconds decide everything, and a 3D world **will** take time to
load. Own it:

- The society gate closed, with a progress bar styled as a nameplate
- Loads textures for stops 1–2 only, then starts; the rest stream in behind
- Hands off directly into the camera's first push forward
- **Must exit even if assets fail.** A loader that can hang is worse than none

## 2 — Sound design

A 3D world without sound feels like a museum after closing. High reward here,
but rules are absolute:

- **Never autoplay.** Browsers block it and visitors hate it
- Persistent mute toggle, state in `localStorage`
- Muted entirely under reduced motion

Layers: society ambience that shifts by time of day (morning birds → afternoon
traffic → evening crickets), a gate creak, chalk on board, character voice
blips (short pitched clicks per character, not real speech), soft chime on
collectible pickup.

Keep total audio under 500 KB. Loop short beds rather than shipping long files.

## 3 — Custom cursor

Contextual: default dot, expands over characters, becomes a hand over
interactables, a chalk stub near the blackboard.

Desktop and `(pointer: fine)` only. Never replaces the focus ring.

## 4 — Depth and atmosphere

Cheap wins that make the 3D read as real space:

- **Fog** matched to the time-of-day grade — biggest single depth cue
- Subtle vignette
- Dust motes near light shafts (a few hundred points, not thousands)
- Very slight camera handheld drift — `sin` noise on rotation, under 0.3°.
  More than that induces motion sickness
- Paper grain over the whole canvas at 3–5%

## 5 — Easter eggs

Cheap creativity points:

- Click the scooter — it refuses to start
- Konami code does something silly
- A themed 404 — you're lost in the society, the watchman finds you
- Console message in the site's voice
- Click a character repeatedly and they get annoyed

## 6 — Micro-interactions

Every interactive element needs hover, focus **and** active states. The missing
active state is what makes sites feel unfinished.

## Definition of done

- [ ] Loader that cannot hang, streams remaining stops
- [ ] Sound off by default, toggle working, or cut entirely
- [ ] Custom cursor gated to fine pointers, focus rings intact
- [ ] Fog and grade tied to journey progress
- [ ] Camera drift under 0.3°, disabled on reduced motion
- [ ] Themed 404
- [ ] At least three easter eggs
- [ ] Full reduced-motion audit of everything added here
