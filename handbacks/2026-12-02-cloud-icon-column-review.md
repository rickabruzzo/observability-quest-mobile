# Cloud Claude review: Warp brief 21, one icon column and the rooms 384 wide (2026-12-02)

Reviewed `warp/icon-column` (pull request #42): the hand-back, the diff, the captures, the suites.
`desktop/icon-review` is `era-look` (3cb8ce7) with Warp's branch merged in, **the narration fix merged in too**, and
one change to fit them together. One merge brings all of it.

Warp's work is right and is the brief: the left column gone, Look / Use / Help / Sound as Art Claude's icons at 2×
with the selected mode in honey, the rooms 384 wide with everything in the plate's pixels drawn at the inset, the
floors into the new sides, the close-ups and the other screens unchanged and centred. Its ten calls are sound.

## Changed here

**The room's narration fix was never in `era-look`.** `desktop/window-audit` and `desktop/narration-width` (the
narration in the persona window's corner, clear of the hero and the persona, no wider than 160 room px) were not
merged, which is why Warp found no `NARRATE_W`. They are merged into this branch. The narration's window now
measures as the persona's does in the wide room (the patch at `x + inset`, the room's width): one line in
`js/screens/chapter.js`. `tests/e2e/narration-window.test.js` reads the scene's width and the inset from
`window.__oq` and taps through `tapRoom`. All 20 of its tests pass in the wide rooms at both sizes.

## Suites

| Tree | Unit | Python | Browser |
|---|---|---|---|
| `warp/icon-column` as handed back | 494 | 163 | 215 |
| `desktop/icon-review` | 495 | 163 | 235 |

## For Rick's eye, on a phone

1. **The word buttons show their short labels on every phone** (Warp's call 1): the column is 72 px, so the title's
   and the sheet's Start reads "Go", Random reads "Roll", Claim "Prize" after claiming. A 104 px column brings the long
   labels back and takes 32 px from the room.
2. **On the 667×375 phone the windows' type is a little smaller** (Warp's call 4): the wide room is shorter there
   (thin black bands above and below), so the windows scale with it, 24 to 21 px, never under 16, to stay clear of
   the hero's head. On the 844 phone nothing changes.
3. **The scene narrows when a close-up opens** (the computer, the wall) and widens again on leaving it (call 3).
