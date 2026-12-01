# Cloud Claude review: Warp brief 19, Build on the character sheet (2026-11-29)

Reviewed `warp/build` (e10b221, pull request #37): the hand-back, the whole diff, the suites, Warp's three
captures, and the Build row on a clean-shaven hero at 667×375. `desktop/build-review` is `era-look` (7a35f3d)
with Warp's branch merged in and one change on top. The merge was clean.

Warp's work is right and is the brief: `build` in the hero's settings with old saves loading as build 1, the
composer reading the build's own bodies, heads and eyes, no beard where the manifest says so, the cache keyed by
build, the Build row first on Face, and Beard leaving and coming back with the setting kept. Reading
`beard: false` from the manifest rather than naming build 2 is the better call.

## Changed here

**The Build pictures show the figure to the waist.** Warp reused the head crop, and with a beard the two read
apart. On a clean-shaven hero they did not: the two outlines differed in 8 pixels of 779, two near-identical faces.
The Build thumbnail is now the front figure from the top of the hair to 46 rows below the neck, scaled down to
fit the same box (whole rows and columns, the eyes kept), standing on its bottom edge with 2 px of air above the hair. His broad shoulders and her
narrower ones over a waist read at a glance, and the mohawk fits whole. The other thumbnails are as they were.

The browser test: for a clean-shaven hero with the standard hair and the mohawk, the outlines differ in at least
6% of the pixels (7% now; the face crop was 1%), the hair is not cut at the top and the figure reaches the bottom
edge. It failed on Warp's code and passes now.

## Suites

| Tree | Unit | Python | Browser |
|---|---|---|---|
| `warp/build` as handed back | 489 | 158 | 195 |
| `desktop/build-review` | 489 | 158 | 197 |

## For Rick's eye, on a phone

Make a hero, switch Build both ways, play into a room. The intro's close-ups are still his face only (open, in
`handbacks/2026-11-29-cloud-second-build.md`).
