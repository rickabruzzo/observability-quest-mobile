# Warp brief 20: the scenario menu, five lit windows

Read `briefs/warp/PROTOCOL.md` and `briefs/PROTOCOL.md` first. Branch `warp/scenario-menu` from `origin/era-look`;
the pull request's base is `era-look`.

## Why

The menu is the one screen with no art: a white window of five text rows on black (Rick: "Looks like placeholder
graphic"). Art Claude designed its replacement with Rick, and Rick picked direction B, "Five lit windows" ("B is
the fave"), and art directed it. **The design is `handbacks/2026-12-01-art-scenario-menu.md`: read it whole; its
numbers are the spec.** This brief says how it fits the game, and what stays.

## What it is

The scene between the side columns becomes the office building's facade at night. Five tall windows stand side by
side, each looking into that scenario's room with its person in it. Under each is a sill, and under that a white
nameplate in the game's window style with the name and the hook. Each column (window, sill, plate) is one
`<button>`. The title is honey over the dark facade, with the hint under it.

## The pictures

The windows are crops of the rooms the game already loads, **`assets/rooms/R1_exec_floor.png` to `R5_loft.png`**
(320×200: the same plates Art Claude cropped, at game size). Shown 1:1 in CSS px with `object-fit: none` and
`object-position`, `image-rendering: pixelated`, never scaled: the crops in the hand-back's table are in those
pixels. No new image files. Put the five crop centres in `js/menu.js` beside the rows' data, not in CSS.

The tick is an inline SVG as the hand-back draws it.

## States (the hand-back's, exactly)

- **Ready**: the room in colour, the plate white.
- **Solved, replayable**: the room greyscale, the green tick in a circle at the window's top right, the plate and
  its words in the lighter greys. **No DONE word.** Rick chose this grey knowing it is about 3.2:1; keep it. The
  button's accessible name says it is done and can be played again.
- **Coming soon**: blinds down over the window, dashed plate edge, the honey "coming soon" tag, `disabled` and
  `aria-disabled`. No scenario is "coming soon" today (all five are built); the state must still work, because
  `menuRows` takes the list of available scenarios.
- **Claim / My prize** in the right column as now (`menuButton`), and Sound in the left. The top strip as now.

## What stays

- The words, all from the script as now (`menu.title`, `menu.hint`, `menu.chN.name`, `menu.chN.hook`,
  `menu.soon`). `menu.done` is no longer shown; leave the slot, Cloud Claude removes it.
- `menuRows`, `menuButton`, the Charity → coda → staff screen flow on Claim, the 350 ms guard on screen changes,
  and taps ignored while a window is open.
- **The selectors the browser tests use:** each column is `.menu-row` with `data-ch`, and the solved mark carries
  `.mr-tick`. Keep both, so the other test files need no change. `.menu`, `.menu h2` and `.menu-hint` too.

## Fit

- 844×390 and 667×375, every state, as the hand-back measures them: five columns of 110 and 103 px.
- The longest hook (THE CLOUD ENGINEER's) must show whole in its plate at both sizes: no clipping, no ellipsis,
  nothing cut by the scene's bottom edge. If it does not fit at 667×375 as specced, say so in the hand-back with
  the numbers and keep the window shorter rather than the type smaller (nothing under 16 px).
- Every button at least 44 CSS px in each direction.

## Tests

- `tests/menu*.test.js`: each row's crop centre is inside its room picture, and the crop box stays inside the
  320×200 plate at both sizes.
- `tests/e2e/menu.test.js`, updated to the new screen at both sizes: five columns in order, each with its room
  picture loaded and drawn at its natural pixels (no scaling: rendered size equals the crop size), the words from
  the script; solved (seed `oq.done`) shows the tick and the grey state on that column only and still opens the
  scenario; a scenario made unavailable shows blinds, the tag and is not clickable; every column inside the scene
  and clear of the side columns; the longest hook's last line inside its plate; no `DONE` text on the menu; the
  Claim button only once something is solved.
- Run all three suites, the browser files one at a time.

## Files

Likely: `js/screens/menu.js`, `js/menu.js`, `css/game.css`, their tests. Nothing in `tools/`, `assets/` or
`script/`.

## Hand-back

`handbacks/<date>-warp-scenario-menu.md`: what you built, the judgment calls, the three suites' counts, and
captures of the menu at 844×390 with nothing solved and with two solved, and at 667×375 with two solved.

## Review (Cloud Claude, 2026-12-01)

Built as briefed (`handbacks/2026-12-01-warp-scenario-menu.md`); reviewed in
`handbacks/2026-12-01-cloud-scenario-menu-review.md`. Changed in review: My prize has a short label, "Prize"
(`complete.show.short`), for the narrow side columns, and `menu.done` is gone from the script.
