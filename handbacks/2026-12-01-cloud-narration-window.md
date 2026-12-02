# Cloud Claude: the room's narration moves off the hero and the persona (2026-12-01)

Rick: "The biggest thing we need to fix is the text boxes right on top of the character's face, especially for the
intro copy before you can start moving around. Can you do an audit and move those boxes off into a corner that
doesn't cover the character or the NPC."

## The audit

Every window that opens with a room behind it, at 844×390 and 667×375:

- **The persona speaking**: already parked in the top corner away from them, clear of his head (brief 18).
- **Everything else in the room** (the opening line as a room starts, Look lines, the persona's Look line, a wrong
  choice's reply, the lines as the scenario is won): opened in the middle of the scene, the full width. **It
  covered the hero's head and chest in every room at both sizes** (2,000 to 3,800 room px²), and in room 3 the
  persona too.
- Over a close-up (the computer, the wall display, a tool): no hero there; unchanged.
- The bedroom intro draws its words on the pager and in the scroll, not in windows; the coda's windows already sit
  above his head (brief 17); the verdict sits beside the narrator's portrait (brief 12). Unchanged.

## What changed

A line that is not the persona speaking, with the room behind it (`room`, `decide`, `ending`), opens **where the
persona's window does**: the top corner away from them, no wider than the room beside their picture
(`talkWindow`). It takes **three lines** (`NARRATE_LINES`), the height of a persona's window with its name and two
lines, and **two** where three would touch his head where he stands: the window measures its full page's height
against the top of his hair (`clearAbove` in `js/engine/window.js`). Every word is still shown; a long line takes
more pages.

Where he stands decides it. Of 76 places tested (every point he walks to and five along the front of each room, at
both sizes), 72 take three lines; 4 take two, all in room 2 on the smaller phone, near the back where he stands
tallest on screen, and its opening line.

## Tests

- `tests/e2e/narration-window.test.js` (new, 20): in every room at both sizes, the opening line is in the persona
  window's corner, clear of his head and the persona's picture, every page full, every word shown; and a Look line
  clears his head and the persona at every stand point and along the front.
- `tests/conversation.test.js`: the narration's three lines are the persona window's height.
- `window.__oq.chapter.standAt(x, y)`: a test hook that stands him at a floor point, as a finished walk would.

| Tree | Unit | Python | Browser |
|---|---|---|---|
| `era-look` (a84fd1b) | 492 | 158 | 203 |
| `desktop/window-audit` | 493 | 158 | 223 |

## For Rick's eye, on a phone

The opening line of each room, and Look on a few things. The windows now cover the top of the room's picture in
that corner (in room 3, part of the wall display and the poster); the hero and the persona stay in view.

## Then: narrower (Rick, 2026-12-01)

Rick, on the first version: "The guitar one looks good, the system map box looks too big and dominates the screen.
Lets shrink the width some." The narration is now **never wider than half the room** (`NARRATE_W`, 160 room px),
about the guitar room's width (165): room 2's window, 207 across the system map, is 160 now, and the others match.
Still three lines a page (two where three would touch his head), so a long line takes a page or two more. The
browser test checks the width in every room at both sizes.

| Tree | Unit | Python | Browser |
|---|---|---|---|
| `desktop/narration-width` | 493 | 158 | 223 |

