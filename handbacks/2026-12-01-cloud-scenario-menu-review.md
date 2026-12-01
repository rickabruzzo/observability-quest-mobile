# Cloud Claude review: Warp brief 20, the scenario menu (2026-12-01)

Reviewed `warp/scenario-menu` (pull request #40): the hand-back, the whole diff, the four captures at both phone
sizes. `desktop/menu-review` is `era-look` with Warp's branch merged in and one fix on top. The merge was clean.

Warp's work is right and is the design: five lit windows cut 1:1 from the rooms the game already loads, the
solved state as Rick art directed it (grey room, the green tick in a circle, the lighter plate, no DONE word), the
coming-soon blinds, the longest hook whole at both sizes with room to spare, and the selectors the other tests use
kept. Its calls are sound. Two are Rick's to look at on a phone, below.

## Changed here

**"My prize" no longer runs out of its button at 667×375.** Every button in the side columns has a short label for
narrow columns ("Snd", "Go", "Roll"); the menu's My prize never had one, so on the smaller phone the whole phrase
ran past the 40 px button. It has `complete.show.short`, "Prize", in the script now. Claim fits as it is. A browser
test checks every side-column label fits its button at both sizes, Claim and My prize included; it failed on My
prize and passes now. (This was there before brief 20.)

**`menu.done` is gone from the script**, as brief 20 said: the menu no longer shows a DONE word.

The ending test now reads the My prize button's accessible name, which is the whole phrase at every size, instead
of its visible text.

## Suites

| Tree | Unit | Python | Browser |
|---|---|---|---|
| `warp/scenario-menu` as handed back | 492 | 158 | 201 |
| `desktop/menu-review` | 492 | 158 | 203 |

## For Rick's eye, on a phone

1. **The picture inside each window** has a 4 px strip of dark glass at each side (Warp's call 1: the design's
   frame and crop don't quite meet). Say if you want the room to fill the frame; it is one number.
2. **The sills** meet and read as one ledge across the facade, as the design's numbers have them.
