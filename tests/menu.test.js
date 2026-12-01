import test from 'node:test';
import assert from 'node:assert/strict';
import { parseDone, serializeDone, recordDone, solvedCount, menuRows, parseCh, afterIntro, canClaim, SCENARIOS, AVAILABLE } from '../js/menu.js';
import * as menu from '../js/menu.js';
import { SCRIPT } from '../js/script.js';

test('five scenarios, in order; all five are built', () => {
  assert.deepEqual(SCENARIOS, [1, 2, 3, 4, 5]);
  assert.deepEqual(AVAILABLE, [1, 2, 3, 4, 5]);
});

test('completion is scenario → missteps, stored with a version; junk and unknown scenarios are dropped', () => {
  assert.deepEqual(parseDone(null), {});
  assert.deepEqual(parseDone('not json'), {});
  assert.deepEqual(parseDone('[1,2]'), {});
  const raw = serializeDone({ 1: 0, 3: 2 });
  assert.deepEqual(JSON.parse(raw), { v: 2, done: { 1: 0, 3: 2 } });
  assert.deepEqual(parseDone(raw), { 1: 0, 3: 2 });
  assert.deepEqual(parseDone('{"v":2,"done":{"1":0,"9":0,"2":-1,"4":1.5,"5":"x"}}'), { 1: 0 });
});

test('an old-format oq.done (scenario → score) reads without crashing: 100 is no missteps, anything else is one', () => {
  assert.deepEqual(parseDone('{"1":100}'), { 1: 0 });
  assert.deepEqual(parseDone('{"1":50,"2":100,"9":100,"3":"x"}'), { 1: 1, 2: 0 });
});

test('a replay keeps the fewer missteps', () => {
  let d = recordDone({}, 1, 2);
  assert.deepEqual(d, { 1: 2 });
  d = recordDone(d, 1, 0);
  assert.deepEqual(d, { 1: 0 });
  d = recordDone(d, 1, 3);
  assert.deepEqual(d, { 1: 0 });
});

test('the status bar counts solved scenarios', () => {
  assert.equal(solvedCount({}), 0);
  assert.equal(solvedCount({ 1: 0, 3: 4 }), 2);
});

test('menu rows: five, from the script, the built scenarios enabled, solved ones ticked — and no number', () => {
  const rows = menuRows(SCRIPT, { 1: 3 });
  assert.equal(rows.length, 5);
  assert.deepEqual(rows.map((r) => r.ch), [1, 2, 3, 4, 5]);
  assert.deepEqual(rows.map((r) => r.enabled), [true, true, true, true, true]);
  assert.equal(rows[0].name, SCRIPT['menu.ch1.name']);
  assert.equal(rows[0].done, true); assert.equal(rows[1].done, false);
  for (const r of rows) assert.deepEqual(Object.keys(r).sort(), ['ch', 'done', 'enabled', 'hook', 'name']);
});

test('?ch=N: a whole number 1..5, anything else is ignored', () => {
  assert.equal(parseCh('?ch=1'), 1);
  assert.equal(parseCh('?x=2&ch=5'), 5);
  for (const s of ['', '?ch=', '?ch=0', '?ch=6', '?ch=1.5', '?ch=abc', '?ch=1x', '?ch= 1']) assert.equal(parseCh(s), null, s);
});

test('after the intro: a built ?ch goes straight in, ?preview=1 goes to the preview room, anything else the menu', () => {
  assert.deepEqual(afterIntro('?ch=1'), { screen: 'CHAPTER', ch: 1 });
  assert.deepEqual(afterIntro('?ch=2'), { screen: 'CHAPTER', ch: 2 });
  assert.deepEqual(afterIntro('?ch=5'), { screen: 'CHAPTER', ch: 5 });
  assert.deepEqual(afterIntro('?ch=6'), { screen: 'MENU' });
  assert.deepEqual(afterIntro(''), { screen: 'MENU' });
  assert.deepEqual(afterIntro('?preview=1'), { screen: 'PREVIEW' });
});

test('the claim button: once one scenario is solved and the prize is unclaimed', () => {
  assert.equal(canClaim({}, false), false);
  assert.equal(canClaim({ 1: 2 }, false), true);
  assert.equal(canClaim({ 1: 0 }, true), false);
});

test('nothing exported is named for a score', () => {
  assert.deepEqual(Object.keys(menu).filter((k) => /score|^max_|per_scenario/i.test(k)), []);
});

