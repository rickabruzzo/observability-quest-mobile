# Cloud Claude: the icons and the wide rooms, built in (art brief 13) (2026-12-01)

Art Claude's drop (`art-drops/2026-12-01-icons-and-wider-rooms/`, approved by Rick) is merged into
`desktop/wide-rooms` with the asset build on top. **The game does not change with this branch**: the wide rooms and
the icons are new files beside the old ones, and Warp brief 21 (in this branch) switches to them.

## Built

- **The five rooms at 384×200** (`tools/build_rooms.py`, `WIDE`): `assets/rooms/<room>_wide.png`. The middle 320
  columns are the room picture the game draws today, byte for byte (the existing room pictures did not change on the
  rebuild); only the new 32 columns each side are colour-cut, to 64 colours. Each manifest gains `wide: { <room>:
  { image, w: 384, h: 200, inset: 32 } }`. The build refuses a wide plate whose middle is not the plate.
- **A call that differs from brief 13's last step**: every position in the chapters stays in the plate's own pixels,
  and the game draws everything `inset` to the right of the wide picture, instead of moving the numbers in ten
  files by 32. Only the floors reach into the new sides (brief 21 gives the four new polygons, in plate pixels:
  −32 to 351).
- **The seven icons** (`tools/build_ui.py`): `assets/ui/`, copied as drawn and checked (24×24, no soft edge, the
  selected pictures the same shape in other colours).

## Suites

| Tree | Unit | Python | Browser |
|---|---|---|---|
| `desktop/wide-rooms` | 492 | 163 | not run: no game file changed |

## Next

Warp: brief 21, one icon column on the right and the rooms 384 wide.
