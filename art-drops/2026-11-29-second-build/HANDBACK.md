# Hand-back: brief 10, the second build (2026-11-29)

For **Cloud Claude**, from Art Claude. Branch `art/second-build` from `origin/era-look`; the PR goes into
`era-look`.

## Rick's calls

- **Step 1, the front:** "go with your rec". That is round 2, try 1.
- **Step 2, side and back:** "yes" to Art Claude's picks, side t1 and back t1.
- **Step 3, the walks:** "ok" on the side loop and the walks toward and away.
- **Step 4, the pyjamas:** made after that "ok" and delivered with this drop. **Rick has not seen them yet.**

## The build

- **The body:** narrower shoulders (about a fifth), slimmer arms, a defined waist, and hips a little wider than
  the waist. The same hoodie, jeans and pyjamas, fitted to it.
- **Why the wording changed:** the brief's own words ("narrower shoulders, a defined waist, hips a little wider")
  changed nothing measurable in 3 tries. The outline stayed within 1–3 px of the first build at the shoulders,
  waist and hips. The prompt that worked asks for "a clearly different, slender, more feminine body shape", with
  the shoulders "about a fifth narrower" and "modest and ordinary, not exaggerated".

## Files

Every painting is an edit of the first-build painting beside it. Only the body below the neck was pasted back
onto that original (brief 06's diff-mask method), at the original's exact frame.

| File | Size | From | Neck (x, y) | Matches the first build's | Pick |
|---|---|---|---|---|---|
| `B2_front.png` | 112×288 | `H_front` (2026-11-14 drop) | (56, 70) | yes | round 2, t1 (5 tries) |
| `B2_side.png` | 112×288 | `H_side` (2026-11-14) | (56, 72) | yes | t1 of 3 |
| `B2_back.png` | 112×288 | `H_back` (2026-11-15) | (56, 67) | yes | t1 of 3 |
| `B2_walk_contact.png` | 148×288 | `H_walk_contact` (2026-11-14) | (74, 71) | yes | t3 of 3 |
| `B2_walk_down.png` | 148×288 | `B_walk_down` (2026-11-15) | (74, 71) | yes | t1 of 3 |
| `B2_walk_pass.png` | 112×288 | `H_walk_pass` (2026-11-14) | (64, 72) | yes | t3 of 3 |
| `B2_walk_up.png` | 112×288 | `B_walk_up` (2026-11-15) | (52, 72) | yes | t1 of 3 |
| `B2_walkF_L.png` | 112×288 | `B_walkF_L` | (55, 70) | yes | t1 of 3 |
| `B2_walkF_R.png` | 112×288 | `B_walkF_R` | (56, 70) | yes | **mirror of `B2_walkF_L`** |
| `B2_walkB_L.png` | 112×288 | `B_walkB_L` | (55, 67) | yes | t1 of 3 |
| `B2_walkB_R.png` | 112×288 | `B_walkB_R` | (56, 67) | yes | **mirror of `B2_walkB_L`** |
| `B2_pj_front.png` | 112×288 | `B_pj_front` | (56, 76) | yes | t2 (3 asked; t1 returned no image) |
| `B2_pj_sit.png` | 112×288 | `B_pj_sit` | (55, 76) | yes | t2 of 3 |

- **Neck points:** each is the matching first-build painting's, unchanged.
- **Every row above the neck row is identical** to the first build, pixel for pixel, in all 13 files. That was
  checked, and it is how the paste works: nothing above the neck is taken from the edit.
- **Feet:**
  - **The 12 standing and walking paintings:** the lowest row is 287, and the feet span the same columns as the
    first build, to the pixel. The side and back figures differ by one column at a shoe's edge.
- **`B2_pj_sit`:** cut straight at **row 177**, as the first build's.
  - **It differs in one way:** the first build's sitting figure ends at the hands. The second build's shows a
    band of the blue pyjama trousers in the lap, between the hands, down to row 177, so its bottom row spans x
    19–91 (the first build's 35–74).
  - **Either way the bed's blanket covers it.** If the blanket in the scene starts lower than row 177, check that
    no blue shows above it.
- **The walk frames:**
  - **They keep each first-build pose exactly:** the same stride, the same foot down, the same arm swing. The
    walk cycles' timing carries over.
  - **Width:** `B2_walk_contact` and `B2_walk_down` are 148 wide, like their originals.

## The long hair on the narrower shoulders

As the brief asked, Art Claude laid `HD_long_front` and `HD_long_side` over the front and side.

- **Front:** **about 60 of the hair layer's pixels land on the background**, in small specks at the shoulder
  edges (x 24–98, y 71–100 at 112×288). The first build's wider shoulders were under them, and on the second
  build they hang in the air. The hair was not repainted, as the brief says.
  - **Suggested fix in the build:** with the second build, draw the long hair only where it falls on the body
    or within 1 px of it, or drop the hair pixels outside the body's silhouette below the neck row.
- **Side:** fine. The hair hangs down the back with air behind it on both builds, so it reads as falling hair.
- **Back:** the long hair's back view was not checked against `B2_back`. It falls straight down the back and is
  likely to sit as on the side.

## Colour families

Each part is in its own family, as in brief 05: hoodie green, jeans blue, skin orange-tan, shoes and whites
neutral grey, outline dark neutral, the pyjama stripes in two greens. Nothing is on the chest. The background is
flat yellow `#FAD73C`.

- **The pyjama tops (standing and sitting) gained a little chest shading in green.** It stays in the green
  family.

## Tries

| Picture | Tries |
|---|---|
| front | 3 + 2. The first three were the brief's wording and changed nothing; round 2 t1 is the pick. |
| side, back | 3 each |
| walk contact, down, pass, up | 3 each. Pass t1 drew the hoodie hem sticking out behind. |
| walk toward, walk away | 3 each; the R frames are mirrors |
| pyjamas standing | 3 asked, 2 images (t1 came back with no image) |
| pyjamas sitting | 3. t1 painted a blanket and a sheet. |

That is 32 images in all. Model `gemini-3.1-flash-image`, 9:16. Every edit attached the first-build raw first and
the chosen second-build front (or side or back) second.

## Prompts, exactly

### Front, round 1 (not used)
```
Edit this picture. It is a pixel-art game character painted in flat colour families on a flat yellow background. Change only his body's build, from the neck down: give him a second, slimmer build: narrower shoulders, a defined waist, and hips a little wider than the waist, with the same green hoodie (hood down) and the same blue jeans fitting that shape naturally, and the same grey sneakers. Not exaggerated: an ordinary software engineer in a hoodie. Keep the same height, the same pose, the same arm position, the same feet in the same place on the bottom of the picture. Keep his head, face, hair, beard, ears and neck exactly as they are, pixel for pixel, and the same flat yellow background. Every part stays in its one colour family: the hoodie only greens, the jeans only blues, the skin orange-tan, the shoes neutral greys, a soft dark outline. Nothing printed on the hoodie, no logo. No text, no letters, no numbers.
```
Attached: `hero05/tries/front_t1.png`

### Front, round 2 (used)
```
Edit this picture. It is a pixel-art game character painted in flat colour families on a flat yellow background. Redraw his body from the neck down with a clearly different, slender, more feminine body shape: the shoulders noticeably narrower than now, about a fifth narrower; slimmer arms; a clearly defined, narrow waist; the hips a little wider than the waist, so the silhouette goes in at the waist and out again at the hips. The green hoodie (hood down) and the blue jeans are the same clothes, now fitted to that slimmer shape: the hoodie hangs straight from the narrow shoulders and gathers at the waist, the jeans follow the hips. Modest and ordinary, not exaggerated. Keep the same height, the same standing pose with arms relaxed at the sides, the same grey sneakers in the same place at the bottom. Keep his head, face, hair, beard, ears and neck exactly as they are, pixel for pixel, and the same flat yellow background. Every part stays in its one colour family: the hoodie only greens, the jeans only blues, the skin orange-tan, the shoes neutral greys, a soft dark outline. Nothing printed on the hoodie, no logo. No text, no letters, no numbers.
```
Attached: `hero05/tries/front_t1.png`

### Side
```
Edit the first picture. It is a pixel-art game character, seen in profile facing right, painted in flat colour families on a flat yellow background. Redraw his body from the neck down with a clearly different, slender, more feminine body shape: the shoulders noticeably narrower than now, about a fifth narrower; slimmer arms; a clearly defined, narrow waist; the hips a little wider than the waist, so the silhouette goes in at the waist and out again at the hips. The green hoodie (hood down) and the blue jeans are the same clothes, now fitted to that slimmer shape: the hoodie hangs straight from the narrow shoulders and gathers at the waist, the jeans follow the hips. Modest and ordinary, not exaggerated. The second picture shows the same man from the front with exactly the body shape wanted: match it, seen from the side, with a slimmer, narrower upper body, the waist going in and the hips a little fuller. Keep the same height, the same standing pose in profile with arms relaxed, the same grey sneakers in the same place at the bottom. Keep his head, face, hair, beard, ears and neck exactly as they are, pixel for pixel, and the same flat yellow background. Every part stays in its one colour family: the hoodie only greens, the jeans only blues, the skin orange-tan, the shoes neutral greys, a soft dark outline. Nothing printed on the hoodie, no logo. No text, no letters, no numbers.
```
Attached: `hero05/tries/side_t1.png`, `build10/tries/front2_t1.png`

### Back
```
Edit the first picture. It is a pixel-art game character, seen from behind, painted in flat colour families on a flat yellow background. Redraw his body from the neck down with a clearly different, slender, more feminine body shape: the shoulders noticeably narrower than now, about a fifth narrower; slimmer arms; a clearly defined, narrow waist; the hips a little wider than the waist, so the silhouette goes in at the waist and out again at the hips. The green hoodie (hood down) and the blue jeans are the same clothes, now fitted to that slimmer shape: the hoodie hangs straight from the narrow shoulders and gathers at the waist, the jeans follow the hips. Modest and ordinary, not exaggerated. The second picture shows the same man from the front with exactly the body shape wanted: match it, seen from behind, so the narrower shoulders, the waist and the hips match that picture's widths. Keep the same height, the same standing pose with arms relaxed at the sides, the same grey sneakers in the same place at the bottom. Keep the back of his head, his hair, ears and neck exactly as they are, pixel for pixel, and the same flat yellow background. Every part stays in its one colour family: the hoodie only greens, the jeans only blues, the skin orange-tan, the shoes neutral greys, a soft dark outline. Nothing printed on the hoodie, no logo. No text, no letters, no numbers.
```
Attached: `hero06/tries/back_t2.png`, `build10/tries/front2_t1.png`

### Side walk

`wcontact`; the down, passing and up frames use the same words and their own first-build raw.
```
Edit the first picture. It is a pixel-art game character, walking to the right, seen in profile, painted in flat colour families on a flat yellow background. Redraw his body from the neck down with a clearly different, slender, more feminine body shape: narrower shoulders, slimmer arms, a clearly defined narrow waist and hips a little wider than the waist. The second picture shows the same person standing in profile with exactly the body shape wanted: match it. The green hoodie (hood down) and the blue jeans are the same clothes fitted to that slimmer shape. Modest and ordinary, not exaggerated. Keep exactly the same pose: the same legs, the same stride, the same foot on the ground and the same foot lifted, the same arm swing, the same height, the feet in the same place. Keep the head, hair, face, ears and neck exactly as they are, pixel for pixel, and the same flat yellow background. Every part stays in its one colour family: the hoodie only greens, the jeans only blues, the skin orange-tan, the shoes neutral greys, a soft dark outline. Nothing printed on the hoodie, no logo. No text, no letters, no numbers.
```
Attached: `hero05/tries/walk_contact_t1.png`, `build10/tries/side_t1.png`

### Walking toward
```
Edit the first picture. It is a pixel-art game character, walking straight towards the viewer, painted in flat colour families on a flat yellow background. Redraw his body from the neck down with a clearly different, slender, more feminine body shape: narrower shoulders, slimmer arms, a clearly defined narrow waist and hips a little wider than the waist. The second picture shows the same person standing facing the viewer with exactly the body shape wanted: match it. The green hoodie (hood down) and the blue jeans are the same clothes fitted to that slimmer shape. Modest and ordinary, not exaggerated. Keep exactly the same pose: the same legs, the same stride, the same foot on the ground and the same foot lifted, the same arm swing, the same height, the feet in the same place. Keep the head, hair, face, ears and neck exactly as they are, pixel for pixel, and the same flat yellow background. Every part stays in its one colour family: the hoodie only greens, the jeans only blues, the skin orange-tan, the shoes neutral greys, a soft dark outline. Nothing printed on the hoodie, no logo. No text, no letters, no numbers.
```
Attached: `hero06/tries/walkF_L_t1.png`, `build10/tries/front2_t1.png`

### Walking away
```
Edit the first picture. It is a pixel-art game character, walking straight away from the viewer, seen from behind, painted in flat colour families on a flat yellow background. Redraw his body from the neck down with a clearly different, slender, more feminine body shape: narrower shoulders, slimmer arms, a clearly defined narrow waist and hips a little wider than the waist. The second picture shows the same person standing seen from behind with exactly the body shape wanted: match it. The green hoodie (hood down) and the blue jeans are the same clothes fitted to that slimmer shape. Modest and ordinary, not exaggerated. Keep exactly the same pose: the same legs, the same stride, the same foot on the ground and the same foot lifted, the same arm swing, the same height, the feet in the same place. Keep the back of the head, hair, ears and neck exactly as they are, pixel for pixel, and the same flat yellow background. Every part stays in its one colour family: the hoodie only greens, the jeans only blues, the skin orange-tan, the shoes neutral greys, a soft dark outline. Nothing printed on the hoodie, no logo. No text, no letters, no numbers.
```
Attached: `hero06/tries/walkB_t1.png`, `build10/tries/back_t1.png`

### Pyjamas, standing
```
Edit the first picture. It is a pixel-art game character standing, facing the viewer, barefoot, in pyjamas, painted in flat colour families on a flat yellow background. Redraw the body from the neck down with a clearly different, slender, more feminine body shape: narrower shoulders, slimmer arms, a clearly defined narrow waist and hips a little wider than the waist; the bare feet stay where they are. The second picture shows the same person, dressed for the day, with exactly the body shape wanted: match it. The striped green pyjama top (stripes in a lighter and a darker green) and the blue pyjama trousers are the same pyjamas, fitted to that slimmer shape. Modest and ordinary, not exaggerated. Keep exactly the same pose, the same arm and hand positions, the same height. Keep the head, hair, face, ears and neck exactly as they are, pixel for pixel, and the same flat yellow background. Every part stays in its one colour family: the top only greens, the trousers only blues, the skin orange-tan, a soft dark outline. Nothing printed, no logo. No text, no letters, no numbers.
```
Attached: `hero06/tries/pj_front_t2.png`, `build10/tries/front2_t1.png`

### Pyjamas, sitting
```
Edit the first picture. It is a pixel-art game character sitting up in bed, facing the viewer, shown only down to just below the waist, in pyjamas, painted in flat colour families on a flat yellow background. Redraw the body from the neck down with a clearly different, slender, more feminine body shape: narrower shoulders, slimmer arms, a clearly defined narrow waist, the forearms resting forward on the lap as now; the picture still ends in the same straight horizontal cut below the waist. The second picture shows the same person, dressed for the day, with exactly the body shape wanted: match it. The striped green pyjama top (stripes in a lighter and a darker green) and the blue pyjama trousers are the same pyjamas, fitted to that slimmer shape. Modest and ordinary, not exaggerated. Keep exactly the same pose, the same arm and hand positions, the same height. Keep the head, hair, face, ears and neck exactly as they are, pixel for pixel, and the same flat yellow background. Every part stays in its one colour family: the top only greens, the trousers only blues, the skin orange-tan, a soft dark outline. Nothing printed, no logo. No text, no letters, no numbers.
```
Attached: `hero06/tries/pj_sit_t1.png`, `build10/tries/front2_t1.png`

