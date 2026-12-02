// The stage (Warp brief 21): one thumb column on the right, one width on every screen; the scene is the picture's box
// (320×200, or 384×200 in a room) scaled to fit the rest of the width under the bar, height first, then width, centred.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fitStage, isPortrait, uiScale, COL_W, ICON_TARGET, MSG_SCALE_MIN } from '../js/engine/stage.js';

test('the column: one width on every screen, room for a 56 px target', () => {
  assert.equal(ICON_TARGET, 56);
  assert.ok(COL_W >= ICON_TARGET + 8, `${COL_W}`);
  for (const [w, h] of [[844, 390], [667, 375], [1280, 800]]) for (const pxW of [320, 384]) assert.equal(fitStage(w, h, { pxW }).colW, COL_W, `${w}x${h} ${pxW}`);
});

test('844x390, a 320 screen: height-bound, 16:10, centred in the space left of the column', () => {
  const f = fitStage(844, 390);
  assert.deepEqual([f.pxW, f.pxH], [320, 200]);
  assert.equal(f.sceneH, 370); assert.equal(f.sceneW, 592);
  assert.equal(f.areaW, 844 - COL_W); assert.equal(f.areaH, 370);
  assert.equal(f.sceneX, Math.floor((844 - COL_W - 592) / 2)); assert.equal(f.sceneY, 0);
  assert.ok(Math.abs(f.scale - 1.85) < 0.001);
});

test('844x390, a 384 room: height-bound too, 384:200, wider than the 320 screen and still inside the space', () => {
  const f = fitStage(844, 390, { pxW: 384 });
  assert.equal(f.sceneH, 370); assert.equal(f.sceneW, Math.floor(370 * 384 / 200));
  assert.ok(f.sceneW > 592 && f.sceneW <= f.areaW);
  assert.equal(f.sceneX, Math.floor((f.areaW - f.sceneW) / 2)); assert.equal(f.sceneY, 0);
  assert.ok(Math.abs(f.scale - f.sceneW / 384) < 1e-9);
});

test('667x375: the 320 screen fills the height; the 384 room is width-bound and sits centred with black above and below', () => {
  const a = fitStage(667, 375);
  assert.equal(a.sceneH, 355); assert.equal(a.sceneW, 568); assert.ok(a.sceneW <= a.areaW);
  const b = fitStage(667, 375, { pxW: 384 });
  assert.equal(b.sceneW, 667 - COL_W); assert.equal(b.sceneH, Math.floor(b.sceneW * 200 / 384));
  assert.ok(b.sceneH < 355); assert.equal(b.sceneX, 0); assert.equal(b.sceneY, Math.floor((355 - b.sceneH) / 2));
});

test('nothing off screen or negative at phone, tablet and desktop sizes, for both widths; the picture keeps its ratio', () => {
  for (const [w, h] of [[844, 390], [667, 375], [932, 430], [800, 360], [1024, 768], [1180, 820], [1280, 800], [1700, 1100], [390, 844]]) {
    for (const pxW of [320, 384]) {
      const f = fitStage(w, h, { pxW });
      assert.ok(f.sceneW >= 0 && f.sceneH >= 0 && f.sceneX >= 0 && f.sceneY >= 0, `${w}x${h} ${pxW}: ${JSON.stringify(f)}`);
      assert.ok(f.sceneX + f.sceneW <= f.areaW && f.areaW + f.colW === w, `${w}x${h} ${pxW}: overflow`);
      assert.ok(f.sceneY + f.sceneH <= f.areaH && f.areaH === h - 20, `${w}x${h} ${pxW}: too tall`);
      if (f.sceneW > 40) assert.ok(Math.abs(f.sceneW / f.sceneH - pxW / 200) < 0.02, `${w}x${h} ${pxW}: ratio`);
    }
  }
});

test('1280x800 desktop: the 320 screen is width-bound, the column its one width', () => {
  const f = fitStage(1280, 800);
  assert.equal(f.colW, COL_W); assert.equal(f.sceneW, 1280 - COL_W); assert.equal(f.sceneH, Math.floor((1280 - COL_W) / 1.6));
});

test('isPortrait', () => {
  assert.equal(isPortrait(390, 844), true);
  assert.equal(isPortrait(844, 390), false);
});

test('uiScale: 1 on phones, grows with the scene on big windows, never below 1; a room\'s wider box does not scale the sheet', () => {
  assert.equal(uiScale(fitStage(844, 390)), 1);
  assert.equal(uiScale(fitStage(667, 375)), 1);
  assert.equal(uiScale(fitStage(568, 320)), 1);
  const big = fitStage(1700, 1100);
  assert.ok(Math.abs(uiScale(big) - Math.min(big.sceneW / 592, big.sceneH / 370)) < 0.01 && uiScale(big) > 2.5);
  assert.equal(uiScale(fitStage(844, 390, { pxW: 384 })), 1);
  assert.equal(uiScale({ sceneW: 0, sceneH: 0, pxW: 320 }), 1);
});

test('msgScale: the windows over a room shrink with it where it is smaller than the 320 scene was, never under the name\'s 16 px floor; 1 everywhere else', () => {
  assert.equal(fitStage(844, 390).msgScale, 1); assert.equal(fitStage(667, 375).msgScale, 1); assert.equal(fitStage(1280, 800).msgScale, 1);
  assert.equal(fitStage(844, 390, { pxW: 384 }).msgScale, 1, 'at 844×390 the room is as tall as the 320 scene: no change');
  assert.equal(fitStage(800, 360, { pxW: 384 }).msgScale, 1);
  const f = fitStage(667, 375, { pxW: 384 }), base = fitStage(667, 375);
  assert.ok(f.scale / base.scale < MSG_SCALE_MIN, `at 667×375 the room's pixel is ${(f.scale / base.scale).toFixed(3)} of the 320 scene's: under the floor`);
  assert.equal(f.msgScale, MSG_SCALE_MIN, 'so the windows are held at the floor: the name at 16 px');
  assert.ok(18 * f.msgScale >= 16, 'the name stays at 16 px or more');
  const g = fitStage(720, 375, { pxW: 384 }), gb = fitStage(720, 375);
  assert.ok(g.msgScale < 1 && g.msgScale > MSG_SCALE_MIN && Math.abs(g.msgScale - g.scale / gb.scale) < 1e-9, `between the floor and 1 the windows follow the room: ${g.msgScale}`);
  assert.equal(fitStage(600, 375, { pxW: 384 }).msgScale, MSG_SCALE_MIN, 'a narrower phone: held at the floor');
  assert.equal(Math.round(MSG_SCALE_MIN * 18), 16);
});
