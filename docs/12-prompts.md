# 12 — Generation Prompts (copy-paste ready)

_Written 2026-08-08. Every prompt below is fully expanded — no placeholders to
fill in. Copy the whole block._

**22 assets total:** 6 characters · 6 environments · 10 props.

---

## Before you start — read this, it saves hours

### 1. Generation order is not optional

Do **C1 → E2 → then stop and check**. If Jethalal standing in the shop looks
right, the whole art direction works. If it doesn't, you've wasted two
generations instead of thirty.

### 2. Character consistency is the whole ballgame

A Jethalal whose face changes between poses looks worse than no Jethalal at all.
Two techniques, use both:

- **Pose sheets.** Every character prompt asks for all 3 poses **in one image**.
  Same generation = same face, guaranteed. Cut them apart afterwards.
- **Reference the anchor.** After C1 succeeds, attach that image as a style
  reference for every other character.

### 3. Tool-specific notes

| Tool | How to lock the character |
| --- | --- |
| **Midjourney** | `--cref <url> --cw 100` for character ref, `--sref` for style. Add `--ar 16:9 --style raw` |
| **ChatGPT / DALL·E** | Attach the anchor image, say _"same art style as this image"_. Regenerate in the **same chat** — it holds style better |
| **Gemini / Nano Banana** | Attach reference, say _"keep the exact same character design"_. Strongest at edits |
| **Leonardo / Flux** | Use Image Guidance → Style Reference at ~0.5 strength |

### 4. Always keep these words in

`no text, no lettering, no signage, no watermark` — generators produce gibberish
pseudo-text that instantly reads as AI-made. All real text gets set in Baloo 2 in
the DOM, which is also accessible and translatable.

### 5. Send me the raw files

Don't compress or cut anything out yourself. Drop raw output into
`public/images/` and I'll handle WebP conversion, background removal and pose
splitting — the same feathered mask used on the signboard works on any plain
background.

---

# PART 1 — CHARACTERS (6)

All at **16:9 or wider**. Each produces one image with 3 poses side by side.

---

## C1 — Jethalal 🔴 GENERATE FIRST (style anchor)

```
3D cartoon character render, Pixar-style stylised proportions, soft rounded shapes, warm friendly lighting, smooth subsurface skin shading, slightly exaggerated features, full body, plain flat light grey background, high detail, sharp focus, no text, no watermark, no logos.

A middle-aged Indian shopkeeper man, slightly round belly, balding on top with black hair on the sides, thick black moustache, wearing a bright printed short-sleeve shirt and dark trousers, warm expressive friendly face, sandals.

Show the SAME character in three full body poses side by side in one single image:
(1) standing relaxed, arms at his sides, gentle smile
(2) talking animatedly with both hands raised in a dramatic gesture, mouth open
(3) shocked, eyes wide, both hands on top of his head

Identical character design, identical outfit, identical proportions and identical face in all three poses. Even lighting across all three.
```

**Save as:** `jethalal-sheet.png` → becomes `jethalal-idle / -talking / -shocked`

---

## C2 — Bhide (tuition teacher)

```
3D cartoon character render, Pixar-style stylised proportions, soft rounded shapes, warm friendly lighting, smooth subsurface skin shading, slightly exaggerated features, full body, plain flat light grey background, high detail, sharp focus, no text, no watermark, no logos.

A thin middle-aged Indian schoolteacher man, lean build, thick black-framed glasses, neat side-parted hair, a small thin moustache, wearing a plain light half-sleeve shirt tucked into dark trousers, holding a thin wooden stick, stern serious expression.

Show the SAME character in three full body poses side by side in one single image:
(1) standing strict with arms crossed, frowning
(2) pointing forward with the wooden stick as if explaining at a blackboard
(3) reluctantly impressed, small proud smile, one hand adjusting his glasses

Identical character design, identical outfit, identical proportions and identical face in all three poses. Even lighting across all three.
```

