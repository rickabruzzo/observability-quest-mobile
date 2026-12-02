# Art brief 13: the icon column, and the rooms made wider

Read `briefs/art/PROTOCOL.md` first. For **Art Claude** on Rick's personal account. Rick art directs; his
direction beats this brief. Branch `art/icons-and-wider-rooms` from `origin/era-look`; the pull request goes into
`era-look`.

## Why

Rick, 2026-12-01: "Instead of the ugly white buttons, can we have icons? An eye for look, a hand for use, '?' in a
circle for help, and a speaker icon with and without sound waves coming out for sound. Bring them all to one side
so we can reclaim some room. We can expand the room too with another round of generation so it feels a bit less
cramped."

His calls on the details: **the column goes on the right**; **the five rooms grow from 320 to 384 wide** (+20%), the
extra painted onto both sides so nothing in the middle moves; **only the rooms** for now (the title, the bedroom,
the menu and the sunrise keep their pictures).

Today a room sits between two black columns: Sound on the left, Look / Use / Help on the right, each a white
bordered button with a word on it. After this, one column on the right holds all four as icons, and the room takes
the width the left column had.

## 1. The icons

Five pictures, **24×24** each, on a clear background, `ui/`:

| File | What |
|---|---|
| `I_look.png` | an eye |
| `I_use.png` | a hand |
| `I_help.png` | a question mark in a circle |
| `I_sound_on.png` | a speaker with sound waves coming out |
| `I_sound_off.png` | the same speaker with no waves |

- **Drawn in pixels, by hand or in code**, as you drew the sun and the title's glint: hard edges, no anti-aliasing,
  a 1-px dark outline, two to four colours from the game's own palette. They sit on the black column, so they must
  read on black. No icon font, no icon set, nobody else's icons.
- The game shows them at whole-number sizes (2× on a phone, 48 CSS px), so a pixel must be a pixel.
- **The selected state**: Look and Use are a mode, and the player must see which one is on (today Use's border goes
  red). Design how that shows: a honey or red frame, a lit background tile, a second picture of the icon. If it
  needs pictures, deliver them as `I_look_on.png` and `I_use_on.png`.
- Show Rick the five on black at 2× and at 4×, with the selected state, before anything else, and a mock of the
  column at 844×390 beside a room.

## 2. The rooms, 384 wide

The five room plates in `art-drops/2026-11-13-era-look-rooms/`: `R1_exec_floor.png`, `R2_war_room.png`,
`R3_bullpen.png`, `R4_ops_room.png`, `R5_loft.png`, each 640×400. Deliver each at **768×400**: the room extended
**64 px on each side** of the plate (32 in the game's pixels).

- **The middle 640 columns must be the original plate, pixel for pixel.** Every persona's talking and blinking frame
  is cut against this plate, and the hero's floor, the hotspots and the persona's picture are measured on it, so
  one changed pixel in the middle breaks them. Generate the sides, then paste the original back over the middle and
  check the seam at 4×: the join must not show.
- **What goes in the sides is more of the same room**: the wall, the windows and the city through them, the floor
  running on. The floor must reach both new edges at the same height it has now, so the hero can walk into it.
- **Nothing new that looks like something to tap or someone to talk to**: no people, no screens with something on
  them, no doors, no signs, no words, no logos. Furniture already cut off at an edge can be finished; new furniture
  only as quiet set dressing.
- The same look as the room: palette, pixel size, light, the dither. References are the rooms themselves.
- The close-ups (`*_pc_closeup`, `*_wall_closeup`, `R1_monitor_closeup`), the talk frames and everything else in the
  drop stay as they are.

At most 5 tries a room. **Stop and show Rick** each room at 768×400 and at half size, the seam marked on a copy.

## Deliver

`art-drops/<date>-icons-and-wider-rooms/` with `ui/` (the icons, and the selected ones if you made them), the five
rooms at 768×400 under their own names, a mock of the room screen at 844×390 with the column on the right, and
`HANDBACK.md`: prompts, tries and picks, Rick's reactions, and measured at the game's size (384×200):

- for each room, where the floor meets each new edge (its top row at x 0 and at x 383);
- anything in the sides the hero should not walk through (a desk, a plant), with its box;
- the selected state, as built.

Cloud Claude then cuts the rooms in, moves every room's floor, hotspots and pictures across by the 32 new pixels,
and writes the Warp brief for the single column and the wider stage.

## Review (Cloud Claude, 2026-12-01)

Delivered and approved (`art-drops/2026-12-01-icons-and-wider-rooms/HANDBACK.md`), built in
(`handbacks/2026-12-01-cloud-icons-and-wide-rooms.md`). The chapters' positions stay in the plate's own pixels with
the wide picture's `inset`, rather than all moved by 32; only the floors reach into the new sides.

