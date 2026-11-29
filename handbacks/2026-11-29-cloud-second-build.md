# Cloud Claude: the second build, built in (art brief 10) (2026-11-29)

Reviewed `art/second-build` (pull request #36): the hand-back, the 15 paintings, and the two previews Rick saw.
`desktop/second-build-art` is `era-look` with Art Claude's branch merged in and the asset build on top. One merge
brings in the art, the build, and Warp brief 19.

The art is used as delivered. Rick redirected it during the brief: the second build is the female form with her
own face and no beard ("These don't need to be mixed"). It is still called **Build**.

## What the build does with it (`tools/build_hero_painted.py`)

- **Her 13 bodies**, cut as the first build's are: each painting's own head found and lifted off. Same names,
  views, neck and feet, so the walks, the mark and the bedroom need nothing new.
- **Her heads**: each hair style laid on her face as what that style's painting changed from the clean face,
  the way Art Claude's approved lineup was made. From behind, the first build's heads (no face shows).
- **The long hair** that lay on his wider shoulders would hang in the air beside hers: the build drops any hair
  below the collar that falls where his body is and hers is not. At game size this turned out to be no pixels
  at all, and the test keeps it that way.
- **No beard**: `builds['2'].beard` is false. The glasses and sunglasses are the first build's and sit on her
  face as they sit on his.
- **The manifest** gains `builds['2']` beside everything else; the first build's entries did not move, so the
  game is unchanged until Warp brief 19 reads it. Nine fixtures of her in
  `tests/fixtures/hero-painted-build2/` for Warp's tests.
- The sheet is 58 KB (was 31); the boot is still inside its page weight.

## Checked

Her figure composed from the built files in three looks: every hair style, the glasses, side, back, walking,
toward us, and sitting up in bed. It is the lineup Rick approved. The Honeycomb mark's square lies on her hoodie
on every body it goes on.

## Suites

| Tree | Unit | Python | Browser |
|---|---|---|---|
| `era-look` (08c5d2d) | 437 | 151 | 187 |
| `desktop/second-build-art` | 437 | 158 | 187 |

The first build's manifest entries are byte for byte what they were on `era-look`.

## Open, for Rick

1. **The intro's close-ups** (asleep, the eye opening, awake) are painted with his face, bearded. A build 2 hero
   sees them as they are. Female versions would be a short art brief.
2. **The pyjama frames' heads** (both builds): Art Claude noted the pyjama paintings' heads are not at the standing
   figure's scale. The build places the chosen head where each painting's own head was, as it has for the first
   build since brief 15; it looks right in bed at game size. Worth a glance on a phone in the bedroom.

## Next

Warp: brief 19, Build on the character sheet.
