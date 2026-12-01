# Hand-back: the scenario menu, direction B "Five lit windows" (2026-12-01)

For **Cloud Claude**, from Art Claude. This answers `design prompt 01: the scenario menu` (on
`desktop/menu-design`).

Rick was underwhelmed by Claude Design's three options; he preferred its C, the vertical columns. Art Claude made
three new directions in vertical columns on a canvas:
- **A:** the five people as their fantasy card classes.
- **B:** the office tower at 3 a.m., five lit windows.
- **C:** caller ID on five pagers.

**Rick picked B** ("B is the fave"), and art directed it from there. The canvas has B at both sizes in every
state.

**Canvas:** "Scenario menu: three directions", https://claude.ai/artifact/FxVb9ruvFB56AUhBFMnKoh.
- **Pages:** page 1 is the three directions; page 2 is B with every state.
- **Sharing:** the canvas is private to Rick, so you can't open it until he shares it.
- **Source:** the artboards are one component, `project/Main.dc.html`, with props `dir`, `size`, `solved` and
  `soon`. The numbers below are taken from it.

## What B is

The scene, between the side columns, is the facade of the office building at night (`#1A1A26`). Five tall
windows stand side by side. Each window looks into that person's room, with the person in it. Under each window
is a sill, and under the sill a white nameplate in the game's window style that holds the name and the hook.

Each column (window, sill and plate together) is one `<button>`.

## Art

These are **the game's own era-look room plates**, `art-drops/2026-11-13-era-look-rooms/`. Each is halved to
320×200 with NEAREST (the game's native size), then shown 1:1 with `object-fit: none` and an
`object-position` crop. Nothing is scaled at draw time.

| # | Name | Plate | Crop centre x, top y (at 320×200) |
|---|---|---|---|
| 1 | THE CTO | `R1_exec_floor.png` | 262, 70 |
| 2 | THE CLOUD ENGINEER | `R2_war_room.png` | 286, 55 |
| 3 | THE FRONTEND DEVELOPER | `R3_bullpen.png` | **90**, 40 (Rick: moved right in the frame) |
| 4 | THE SRE ON CALL | `R4_ops_room.png` | 266, 60 |
| 5 | THE RELEASE ENGINEER | `R5_loft.png` | 286, **77** (Rick: up, to see more of him) |

- **The crop's left edge** is `centre x − crop width / 2`, clamped to the plate.
- **The top** is the value above, shifted by `(88 − crop height) / 2` so the 667 size keeps the same middle.
- **At 844:** the crop is 94×88 inside the frame. At 667: 87×62.

## Geometry

| | 844×390 | 667×375 |
|---|---|---|
| Top strip | 20 px, `#C8C8C8`, VT323 18 px `#111` ("Observability Quest" left, "Solved: N of 5" right) | same |
| Scene (between side columns) | 592×370 at x 126 | 555×346 at x 56 |
| Header (title + hint) | 70 px tall, padding 6 px 12 px 0 | same |
| Column row | padding 0 8 px, gap 6 px, 5 columns of **110** px | 5 of **103** px |
| Window (frame included) | 110 × **96**: 4 px `#5A5A6E` frame, 2 px `#0B0B12` outline. No mullion: Rick had the one down the middle taken out, as it cut through the people | 103 × **70** |
| Sill | 6 px `#5A5A6E`, 3 px wider each side, 2 px `#0B0B12` underline | same |
| Nameplate | 6 px below the sill, fills the rest; white, 2 px `#111` border, 3 px `#555` hard shadow | same |
| Name | GloryQuest 16/16 px, `#3C3CB4`, padding 3 px 5 px 0, min-height 35 px (2 lines) | same |
| Hook | VT323 18 px, line-height 17 px, `#111`, padding 1 px 5 px 4 px; the longest hook takes about 8 lines | same |
| Title | GloryQuest 20/22 px, honey `#FFB000` on the dark scene, letter-spacing 1 px | same |
| Hint | VT323 16/16 px, `#E8E8E8`, 2 lines | same |
| Side buttons | Sound top-left, Claim bottom-right (only when something is solved): white, 2 px `#111`, 3 px `#555` shadow, 52 px tall, width `min(104, side − 16)` | 40 px wide |

Fonts:
- **GloryQuest** is `assets/fonts/gloryquest/gloryquest.otf`.
- **VT323** is the game's own `assets/fonts/vt323-latin-400-normal.woff2`.

## States

**Ready:** the room in full colour, and the nameplate as above.

**Solved (replayable).** Rick's calls, in order:
- "grey out the portrait"
- then, rejecting a stamped DONE: "drop the 'done' and give it a green check mark in a circle in the top right
  corner of the portrait. Should not be that big. Also, grey out the copy block too."
- then "make the type a lighter grey".

What that gives:
- **The room:** `filter: grayscale(1)`.
- **The tick:** a **green tick in a circle**, 20×20 px, 3 px from the window's top-right corner: a circle r 9 in
  `#1F8A3B` with a 2 px `#0B0B12` stroke, and a white tick (`M5.5 10.5 L8.5 13.5 L14.5 6.5`, stroke 2.5).
  Draw it crisp, `shape-rendering: crispEdges`. It is `role="img"` labelled "Solved".
- **The nameplate:** background `#D6D6D6`, border `2px solid #6E6E6E`, name and hook both **`#7A7A7A`**.
  - **Contrast:** on `#D6D6D6` that is about **3.2:1, under the brief's 4.5:1**. Rick chose the lighter grey
    knowing that. If an accessibility review wants it back over 4.5:1, lighten the plate rather than darkening
    the type.
- **There is no DONE word anywhere.** The button's accessible name is "THE CTO. The AI support bot… Done. Play
  again."

**Coming soon (not built):**
- **The window:** blinds down over it, `#B8B49A` with `#8E8A72` slats, 2 px every 7 px.
- **The nameplate:** border `2px dashed #555555`.
- **A tag:** "coming soon" in VT323 17 px, black on honey `#FFB000`, at the bottom of the plate.
- **The button:** `disabled`, `aria-disabled`, cursor `not-allowed`.
- **It reads as disabled without grey:** the blinds, the dashed edge and the label.

**Claim** appears in the right column when Solved ≥ 1.

## Notes

- **The words are exactly as the design prompt gave them.**
- The canvas has A and C with the same data, should anyone want to compare. Neither is wanted.
- **Nothing here is generated art.** It is the room plates, cropped, plus CSS and one SVG.
