# 01 — Design System

_Last verified: 2026-08-07_

## What Awwwards actually scores

Submissions are judged on four weighted criteria:

| Criterion | Weight | What it means here |
| --- | --- | --- |
| Design | 40% | Art direction, typography, layout, consistency |
| Usability | 30% | Navigation, responsiveness, **accessibility**, clarity |
| Creativity | 20% | Originality of concept and interaction |
| Content | 10% | Quality of the work shown, copy, imagery |

A Site of the Day generally needs **~6.5+ overall**. The trap for a themed site
like this one is scoring high on Creativity and then losing it all on
Usability — unreadable text on a busy background, no keyboard access, a 12 MB
hero, or a mobile experience that's an afterthought. **Usability is worth more
than Creativity.** Budget effort accordingly.

Non-negotiables that protect the Usability score:

- Every interaction reachable by keyboard, with a visible focus ring.
- `prefers-reduced-motion` honoured everywhere.
- Text contrast meets WCAG AA (see measurements below).
- Real mobile design, not a squeezed desktop.
- LCP under 2.5s on a mid-tier phone.
- Nothing autoplays with sound.

## Palette

Defined in `app/globals.css` as `--gokul-*` in `:root`, mapped to
`--color-gokul-*` inside `@theme inline`.

| Token | Hex | Tailwind | Role |
| --- | --- | --- | --- |
| `--gokul-mustard` | `#E8A93A` | `bg-gokul-mustard` | Primary warm surface, society walls |
| `--gokul-terracotta` | `#C65D2E` | `bg-gokul-terracotta` | Accent, CTAs, emphasis |
| `--gokul-skyblue` | `#3E7CB1` | `bg-gokul-skyblue` | Secondary surface, sky, cool relief |
| `--gokul-cream` | `#FDF6E9` | `bg-gokul-cream` | Page background, light text on dark |
| `--gokul-ink` | `#2B2118` | `bg-gokul-ink` | All body text, dark surfaces |

`--background` = cream, `--foreground` = ink. No dark mode — the theme is a
warm daylight world and should not auto-invert.

### Measured contrast — use this table, don't guess

Computed WCAG 2.1 ratios. **AA needs 4.5:1 for normal text, 3:1 for large text**
(≥24px, or ≥18.66px bold) and for UI component boundaries.

| Foreground | Background | Ratio | Verdict |
| --- | --- | --- | --- |
| Ink `#2B2118` | Cream `#FDF6E9` | **14.6:1** | ✅ Excellent — the default pairing |
| Cream `#FDF6E9` | Ink `#2B2118` | **14.6:1** | ✅ Excellent |
| Ink `#2B2118` | Mustard `#E8A93A` | **7.6:1** | ✅ Passes everywhere |
| Cream `#FDF6E9` | Skyblue `#3E7CB1` | **4.1:1** | ⚠️ **Large text only** |
| Cream `#FDF6E9` | Terracotta `#C65D2E` | **3.9:1** | ⚠️ **Large text only** |
| Ink `#2B2118` | Skyblue `#3E7CB1` | **3.5:1** | ⚠️ **Large text only** |
| Ink `#2B2118` | Terracotta `#C65D2E` | **2.5:1** | ❌ **Never use** |

**Consequences — these are rules, not suggestions:**

1. **Body copy never sits on terracotta or skyblue.** Both fail AA at normal
   size in every text colour. Put paragraphs on cream, ink, or mustard.
2. The current `About.tsx` and `Skills.tsx` placeholders use cream on
   terracotta/skyblue at `text-4xl` — legal *only* because the text is large.
   The moment real paragraph copy lands there, it breaks.
3. **Fix options** when you need readable text on those surfaces:
   - Darken terracotta to ~`#A84A22` (pushes cream to ≈5.4:1), or
   - Put the copy in a cream card on the coloured background, or
   - Use the colour as an accent band rather than a text bed.
4. Terracotta as a **CTA background with cream label** is fine if the label is
   ≥18.66px bold — which buttons should be anyway.

Re-measure any new colour before shipping it.

## Typography