**Save as:** `bhide-sheet.png`

---

## C3 — Watchman (society gate)

```
3D cartoon character render, Pixar-style stylised proportions, soft rounded shapes, warm friendly lighting, smooth subsurface skin shading, slightly exaggerated features, full body, plain flat light grey background, high detail, sharp focus, no text, no watermark, no logos.

An elderly Indian security guard man, thin wiry build, thick white moustache, wrinkled kind face, wearing a simple plain khaki uniform shirt and trousers with a matching cap, holding a long wooden lathi stick.

Show the SAME character in three full body poses side by side in one single image:
(1) sitting sleepy on a small wooden stool, head drooping, eyes half closed
(2) standing alert and saluting smartly
(3) waving welcome with one arm raised, warm smile

Identical character design, identical uniform, identical proportions and identical face in all three poses. Even lighting across all three.
```

**Save as:** `watchman-sheet.png`

---

## C4 — Tapu Sena (the gang) — group of 4

```
3D cartoon character render, Pixar-style stylised proportions, soft rounded shapes, warm friendly lighting, smooth subsurface skin shading, slightly exaggerated features, full body, plain flat light grey background, high detail, sharp focus, no text, no watermark, no logos.

A group of four Indian children around twelve years old, clearly different from each other: one tall and confident, one short and chubby, one skinny with spiky hair, one with round glasses. Casual colourful t-shirts and shorts, sneakers, mischievous energetic expressions.

Show the SAME four children in three group poses side by side in one single image:
(1) all four standing together in a line, arms around each other
(2) all four excitedly pointing at something off to the side, mouths open
(3) all four celebrating with arms thrown up in the air

Identical character designs, identical outfits and identical faces for each child across all three poses. Even lighting across all three.
```

**Save as:** `tapusena-sheet.png`

---

## C5 — Popatlal (reporter)

```
3D cartoon character render, Pixar-style stylised proportions, soft rounded shapes, warm friendly lighting, smooth subsurface skin shading, slightly exaggerated features, full body, plain flat light grey background, high detail, sharp focus, no text, no watermark, no logos.

A thin middle-aged Indian newspaper reporter man, lean build, neat combed hair, clean shaven, slightly sad but hopeful expression, wearing a plain formal shirt and trousers, carrying a small blank notebook and a pen.

Show the SAME character in three full body poses side by side in one single image:
(1) standing writing in his notebook, head down
(2) holding the notebook up and pointing his pen forward as if asking a question
(3) shrugging with both palms turned up, resigned expression

Identical character design, identical outfit, identical proportions and identical face in all three poses. Even lighting across all three. The notebook must be completely blank with no writing.
```

**Save as:** `popatlal-sheet.png`

---

## C6 — Society crowd (community hall)

Single group shot, no pose sheet needed.

```
3D cartoon character render, Pixar-style stylised proportions, soft rounded shapes, warm friendly lighting, smooth subsurface skin shading, slightly exaggerated features, full body, plain flat light grey background, high detail, sharp focus, no text, no watermark, no logos.

A warm crowd of eight diverse Indian neighbours of different ages standing together in a friendly welcoming group — a few middle-aged men and women, an elderly man, a young woman, two children at the front. Colourful everyday Indian clothing, sarees, kurtas and shirts. All smiling, some waving, a celebratory welcoming mood.

Single wide group shot, everyone full body, standing straight on, arranged in a natural cluster with the shorter people at the front.
```

**Save as:** `crowd.png`

---

# PART 2 — ENVIRONMENTS (6)

All at **16:9**, generated as wide backdrops. Keep them **empty of people** —
characters are composited in separately as sprites.

---

## E1 — Society gate (stop 1)

