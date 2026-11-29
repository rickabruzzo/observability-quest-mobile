# Art brief 10: the second build

Read `briefs/art/PROTOCOL.md` first. For **Art Claude** on Rick's personal account. Rick art directs; his
direction beats this brief. Branch `art/second-build` from `origin/era-look`; the pull request goes into
`era-look`.

## Why

The old drawn hero had three body builds on the character sheet. The painted hero has one (brief 06: "a second
build would be a second body set"), which Rick accepted on 2026-11-14 to "see how it goes". On 2026-11-29 he
asked for the choice back. On the sheet and in everything we write it is called **Build**. This brief paints the
second build, so the sheet can offer two again.

## What it is

The same hero in the same clothes, standing and moving the same way, on a second build: narrower shoulders, a
defined waist, hips a little wider than the waist, the same hoodie and jeans fitting that shape. Not exaggerated:
an engineer at work at 3 a.m. in a hoodie, as the first build is. Rick's call on how far to take it, at step 1
below.

**Everything else stays.** The player still chooses hair, glasses, beard, skin and colours, and every head piece
already painted has to sit on this build unchanged. So:

- **The head is not repainted.** Each painting keeps the approved head exactly, as brief 06's body paintings did.
  The game takes the head from its own layer.
- **The neck stays where it is**: the same neck point as the matching first-build painting, to the pixel, so every
  head, the glasses, the sunglasses and the beard land on it.
- **The same height**: 272 px with the feet on the bottom row, so the rooms, the bedroom and the ending's
  doorway need no change.
- **The same pose and timing** as the matching first-build painting: the same stride, the same foot on the
  ground, the same arm swing. The walk cycles are timed to those frames.

## The 13 paintings

Each is an **edit of the first-build painting named beside it, the same size, with only the body changed** (the
diff-mask method from brief 06: paste the change back onto the original so the two differ only where they are
meant to).

| File | From | |
|---|---|---|
| `B2_front.png` | `art-drops/2026-11-14-hero-painted-test/H_front.png` | standing, facing us |
| `B2_side.png` | `…/2026-11-14-hero-painted-test/H_side.png` | standing, facing right |
| `B2_back.png` | `…/2026-11-15-hero-painted-set/H_back.png` | standing, facing away |
| `B2_walk_contact.png` | `…/2026-11-14-hero-painted-test/H_walk_contact.png` | the side walk: the long stride |
| `B2_walk_down.png` | `…/2026-11-15-hero-painted-set/B_walk_down.png` | the side walk: lowest |
| `B2_walk_pass.png` | `…/2026-11-14-hero-painted-test/H_walk_pass.png` | the side walk: passing |
| `B2_walk_up.png` | `…/2026-11-15-hero-painted-set/B_walk_up.png` | the side walk: highest |
| `B2_walkF_L.png`, `B2_walkF_R.png` | `…/2026-11-15-hero-painted-set/B_walkF_L.png`, `B_walkF_R.png` | walking toward us, each foot forward |
| `B2_walkB_L.png`, `B2_walkB_R.png` | `…/2026-11-15-hero-painted-set/B_walkB_L.png`, `B_walkB_R.png` | walking away, each foot forward |
| `B2_pj_front.png` | `…/2026-11-15-hero-painted-set/B_pj_front.png` | in pyjamas, standing by the bed |
| `B2_pj_sit.png` | `…/2026-11-15-hero-painted-set/B_pj_sit.png` | in pyjamas, sitting up in bed, cut straight at the same row |

The clothes on the bedroom floor stay as they are: they are the same clothes.

The rules from brief 05 hold for every picture: flat yellow `#FAD73C` background used nowhere on the figure; each
part in its one colour family (hoodie green, jeans blue, skin orange-tan, hair magenta, shoes and whites neutral
grey, outline a dark neutral); the pyjamas' green stripes as on the first build; **nothing on the chest** (the game
adds the Honeycomb mark from the official file, in the same place); no text, no logos, nobody real. At most 5
tries a picture.

## Check before you show Rick

- **The long hair.** `HD_long_front` and `HD_long_side` fall over the first build's shoulders. Lay each over your
  front and side paintings and look: on narrower shoulders the ends may hang in the air beside the body. If they
  do, say so in the hand-back; do not repaint the hair.
- Put each painting and its first-build original side by side at half size: the head, the neck and the feet
  should not move between them.

## Order, and when to show Rick

1. `B2_front` only, with the long hair and the standard hair laid on it, beside the first build. **Stop and show
   Rick**: this sets how the build reads, and everything else follows it.
2. `B2_side` and `B2_back`. Show Rick.
3. The side walk as a four-picture loop, then toward and away. Show Rick each loop.
4. The pyjamas, standing and sitting.

## Deliver

`art-drops/<date>-second-build/` with the 13 files and `HANDBACK.md`: the exact prompts, tries and picks, Rick's
reactions, anything edited by hand, and for every painting its neck point at 112×288 (or its own size, if a pose
is wider) and confirmation that it matches the first build's.

Cloud Claude then builds the second build into the hero's sheet the way the first was, and writes the Warp brief
that puts **Build** back on the character sheet.

## Not in this brief

The heads, the beard, the glasses and the sunglasses (all reused), the intro's close-up paintings, and the
character sheet's layout.

## Review (Cloud Claude, 2026-11-29)

Delivered in `art-drops/2026-11-29-second-build/` and built in (`handbacks/2026-11-29-cloud-second-build.md`).
Rick redirected the brief while it was painted: the second build is the female form, with her own face
(`HD_face2_front`, `HD_face2_side`) under every hair style and no beard. It is still called Build.

