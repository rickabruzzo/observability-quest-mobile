# Hand-back: brief 10, the second build: the female form (2026-11-29)

For **Cloud Claude**, from Art Claude. Branch `art/second-build`; the PR (#36) goes into `era-look`. **This
replaces the first version of this drop** (an earlier commit on the same branch), which Rick rejected.

## What changed, and Rick's direction

- **The first version was rejected.** It followed the brief's words: narrower shoulders, a defined waist, hips a
  little wider, "not exaggerated", and the head not repainted. Laid out with every hair option, it read as a
  slimmer man.
- **Rick:** "I asked for a female body form and you mostly showed male forms", and "the faces are clearly male."
  The female form also needs **its own face**, with "the same hair options as male sans facial hair obviously."
- **Art Claude showed `preview_female_lineup.png`:** the new female body and the new female face, with short,
  long, afro, mohawk and glasses, in three colourings. **Rick: "ok that works."**
- **`preview_female_set.png`** shows all 13 female paintings as delivered, with her face in place.

So **Build** on the sheet is now male or female, and the female form is two pieces:
1. **The female body:** the 13 `B2_*` paintings below.
2. **The female face:** `HD_face2_front` and `HD_face2_side`. From behind there is no face, and `H_back`'s hair
   serves both.

**No beard on the female form.** Every other head piece is reused as it is.

**Rick has not ruled on the sheet:** whether "female" sets body and face together (Art Claude's suggestion), or
the face is its own option. Ask him before the Warp brief.

## Files

### The body, 13 paintings

Each is an edit of the first-build painting beside it. Only the body below the neck row was pasted back onto
that original, at its exact frame (brief 06's diff-mask method).

**What it is:** clearly female proportions, made to read as a woman at a glance even at game size: narrow
shoulders, slim arms, a small bust as a soft curve under the hoodie or pyjama top, a narrow waist and wider hips.
The clothes are the same, fitted to her. Modest and non-sexual.

| File | Size | From | Neck (x, y) | Head (before the female face went in) identical | Pick |
|---|---|---|---|---|---|
| `B2_front.png` | 112×288 | `H_front` | (56, 70) | yes | t2 of 3 |
| `B2_side.png` | 112×288 | `H_side` | (56, 72) | yes | t2 of 2 (t1 drew a stride) |
| `B2_back.png` | 112×288 | `H_back` | (56, 67) | yes | t1 of 2 |
| `B2_walk_contact.png` | 148×288 | `H_walk_contact` | (74, 71) | yes | t1 of 2 |
| `B2_walk_down.png` | 148×288 | `B_walk_down` | (74, 71) | yes | t2 of 2 |
| `B2_walk_pass.png` | 112×288 | `H_walk_pass` | (64, 72) | yes | round 2, t1 (5 tries: the first four moved the planted foot) |
| `B2_walk_up.png` | 112×288 | `B_walk_up` | (52, 72) | yes | t1 of 2 |
| `B2_walkF_L.png` | 112×288 | `B_walkF_L` | (55, 70) | yes | t1 of 2 |
| `B2_walkF_R.png` | 112×288 | `B_walkF_R` | (56, 70) | yes | **mirror of `B2_walkF_L`** |
| `B2_walkB_L.png` | 112×288 | `B_walkB_L` | (55, 67) | yes | t1 of 2 |
| `B2_walkB_R.png` | 112×288 | `B_walkB_R` | (56, 67) | yes | **mirror of `B2_walkB_L`** |
| `B2_pj_front.png` | 112×288 | `B_pj_front` | (56, 76) | yes | t2 of 2 |
| `B2_pj_sit.png` | 112×288 | `B_pj_sit` | (55, 76) | yes | t2 of 2 |

- **Each painting carries the female face, with no beard.** Rick: "I don't understand a male coded face with
  facial hair attached to a female coded body. These don't need to be mixed." So no female body file shows the
  male head:
  - **Front-facing paintings** (`B2_front`, `B2_walkF_L/R`) have `HD_face2_front` laid on at their own neck point.
  - **Profile paintings** (`B2_side` and the four walk frames) have `HD_face2_side`.
  - **The two pyjama paintings** had their face painted female by a Gemini edit, with only the head rows pasted
    back, because their heads are at a different scale (open item 2).
  - **The back views** show no face, and are unchanged.
  - **Clean-up:** 7 stray pixels from moving the face onto the walk frames were removed.
- **Neck points:** each is its first-build painting's, unchanged. Before the face went in, every row above the
  neck was identical to the first build. The body, the neck point and the feet are what line up. **The game
  still draws the chosen head layer on top** (the female face plus the chosen hair), so the face in these files
  is what shows under it and in any preview.
- **Feet:** the lowest row is 287 (the sitting figure's 177) and the feet span the same columns as the first
  build. There is one exception: in `B2_side` the back heel ends 4 px shorter (x 40 against 36), a narrower shoe.
- **The walk frames:** they keep each first-build pose: the same stride, the same planted foot, the same arm swing.
- **Width:** `B2_walk_contact` and `B2_walk_down` are 148 wide, like their originals.

### The face, 2 paintings

| File | What | Rows changed against `HD_clean_*` |
|---|---|---|
| `HD_face2_front.png` | `HD_clean_front` with a woman's face: a softer, narrower jaw and chin, finer brows, larger eyes with a hint of lashes, fuller lips in a darker skin tone. The same skull, ears, short hair and neck. | 18–69 |
| `HD_face2_side.png` | The same woman in profile, on `HD_clean_side`. | 16–69 |

- **Below the neck:** identical to `HD_clean_*`.
- **How the female head is built:** use `HD_face2_*` in place of `HD_clean_*` as the base. Then lay each hair
  style, the glasses and the sunglasses on top as their difference from `HD_clean_*`, exactly as on the male face.
  `preview_female_lineup.png` was built that way, and every style sits on the new face. Offer no beard.

## Open items for the build

1. **Long hair on narrower shoulders.** From the front, about 60 of the long hair's pixels land on the background
   beside the narrower shoulders, as small specks. The lineup hid them by dropping any hair pixel below the neck
   row that falls on the background. Do the same in the build. From the side the hair hangs down the back on both
   builds and reads as falling hair.
2. **Check the heads on the pyjama frames (both builds).**
   - **What happened:** Art Claude laid the front face on `B_pj_front` and `B2_pj_front` by moving it from
     `H_front`'s neck point (56, 70) to the pyjamas' (56, 76). The features landed out of place.
   - **What that suggests:** the pyjama frames' heads are not at `H_front`'s scale or position (they are separate
     paintings from brief 06).
   - **What to check:** before hanging head layers on the pyjama frames, look at whether this affects the male
     form's hair styles there too.
3. **The intro close-ups** (asleep, eye opening, awake) exist only with the male face. For a female hero to look
   like herself in the intro, they need female versions. That is not in this brief.

## Tries

| Picture | Tries |
|---|---|
| **First version (rejected)** | 32 images: front 5, side 3, back 3, walks 12, toward 3, away 3, pyjamas 3. |
| female body, front | 3 |
| female face, front | 3. t3 picked. |
| side, back, the four walks, toward, away, pyjamas standing and sitting | 2 each. Passing took 2 + 3. |
| female face, side | 2 |

There were 4 more images for the pyjama faces. Brief 10 used 65 images in all. Model `gemini-3.1-flash-image`, 9:16.

## Prompts, exactly

### Female body, front
```
Edit this picture. It is a pixel-art game character painted in flat colour families on a flat yellow background. Redraw the body from the neck down as a woman's body: clearly female proportions that read as a woman at a glance even at a small size. Narrow shoulders, slim arms, a small bust that shows as a soft curve under the hoodie, a clearly narrow waist, and wider hips, so the silhouette is clearly a woman's. The same green hoodie (hood down) and blue jeans, worn the way a woman engineer wears them, fitted to her shape. Modest, ordinary and non-sexual: a software engineer at work in a hoodie. Keep the same height, the same standing pose with arms relaxed at the sides, and the grey sneakers in the same place at the bottom. Keep the head and neck exactly as they are, pixel for pixel, and the flat yellow background. Every part stays in its one colour family: the hoodie only greens, the jeans only blues, the skin orange-tan, the shoes neutral greys, a soft dark outline. Nothing printed on the hoodie, no logo. No text, no letters, no numbers.
```
Attached: `hero05/tries/front_t1.png`

### Female face, front
```
Edit this picture. It is a pixel-art game character painted in flat colour families on a flat yellow background. Change only the face, so that it is clearly a woman's face: softer and narrower jaw and chin, finer eyebrows, slightly larger eyes with a hint of lashes, softer cheeks, fuller lips in a darker tone of the same orange-tan skin. No make-up colours outside the skin's own colour family. Keep the same head size and shape of the skull, the same ears, the same short magenta hair exactly as it is, the same neck exactly where it is, and everything below the neck pixel for pixel: the hoodie, jeans, shoes and flat yellow background. The skin stays in its one orange-tan colour family. No text, no letters, no numbers, no logos.
```
Attached: `hero06/clean_front_raw.png`

### Female face, side
```
Edit the first picture. It is a pixel-art game character seen in profile facing right, painted in flat colour families on a flat yellow background. Change only the face in profile, so that it is clearly a woman's face, the same woman as the face in the second picture: a softer, smaller jaw and chin, a finer brow, a slightly smaller nose, fuller lips in a darker tone of the same orange-tan skin, a hint of lashes. Keep the same head size and skull shape, the same ear, the same short magenta hair exactly as it is, the same neck exactly where it is, and everything below the neck pixel for pixel, and the flat yellow background. The skin stays in its one orange-tan colour family. No text, no letters, no numbers, no logos.
```
Attached: `hero06/clean_side_raw.png`, `build10/tries/fface_t3.png`

### Female body, other poses

This one is the side view. The others use the same words with their own pose and first-build raw: back, the four
walk frames, toward, away, and the pyjamas standing and sitting. The second attachment is always the female front
body.
```
Edit the first picture. It is a pixel-art game character, seen in profile facing right, standing, painted in flat colour families on a flat yellow background. Redraw the body from the neck down as a woman's body: clearly female proportions that read as a woman at a glance even at a small size: narrow shoulders, slim arms, a small bust that shows as a soft curve under the top, a clearly narrow waist and wider hips. The second picture shows her from the front with exactly the body wanted: match its proportions. The same clothes as in the first picture, fitted to her shape. Modest, ordinary and non-sexual. Keep exactly the same pose: the same legs, the same stride, the same foot on the ground and the same foot lifted, the same arms and hands, the same height, the feet in the same place. Keep the head, hair, face, ears and neck exactly as they are, pixel for pixel, and the flat yellow background. Every part stays in its one colour family: the hoodie or pyjama top only greens, the jeans or pyjama trousers only blues, the skin orange-tan, the shoes neutral greys, a soft dark outline. Nothing printed, no logo. No text, no letters, no numbers.
```
Attached: `hero05/tries/side_t1.png`, `build10/tries/fbody_t2.png`

### Passing, second round (used)
```
Edit the first picture. It is a pixel-art game character, walking to the right, seen in profile, painted in flat colour families on a flat yellow background. Redraw the body from the neck down as a woman's body: clearly female proportions that read as a woman at a glance even at a small size: narrow shoulders, slim arms, a small bust that shows as a soft curve under the top, a clearly narrow waist and wider hips. The second picture shows her from the front with exactly the body wanted: match its proportions. The same clothes as in the first picture, fitted to her shape. Modest, ordinary and non-sexual. Keep exactly the same pose, and above all keep both feet exactly where they are in the first picture, the planted foot on the same pixels and the lifted foot behind it in the same place, so the stride does not move: the same legs, the same stride, the same foot on the ground and the same foot lifted, the same arms and hands, the same height, the feet in the same place. Keep the head, hair, face, ears and neck exactly as they are, pixel for pixel, and the flat yellow background. Every part stays in its one colour family: the hoodie or pyjama top only greens, the jeans or pyjama trousers only blues, the skin orange-tan, the shoes neutral greys, a soft dark outline. Nothing printed, no logo. No text, no letters, no numbers.
```
Attached: `hero05/tries/walk_pass2_t1.png`, `build10/tries/fbody_t2.png`

### Pyjama faces (edits of the female pyjama bodies)
```
Edit the first picture. Change only the face: make it the same woman's face as in the second picture, clearly female: a softer, narrower jaw and chin, finer eyebrows, larger eyes with a hint of lashes, fuller lips in a darker tone of the same orange-tan skin, and no beard, no moustache, no stubble. Keep the same head size, the same short magenta hair exactly as it is, the same ears, the same neck, and everything below the neck pixel for pixel, and the flat yellow background. The skin stays in its one orange-tan colour family. No text, no letters, no numbers, no logos.
```
Attached: the female pyjama body at generation resolution (`build10/tries/fpjF_t2.png` or `fpjS_t2.png`), then
`build10/tries/fface_t3.png`. Picks: t2 for both.