```
3D cartoon environment render, Pixar-style stylised architecture, soft rounded shapes, warm mustard yellow and terracotta orange and sky blue and cream colour palette, soft global illumination, gentle ambient occlusion, clean readable shapes, miniature diorama feel, high detail, no text, no signage, no lettering, no watermark, no people.

The entrance of a colourful Indian residential society. An ornamental black metal gate standing wide open in the centre, white painted compound walls on both sides with square pillars, colourful three-storey apartment buildings with balconies visible behind, potted plants along the wall, a colourful rangoli pattern on the courtyard floor beyond the gate, a few small trees.

Soft cool early morning light, wide straight-on symmetrical view, camera at standing eye level.
```

---

## E2 — Electronics shop interior (stop 2) 🔴 GENERATE SECOND

```
3D cartoon environment render, Pixar-style stylised architecture, soft rounded shapes, warm mustard yellow and terracotta orange and sky blue and cream colour palette, soft global illumination, gentle ambient occlusion, clean readable shapes, miniature diorama feel, high detail, no text, no signage, no lettering, no watermark, no people.

Interior of a small cluttered neighbourhood electronics shop. Wooden shelves along the walls crowded with old boxy televisions, radios, table fans and stacked cardboard boxes, a curved polished wooden counter across the foreground, a ceiling fan hanging overhead, a small shrine niche on the left wall with a marigold garland, a glass door on the far left showing green trees outside.

Warm interior tungsten lighting mixed with daylight from the door. Wide straight-on view, camera at standing eye level, with the right third of the frame kept simple and mostly empty wall.
```

---

## E3 — Bhide's tuition classroom (stop 3)

```
3D cartoon environment render, Pixar-style stylised architecture, soft rounded shapes, warm mustard yellow and terracotta orange and sky blue and cream colour palette, soft global illumination, gentle ambient occlusion, clean readable shapes, miniature diorama feel, high detail, no text, no signage, no lettering, no watermark, no people.

A small simple Indian home tuition classroom. A large dark green blackboard mounted on a cream plastered wall with a wooden frame and a wooden chalk tray holding chalk pieces and a felt duster. Three small wooden desks with benches facing the board, a window on the right with bright afternoon light coming through, a simple tube light on the ceiling, a wooden chair beside the board.

The blackboard is completely blank with absolutely no writing or marks. Bright afternoon light, wide straight-on view facing the blackboard, camera at standing eye level.
```

---

## E4 — Tapu Sena's den (stop 4)

```
3D cartoon environment render, Pixar-style stylised architecture, soft rounded shapes, warm mustard yellow and terracotta orange and sky blue and cream colour palette, soft global illumination, gentle ambient occlusion, clean readable shapes, miniature diorama feel, high detail, no text, no signage, no lettering, no watermark, no people.

A hidden children's den in a corner behind a residential building. Stacked old wooden crates used as seats and tables, a worn wooden bench, a cricket bat and ball leaning in the corner, string fairy lights strung overhead between the walls, a colourfully hand-painted plain wall with no text, potted plants, an old bicycle wheel leaning against the wall.

Warm golden late afternoon light with long shadows. Wide view from a LOW camera angle, as if seen from a child's eye height looking slightly upward.
```

---

## E5 — Society courtyard from above (stop 5) 🌟 HERO SHOT

**This is the frame people will screenshot.** Generate this one 4–5 times and
pick the best.

```
3D cartoon environment render, Pixar-style stylised architecture, soft rounded shapes, warm mustard yellow and terracotta orange and sky blue and cream colour palette, soft global illumination, gentle ambient occlusion, clean readable shapes, miniature diorama feel, high detail, no text, no signage, no lettering, no watermark, no people.

An aerial three-quarter view looking down at the courtyard of a colourful Indian residential society. Four colourful three-storey apartment buildings in mustard yellow, terracotta, pink and sky blue arranged around an open central courtyard. A large colourful rangoli in the centre of the courtyard, a few parked scooters, potted plants everywhere, laundry hanging on balcony lines, a small garden with a tree in one corner, a water tank on one rooftop, the society gate visible at the bottom edge.

Warm dusk light with long golden shadows across the courtyard. Elevated drone-style camera angle looking down at roughly 45 degrees. Strong miniature diorama / architectural model feel.
```

