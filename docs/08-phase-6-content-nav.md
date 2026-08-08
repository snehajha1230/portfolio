# 08 — Phase 6: Content & Navigation ⬜ PLANNED

_Nothing here is built._

## Goal

Make sure a recruiter can find your work in **15 seconds**, and that the
content itself is worth the journey.

This phase protects the 30% Usability score and the 10% Content score. A
gorgeous world nobody can navigate scores badly.

## 6.1 — The society map (navigation)

Instead of a navbar: a **hand-drawn map of Gokuldham**, opened from a persistent
corner button.

- Six locations pinned; click to fast-travel (camera eases along the curve to
  that progress — do not teleport, animate it in ~1.2s)
- Shows where you currently are
- Keyboard: opens with `M`, arrow keys move between pins, `Enter` travels
- Also a plain list of section links for screen readers

**Plus a persistent "Skip to work" affordance.** Not everyone wants the journey.
Making them walk the whole society to see your projects is the single most
likely reason a visitor bounces.

## 6.2 — Content panels

Each stop's content opens as a DOM panel over the canvas.

Requirements:

- Cream card, ink text — **14.6:1**, the only reliably accessible pairing (see
  [01-design-system.md](01-design-system.md))
- Never render body copy directly over the 3D scene; contrast is uncontrollable
- `Esc` closes, focus trapped while open, focus returns to trigger on close
- Panel content comes from `lib/content.ts` — already populated from the résumé

### Per-stop content

| Stop | Panel |
| --- | --- |
| Gate | Name, role, one-line hook |
| Shop | About — bio, stats row |
| Class | Skills — 6 groups as chalk on the blackboard, plus a hidden accessible list |
| Den | Projects — 4 case studies, real screenshots |
| Office | Experience + education from the society register |
| Hall | Contact form, socials, résumé download |

## 6.3 — Still blocking

From `lib/content.ts`, marked `TODO` — **do not invent these**:

- GitHub, LinkedIn, LeetCode profile URLs
- ELARIA — live + repo
- Hushh Tech — live + repo
- Research Scholar Monitoring — live + repo
- LinkedIn Scam Detonator — repo
- **4 real project screenshots**, 16:9. Never AI-generated — fake project
  imagery misrepresents the work and sinks the Content score

## 6.4 — Contact

Full spec unchanged from the earlier plan:

- Fields: name, email, message. Nothing more
- **Resend** + a Route Handler recommended; Formspree if you want zero backend
- Server-side validation as well as client
- All four states designed: idle, loading, success, error
- Honeypot + timing check, no CAPTCHA
- Success → themed confetti (marigold petals, rangoli fragments), skipped under
  reduced motion

**Privacy:** `lib/content.ts` holds a phone number from the résumé. It is
deliberately **not** rendered on the public site — portfolios get scraped. Email
and the form are enough unless you say otherwise.

## 6.5 — The DOM fallback route

The complete portfolio as an ordinary page. Same content, no canvas.

Triggered by reduced-motion, no WebGL, save-data, or the manual toggle. Because
content already lives in the DOM, this is a layout job — but it must be
**tested as a real deliverable**, not assumed to work.

## Definition of done

- [ ] Society map navigation, keyboard operable
- [ ] "Skip to work" reachable from anywhere
- [ ] All six content panels populated with real content
- [ ] Every URL filled in; no placeholder links
- [ ] Real project screenshots in place
- [ ] Contact form delivering mail, verified end to end
- [ ] DOM fallback complete and tested
- [ ] Someone unfamiliar finds your projects in under 15 seconds