// ---- the ending (Warp brief 17) ----
import { CLAIMED_KEY, parseClaimed, serializeClaimed, menuButton } from '../js/menu.js';
test('claimed: false at first, kept as oq.claimed beside oq.done', () => {
  assert.equal(CLAIMED_KEY, 'oq.claimed');
  assert.equal(parseClaimed(null), false); assert.equal(parseClaimed('0'), false); assert.equal(parseClaimed('junk'), false);
  assert.equal(parseClaimed(serializeClaimed(true)), true); assert.equal(parseClaimed(serializeClaimed(false)), false);
});
test('the menu\'s button: Claim when something is solved and nothing claimed; "My prize" once claimed; nothing when nothing is solved', () => {
  assert.equal(menuButton({}, false), null);
  assert.equal(menuButton({ 1: 2 }, false), 'claim');
  assert.equal(menuButton({ 1: 0 }, true), 'show');
  assert.equal(menuButton({}, true), 'show', 'claimed with nothing solved this session (a cleared oq.done): the prize is still theirs');
});

// ---- five lit windows (Warp brief 20; the design is handbacks/2026-12-01-art-scenario-menu.md) ----
import { WINDOWS, menuLayout, cropBox, PLATE_W, PLATE_H } from '../js/menu.js';
test('each scenario looks into its own room plate at game size, centred where Rick put it', () => {
  assert.deepEqual(Object.keys(WINDOWS).map(Number), SCENARIOS);
  assert.deepEqual(WINDOWS[1], { plate: 'assets/rooms/R1_exec_floor.png', x: 262, y: 70 });
  assert.deepEqual(WINDOWS[2], { plate: 'assets/rooms/R2_war_room.png', x: 286, y: 55 });
  assert.deepEqual(WINDOWS[3], { plate: 'assets/rooms/R3_bullpen.png', x: 90, y: 40 });
  assert.deepEqual(WINDOWS[4], { plate: 'assets/rooms/R4_ops_room.png', x: 266, y: 60 });
  assert.deepEqual(WINDOWS[5], { plate: 'assets/rooms/R5_loft.png', x: 286, y: 77 });
  assert.deepEqual([PLATE_W, PLATE_H], [320, 200]);
  for (const w of Object.values(WINDOWS)) assert.ok(w.x >= 0 && w.x < PLATE_W && w.y >= 0 && w.y < PLATE_H, 'the centre is inside the picture');
});
test('the layout at the two phone sizes is the design\'s: five columns of 110 with a 94×88 window, or 103 with 87×62', () => {
  assert.deepEqual(menuLayout(592, 370), { col: 110, crop: { w: 94, h: 88 }, win: 96 });
  assert.deepEqual(menuLayout(555, 346), { col: 103, crop: { w: 87, h: 62 }, win: 70 });
  const wide = menuLayout(656, 410);                                    // 932×430: the wide layout, columns take the width
  assert.equal(wide.col, 123); assert.equal(wide.crop.w, 107); assert.equal(wide.crop.h, 88);
  assert.equal(menuLayout(544, 340).crop.h, 62, '800×360 takes the shorter window');
});
test('the crop box: centred on the room\'s point, the top kept to the same middle at either height, and never outside the 320×200 plate', () => {
  for (const [sw, sh] of [[592, 370], [555, 346], [656, 410], [544, 340]]) {
    const L = menuLayout(sw, sh);
    for (const ch of SCENARIOS) {
      const b = cropBox(ch, L), w = WINDOWS[ch];
      assert.deepEqual([b.w, b.h], [L.crop.w, L.crop.h]);
      assert.ok(b.x >= 0 && b.y >= 0 && b.x + b.w <= PLATE_W && b.y + b.h <= PLATE_H, `${sw}×${sh} ch${ch}: ${JSON.stringify(b)}`);
      assert.ok(w.x >= b.x && w.x < b.x + b.w && w.y + 44 >= b.y && w.y + 44 <= b.y + b.h + 1, `${sw}×${sh} ch${ch}: the point is in the crop ${JSON.stringify(b)}`);
    }
  }
  const a = cropBox(1, menuLayout(592, 370)), b = cropBox(1, menuLayout(555, 346));
  assert.deepEqual([a.x, a.y], [262 - 47, 70]);
  assert.deepEqual([b.x, b.y], [Math.round(262 - 87 / 2), 70 + 13], 'the shorter window keeps the same middle: 13 rows lower');
  assert.equal(cropBox(2, menuLayout(592, 370)).x, 320 - 94, 'the war room\'s centre is near the right edge: clamped');
  assert.equal(cropBox(5, menuLayout(592, 370)).x, 320 - 94);
});