| Role | Family | Variable | Tailwind | Weights |
| --- | --- | --- | --- | --- |
| Display | **Baloo 2** | `--font-display` | `font-display` | 500, 600, 700, 800 |
| Body | **Inter** | `--font-body` | `font-body` | variable |

Baloo 2 is the right call — rounded, warm, and it has real Devanagari support if
you ever set a Hindi line. Inter keeps long-form copy neutral and legible.

**Rule: Baloo 2 for headings, signage, and numerals. Inter for anything longer
than a sentence.** Baloo 2 at paragraph length gets tiring.

### Scale

Fluid, no media queries. Add to `@theme inline` when you build Phase 3:

```css
--text-display: clamp(2.75rem, 1.5rem + 6vw, 7rem);   /* hero, section titles */
--text-h1:      clamp(2rem, 1.2rem + 3.5vw, 3.5rem);
--text-h2:      clamp(1.5rem, 1.1rem + 1.8vw, 2.25rem);
--text-lead:    clamp(1.125rem, 1rem + 0.5vw, 1.375rem);
--text-body:    1rem;
--text-small:   0.875rem;
```

Long-form copy: `max-width: 65ch`, `line-height: 1.6`. Display type:
`line-height: 0.95`, `letter-spacing: -0.02em`.

## Motion language

One consistent physical idea: **things in Gokuldham have weight and swing.**
Signboards swing, gates arc, papers flutter, chalk scrapes. Nothing should
teleport or use a linear ease.

### Tokens

```
duration-quick    150ms   hover, focus, button press
duration-base     350ms   card reveals, small transitions
duration-slow     700ms   section entrances
duration-scene    1200ms  page/scene transitions

ease-out-soft     cubic-bezier(0.22, 1, 0.36, 1)     default for entrances
ease-swing        cubic-bezier(0.34, 1.56, 0.64, 1)  overshoot — signboards, pops
ease-in-out-warm  cubic-bezier(0.65, 0, 0.35, 1)     scene transitions
scrub             GSAP scrub: 0.5                     all scroll-linked motion
```

Stagger for grids/lists: **60–80ms**. More than ~100ms feels sluggish.

### Rules

- Scroll-linked → **GSAP ScrollTrigger**. State-linked → **Framer Motion**.
  Never both on one property.
- Entrances travel **16–32px**, no further. Big travel reads as cheap.
- Everything animated must be disabled or reduced under
  `prefers-reduced-motion: reduce`.
- Animate `transform` and `opacity` only. No animated `width`, `top`, or
  `box-shadow` on scroll.

## Layout

- Max content width `1280px`; wide/bleed sections may exceed it.
- Section padding: `clamp(4rem, 10vh, 8rem)` block, `clamp(1.25rem, 5vw, 4rem)` inline.
- 12-column grid on desktop, 4 on mobile, `1.5rem` gutter.
- **Breakpoints:** Tailwind defaults — `sm 640`, `md 768`, `lg 1024`, `xl 1280`.
- Mobile-first. Write the small layout, then enhance.

## Texture and finish

The single biggest lever for making this feel hand-made rather than generic:

- **Paper grain** — subtle SVG `feTurbulence` noise overlay at 3–5% opacity
  across the page. Cheap, and it kills the flat-vector look instantly.
- **Hand-drawn edges** — SVG borders with slight wobble instead of `border: 1px`.
- **Painted signage** — section titles as if painted on a wall, with faint
  brush texture and imperfect baseline.
- **Warm shadows** — never neutral grey. Use
  `rgba(43, 33, 24, 0.18)` (ink-tinted) so shadows sit in the same world.
- **Rounded, chunky forms** — matches Baloo 2's personality.

## Accessibility checklist

Run before calling any phase done:

- [ ] Keyboard-navigable end to end; visible focus ring in a colour that passes 3:1
- [ ] All images have meaningful `alt`, decorative ones `alt=""`
- [ ] Canvas frame sequences have a text or static-image fallback
- [ ] `prefers-reduced-motion` path tested
- [ ] Heading order is sequential — one `<h1>`, no skipped levels
- [ ] Form inputs have real `<label>`s, errors announced via `aria-live`
- [ ] Colour is never the only signal
- [ ] Zoom to 200% without loss of content
