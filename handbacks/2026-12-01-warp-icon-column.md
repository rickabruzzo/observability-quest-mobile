# Warp hand-back: brief 21, one icon column on the right, and the rooms 384 wide (2026-12-01)

Branch `warp/icon-column` from `origin/era-look` (3cb8ce7). Pull request into `era-look`.

## What I built

- **The stage** (`js/engine/stage.js`, `index.html`, `css/game.css`): the left column is gone. One column on the right,
  `COL_W` = 72 px on every screen (a 56 px icon target with 8 px either side, `ICON_TARGET` 56). The scene is the
  picture's box, 320×200 or a room's 384×200, scaled to the largest box of its ratio that fits the rest of the width
  under the bar, height first, then width, and centred in that space (`#area`) with black either side. `fitStage`
  takes the picture's width (`pxW`) and returns the box, its offset and `msgScale` (below). `uiScale` counts a room's
  box as its 320 share, so the sheet is never scaled by a room.
- **The icons** (`js/engine/ui.js` `iconButton` / `setIcon`): Look, Use, Help and Sound are `<button class="btn-icon">`
  holding Art Claude's 24 px picture at 48 CSS px, `image-rendering: pixelated`, no box, a 56 px target; the
  accessible name is the script's word (`ui.look` …), Sound's "Sound on" / "Sound off" with `aria-pressed`. The
  selected mode swaps to the `_on` picture (one of Look / Use at a time; `aria-pressed` kept too); Sound swaps
  `I_sound_on` / `I_sound_off`. Look, Use, Help at the top (72 px pitch), Sound alone at the foot (`order: 99`,
  `margin-top: auto`), the other screens' word buttons between (`colButton`, short labels: the column is narrow).
- **The wide room** (`js/screens/chapter.js`): the chapter loads the room's wide picture from its manifest's `wide`
  entry after the manifest (the manifest's `images` list does not name it). In the room states (`card`, `room`,
  `decide`, `ending`, `pcard`) the canvas is the room's width (`ctx.setScene(384)`; the stage refits), the wide picture
  is drawn at 0 and everything in the plate's pixels (the persona's patches, the wall painter and its covers, the
  sprites, the hero, the fronts, the tap marker) is drawn under `translate(inset, 0)`. A tap's room x is its scene x
  minus `inset`. The close-ups, the computer, the tools, the verdict and the summary are 320 as before: the canvas
  goes back to 320 for them and every `place()` percentage and pixel there is untouched. The persona's window measures
  from the room's own width: `talkWindow(where, patch, scale, margin, sceneW)` takes the patch shifted by the inset
  and the room's width. Without a wide picture (a manifest without the entry, or a load that fails) the room is the
  plate, 320, as it was.
- **The floors** (`js/chapters/ch1.js` to `ch4.js`): the front strip runs from x −32 to 351, the brief's polygons;
  room 5's is unchanged.
- **For the tests**: `window.__oq.sceneW` (the scene's width in its own pixels), `window.__oq.chapter.inset`,
  `.roomW` and `.wide`; `__oq.fit` now carries `pxW`, `areaW/H`, `sceneX/Y`, `msgScale`. `tests/e2e/_play.js` has
  `scenePx` and `tapRoom(page, x, y)` (a tap in room px, wherever the scene is); `tapSpot` uses them.

## Judgment calls

1. **The column is 72 px**, not the mock's 95: the brief says one width, enough for the 56 px targets, and Rick wants
   room reclaimed. The word buttons are 64 px wide, so every screen is in the narrow mode (short labels: Go, Roll,
   Prize) that already existed for 56 px columns. If Rick wants the long labels back, `COL_W` 104 does it and the
   rooms lose 32 px of width.
2. **The scene is centred in the space both ways.** At 844×390 a 384 room is 710×370 (31 px black either side); at
   667×375 it is width-bound, 595×309, with 23 px black above and below. The 320 screens are 592×370 and 568×355.
3. **The chapter's canvas switches width with its state** (384 in the room, 320 in a close-up) rather than drawing the
   320 close-ups inside a 384 canvas: the close-ups, the computer, the tools and the verdict stay pixel-identical and
   every overlay placed in per cent of the scene box stays where it was. The cost is the box narrowing when a close-up
   opens and widening when it closes (a cut anyway). The title card is on the 320 box; the room widens as it opens.
4. **The windows over a room shrink with the room, to a floor** (`msgScale`, `--msg-scale`): at 667×375 the wide room
   is 309 px tall where the 320 scene was 355, and the persona's two-line window at its fixed 24 px type covered the
   hero's head in rooms 2 and 3 (brief 18's rule, `tests/e2e/talk-window.test.js`). The window's type, its name and
   its vertical padding scale by the room's pixel against the 320 scene's, never under 16/18 (the name's 16 px floor),
   and 1 wherever the room is as big (844×390 and 800×360 are height-bound: no change). At 667×375 the ratio is 0.873,
   held at the floor 0.889: 24 → 21.3 px type, the name 16 px, and the window ends 3.4 px above his head in room 2.
   This is a design change Cloud Claude and Rick should see: it keeps brief 18's rule on the 667 phone at the cost of
   smaller text there. The alternative, a one-line window on that phone, I did not take.
5. **`NARRATE_W` does not exist** in the code (the brief names it): narration windows are the `.msg` rule, centred in
   the overlay, which is the scene box, so they already measure from the room's own edges.
6. **A hero at the floor's edge is half off the canvas**, as before at x 0 and 319: the floors reach −32 and 351 and his
   feet's centre may stand there. The browser test holds that his box reaches onto the new side, not that it is whole.
7. **The wide picture is loaded by the chapter**, not by `loadManifest`: the manifest's `images` list is what the loader
   loads, and the wide file is outside it (`assets/` is off limits). It is awaited with the manifest, within the card's
   6 s wait; a failure leaves the room 320.
8. **The right column's safe-area padding stays as it was** (`padding-right: env(safe-area-inset-right)`): on a notched
   phone turned notch-right the column is narrowed by the inset, as the old columns were. Not changed here.
9. **The persona card lies over the whole space the scene is centred in** (`#area`), sized by its height (`--area-h`),
   not by the scene box: on the 667 phone the letterboxed room is 309 px tall and a card sized by it set its type at
   12.5 px, under the 14 px floor of brief 07's test. Over the space it is as big as it was (the space is 355 px tall,
   the old scene 346), and its dim covers the black bands too. `ctx.area` is the handle; the card's close taps are its
   own. At 844×390 nothing changes (the space and the room are both 370 tall).
