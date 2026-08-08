# 11 — Asset Manifest (3D Cartoon Rebuild)

_Rewritten 2026-08-08 for the 3D journey concept._

---

## ✅ ALL 22 ASSETS GENERATED AND PROCESSED (2026-08-08)

**3.6 MB total, against a 12 MB budget.** Extras (X1 scooter-404, X2 favicon)
were skipped by choice.

| Folder | Count | Size | Contents |
| --- | --- | --- | --- |
| `public/images/characters/` | 16 | 1.3 MB | 5 characters × 3 poses + crowd, transparent |
| `public/images/env/` | 6 | 1.1 MB | gate, shop, classroom, den, courtyard, hall |
| `public/images/props/` | 10 | 1.3 MB | plant, scooter, crate, chair, laundry, garland, cricket, fan, boxes, stool |

Character files: `jethalal-{idle,talking,shocked}`, `bhide-{idle,pointing,impressed}`,
`watchman-{sleeping,saluting,waving}`, `tapusena-{lineup,pointing,cheering}`,
`popatlal-{writing,asking,shrug}`, `crowd`.

### Processing notes — read before touching the pipeline again

The cutout script went through three algorithms before one worked. Don't
"improve" it back into a failed one:

- **Neighbour-relative flood fill** — walks straight through the smooth shading
  inside a 3D-rendered character and hollows the figure out. Verified failure.
- **Connectivity-limited flood fill** — keeps the backdrop's corner vignette
  (outside tolerance) and drops the subject. Verified failure.
- **Per-pixel distance from the sampled backdrop colour, ramped between 26 and
  62 for antialiased edges** — this is what works, and what shipped.

Two more traps that cost real time:

- **`sharp.trim()` destroyed outputs.** It crops from RGB similarity to the
  corner pixel, and transparent pixels here still carry the backdrop colour
  under zero alpha. It cropped the cricket bat to 150×1. **Bounding boxes are
  computed from the mask instead.**
- **Pose sheets are split at detected empty columns, not at thirds.** Bhide's
  pointing stick and Tapu Sena's pointing arm both cross pane boundaries and
  get amputated by a naive split.
- **Tapu Sena's sheet needed tolerance 44/88** — its backdrop is a gradient, so
  the default left a grey slab behind each group and hid the gaps.

### Still outstanding

