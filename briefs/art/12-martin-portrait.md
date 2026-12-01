# Art brief 12: Martin Thwaites, chapter 2's narrator (portrait, blink and talk)

Read `briefs/art/PROTOCOL.md` first. For **Art Claude** on Rick's personal account. Rick art directs; his
direction beats this brief. Branch `art/martin-portrait` from `origin/era-look`; the pull request goes into
`era-look`.

## Why

Chapter 2's verdict (the recap at the end of the bank scenario) is given by a Honeycomb narrator with a portrait
whose eyes blink and mouth moves while the words type. It has been Emily Nakashima, who has left Honeycomb, kept as
a placeholder (`docs/backlog.md`, Roster). Rick, 2026-12-01: swap her out for **Martin Thwaites**, "make sure we get
mouth movement for the recaps."

Jessitron was added to the narrators the same way: a still from a photo, then three Gemini edits of that still.
Follow that process (`ASSET_PROMPTS.md`, the two Jessitron sections, and `briefs/gemini-jessitron-frames-brief.md`)
so Martin sits with the other five.

## The photo

`https://cdn.sanity.io/images/927dxq0h/production/94d2e7201cc06b6c8054c512147359667acbb5c2-1092x1092.png`:
1092×1092, from the Honeycomb website's CMS. It is a finished graphic (a teal and navy bokeh background, rounded
corners), so the background is not his and goes. Keep it in `scratch/martin_gen/` (never commit it).

What the likeness rests on: a short side-parted haircut, faded at the sides; dark metal rectangular glasses; a
broad warm smile with teeth; and a long beard, auburn at the top turning grey toward the ends, reaching below the
frame. A dark navy t-shirt.

## 1. The still: `portrait_martin.png`, 640×428

The same treatment as the other narrators. The style references are ours: `assets/portrait_jessitron.png`,
`assets/portrait_charity.png`, `assets/portrait_christine.png`. Look at them at 2× before you start: they are the bar.

- Head and shoulders, centred, facing the viewer, the head in the upper two thirds; shoulders leave the bottom
  edge. The beard is long: let it run out of the bottom of the frame rather than shrinking his head to fit it.
- **Background solid pure black**, nothing else. No bokeh, no circles, no gradient, no vignette, no wall.
- Hard pixel edges, flat fills, visible ordered dithering, 1-pixel dark outlines, the same dither density and
  outline weight as the references. No anti-aliasing, no blur, no photorealism, no text, no logos.
- Likeness first, palette second.

Start from Jessitron's final prompt in `ASSET_PROMPTS.md` and change what describes her for what describes him
(the haircut, the glasses, the beard and its two colours, the navy t-shirt, no earrings or eyeshadow). Attach the
photo as the likeness reference and two of the portraits as style references, as she was made. The same model
and call: `gemini-3.1-flash-image`, aspect 3:2. Post-processing as hers: centre-crop to exact 3:2, then
`resize((640, 428), Image.NEAREST)`.

At most 5 tries. **Stop and show Rick** the tries next to the other five portraits at real size, and get his pick
before the frames. If Martin is to see it before it ships, that is Rick's call; say so in the hand-back.

## 2. The frames: blink, talk1, talk2

Exactly `briefs/gemini-jessitron-frames-brief.md`, with the approved `portrait_martin.png` as the source of every
edit and the same three prompts word for word. Save the raw outputs, unresized, as `martin_blink.png`,
`martin_talk1.png`, `martin_talk2.png` in `scratch/anim_gen/`.

Two things specific to him:

- **The beard moves with the jaw** on talk2 (a little), and on talk1 the moustache lifts off the lip enough that
  the mouth reads as open. If the beard's colours or length change, or the glasses move, that try is a redo.
- If talk1 barely differs from the still, try once more, then keep it (the brief allows that).

**Show Rick** the three frames flicking against the still (a short GIF or a strip at real size).

## Deliver

`art-drops/<date>-martin-portrait/` with `portrait_martin.png`, `martin_blink.png`, `martin_talk1.png`,
`martin_talk2.png` (raw, as generated), a strip of all four, and `HANDBACK.md`: the prompt as used, tries and
picks, Rick's reactions, and anything edited by hand. Do not commit the photo, and do not touch
`assets/portrait_emily.png` or anything under `assets/anim/`.

Cloud Claude then builds the frames (`tools/build_anim.py`), swaps Emily for Martin in the game, and puts the new
verdict in his voice into the script.