10. **Existing assertions changed, for what the brief changes** (none weakened):
   `tests/stage.test.js` rewritten for one column (eight tests, two sizes and a desktop, both widths, `msgScale`);
   `tests/manifest.test.js`: the shell's shape; `tests/e2e/shell.test.js`: no left column, the column's width, the
   scene centred, Sound on screen; `tests/e2e/phone-shell.test.js`: Sound's picture instead of its "on"/"off" text, a
   56 px target; `tests/e2e/menu.test.js`: the area's edge instead of the left column, the claimed button's name
   (its short label shows); `tests/e2e/talk-window.test.js`: the name's size is 18 × `msgScale`, 16 or more (call 4);
   every test that turned CSS px into room px with 320 reads `window.__oq.sceneW`, and in a room adds the inset
   (`chapter`, `talk-window`, `scenarios`, `painted-hero`, `feedback-art`, `ending`, `intro`, `title`,
   `walk-preview`, `_play`); the tests that read canvas pixels at plate coordinates in a room add the inset
   (`chapter`'s room 3 and room 4 wall tests, `feedback-art`, `build`); the persona card is measured against the
   space (`chapter`); the talk window's portrait height scales with `msgScale` (`chapter`, call 4);
   `tests/e2e/weight.test.js` lists the Sound icon among the shell's files.

## Tests added

- `tests/stage.test.js` (rewritten): the column's one width; 844×390 and 667×375 for a 320 and a 384 picture (the box,
  its offset, the ratio, inside the space); phone, tablet, desktop and portrait sizes never overflow; `uiScale`;
  `msgScale` (1 where the room is as big, the floor at 667×375, following the room between).
- `tests/e2e/icon-column.test.js` (new, 12 tests, both phone sizes): every screen (title, creator Face and Kit, intro,
  menu with Claim, card, room, wall close-up) has no left column and every button in the right column, inside the
  viewport, none overlapping, none overflowing its label, in the order Look / Use / Help … Sound; a room is 384 room
  px across with its new left side painted; Look / Use / Help / Sound are the 24 px pictures at 48 px with the
  script's names, 56 px targets, no box; Use starts selected, Look toggles the `_on` pictures, Help speaks; Sound's
  picture and name follow its state; through the inset the wall, the persona and the computer answer taps, the
  close-ups are 320 and the room comes back 384; the hero walks into both new sides along the front in room 1 and not
  into room 5's; the persona's patch is the plate's own pixels at the inset (reduced motion, so the plate shows there);
  the other screens are 320, centred, left of the column.

## The three suites, as last run

| Suite | Result |
|---|---|
| `npm test` | **494 passed**, 0 failed |
| `python3 -m pytest tools/tests -q` (the main folder's `scratch/venv`) | **163 passed** |
| `npm run e2e`, files one at a time (`--test-concurrency=1`) | **215 passed**, 0 failed, 20 min (an earlier run under a load average of 10 took 40 min and showed the ten failures the second commit fixes) |

## Captures

`handbacks/2026-12-01-warp-icon-column/`: `room1-use-844x390.png` (room 1, Use selected), `sheet-844x390.png`,
`title-844x390.png`, `room2-667x375.png`.

## For Cloud Claude or Rick to look at

- Call 4, the windows' scale on the 667 phone (`MSG_SCALE_MIN` in `js/engine/stage.js`, `--msg-scale` in
  `css/game.css`).
- Call 1, the column's width (`COL_W`), and with it the short labels on every phone.
- Call 3, the box changing width between a room and its close-ups.
- No string needs a script slot: the icons' names are the script's `ui.look`, `ui.use`, `ui.help`; Sound's
  "Sound on" / "Sound off" were already the shell's own words.
