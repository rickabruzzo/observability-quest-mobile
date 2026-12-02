# Warp brief 21: one icon column on the right, and the rooms 384 wide

Read `briefs/warp/PROTOCOL.md` and `briefs/PROTOCOL.md` first. Branch `warp/icon-column` from `origin/era-look`;
the pull request's base is `era-look`.

## Why

Rick, 2026-12-01: "Instead of the ugly white buttons, can we have icons? An eye for look, a hand for use, '?' in a
circle for help, and a speaker icon with and without sound waves coming out for sound. Bring them all to one side
so we can reclaim some room. We can expand the room too with another round of generation so it feels a bit less
cramped." His calls: **the column on the right**; **the rooms 384 wide** (+20%); **only the rooms** widened for now.

Art Claude drew the icons and extended the rooms (`art-drops/2026-12-01-icons-and-wider-rooms/HANDBACK.md`, approved
by Rick; its `mock_room_844x390.png` is the look). Cloud Claude has built both into `assets/` (do not rebuild).

## A. What is built

- **`assets/ui/`**: `I_look`, `I_use`, `I_help`, `I_sound_on`, `I_sound_off`, and the selected `I_look_on`,
  `I_use_on`: 24×24, hard pixels (`tools/build_ui.py`).
- **`assets/rooms/R1_exec_floor_wide.png` … `R5_loft_wide.png`**: 384×200. Each manifest (`assets/rooms/chN.json`)
  has a new entry, `wide: { <room>: { image, w: 384, h: 200, inset: 32 } }`. **The middle 320 columns are the room
  picture the game draws today, pixel for pixel** (tested), so every position in the chapters, the persona's
  patches and the wall displays stay in the plate's own pixels: draw the wide picture at 0, then everything else
  `inset` (32) to the right. The old 320 pictures stay: the close-ups and every other screen are unchanged.

## B. One column, on the right

- The left column goes. **Everything that was in it moves to the right column**: Sound on every screen, the
  character sheet's Face / Kit tabs and Random, the intro's and the coda's Skip, and so on. Stack them; nothing may
  overflow at 667×375.
- **Look, Use and Help become the icons**, and **Sound** the speaker: icon-only buttons, the picture at 2× (48 CSS
  px; whole-number scale only, `image-rendering: pixelated`), on the black column with no white box. A touch target
  of at least 56×56. Each keeps its accessible name (`aria-label`: the script's words) and Sound its `aria-pressed`.
- **The selected mode** shows the `_on` picture: exactly one of Look and Use at a time, as the red border does now.
  Sound swaps `I_sound_on` / `I_sound_off`. Help has no selected state.
- As the mock: Look, Use, Help at the top, Sound alone at the foot. The other screens' word buttons (Start, Skip,
  Claim, Back, Random) stay word buttons, in the same column.
- `colButton` and the narrow-column short labels stay for the word buttons.

## C. The stage

- The column has one width on every screen (enough for the 56 px targets). The scene takes the rest of the width
  under the status bar.
- **A room screen is 384×200**: scaled to fit that space (height first, then width), as the 320 scene is today.
  Every other screen keeps its 320×200 picture, scaled the same way and centred in the space, black either side.
- **In a room**: draw the wide picture at 0, then the persona's patches, the wall display's room drawing, the
  sprites, the hero and the tap marker shifted right by `inset`. A tap's room x is its scene x minus `inset`. The
  close-ups, the computer and the tools are 320 as now.
- The windows over a room use the room's width: the persona's window (`talkWindow`) and the narration
  (`NARRATE_W`, half the room) measure from the room's own edges, and the persona's patch is at `patch.x + inset`.
  `window.__oq` says the scene's width in room px, so the browser tests can turn CSS px into room px.

## D. The floors, into the new sides

In the plate's own pixels, so the new sides are x −32 to −1 and 320 to 351. Art Claude measured what stands in
them (the hand-back); nothing reaches the front strip, so rooms 1 to 4 run their front strip to both new edges:

| Room | `floor` becomes |
|---|---|
| 1 | `[[136, 135], [204, 135], [204, 186], [351, 186], [351, 199], [-32, 199], [-32, 186], [136, 186]]` |
| 2 | `[[135, 138], [260, 138], [260, 186], [351, 186], [351, 199], [-32, 199], [-32, 186], [135, 186]]` |
| 3 | `[[101, 135], [187, 135], [187, 160], [214, 160], [214, 186], [351, 186], [351, 199], [-32, 199], [-32, 186], [101, 186]]` |
| 4 | `[[136, 140], [204, 140], [204, 186], [351, 186], [351, 199], [-32, 199], [-32, 186], [136, 186]]` |
| 5 | unchanged (the plant, the beanbag and the sofa fill its new sides) |

Nothing else in the chapter files changes.

## Tests

- Pure: the stage with one column at 844×390, 667×375 and a desktop size, for a 384 and a 320 screen (the column's
  width, the scene's size and position, nothing off screen, targets ≥ 56 px).
- Browser, at 844×390 and 667×375:
  - every screen: no left column; every button in the right column and inside the viewport, none overlapping, none
    overflowing its label;
  - a room: the wide picture drawn, 384 room px across; Look / Use / Help / Sound are the icons at a whole-number
    scale, each with its accessible name; the selected mode shows its `_on` picture and the other its plain one;
    Sound's picture follows its state; tapping the persona, the computer and the wall still does what it did; the
    hero walks into both new sides along the front, and not into room 5's;
  - the persona's patch drawn exactly over its place in the wide picture (compare the canvas with the plate at the
    inset);
  - the other screens: their 320 picture centred, unchanged.
- **Every existing browser test that turns CSS px into room px with 320** reads the room's width from `__oq` instead.
  None is weakened.

Run all three suites, the browser files one at a time.

## Files

Likely: `index.html`, `css/game.css`, `js/engine/stage.js`, `js/engine/ui.js`, `js/game.js`, `js/screens/*.js`, the
chapter files' `floor` lines (D only), their tests. Nothing in `tools/`, `assets/` or `script/`.

## Hand-back

`handbacks/<date>-warp-icon-column.md`: what you built, the judgment calls, the three suites' counts, and captures at
844×390 of room 1 (Use selected), the character sheet and the title, and at 667×375 of room 2.
