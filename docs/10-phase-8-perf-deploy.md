# 10 — Phase 8: Performance, Accessibility, Deploy ⬜ PLANNED

_Nothing here is built._

⚠️ **This phase got significantly harder when the project became 3D.** Three.js
plus six texture sets is a genuinely heavy payload. Do not treat this as a
formality at the end.

## Budgets

Measured on a **mid-tier Android over 4G**, not your laptop:

| Metric | Target |
| --- | --- |
| LCP | < 2.5s |
| CLS | < 0.1 |
| INP | < 200ms |
| JS (gzipped) | < 400 KB — three.js alone is ~150–200 KB |
| Initial textures | < 3 MB (stops 1–2 only) |
| Total textures decoded | < 12 MB |
| Desktop framerate | 60fps |
| Mid-tier mobile | 30fps+, or fallback engaged |
| Lighthouse Performance | ≥ 85 (3D sites rarely hit 90+) |
| Lighthouse Accessibility | **100 — no excuses** |

## Texture strategy

The main lever. In priority order:

1. **Stream by segment.** Load stops 1–2 upfront; prefetch stop N+1 as the
   camera approaches. Never ship all six at once
2. **WebP everywhere**, longest edge capped at 2048px. Test AVIF — often 20–30%
   smaller again
3. **Halve resolution on mobile** — a separate 1024px set
4. **Dispose textures** for stops far behind the camera on low-memory devices.
   `texture.dispose()` is not optional on mobile Safari
5. **KTX2 / basis compression** if memory is still a problem — significant work,
   only if measurements demand it

## Mobile

A scroll-driven 3D world on a mid-range phone is the hardest problem in this
project. Decision tree:

```
WebGL2 + deviceMemory >= 4  →  full 3D, half-res textures
WebGL2 + deviceMemory <  4  →  3D with stops streamed one at a time, fog heavier
no WebGL / saveData / RM    →  DOM fallback
```

- Test on a real budget Android, not just Chrome devtools throttling
- Verify Lenis doesn't fight native momentum; disable under `(pointer: coarse)`
  if it feels wrong — native scroll beats bad smooth scroll
- Use `100dvh`, not `100vh`
- Tap targets 44×44px minimum

## Accessibility audit

- [ ] axe DevTools clean
- [ ] Full keyboard pass — map, dialogue, panels, form; no traps
- [ ] Screen-reader pass (NVDA/VoiceOver) on the DOM fallback **and** the 3D route
- [ ] `prefers-reduced-motion` serves the fallback, verified
- [ ] 200% zoom without content loss
- [ ] Visible focus indicator at 3:1 everywhere
- [ ] Works with JS disabled — at minimum, content readable
- [ ] Contrast audit against [01-design-system.md](01-design-system.md)

## SEO

3D canvas content is invisible to crawlers — **the DOM fallback is also your
SEO story.** Render real content server-side.

- [ ] Per-page metadata; current title is a placeholder
- [ ] OG image 1200×630
- [ ] **Replace the default Next.js favicon** — still unchanged
- [ ] `robots.txt`, `sitemap.xml`, `Person` JSON-LD

## Deploy

- [ ] `npm run build` — **has never been run on this project.** Turbopack dev
      and the production build differ; a clean dev server proves nothing
- [ ] Push to GitHub (the 54 MB of source PNGs are already deleted ✓)
- [ ] Env vars set (`RESEND_API_KEY`)
- [ ] Custom domain + HTTPS
- [ ] Lighthouse against production, not localhost
- [ ] Real iOS Safari and Android Chrome testing
- [ ] Analytics

## Awwwards submission

- [ ] Custom domain, no `.vercel.app`
- [ ] Cross-browser: Chrome, Safari, Firefox, Edge
- [ ] Submission screenshots + concept write-up
- [ ] Consider Awwwards, CSSDA and FWA together
- [ ] Watch three people who've never seen it try to find your work and contact
      you. If they hesitate, fix it before submitting — a jury will hesitate too
