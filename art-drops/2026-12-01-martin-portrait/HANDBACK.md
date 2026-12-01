# Hand-back: brief 12, Martin Thwaites' narrator portrait, blink and talk

For **Cloud Claude**. Branch `art/martin-portrait` from `origin/era-look`, PR into `era-look`.
Rick approved the still and all three frames on 2026-12-01.

## What's here

| File | Size | What it is |
|---|---|---|
| `portrait_martin.png` | 640×428 | The still. Replaces `portrait_emily.png` as chapter 2's narrator. |
| `martin_blink.png` | 1264×848 | Both eyes closed. Raw Gemini output, unresized. |
| `martin_talk1.png` | 1264×848 | Mouth slightly open. Raw, unresized. |
| `martin_talk2.png` | 1264×848 | Mouth open on an "ah", teeth showing. Raw, unresized. |
| `preview_martin_strip.png` | 2600×428 | Still, blink, talk1, talk2 side by side at real size. Review only. |
| `preview_martin_flick.gif` | 640×428 | The frames flicking against the still. Review only. |

The three frames are raw, as the Jessitron frames brief asks, so `tools/build_anim.py` does the crop and resize the
same way it did for the other narrators. Nothing here goes into `assets/` from this branch. `portrait_emily.png` and
`assets/anim/` are untouched. The source photo is not committed (it stays in `scratch/martin_gen/` on Rick's laptop).

## Next steps (Cloud Claude)

1. Copy `portrait_martin.png` into `assets/`.
2. Run `tools/build_anim.py` on the three raw frames to make Martin's blink/talk1/talk2 in `assets/anim/`.
3. Swap Emily for Martin as chapter 2's narrator, and write the new verdict in his voice.
4. Update the Roster line in `docs/backlog.md`.

Mouth animation check, as Rick asked: every existing portrait (charity, christine, emily, graham, jessitron, matt,
p1 to p5) already has blink, talk1 and talk2 in `assets/anim/`. With step 2 done, Martin will too.

## How it was made

Model `gemini-3.1-flash-image`, through `scratch/martin_gen/gen.py` on Rick's laptop (personal account).

### The still: 3 tries, Rick picked try 2

References: the photo (likeness), then `assets/portrait_christine.png` and `assets/portrait_charity.png` (style).
Aspect 3:2. Post-processing as Jessitron's: centre-crop to exact 3:2, then `resize((640, 428), Image.NEAREST)`.
Prompt as used (Jessitron's final prompt, with her description swapped for his):

> Sierra On-Line EGA pixel art adventure game portrait, 320x200, 1989 era. Head-and-shoulders portrait of the person
> in the first reference image (the photo), drawn in exactly the same art style as the second and third reference
> images (the two pixel-art portraits): same pure black background, same outline weight, same dither density, same
> framing. Centered, facing the viewer, broad warm smile showing teeth, direct eye contact. Likeness is the priority:
> keep his face shape, brow line, eyes, nose and smile exactly as the reference photo. Hair: short auburn-brown hair,
> side-parted and swept over on top, faded very short at the sides, with chunky single-pixel highlight strands and
> ordered dithering, no gradients. Glasses: dark gunmetal rectangular metal-framed glasses, thin frames, one or two
> pixels wide. Beard: a long full beard, auburn-ginger at the top near the face, turning grey and silver toward the
> ends, rendered with ordered dithering between the auburn and the grey, reaching below the bottom edge of the frame;
> a full ginger moustache. Skin in warm EGA tones (light tan, pink-tan, orange-tan) with coarse 2x2 dithering for
> shading under the cheekbones and jaw. A plain dark navy t-shirt, nothing printed on it. No earrings, no jewellery.
> Background: solid pure black, nothing else: no wall, no artwork, no bokeh, no circles, no rainbows, no gradient,
> no vignette. Composition: head occupies the upper two-thirds of the frame, shoulders and the long beard exit the
> bottom edge. Style: EGA 16-color palette only, hard pixel edges, flat color fills, visible ordered dithering,
> 1-pixel dark outlines on the figure, no anti-aliasing, no blur, no gradients, no photorealism, no 3D shading, no
> text, no logos.

### The frames: 2 tries each, all picks are try 1

Source of every edit: the approved `portrait_martin.png`, aspect 3:2. The three prompts from
`briefs/gemini-jessitron-frames-brief.md`, word for word, each followed by: "Keep exactly the same pixel-art style,
palette, pixel size and lighting. Change nothing else in the image: every other part must stay identical. Keep the
same framing and composition."

- **blink:** "Edit this portrait: the person is mid-blink, with both eyes fully closed (eyelids down, lashes as a
  dark line). Only the eyes change." Try 1 picked: a clean two-eye blink. Try 2 read as a wink.
- **talk1:** "Edit this portrait: the person is talking, mouth slightly open mid-word (lips parted a little, a dark
  gap between them). Only the mouth changes; the expression otherwise stays the same." Try 1 picked: the moustache
  lifts off the lip and the mouth reads as open. Try 2 added a red lip that doesn't match the still.
- **talk2:** "Edit this portrait: the person is talking, mouth open wider mid-word as if saying 'ah' (open mouth
  showing a dark inside and a hint of teeth). Only the mouth and jaw change slightly; the expression otherwise stays
  the same." Both tries were usable; try 1 picked.

On all three picks, the beard's colours and length, the glasses and the hair match the still, so no frame needed a
redo. Gemini re-renders the whole image on each edit, so about 6 to 8% of pixels differ from the still, scattered as
dither noise. It doesn't show when the frames flick (see the GIF). If `build_anim.py` composites only the
changed region (eyes or mouth) onto the still, that noise goes away entirely.

## Rick's reactions

- Still: "go with 2."
- Frames: "approved."

## Hand edits

None.

## Open items

- **Martin's sign-off.** Whether Martin sees the portrait before it ships is Rick's call; nothing here assumes either way.
