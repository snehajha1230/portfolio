# 07 — Phase 5: Characters & Dialogue ⬜ PLANNED

_Nothing here is built. This is the phase that makes it a portfolio nobody else has._

## Goal

Meet the residents. Talk to them. They give you the content.

## The cast

| Stop | Character | Personality in one line | Gives you |
| --- | --- | --- | --- |
| Gate | **Watchman** | Sleepy, suspicious of strangers | Entry, asks who you're here to meet |
| Shop | **Jethalal** | Loud, dramatic, immediately your friend | About — while "fixing" a TV |
| Class | **Bhide** | Strict, quizzes you, secretly impressed | Skills |
| Den | **Tapu Sena** | Chaotic, competitive, show-offs | Projects — they demo *their* builds |
| Office | **Popatlal** | Reporter — interviews you about your career | Experience + education |
| Hall | **Everyone** | Warm, celebratory | Contact |

**Write the voices before the code.** A character who sounds generic is worse
than no character. Each one needs a verbal tic and a point of view — the shop
scene should feel like Jethalal talking, not like a paragraph in a speech
bubble.

## Character rendering

Billboarded sprite planes — see [04-architecture.md](04-architecture.md).

**Poses per character: 3.** Idle, talking, reacting. More than that and the
consistency problem compounds; fewer and they feel frozen.

- Transparent WebP, longest edge 1024px, under 150 KB each
- Billboard so they always face the camera
- Idle bob: `sin(t * 1.5) * 0.02` on y, plus a slower `0.005` drift on x
- Pose swaps crossfade over 120ms — hard cuts look like a glitch

## Dialogue system

`components/world/Dialogue.tsx` — **DOM, not 3D.** Text as texture is
unreadable and inaccessible.

```ts
type DialogueNode = {
  id: string;
  speaker: string;
  text: string;
  choices?: { label: string; goTo: string }[];
  reveals?: string;   // content panel id to open
};
```

Behaviour:

- Typewriter reveal, ~28ms/char, **click to skip to full text** — never trap
  someone waiting for text to finish
- Speech bubble anchored to the character's screen position, with a DOM overlay
  panel for longer content
- 2–3 reply choices where it earns it. Branching-lite: choices change the
  reply, then rejoin. Full branching is a content-writing trap for zero payoff
- Character name and a small portrait so it's clear who's speaking
- Fully keyboard operable: `Tab` to choices, `Enter` to pick, `Esc` to close

## Interaction triggers

1. Camera progress enters a stop's range
2. Character animates in, speech bubble appears with a soft chime
3. Click the character **or press `E`** to open the dialogue
4. Dialogue reveals the content panel
5. Scrolling on continues the journey — **never block scroll**

That last point is critical. A visitor who can't leave a conversation will leave
the site instead.

## Collectibles → the membership card

You pick something up at each stop — chai at the shop, a chalk from the class,
Popatlal's press clipping. At the hall they combine into a **Gokuldham Society
Membership Card** carrying name, role, contact and a résumé download.

It gamifies the journey and gives the ending a reason to exist. Show progress
subtly (a small row of icons), and **let people who skipped stops still get the
card** — gating contact behind completion would be user-hostile.

## Accessibility

- Every dialogue readable and operable by keyboard alone
- Speech bubbles announced via `aria-live="polite"`
- Character sprites are decorative (`alt=""`); the dialogue text carries meaning
- Reduced motion: no typewriter, text appears complete
- The DOM fallback presents the same content as ordinary prose

## Definition of done

- [ ] Six characters with 3 poses each, consistent style across all
- [ ] Written voices that sound distinct when read aloud
- [ ] Dialogue system with typewriter, skip, choices, keyboard support
- [ ] Proximity triggers with no scroll blocking
- [ ] Collectibles and membership card working
- [ ] Screen-reader pass on a full conversation
- [ ] Character textures within budget
