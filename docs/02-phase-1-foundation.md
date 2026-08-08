# 02 — Phase 1: Foundation ✅ DONE

_Completed and verified 2026-08-07_

## Goal

Scaffold the Next.js app, install the animation stack, and establish the theme
tokens and fonts everything else builds on.

## Verified current state

### Dependencies installed

`framer-motion@^13.0.0`, `gsap@^3.15.0` (runtime);
`sharp@^0.35.3` (dev, local image conversion only).

### Folder structure

```
app/
  favicon.ico
  globals.css
  layout.tsx
  page.tsx
components/
  sections/   Hero, About, Skills, Projects, Contact
  ui/         ScrollFrameSequence, SmoothScroll
lib/          (empty)
public/
  frames/gate/
  images/     (empty)
docs/
```

`lib/` and `public/images/` are empty and therefore untracked by git. Add a
`.gitkeep` if that matters before real files land.

### Theme tokens — `app/globals.css`

Tailwind v4 CSS-first. **No `tailwind.config.ts` exists and none should be
created.**

```css
:root {
  --gokul-mustard: #E8A93A;
  --gokul-terracotta: #C65D2E;
  --gokul-skyblue: #3E7CB1;
  --gokul-cream: #FDF6E9;
  --gokul-ink: #2B2118;
  --background: #FDF6E9;
  --foreground: #2B2118;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-gokul-mustard: var(--gokul-mustard);
  /* …terracotta, skyblue, cream, ink… */
  --font-display: var(--font-display);
  --font-body: var(--font-body);
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-body), Arial, Helvetica, sans-serif;
}
```

Note the deliberate split: raw hex values use `--gokul-*` names in `:root`, and
`@theme inline` maps them to `--color-gokul-*`. Same-name self-reference was
avoided here so the colour mapping is unambiguous.

The dark-mode `prefers-color-scheme` block was **removed on purpose**. The theme
is a warm daylight world; it must not auto-invert.

### Fonts — `app/layout.tsx`

`Baloo_2` → `--font-display` (weights 500–800), `Inter` → `--font-body`, both
via `next/font/google`. Both variable classNames plus `antialiased` are applied
to `<body>`.

**The font variables are self-referential** (`--font-display: var(--font-display)`)
because `next/font` and the Tailwind theme key share a name. **This works and is
not a bug** — confirmed in the compiled CSS output:

```css
.font-display { font-family: var(--font-display); }
/* resolves against --font-display: "Baloo 2", "Baloo 2 Fallback" set on <body> */
```

The only limitation: `var(--font-display)` resolves to nothing if used on
`<html>` itself, since `next/font` sets it on `<body>`. Everything renders
inside `<body>`, so this never comes up. Rename to `--font-baloo` / `--font-inter`
only if you want the extra clarity; there is no functional reason to.

### Sections

Five components in `components/sections/`, stacked in order inside `<main>` in
`app/page.tsx`. As of Phase 2, `Hero.tsx` is fully built; the other four are
still full-viewport coloured placeholders with a heading.

## Definition of done — all met

- [x] `npx tsc --noEmit` exits clean
- [x] `npm run lint` exits clean
- [x] `npm run dev` serves `GET / 200`
- [x] `.bg-gokul-*` utilities present in compiled CSS
- [x] `.font-display` utility present and resolving to Baloo 2
- [x] All five sections render in order

## Gotchas found during this phase

- **Function props can't cross the server→client boundary.** Directly shaped the
  `ScrollFrameSequence` API in Phase 2 — it takes a template string, not a
  builder function.
- **A stale Next dev lock** can report "Another next dev server is already
  running" naming a dead PID. Just restart.
- **A `cz-shortcut-listen` hydration warning** in dev comes from a browser
  extension, not from this code.
