// One icon column on the right and the rooms 384 wide (Warp brief 21): no left column anywhere; every button in the right
// column, inside the viewport, none overlapping; in a room the wide picture, 384 room px across, Look / Use / Help / Sound as
// icons at a whole-number scale with their accessible names, the selected mode in its _on picture; taps still work through the
// inset; the hero walks into the new sides (not in room 5); the persona's patch over its place; the other screens 320, centred.
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { startServer, windowed } from './_server.js';
import { SCRIPT } from '../../js/script.js';
import { CHAPTERS } from '../../js/chapters/index.js';
import { COL_W, ICON_TARGET } from '../../js/engine/stage.js';
import { insideFloor } from '../../js/engine/room.js';
import { openGame, throughIntro, dismiss, tapSpot, tapRoom, inState, scenePx, closeCard, winOpen } from './_play.js';

let server, browser;
before(async () => { server = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser?.close(); await server?.close(); });

const SIZES = [[844, 390], [667, 375]];
const into = async (n, page) => { await page.click('#class-card'); assert.equal(await dismiss(page), SCRIPT[CHAPTERS[n].enter]); await inState(page, 'room'); };
const settle = async (page) => { await page.waitForFunction(() => window.__oq.chapter.walking === false && window.__oq.chapter.pose === 'idle', null, { timeout: 9000 }); await page.waitForTimeout(700); };
/** Every visible button on the page: where it is, and whether it is in the right column, inside the viewport and holding its label. */
const buttons = (page) => page.evaluate(() => {
  const col = document.querySelector('#col-r').getBoundingClientRect();
  return [...document.querySelectorAll('button')].filter((b) => b.offsetParent !== null && b.closest('#col-r, #statusbar') !== null || b.closest('.col')).map((b) => {
    const r = b.getBoundingClientRect(), label = b.querySelector('.long, .short') && [...b.querySelectorAll('.long, .short')].find((s) => getComputedStyle(s).display !== 'none');
    const L = label?.getBoundingClientRect();
    return { id: b.id, x: r.left, y: r.top, w: r.width, h: r.height, inCol: r.left >= col.left - 0.5 && r.right <= col.right + 0.5, inView: r.left >= 0 && r.top >= 20 && r.right <= innerWidth + 0.5 && r.bottom <= innerHeight + 0.5,
      labelFits: !label || (label.scrollWidth <= label.clientWidth + 1 && L.left >= r.left - 0.5 && L.right <= r.right + 0.5 && L.top >= r.top - 0.5 && L.bottom <= r.bottom + 0.5) };
  }).sort((a, b) => a.y - b.y);                                                        // as the player sees them, top to bottom
});
function checkColumn(list, where) {
  assert.ok(list.length >= 1, `${where}: buttons`);
  for (const b of list) {
    assert.ok(b.inCol, `${where}: ${b.id} is not in the right column (${JSON.stringify(b)})`);
    assert.ok(b.inView, `${where}: ${b.id} is off screen (${JSON.stringify(b)})`);
    assert.ok(b.w >= 44 && b.h >= 44, `${where}: ${b.id} ${b.w}x${b.h}`);
    assert.ok(b.labelFits, `${where}: ${b.id}'s label runs out of it`);
  }
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const a = list[i], b = list[j];
    assert.ok(!(a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h), `${where}: ${a.id} overlaps ${b.id}`);
  }
}
const icon = (page, sel) => page.evaluate((s) => { const b = document.querySelector(s), im = b?.querySelector('img'); if (!im) return null; const r = im.getBoundingClientRect(), B = b.getBoundingClientRect(); return { src: im.getAttribute('src').split('/').pop(), nw: im.naturalWidth, nh: im.naturalHeight, w: r.width, h: r.height, bw: B.width, bh: B.height, label: b.getAttribute('aria-label'), pressed: b.getAttribute('aria-pressed'), render: getComputedStyle(im).imageRendering, bg: getComputedStyle(b).backgroundColor, border: getComputedStyle(b).borderTopWidth, complete: im.complete }; }, sel);
const stage = (page) => page.evaluate(() => { const sc = document.querySelector('#scene').getBoundingClientRect(), a = document.querySelector('#area').getBoundingClientRect(), c = document.querySelector('#col-r').getBoundingClientRect(); return { sceneW: window.__oq.sceneW, inset: window.__oq.chapter?.inset ?? null, scene: { x: sc.left, y: sc.top, w: sc.width, h: sc.height }, area: { x: a.left, y: a.top, w: a.width, h: a.height }, col: { x: c.left, w: c.width }, canvasW: document.querySelector('#scene').width, screen: document.body.dataset.screen }; });