- **4 real project screenshots** (16:9) — never AI-generated
- Extras X1/X2 if wanted later
- The white plastic chair has a soft edge halo (white object on white backdrop
  is the one case per-pixel keying can't fully solve). Regenerate it on a grey
  backdrop if it bothers you in-scene.

---

## ⚠️ Art direction changed — existing assets are now the odd ones out

The world is **3D cartoon** (Pixar-ish stylised render). The two assets already
built are photoreal:

| Asset | Status |
| --- | --- |
| `frames/gate/*.webp` (60 frames) | Photoreal. **Needs regenerating** in 3D cartoon style, or keep as the low-end fallback only |
| `images/shop-interior.webp` | Photoreal. **Needs regenerating** |
| `images/shop-sign-cutout.webp` | Photoreal-ish but neutral — probably survives with a grade |

Not wasted: the gate frame sequence is a **perfect low-end/reduced-motion
fallback** for stop 1. Keep it, just don't use it as the primary.

---

## Style lock — the single most important thing here

**Character consistency is the biggest risk in this project.** A Jethalal who
looks like a different person in each pose will look worse than no character.

Three rules:

1. **Generate one character first**, pick the best result, and use it as an
   **image reference** for every subsequent generation.
2. **Pose sheets, not separate images.** Ask for all 3 poses in one image, then
   cut them apart. Same generation = same face, guaranteed.
3. **Never change the style prefix.** Copy-paste it exactly, every time.

### Style prefix — prepend to EVERY character prompt

```
3D cartoon character render, Pixar-style stylised proportions, soft rounded
shapes, warm friendly lighting, smooth subsurface skin shading, slightly
exaggerated features, clean simple background, full body, standing straight on,
neutral studio lighting, high detail, no text, no watermark
```

### Style prefix — prepend to EVERY environment prompt

```
3D cartoon environment render, Pixar-style stylised architecture, soft rounded
shapes, warm mustard yellow / terracotta orange / sky blue / cream colour
palette, soft global illumination, gentle ambient occlusion, clean readable
shapes, slightly miniature diorama feel, no text, no signage, no lettering,
no watermark, no people
```

---

## Characters — 6 sheets

Each prompt produces **one image containing 3 poses**. Generate at the widest
ratio your tool allows (16:9 or wider).

### C1 — Jethalal (shop) — **generate this one first**

This is your style anchor. Get it right, then reference it for everything else.

```
[CHARACTER PREFIX], a middle-aged Indian shopkeeper man, slightly round build,
balding with hair on the sides, thick moustache, wearing a bright printed shirt
and dark trousers, warm expressive face. Show the SAME character in three full
body poses side by side in one image: (1) standing relaxed arms at sides,
(2) talking with both hands raised in animated gesture, (3) surprised with wide
eyes and hands on head. Identical character design, identical outfit, identical
proportions in all three poses.
```

### C2 — Bhide (tuition class)

```
[CHARACTER PREFIX], a thin middle-aged Indian schoolteacher man, wearing thick
black-framed glasses, a plain half-sleeve shirt tucked into trousers, neat side
parted hair, a small moustache, stern serious expression, holding a wooden
stick. Show the SAME character in three full body poses side by side in one
image: (1) standing strict with arms crossed, (2) pointing at a blackboard while
explaining, (3) reluctantly impressed with a small smile. Identical character
design, identical outfit in all three poses.
```

### C3 — Watchman (gate)

```
[CHARACTER PREFIX], an elderly Indian security guard man, thin build, white
moustache, wearing a simple khaki uniform and cap, holding a wooden lathi stick.
Show the SAME character in three full body poses side by side in one image:
(1) sitting sleepy on a stool, (2) standing alert and saluting, (3) waving
welcome with one arm. Identical character design, identical uniform in all
three poses.
```

### C4 — Tapu Sena (projects) — group

```
[CHARACTER PREFIX], a group of four Indian children aged around twelve,
different heights and builds, casual colourful t-shirts and shorts, mischievous
energetic expressions. Show the SAME four children in three group poses side by
side in one image: (1) standing together in a line, (2) all excitedly pointing
at something off-frame, (3) celebrating with arms up. Identical character
designs and outfits in all three poses.
```

### C5 — Popatlal (society office)

```
[CHARACTER PREFIX], a thin middle-aged Indian newspaper reporter man, wearing a
simple shirt and trousers, carrying a notebook and pen, slightly sad hopeful
expression, neat hair. Show the SAME character in three full body poses side by
side in one image: (1) standing writing in his notebook, (2) holding up the
notebook asking a question, (3) shrugging with palms up. Identical character
design, identical outfit in all three poses.
```

### C6 — Society crowd (community hall)

```
[ENVIRONMENT PREFIX is wrong here — use CHARACTER PREFIX], a warm crowd of eight
diverse Indian neighbours of different ages standing together in a friendly
group, colourful everyday Indian clothing, smiling welcoming expressions, some
waving. Single wide group shot, full body, isolated on a clean plain background.
```

**Output spec for all characters:** transparent background (cut the plain
background out), WebP, longest edge 1024px, **under 150 KB each**, saved as
`public/images/characters/<name>-<pose>.webp`.

---

## Environments — 6 dioramas

Per stop: **1 wide background** + **2–3 transparent foreground props**. Don't
try to make the AI output separated layers — it won't. Generate the backdrop
whole, then generate props separately on plain backgrounds and cut them.

### E1 — Society gate + courtyard beyond

```
[ENVIRONMENT PREFIX], the entrance of a colourful Indian residential society,
ornamental black metal gate standing open, white compound walls, colourful
three storey apartment buildings with balconies behind, potted plants, a rangoli
pattern on the courtyard floor, early morning light, wide straight-on view
```

### E2 — Electronics shop interior

```
[ENVIRONMENT PREFIX], interior of a small cluttered neighbourhood electronics
shop, wooden shelves crowded with televisions, radios and boxes, a curved
wooden counter in the foreground, ceiling fan, warm interior lighting, wide
straight-on view with the right side of the frame kept simple and empty
```

### E3 — Tuition classroom

```
[ENVIRONMENT PREFIX], a small simple Indian home tuition classroom, a large dark
green blackboard on a cream wall with a wooden chalk tray, a few small wooden
desks and benches, a window with afternoon light, completely blank blackboard
with no writing, wide straight-on view
```

### E4 — Kids' den

```
[ENVIRONMENT PREFIX], a hidden corner den behind a residential building where
children gather, old wooden crates and a bench, a cricket bat and ball, string
lights overhead, a hand painted wall, potted plants, late afternoon golden
light, low camera angle as if seen from a child's height
```

### E5 — Society courtyard from above

**This is the payoff shot.** Spend extra generations here.

```
[ENVIRONMENT PREFIX], aerial three-quarter view looking down at the courtyard of
a colourful Indian residential society, buildings arranged around an open
central courtyard, rangoli in the centre, parked scooters, potted plants,
laundry lines on balconies, small garden, dusk light with long shadows,
miniature diorama feel
```

### E6 — Community hall at night

```
[ENVIRONMENT PREFIX], interior of a modest Indian society community hall at
night, rows of white plastic chairs facing a small stage, warm string lights and
marigold garlands strung along the walls, ceiling fans, cream walls, warm lamp
lighting against deep blue night tones, wide straight-on view
```

### Foreground props (transparent, ~3 per stop)

Generate each on a plain white background, then cut out:

- Potted plant · parked scooter · wooden crate · plastic chair
- Hanging laundry line · marigold garland · cricket bat
- Table fan · stack of cardboard boxes · wooden stool

```
[ENVIRONMENT PREFIX], a single <object>, isolated on a plain flat white
background, three quarter view, no other objects
```

**Output spec:** backgrounds WebP quality 80, longest edge **2048px max**. Props
transparent WebP quality 85. See the texture budget in
[10-phase-8-perf-deploy.md](10-phase-8-perf-deploy.md) — **12 MB decoded total**
across everything. Budget roughly 1.5 MB per stop.

---

## Not AI-generated

| Asset | Why |
| --- | --- |
| **4 project screenshots** (16:9) | Must be real screenshots of real work |
| Favicon | Simple graphic — design it |
| OG image | Composite in code via `next/og` |
| Paper grain | Inline SVG `feTurbulence` |
| Sound | Freesound.org / Pixabay, CC-licensed |

---

## Conversion

ffmpeg is **not installed**. Use `sharp` (already a devDependency):

```js
// background
await sharp(src).resize(2048, null, { withoutEnlargement: true })
  .webp({ quality: 80 }).toFile(out);
// transparent character or prop
await sharp(src).resize(1024, null, { withoutEnlargement: true })
  .webp({ quality: 85, alphaQuality: 100 }).toFile(out);
```

Send raw output and it'll be converted and cut out — the same feathered
luminance/chroma mask used for the signboard works on any plain background.

---

## Generation order

1. **C1 Jethalal** — the style anchor. Nothing else until this is right
2. **E2 shop interior** — pairs with C1, proves character-in-environment works
3. C2, C3, C5 characters (referencing C1's style)
4. E1, E3, E4, E6 environments
5. **E5 aerial courtyard** — the hero shot, worth extra attempts
6. C4 kids, C6 crowd
7. Foreground props

**Stop after step 2 and check.** If Jethalal standing in the shop looks right,
the whole art direction works. If it doesn't, better to find out after two
assets than after thirty.
