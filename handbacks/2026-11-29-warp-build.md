# Warp hand-back: brief 19, Build on the character sheet (2026-11-29)

Branch `warp/build` from `origin/era-look` (7a35f3d). Pull request into `era-look`.

## What I built

- **The setting** (`js/engine/hero-parts.js`): `build` in `OPTIONS`, `[1, 2]`, first in the list; `DEFAULT_HERO.build` is 1.
  `sanitizeHero` needed no change: a saved hero without a build is 1, an unknown value (`3`, `'fem'`, `null`) is 1, a `'2'`
  from the DOM is 2, and an old `body` stays ignored. `randomHero` rolls it with the rest.
- **The composer** (`js/engine/hero.js`): `buildOf(m, cfg)` picks the manifest entry a hero draws from: `m.builds[n]` when
  `n > 1` and the entry has bodies and heads, else the manifest itself (build 1). `composeFigure` takes the body, the head
  and the eyes from that entry; no beard when the entry says `beard: false`, whatever `cfg.beard` is; the glasses, the
  sunglasses and the mark as before. The cache key starts with the build. The figure carries `build` (the one drawn).
  `buildHasBeard(cfg)` is exported for the sheet. Nothing else in `js/` read `m.bodies` or `m.heads` (`bodyFor` checks
  a pose name exists, and the names are the same in both builds).
- **The sheet** (`js/creator-state.js`, `js/screens/creator.js`): `FACE_ROWS` is `build, skin, hair, style, beard`;
  `LABELS.build` is `Build`. The Build row's two choices are thumbnails of the current hero in each build (`THUMBED`),
  accessible names `Build 1` and `Build 2`, no words. `visibleRows()` leaves the Beard row out when the hero's build has
  no beard; `update()` rebuilds the rows whenever the rows shown differ from the rows wanted (a build change, or the
  sheet arriving), otherwise it redraws thumbnails and pressed state as before. The hero's beard setting is kept, so
  Build 1 again shows Beard pressed as it was. The big preview and the walk preview go through `composeFigure`, so
  they show the build at once; so do the rooms, the intro's room shots and the coda.
- **For the tests** (`js/screens/chapter.js`): `window.__oq.chapter.heroBox` carries `build`, the build drawn.
- `css/game.css`: untouched. Five rows are 224 px, within the Face page as Kit's four rows and note already were.

## Judgment calls

1. **The Build thumbnails are the head crop the other rows use** (`THUMB`, 40×44 from the anchor's column −20, row −36):
   the head, the neck and the shoulder line, at one figure pixel per canvas pixel. Her face is what reads apart; the
   body's difference (narrower hoodie, the hips) is below the crop. A crop that showed the chest would clip the mohawk
   and the afro, or need the figure drawn smaller than one pixel per pixel. If Rick wants more of the figure, it is a
   second crop constant and a `drawBuildThumb` beside `drawHeadThumb`.
2. **Beard's rule is the manifest's, not "build 2"**: the row goes when the build's entry says `beard: false`
   (`buildHasBeard`). Before the sheet is in, every row shows; `update()` on the sheet's arrival rebuilds them. Cost if
   wrong: on a slow load a build 2 hero sees Beard for the moment before the sheet lands.
3. **A build change rebuilds the rows** rather than hiding one in place: every thumbnail changes with the build anyway,
   and the rows below Beard (none) are the only ones that could move. The browser test holds the Build, Skin, Hair
   colour and Hair rows to the same boxes on both builds.
4. **A partial build entry (no bodies or no heads) is build 1 whole**, not piece by piece from two builds. `fig.build`
   says which was drawn.
5. **The captures are committed** under `handbacks/2026-11-29-warp-build/` (three PNGs, 190 KB): earlier hand-backs
   pointed at `scratch/`, which does not travel with the pull request, and the brief asks for them in the hand-back.
6. **Existing assertions changed, all for what the brief adds** (none weakened or removed):
   `tests/creator-state.test.js`: the default hero's shape, the option keys, the old saved hero's shape, `FACE_ROWS`;
   `tests/e2e/creator.test.js`: five Face rows, two more option buttons, the old saved hero's shape;
   `tests/e2e/painted-hero.test.js`: five Face rows with the sheet blocked (Beard shows then, since no build is known to lack one).

## Tests added

- `tests/creator-state.test.js`: the option and its default; a saved hero without a build, an unknown build, a DOM
  string; an old `body` ignored (and kept apart from `build`); `randomHero` gives both over 200 rolls.
- `tests/hero.test.js`: every fixture in `tests/fixtures/hero-painted-build2/` byte for byte with `build: 2` (nine);
  build 2 differs from build 1 in every body, and no build is build 1; a build 2 hero with `beard: 'short'` is the
  figure with `beard: 'none'`, in four views; glasses, sunglasses and the mark on build 2; her eyes from her entry;
  a manifest without `builds`, with `builds: {}`, or asked for build 3 or `'fem'`: build 1, nothing fails; the cache
  across builds and across a fresh sheet; the preview and the thumbnail draw her.
- `tests/e2e/build.test.js` (new, 8 tests): at 844×390 and 667×375, the Build row first with two painted, differing
  pictures named Build 1 and Build 2 and no text; Build 2 changes the preview, hides Beard, moves no other row, and
  Build 1 brings Beard back with the setting as it was (none, then short); the Face tab fits inside the scene on both
  builds and after RANDOM; Build 2 survives a reload and a hero saved without a build is 1; in room 1 `heroBox.build`
  is 2 and the scene's pixels inside the box are her figure at the box's scale (more than 85 % of them, and more than
  his figure matches).

## The three suites, as last run

| Suite | Result |
|---|---|
| `npm test` | **489 passed**, 0 failed |
| `python3 -m pytest tools/tests -q` (the main folder's `scratch/venv`) | **158 passed** |
| `npm run e2e`, files one at a time (`--test-concurrency=1`) | **195 passed**, 0 failed, 18.7 min |

A first full browser run had 6 failures and a chapter-only rerun 3 different ones, each a timeout after minutes of
stalling, while the Mac's load average was 56 (Rick's Chrome and macOS indexing daemons, nothing of mine). With the
load under 3, `chapter.test.js` passed 34/34 on this branch and on untouched `era-look`, and the full run above is
clean. Nothing was changed between the failing and the passing runs except the one row count in
`painted-hero.test.js` (call 6).

## Captures

`handbacks/2026-11-29-warp-build/`: `face-build1-667x375.png`, `face-build2-667x375.png` (the Face tab on each build),
`room1-build2-844x390.png` (a build 2 hero in room 1; `heroBox` read `{"scale":0.813,"body":"front","build":2}`).

## Not done, and what to look at

- The intro's close-ups stay the first build's, as the brief says.
- `js/screens/creator.js:10` (`THUMBED`) and `js/engine/hero.js` (`THUMB`): the crop choice in call 1, if Rick wants more
  of the figure in the Build row.
- No string needs a script slot: `Build` sits in `LABELS` with the other row labels, and `Build 1` / `Build 2` are the
  accessible names the other rows' pattern gives (`label value`).
