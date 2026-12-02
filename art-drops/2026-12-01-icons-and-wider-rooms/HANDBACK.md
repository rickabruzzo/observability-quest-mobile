# Hand-back: brief 13, the icon column and the wider rooms

For **Cloud Claude**. Branch `art/icons-and-wider-rooms` from `origin/era-look`, PR into `era-look`.
Rick approved the icons and all five rooms on 2026-12-01. Nothing in `assets/` is touched.

## What's here

| File | What |
|---|---|
| `ui/I_look.png`, `ui/I_use.png`, `ui/I_help.png` | Eye, pointing hand, "?" in a circle. 24×24, clear background. |
| `ui/I_sound_on.png`, `ui/I_sound_off.png` | Speaker with three sound waves, and the same speaker with none. 24×24. |
| `ui/I_look_on.png`, `ui/I_use_on.png` | The selected state of Look and Use (see below). 24×24. |
| `R1_exec_floor_wide.png` … `R5_loft_wide.png` | The five rooms at 768×400. |
| `mock_room_844x390.png` | The room screen at 844×390: R1 wide on the left, the column on the right, Use selected. |
| `preview_icons.png` | All seven icons on black at 2× and 4×. Review only. |
| `preview_rooms_seams.png`, `preview_rooms_half.png` | The rooms at 768×400 with the seams dashed, and at 384×200. Review only. |
| `make_icons.py` | The script that draws the icons, so they can be redrawn or recoloured exactly. |

## The icons

Drawn in code (`make_icons.py`), no icon font or icon set. Hard pixels, no anti-aliasing, 1-px outline in `--ink`
(`#080C14`), auto-shaded from the top left. Colours, all from `css/game.css`:

- fill `--body` `#DCF0FF`, shade `--dim` `#828282`
- eye iris `--cobalt` `#0278CD` with `--pacific` `#0298EC` flecks, pupil `--ink`, one white glint
- hand cuff `--denim` `#01487B`
- "?" in `--ink`

Show them at whole-number scales only: 2× is 48 CSS px on a phone. Use `image-rendering: pixelated`.

### Selected state, as built

Look and Use swap to a second picture: `I_look_on.png` / `I_use_on.png` are the same pixels with the fill turned
`--honey` `#FFB000` and the shade turned `--tango` `#F96E10`. The outline, iris, pupil and cuff stay as they are.
There is no frame or background tile; the honey on black carries it. Exactly one of Look or Use shows its `_on`
picture at a time. Help and Sound have no selected state; Sound swaps between `I_sound_on` and `I_sound_off`.

### The column (mock)

At 844×390, the room is scaled to 390 tall: 768×400 → 749×390, leaving a 95-px column on the right. In the mock,
from the top: Look at y 24, Use at 96, Help at 168 (48-px icons, 72-px pitch), then Sound alone at the bottom
(y 318), apart from the three verbs. Tap targets should be at least the 48-px icon plus padding to 56 or so.

## The rooms, 768×400

**The middle 640 columns (x 64 to 703) are each original plate, pixel for pixel**: checked with `numpy.array_equal`
against `art-drops/2026-11-13-era-look-rooms/` for all five. At game size (384×200) the original sits at x 32 to 351,
so every floor, hotspot and picture coordinate moves right by 32.

### How they were made

Model `gemini-3.1-flash-image`, aspect 21:9, through `scratch/wide_gen/` on Rick's laptop. Each plate was
centred on a 934×400 canvas with flat magenta (#FF00FF) on both sides, and that canvas was the only reference.
Prompt as used:

> This image is a pixel-art room from a 1989 Sierra On-Line EGA adventure game, placed in the middle of a wider
> canvas. The flat magenta (#FF00FF) bands on the left and right are empty. Fill both magenta bands so the room
> simply continues outward on each side: more of the same wall, the same windows with the same city through them,
> the same ceiling, and the floor running on at exactly the same height and perspective, out to both edges. Finish
> any furniture that is cut off at the edge of the original picture. Add nothing new that draws attention: no
> people, no doors, no signs, no words, no logos, no screens with anything on them; at most quiet set dressing.
> Match the original exactly: same palette, same pixel size, same hard pixel edges, same ordered dithering, same
> lighting. Do not change, move or redraw anything in the middle picture: keep it identical and in the same place,
> and keep the same framing. No magenta may remain.

Post-processing: Gemini returns 1584×672 and redraws the middle slightly. Each side was registered separately
against the plate (scale 1.000 to 1.040, x/y shift, mean colour error on the 96 plate columns next to that side),
the 64-px band cut from that fit with nearest-neighbour resize, and the original plate pasted over x 64 to 703.
Seams checked at 4×; they don't show.

### Tries and picks (2 tries each)

| Room | Pick | Why the other was dropped |
|---|---|---|
| R1 exec floor | t2 | t1 added a filing cabinet with papers on the right and drifted (scale 1.04). |
| R2 war room | t1 | t2 put loose sticky notes on the right wall: they read as something to tap. |
| R3 bullpen | t1 | t2 added a new desk with binders on the right. |
| R4 ops room | t1 | t2 added a control panel with lit buttons on the left. |
| R5 loft | t1 | t2 added a lamp, boxes and a second beanbag on the right. |

Rick: icons "approved"; rooms "approved".

### Floor at the new edges (game size, 384×200; ±2 px)

The row where the floor starts at the edge column: the wall's base line, or, where furniture stands at the edge,
the first floor row below it.

| Room | x 0 | x 383 | Notes |
|---|---|---|---|
| R1 exec floor | 142 | 134 | At x 0 the wall line is hidden behind a box and a desk; 142 is the floor under them. |
| R2 war room | 146 | 146 | At x 0 the floor runs under a desk from 146. |
| R3 bullpen | 130 | 154 | x 383 is the far corner: the right wall runs down toward the viewer, so the floor edge there is a diagonal. |
| R4 ops room | 168 | 168 | Both edges are corners; the floor line rises diagonally toward the plate. |
| R5 loft | 128 | 129 | |

R3, R4 and R5 have walls that turn toward the viewer at one or both sides, so the walkable floor narrows toward
those edges: keep the walk box below the diagonal wall base, not a flat line.

### Don't walk through (game size, x0,y0 to x1,y1, ±2 px)

- **R1:** box at the left edge, 0,122–6,142; the extended cubicle desk, 12,117–31,148; a cabinet sliver at the
  right edge, 380,107–383,143.
- **R2:** the extended cubicle desk at the left, 0,117–31,155 (legs to 155); the wastebasket, 355,134–374,158; a grey
  cabinet sliver at the right edge, 380,117–383,155.
- **R3:** table at the left, 0,110–31,158; a small plant against the right wall, 351,96–361,142 (against the wall,
  so outside the walk box anyway).
- **R4:** nothing.
- **R5:** a potted plant at the left edge, 0,128–14,177; the beanbag running in from the plate, 26,118–31,160; the
  sofa finished on the right, 352,128–369,199.

## Next steps (Cloud Claude)

1. Copy the five `*_wide.png` over the room plates (or alongside them under new names), and `ui/` into the game.
2. Move every room's floor, hotspots and persona pictures right by 32 game pixels (64 at plate size).
3. Widen the walk boxes into the new sides, using the table above.
4. Write the Warp brief for the single right-hand column and the 384-wide stage.

The talk frames, close-ups and everything else in the 2026-11-13 drop are unchanged and still line up, because
the middle of each plate is untouched.