for (const [w, h] of SIZES) {
  test(`${w}x${h}: every screen has no left column and every button in the right column, inside the viewport, none overlapping`, async () => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
    await windowed(ctx);
    const page = await ctx.newPage(); const errors = []; page.on('pageerror', (e) => errors.push(e));
    await page.addInitScript(() => { if (!sessionStorage.getItem('oq.seeded')) { sessionStorage.setItem('oq.done', JSON.stringify({ v: 2, done: { 2: 0 } })); sessionStorage.setItem('oq.seeded', '1'); } });
    await page.goto(server.baseURL, { waitUntil: 'load' }); await page.waitForFunction(() => window.__oq?.ready === true);
    assert.equal(await page.locator('#col-l').count(), 0);
    assert.equal(Math.round((await stage(page)).col.w), COL_W);
    checkColumn(await buttons(page), 'title');
    await page.click('#btn-start'); await page.waitForFunction(() => document.body.dataset.screen === 'CREATOR'); await page.waitForTimeout(400);
    checkColumn(await buttons(page), 'creator, Face');
    assert.deepEqual((await buttons(page)).map((b) => b.id), ['tab-face', 'tab-kit', 'btn-random', 'btn-start-game', 'btn-sound'], 'Face, Kit, Random, Start, then Sound at the foot');
    await page.click('#tab-kit'); checkColumn(await buttons(page), 'creator, Kit');
    await page.click('#btn-start-game'); await page.waitForFunction(() => document.body.dataset.screen === 'INTRO'); await page.waitForTimeout(300);
    checkColumn(await buttons(page), 'intro');
    await page.click('#btn-skip'); await page.waitForFunction(() => document.body.dataset.screen === 'MENU'); await page.waitForTimeout(400);
    checkColumn(await buttons(page), 'menu (Claim shown)');
    assert.ok((await buttons(page)).some((b) => b.id === 'btn-menu-claim'), 'Claim is in the column');
    await page.click('.menu-row[data-ch="1"]'); await page.waitForFunction(() => window.__oq.chapter?.state === 'card'); await page.waitForTimeout(400);
    checkColumn(await buttons(page), 'card');
    await into(1, page);
    const room = await buttons(page);
    checkColumn(room, 'room');
    assert.deepEqual(room.map((b) => b.id), ['btn-look', 'btn-use', 'btn-help', 'btn-sound'], 'Look, Use, Help at the top, Sound at the foot');
    assert.ok(room[3].y > room[2].y + room[2].h + 40, 'Sound sits apart from the verbs');
    await tapSpot(page, 'monitor'); await dismiss(page); await inState(page, 'wall');
    checkColumn(await buttons(page), 'wall close-up');
    assert.ok((await buttons(page)).some((b) => b.id === 'btn-back'));
    assert.deepEqual(errors, []);
    await ctx.close();
  });

  test(`${w}x${h}: a room is the wide picture, 384 room px across; the verbs and Sound are icons at a whole-number scale with their names; the mode shows in the _on picture; Sound's picture follows its state`, async () => {
    const { ctx, page } = await openGame(browser, server, { w, h, query: '?ch=1' });
    const atCard = await stage(page);
    assert.equal(atCard.screen, 'CHAPTER');
    await into(1, page);
    const s = await stage(page);
    assert.equal(s.sceneW, 384); assert.equal(s.canvasW, 384); assert.equal(s.inset, 32);
    assert.ok(Math.abs(s.scene.w / s.scene.h - 384 / 200) < 0.02, `ratio ${s.scene.w / s.scene.h}`);
    assert.ok(s.scene.x >= s.area.x - 0.5 && s.scene.x + s.scene.w <= s.area.x + s.area.w + 0.5 && s.scene.x + s.scene.w <= s.col.x + 0.5, 'inside the space left of the column');
    assert.ok(Math.abs((s.scene.x + s.scene.w / 2) - (s.area.x + s.area.w / 2)) <= 1, 'centred');
    // the wide picture is drawn: the scene's leftmost 32 room px are room, not black, and the plate's own pixels sit at the inset
    const wide = await page.evaluate(() => {
      const g = document.querySelector('#scene').getContext('2d'), d = g.getImageData(0, 0, 32, 200).data;
      let lit = 0; for (let i = 0; i < d.length; i += 4) if (d[i] + d[i + 1] + d[i + 2] > 30) lit++;
      return lit / (d.length / 4);
    });
    assert.ok(wide > 0.5, `the new left side is picture (${wide})`);
    for (const [id, name, key] of [['btn-look', 'look', 'ui.look'], ['btn-use', 'use', 'ui.use'], ['btn-help', 'help', 'ui.help']]) {
      const ic = await icon(page, `#${id}`);
      assert.ok(ic && ic.complete, `${id} has its picture`);
      assert.equal(ic.label, SCRIPT[key], `${id}'s accessible name`);
      assert.deepEqual([ic.nw, ic.nh], [24, 24]); assert.deepEqual([ic.w, ic.h], [48, 48], `${id} at 2×: ${ic.w}x${ic.h}`);
      assert.ok(ic.bw >= ICON_TARGET && ic.bh >= ICON_TARGET, `${id} target ${ic.bw}x${ic.bh}`);
      assert.equal(ic.render, 'pixelated'); assert.equal(ic.border, '0px'); assert.equal(ic.bg, 'rgba(0, 0, 0, 0)', 'no white box');
      assert.equal(ic.src, name === 'use' ? 'I_use_on.png' : `I_${name}.png`, `${id} at the start: Use is the mode`);
    }
    await page.click('#btn-look');
    assert.equal((await icon(page, '#btn-look')).src, 'I_look_on.png'); assert.equal((await icon(page, '#btn-use')).src, 'I_use.png'); assert.equal((await icon(page, '#btn-help')).src, 'I_help.png');
    assert.equal(await page.evaluate(() => window.__oq.chapter.mode), 'look');
    await page.click('#btn-look');                                   // Look again: back to Use
    assert.equal((await icon(page, '#btn-look')).src, 'I_look.png'); assert.equal((await icon(page, '#btn-use')).src, 'I_use_on.png');
    const snd = await icon(page, '#btn-sound');
    assert.deepEqual([snd.nw, snd.nh, snd.w, snd.h], [24, 24, 48, 48]); assert.equal(snd.pressed, 'true'); assert.equal(snd.src, 'I_sound_on.png'); assert.equal(snd.label, 'Sound on');
    await page.click('#btn-sound');
    const off = await icon(page, '#btn-sound'); assert.equal(off.src, 'I_sound_off.png'); assert.equal(off.pressed, 'false'); assert.equal(off.label, 'Sound off');
    await page.click('#btn-sound'); assert.equal((await icon(page, '#btn-sound')).src, 'I_sound_on.png');
    // Help still speaks
    await page.click('#btn-help'); assert.equal(await dismiss(page), SCRIPT['help.window']);
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });

  test(`${w}x${h}: through the inset, the persona, the computer and the wall still answer a tap; the close-ups are 320 and the room comes back wide`, async () => {
    const { ctx, page } = await openGame(browser, server, { w, h, query: '?ch=1' });
    await into(1, page);
    await tapSpot(page, 'monitor'); await dismiss(page); await inState(page, 'wall');
    let s = await stage(page); assert.equal(s.sceneW, 320); assert.equal(s.inset, 0); assert.ok(Math.abs(s.scene.w / s.scene.h - 1.6) < 0.02, 'the wall close-up is the 320 picture');
    await page.click('#btn-back'); await inState(page, 'room');
    s = await stage(page); assert.equal(s.sceneW, 384); assert.equal(s.inset, 32);
    await tapSpot(page, 'cto'); await closeCard(page); await winOpen(page);
    const win = await page.evaluate(() => ({ talk: document.querySelector('.msg').classList.contains('talk'), inset: window.__oq.chapter.inset, sceneW: window.__oq.sceneW }));
    assert.equal(win.talk, true, 'the CTO speaks'); assert.equal(win.inset, 32); assert.equal(win.sceneW, 384, 'her window is over the wide room');
    await dismiss(page); await page.click('#decide-leave'); await inState(page, 'room');
    await tapSpot(page, 'pc'); await inState(page, 'pc');                                 // the computer: 320 (its Leave is locked until the fix, so this is the end of the road)
    s = await stage(page); assert.equal(s.sceneW, 320); assert.equal(s.inset, 0); assert.ok(Math.abs(s.scene.w / s.scene.h - 1.6) < 0.02, 'the computer is the 320 picture');
    assert.equal(await page.locator('.pc-item').count() > 0, true, 'its menu is up');
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });

  test(`${w}x${h}: the hero walks into both new sides along the front in room 1, and not into room 5's`, async () => {
    const { ctx, page } = await openGame(browser, server, { w, h, query: '?ch=1' });
    await into(1, page);
    await tapRoom(page, -20, 192); await settle(page);
    let at = await page.evaluate(() => ({ x: window.__oq.chapter.x, y: window.__oq.chapter.y }));
    assert.ok(at.x < 0 && at.x >= -32, `into the left side: ${JSON.stringify(at)}`); assert.ok(insideFloor(CHAPTERS[1].room, at));
    const hb = await page.evaluate(() => window.__oq.chapter.heroBox), ins = (await scenePx(page)).inset;
    assert.ok(hb.x + ins + hb.w > 0 && hb.x + ins < 32, `his box reaches onto the new side of the canvas: ${JSON.stringify(hb)} + ${ins}`);
    await tapRoom(page, 345, 192); await settle(page);
    at = await page.evaluate(() => ({ x: window.__oq.chapter.x, y: window.__oq.chapter.y }));
    assert.ok(at.x > 319 && at.x <= 351, `into the right side: ${JSON.stringify(at)}`);
    await ctx.close();
    const five = await openGame(browser, server, { w, h, query: '?ch=5' });
    await into(5, five.page);
    await tapRoom(five.page, -20, 192); await settle(five.page);
    at = await five.page.evaluate(() => ({ x: window.__oq.chapter.x, y: window.__oq.chapter.y }));
    assert.ok(at.x >= 115, `room 5's floor is unchanged: ${JSON.stringify(at)}`);
    assert.equal((await stage(five.page)).sceneW, 384, 'room 5 is wide all the same');
    await five.ctx.close();
  });

  test(`${w}x${h}: the persona's patch is drawn exactly over its place in the wide picture (the canvas against the plate at the inset)`, async () => {
    const { ctx, page } = await openGame(browser, server, { w, h, query: '?ch=1', reduced: true });   // reduced motion: the persona rests, so the plate itself shows there
    await into(1, page);
    const m = JSON.parse(readFileSync('assets/rooms/ch1.json', 'utf8')), patch = m.patches[CHAPTERS[1].room.image], wide = m.wide[CHAPTERS[1].room.image];
    assert.deepEqual([wide.w, wide.h, wide.inset], [384, 200, 32]);
    const same = await page.evaluate(async ([p, inset, file]) => {
      const img = new Image(); await new Promise((ok) => { img.onload = ok; img.src = 'assets/rooms/' + file; });
      const c = document.createElement('canvas'); c.width = 320; c.height = 200; const g = c.getContext('2d'); g.drawImage(img, 0, 0);
      const want = g.getImageData(p.x, p.y, p.w, p.h).data, got = document.querySelector('#scene').getContext('2d').getImageData(p.x + inset, p.y, p.w, p.h).data;
      let n = 0; for (let i = 0; i < want.length; i += 4) if (want[i] === got[i] && want[i + 1] === got[i + 1] && want[i + 2] === got[i + 2]) n++;
      return n / (want.length / 4);
    }, [patch, wide.inset, m.images[CHAPTERS[1].room.image]]);
    assert.ok(same > 0.98, `the plate's pixels at the inset: ${same}`);
    await ctx.close();
  });

  test(`${w}x${h}: the other screens keep their 320 picture, centred in the space, black either side`, async () => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
    await windowed(ctx); const page = await ctx.newPage();
    await page.goto(server.baseURL, { waitUntil: 'load' }); await page.waitForFunction(() => window.__oq?.ready === true);
    const check = async (where) => {
      const s = await stage(page);
      assert.equal(s.sceneW, 320, where); assert.equal(s.canvasW, 320, where);
      assert.ok(Math.abs(s.scene.w / s.scene.h - 1.6) < 0.02, `${where}: ratio ${s.scene.w / s.scene.h}`);
      assert.ok(Math.abs((s.scene.x + s.scene.w / 2) - (s.area.x + s.area.w / 2)) <= 1, `${where}: centred`);
      assert.ok(s.scene.x + s.scene.w <= s.col.x + 0.5, `${where}: left of the column`);
      assert.equal(s.area.w + s.col.w, w, `${where}: the space and the column are the width`);
    };
    await check('title');
    await page.click('#btn-start'); await page.waitForFunction(() => document.body.dataset.screen === 'CREATOR'); await page.waitForTimeout(400); await check('creator');
    await page.click('#btn-start-game'); await page.waitForFunction(() => document.body.dataset.screen === 'INTRO'); await page.waitForTimeout(300); await check('intro');
    await page.click('#btn-skip'); await page.waitForFunction(() => document.body.dataset.screen === 'MENU'); await page.waitForTimeout(400); await check('menu');
    await ctx.close();
  });
}
