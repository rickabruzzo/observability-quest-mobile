# Warp hand-back: brief 20, the scenario menu, five lit windows (2026-12-01)

Branch `warp/scenario-menu` from `origin/era-look` (12775a8). Pull request into `era-look`.

## What I built

- **The windows' data** (`js/menu.js`): `WINDOWS` holds each scenario's plate (`assets/rooms/R1_exec_floor.png` to
  `R5_loft.png`, 320×200) and its crop centre column and top row from the design's table (room 3 at 90, room 5 at 77).
  `menuLayout(sceneW, sceneH)` gives the columns for a scene: five of `floor((sceneW − 16 − 24) / 5)` (110 at 844×390,
  103 at 667×375), the glass `col − 16` wide (94, 87), 88 rows tall when the scene is 370 or taller and 62 below that,
  the window 8 more with its frame (96, 70). `cropBox(ch, layout)` is the plate pixels shown: centred on the column,
  the top shifted by `(88 − h) / 2` so both heights share a middle, clamped inside the plate (rooms 2 and 5 sit at the
  plate's right edge). `menuRows`, `menuButton`, `parseDone` and the rest are untouched.
- **The screen** (`js/screens/menu.js`): the scene is the facade (`#1A1A26`), the title honey over it with the hint under,
  then five `<button class="menu-row" data-ch>` columns: a window (the room `<img>` at the crop's size, `object-fit:
  none`, `object-position` the crop's negative offset, `image-rendering: pixelated`, a 2 px mullion over it), a sill,
  and a white nameplate with the name and the hook. Solved: `grayscale(1)` on the room, the inline SVG tick (`.mr-tick`,
  `role="img"` "Solved", 20×20, 3 px in from the window's top right), the plate `#D6D6D6` / `#6E6E6E` with both words
  `#7A7A7A`; no DONE word; the accessible name is "NAME. Hook. Done. Play again." Coming soon: blinds over the glass,
  a dashed plate edge, the honey "coming soon" tag at the plate's foot, `disabled`, `aria-disabled`, `not-allowed`.
  Claim / My prize in the right column and the Charity → coda → staff flow as before; taps while a window is open are
  ignored; the 350 ms guard is the game's, unchanged. The columns are laid out again on a window resize.
- **For the tests:** `window.__oq.menu` has `layout`, `available` and `setAvailable(list)`, so a browser test can see
  the coming-soon state while all five scenarios are built.
- **CSS** (`css/game.css`): the menu block rewritten to the design's numbers (header 70 px; GloryQuest 20/22 title with
  1 px tracking; VT323 16/16 hint; 4 px `#5A5A6E` frame with a 2 px `#0B0B12` reveal; 6 px sill plus a 2 px underline,
  3 px wider each side; plate 2 px `#111` with the 3 px `#555` shadow; name GloryQuest 16/16 `#3C3CB4`, min-height 35;
  hook VT323 18/17 `#111`). The old drawn `.mr-tick` rule is gone.

## Fit

Both sizes, every state, every column inside the scene and clear of the side columns, every button 44 px or more.
**THE CLOUD ENGINEER's hook shows whole at both sizes**, measured in the browser (`scratch/measure.mjs`, the last
line's rect against the plate's inner bottom): 8 lines at 844×390, the plate 184 px tall, 8 px spare under the last
line; 8 lines at 667×375, the plate 186 px tall, 10 px spare. The plates end 6 px above the scene's edge at both sizes.
The browser test holds this (`hookOverflow`, the hook's last line against the plate's bottom border and the scene). The window stayed at the design's height
at both sizes; nothing under 16 px.

## Judgment calls

1. **The frame's inner 2 px reveal is drawn over the picture** (`.mr-window::after`), and the glass is 4 px wider than
   the picture each side: the design's window (110 wide, 4 px frame, 2 px outline) and its crop (94 wide) do not meet
   in one box model, so the picture is the crop's exact size and the dark glass shows 4 px either side of it. If Rick
   wants the picture to fill the frame, `FRAME` in `js/menu.js` goes from 8 to 4 and the crops widen by 8.
2. **Which window height a scene gets** is by its height: 370 and up takes the 88-row glass, under that the 62-row one.
   So 800×360 (scene 340 tall) gets the short window, 932×430 (410) the tall. Only the two spec sizes are tested.
3. **Columns take the scene's width** (`floor((sceneW − 40) / 5)`), the glass `col − 16`: the two phones get the
   design's exact numbers, a wider phone a wider window with more room. On a desktop window the menu stays at
   phone type sizes (as before: the sheet scales, the menu never did).
4. **The accessible words "Done. Play again." are in `js/screens/menu.js`**, not the script: the brief gave the
   wording and the script has no slot. `menu.done` is left in the script, unused.
5. **`__oq.menu.setAvailable`** is a test hook that re-renders the columns with another list of built scenarios: the
   only way to see the coming-soon state in a browser while all five are built.
6. **The captures are committed** under `handbacks/2026-12-01-warp-scenario-menu/` (four PNGs, about 350 KB): the
   three the brief asks for and one of the coming-soon state.
7. **Existing assertions changed, for what the brief changes** (none weakened): `tests/e2e/menu.test.js`'s first two
   tests (the white window's rows) replaced by the six below, and the solve test no longer reads `.mr-mark` for DONE
   (it checks `.done` and that DONE is nowhere on the menu).

## Tests added

- `tests/menu.test.js`: `WINDOWS` (the five plates and centres), `menuLayout` at both phone sizes and two others,
  `cropBox` inside the plate at four scene sizes, the shared middle, the clamping at the right edge.
- `tests/e2e/menu.test.js`, at 844×390 and 667×375: five columns in order, each room picture loaded (320×200) and
  drawn at the crop's size with the crop's `object-position`, the words from the script, inside the scene and clear
  of the side columns, the hook and the plate not overflowing, the last line inside the plate; no DONE, no "coming
  soon", no number; no Claim until something is solved; column 3 opens scenario 3. Two solved (seeded `oq.done`): the
  tick and the greys on those two only, the tick 20×20 and 3 px in, the accessible name ends "Done. Play again.",
  Claim shown, the column still opens the scenario. One made unavailable: blinds, the tag, `disabled`,
  `aria-disabled`, `not-allowed`, a tap leaves the menu where it is, the rest still open.

## The three suites, as last run

| Suite | Result |
|---|---|
| `npm test` | **492 passed**, 0 failed |
| `python3 -m pytest tools/tests -q` (the main folder's `scratch/venv`) | **158 passed** |
| `npm run e2e`, files one at a time (`--test-concurrency=1`) | **201 passed**, 0 failed, 22 min (the Mac's load average sat between 8 and 19 throughout) |

## Captures

`handbacks/2026-12-01-warp-scenario-menu/`: `menu-844x390-none.png`, `menu-844x390-two-solved.png`,
`menu-667x375-two-solved.png` (scenarios 2 and 4 solved), and `menu-844x390-one-coming-soon.png` (scenario 3 made
unavailable through the test hook).

## For Cloud Claude or Rick to look at

- `js/menu.js` `FRAME` and `menuLayout`: the picture's width against the frame (call 1) and the height rule (call 2).
- The sills: 3 px wider than their windows with a 6 px gap, they meet and read as one ledge across the facade. That is
  the design's numbers; say if the gap should show.
- No string needs a script slot beyond the accessible "Done. Play again." (call 4), which is never shown.