---

## E6 — Community hall at night (stop 6)

```
3D cartoon environment render, Pixar-style stylised architecture, soft rounded shapes, warm mustard yellow and terracotta orange and sky blue and cream colour palette, soft global illumination, gentle ambient occlusion, clean readable shapes, miniature diorama feel, high detail, no text, no signage, no lettering, no watermark, no people.

Interior of a modest Indian society community hall at night. Rows of white plastic chairs facing a small raised wooden stage, warm yellow string lights strung along the cream walls, orange marigold garlands draped across the walls and along the stage edge, two ceiling fans, a simple wooden table at the front of the stage, open doorways at the back showing dark blue night outside.

Warm lamp lighting pooling against deep blue night tones. Wide straight-on view facing the stage, camera at standing eye level.
```

---

# PART 3 — FOREGROUND PROPS (10)

These sit closest to the camera and are what actually sell the depth. Each on a
**plain white background**, square ratio, so they can be cut out.

**Common prefix for all ten — paste this, then swap only the object line:**

```
3D cartoon object render, Pixar-style stylised shapes, soft rounded forms, warm mustard yellow and terracotta orange and sky blue and cream colour palette, soft global illumination, gentle ambient occlusion, high detail, isolated on a plain flat pure white background, three-quarter view, single object only, no text, no lettering, no watermark, no people.

OBJECT: <paste one line from below>
```

| # | OBJECT line | File |
| --- | --- | --- |
| P1 | `a terracotta clay pot with a leafy green plant` | `plant.png` |
| P2 | `a vintage Indian scooter in mustard yellow, side profile, no rider` | `scooter.png` |
| P3 | `a stack of three wooden crates` | `crate.png` |
| P4 | `a single white plastic monobloc chair` | `chair.png` |
| P5 | `a laundry line with three colourful clothes hanging on it` | `laundry.png` |
| P6 | `a long orange and yellow marigold flower garland hanging in a loop` | `garland.png` |
| P7 | `a wooden cricket bat and a red ball` | `cricket.png` |
| P8 | `a small red retro table fan` | `fan.png` |
| P9 | `a stack of plain brown cardboard boxes` | `boxes.png` |
| P10 | `a small round wooden stool` | `stool.png` |

---

# PART 4 — EXTRAS (low priority)

## X1 — 404 scooter (broken down)

```
3D cartoon object render, Pixar-style stylised shapes, soft rounded forms, warm mustard yellow and terracotta orange colour palette, soft global illumination, gentle ambient occlusion, high detail, isolated on a plain flat pure white background, three-quarter view, no text, no lettering, no watermark.

An old mustard yellow Indian scooter that has broken down, tilted on its side stand, a small puff of grey smoke coming from the engine, one mirror hanging loose, no rider.
```

## X2 — Favicon source

```
3D cartoon icon render, Pixar-style stylised shapes, soft rounded forms, flat mustard yellow background, high contrast, centred composition, extremely simple and readable at very small size, isolated, no text, no lettering, no watermark.

A simple ornamental black metal society gate, front-on, closed, iconic silhouette style, minimal detail.
```

---

# Summary checklist

| Batch | Assets | Do when |
| --- | --- | --- |
| **1** | C1 Jethalal, E2 shop | **First — then stop and check** |
| 2 | C2, C3, C5 | After C1 approved, using it as reference |
| 3 | E1, E3, E4, E6 | Any time |
| 4 | **E5 aerial** | Generate 4–5 times, pick best |
| 5 | C4 kids, C6 crowd | Any time |
| 6 | P1–P10 props | Last |
| 7 | X1, X2 | Optional |

**Total: 22 required + 2 optional.**

Not on this list, and never AI-generated: **4 real project screenshots** (16:9)
of your actual work.
