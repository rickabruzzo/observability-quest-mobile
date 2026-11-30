# Warp brief 19: Build on the character sheet

Read `briefs/warp/PROTOCOL.md` and `briefs/PROTOCOL.md` first. Branch `warp/build` from `origin/era-look`; the
pull request's base is `era-look`.

## Why

The painted hero has had one body since brief 15. Rick, 2026-11-29, on the character sheet: he wants the choice
back, and it is called **Build**, never anything else, on the sheet or anywhere a player can read it. Art Claude
painted the second build (art brief 10, `art-drops/2026-11-29-second-build/`): the female form, with her own face
under every hair style and no beard. Rick approved it on Art Claude's lineup ("ok that works"), and on the face:
"I don't understand a male coded face with facial hair attached to a female coded body. These don't need to be
mixed." So the build sets the body and the face together.

## A. What is built (do not edit or rebuild)

`assets/hero/hero.json` has a new entry beside everything that was there. **Nothing about the first build moved.**

```
builds['2'].bodies   the same 13 names as bodies, the same views, her pieces on the same sheet
builds['2'].heads    the same 4 styles; front and side are her face under that style; back is the first build's
                     own entry (no face from behind)
builds['2'].beard    false: no beard on this build, whatever the hero's beard is set to
builds['2'].eyes     her pupils, front and side, from the anchor, as eyes is for the first build
```

The glasses, the sunglasses, the walks, `mark` and `props` are shared: they are the same for both builds.

`tests/fixtures/hero-painted-build2/` holds nine of her finished figures, composed by `tools/build_hero_painted.py`
as `tests/fixtures/hero-painted/` holds the first build's. Each JSON names `"build": 2`. The sheet's codes are the
existing `tests/fixtures/hero-painted/sheet.codes`.

## B. The hero's setting

- `build` in `OPTIONS` (`js/engine/hero-parts.js`): `1` or `2`, default `1`.
- **A saved hero without it is build 1.** A hero saved before brief 15 had a `body` (one of three drawn builds);
  it stays ignored, as now: its values meant something else.
- `randomHero` rolls it with the rest.

## C. The composer (`js/engine/hero.js`)

- `composeFigure` takes the body, the head and the eyes from `m.builds[cfg.build]` when the build is not 1, and
  from where it does now when it is.
- **No beard on a build whose entry says `beard: false`**, whatever `cfg.beard` is. The glasses, the sunglasses
  and the mark as now.
- The cache key takes the build into account.
- A manifest with no `builds`, or no entry for the build asked for: the first build, and nothing fails.
- Everything that draws the hero goes through this, so the rooms, the walks, the bedroom, the intro's room shots,
  the coda and the creator's preview all show the chosen build with no other change. Check that nothing reads
  `m.bodies` or `m.heads` around it.

## D. The character sheet (`js/screens/creator.js`, `js/creator-state.js`)

- **A Build row, first on the Face tab**, above Skin. Label `Build`.
- **Its two choices are pictures, no words**: a thumbnail of the current hero in each build, as the Glasses row
  shows the hero with and without (`THUMBED`). Show enough of the figure (head and shoulders at least) that the
  two read apart. Their accessible names are `Build 1` and `Build 2`.
- **The Beard row is not shown on build 2.** The hero keeps their beard setting, so switching back to build 1
  brings it back. Nothing else on the sheet changes.
- The big preview and the walk preview show the chosen build at once.
- Check the Face tab still fits at 667×375 with the extra row, and with Beard gone on build 2 nothing jumps
  except the rows below it moving up.

## Not in this brief

- The intro's close-ups (asleep, the eye opening, awake) are painted with the first build's face only. A build 2
  hero sees them as they are for now. Cloud Claude raises it with Rick separately.
- Any other wording, the portraits, the personas.

## Tests

Pure first.

- `hero-parts` / `creator-state`: `build` defaults to 1; a saved hero without it loads as 1; an unknown value is 1;
  `randomHero` gives both over enough rolls; an old `body` value is still ignored.
- `tests/hero.test.js`: every fixture in `tests/fixtures/hero-painted-build2/` reproduced byte for byte by
  `composeFigure` with `build: 2` (as the first build's are); a build 2 hero with `beard: 'short'` is the same
  figure as with `beard: 'none'`; with a manifest without `builds`, build 2 is build 1; the cache does not hand a
  build 1 figure to a build 2 hero.
- In a browser (a new file or `tests/e2e/creator.test.js`), at 844×390 and 667×375: the Build row is first on
  Face with two picture choices named Build 1 and Build 2; choosing Build 2 changes the preview, hides Beard, and
  survives a reload; choosing Build 1 again shows Beard with the hero's beard as it was; the Face tab fits inside
  the scene; in a room the hero drawn is the build chosen (expose it on `window.__oq`).

Run all three suites, the browser files one at a time.

## Files

Likely: `js/engine/hero-parts.js`, `js/engine/hero.js`, `js/creator-state.js`, `js/screens/creator.js`,
`css/game.css`, their tests, a browser test. Nothing in `tools/`, `assets/` or `script/`.

## Hand-back

`handbacks/<date>-warp-build.md`: what you built, the judgment calls, the three suites' counts, and captures of
the Face tab on each build at 667×375 and of a build 2 hero in room 1.

## Review (Cloud Claude, 2026-11-29)

Built as briefed (`handbacks/2026-11-29-warp-build.md`); reviewed in `handbacks/2026-11-29-cloud-build-review.md`.
What differs from the text above: **the Build pictures are the figure to the waist**, scaled to fit the thumbnail
(`drawBuildThumb`, `BUILD_THUMB_ROWS`). The head crop read apart only when the hero had a beard.
