# Gokuldham Portfolio — Documentation

Source of truth for this project. Read this file first in any new session.

> **Concept rebooted 2026-08-08.** A journey through Gokuldham as six
> full-bleed cinematic scenes, with characters you meet along the way. A 3D
> camera version was built and rejected — see
> [04-architecture.md](04-architecture.md) for why, so it isn't retried.

## Ground rules for future work

1. **"Verified current state" was checked against running code** on the date
   stamped on the file. Trust it, but re-verify before building on it.
2. **"Planned" is a proposal, not a fact.** It has not been built. Don't
   describe it as done or assume its API shapes exist.
3. **Never mark a phase complete without running its "Definition of done".**
4. **If reality and these docs disagree, reality wins** — then fix the doc in
   the same change.
5. Filenames, component paths and prop names here are exact. Changing one means
   changing the doc too.

## File map

| File | What it holds |
| --- | --- |
| [00-project-context.md](00-project-context.md) | Concept, stack, conventions, decisions made |
| [01-design-system.md](01-design-system.md) | Palette + **measured contrast**, type, motion |
| [02-phase-1-foundation.md](02-phase-1-foundation.md) | ✅ Done — scaffold, tokens, fonts |
| [03-phase-2-hero-gate.md](03-phase-2-hero-gate.md) | ✅ Done — gate frame sequence (now a fallback) |
| [04-architecture.md](04-architecture.md) | 🔑 **Cinematic scene design. Read this first — explains why 3D was dropped.** |
| [05-phase-3-journey-engine.md](05-phase-3-journey-engine.md) | ✅ Superseded — scroll + scene tracking |
| [06-phase-4-world.md](06-phase-4-world.md) | ✅ Six scenes, parallax, time of day |
| [07-phase-5-characters.md](07-phase-5-characters.md) | ✅ Sprites + dialogue system |
| [08-phase-6-content-nav.md](08-phase-6-content-nav.md) | ⬜ Society map, panels, contact, DOM fallback |
| [09-phase-7-polish.md](09-phase-7-polish.md) | ⬜ Loader, sound, cursor, easter eggs |
| [10-phase-8-perf-deploy.md](10-phase-8-perf-deploy.md) | ⬜ Budgets, a11y, mobile, ship |
| [11-asset-manifest.md](11-asset-manifest.md) | Asset list, specs, budgets, conversion |
| [12-prompts.md](12-prompts.md) | 📋 **All 22 prompts, fully expanded, copy-paste ready** |

## Status

| Phase | State |
| --- | --- |
| 1 — Foundation | ✅ Done |
| 2 — Gate sequence | ✅ Done (repurposed as low-end fallback) |
| 3 — Journey engine | ✅ Cinematic scenes, live at `/` |
| 4 — World building | ✅ Six scenes live → `lib/journey.ts` |
| 5 — Characters & dialogue | ✅ Welcome + 6 conversations live → `lib/dialogue.ts` |
| 6 — Content & navigation | 🔄 Panels live; URLs + screenshots still missing |
| 7 — Polish | ⬜ |
| 8 — Perf, a11y, deploy | ⬜ |

## What exists in code

The journey **is** the site — it lives at `/`. There is no `/world` route and no
`components/sections/`; both were removed once the journey replaced them.

| Path | Purpose |
| --- | --- |
| `app/page.tsx` | The site: nav + gate + journey |
| `components/journey/GateIntro.tsx` | Scroll-scrubbed gate, opens and closes |
| `components/journey/Journey.tsx` | Master timeline, stacked scenes |
| `components/journey/SceneLayer.tsx` | One scene: backdrop, props, character |
| `components/journey/Dialogue.tsx` | Speech bubble + conversation panel |
| `components/journey/ContentPanel.tsx` | Portfolio content, opened by dialogue |
| `components/journey/ChalkBoard.tsx` | Skills, chalked on Bhide's board |
| `components/journey/JourneyNav.tsx` | Dot rail + jump-to-scene |
| `components/ui/SmoothScroll.tsx` | Lenis on the GSAP ticker — **keep** |
| `lib/journey.ts` | Six scenes, entry directions, props, quips |
| `lib/dialogue.ts` | What every resident says |
| `lib/content.ts` | **All résumé content, typed.** URLs + screenshots `TODO` |
| `lib/assetSizes.ts` | Intrinsic dimensions of every cut-out |

`public/images/shop-sign-cutout.webp` is currently unused but kept — it's the
only remaining copy, its source PNG having already been deleted.

## Immediate next actions

1. Generate **C1 Jethalal** and **E2 shop interior** ([11-asset-manifest.md](11-asset-manifest.md)),
   then stop and check the art direction before generating anything else
2. Start Phase 3 — the engine, with placeholder boxes. It does not need final
   assets
3. Send the missing URLs and 4 real project screenshots for `lib/content.ts`
