// The build on the character sheet (Warp brief 19): a Build row first on Face with two pictures, Build 2 hides Beard and
// changes the preview, it survives a reload, Build 1 brings the beard back as it was, the Face tab fits, and in a room the
// hero drawn is the build chosen.
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { startServer, windowed } from './_server.js';
import { SCRIPT } from '../../js/script.js';
import { CHAPTERS } from '../../js/chapters/index.js';
import { setHeroSheet, composeFigure, scaleFigure, bodyFor } from '../../js/engine/hero.js';
import { DEFAULT_HERO } from '../../js/engine/hero-parts.js';
import { dismiss } from './_play.js';

let server, browser;
before(async () => { server = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser?.close(); await server?.close(); });

const MANIFEST = JSON.parse(readFileSync('assets/hero/hero.json', 'utf8')), CODES = readFileSync('tests/fixtures/hero-painted/sheet.codes');
const SHEET_PNG = readFileSync('assets/hero/' + MANIFEST.image);
setHeroSheet(MANIFEST, new Uint8Array(CODES), SHEET_PNG.readUInt32BE(16), SHEET_PNG.readUInt32BE(20));
const SIZES = [[844, 390], [667, 375]];

async function openCreator([w, h], init = null) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  await windowed(ctx);
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e)); page.errors = errors;
  if (init) await page.addInitScript(init);
  await page.goto(server.baseURL, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__oq?.ready === true);
  await page.click('#btn-start');
  await page.waitForFunction(() => document.body.dataset.screen === 'CREATOR');
  await page.waitForFunction(() => window.__oq.heroReady === true, null, { timeout: 9000 });
  await page.waitForTimeout(400);                       // past the double-tap guard, like a person
  return { ctx, page };
}
const hero = (page) => page.evaluate(() => window.__oq.creator.hero);
const preview = (page) => page.evaluate(() => { const c = document.querySelector('#hero-view'); return c.getContext('2d').getImageData(0, 0, c.width, c.height).data.join(','); });
/** The sheet's rows as the player sees them: label and the keys of their options. */
const rows = (page) => page.evaluate(() => [...document.querySelectorAll('.sheet-row')].map((r) => ({ label: r.querySelector('.sheet-label')?.textContent, key: r.querySelector('.opt')?.dataset.key, n: r.querySelectorAll('.opt').length })));
const rowBoxes = (page) => page.evaluate(() => Object.fromEntries([...document.querySelectorAll('.sheet-row')].map((r) => { const b = r.getBoundingClientRect(); return [r.querySelector('.opt')?.dataset.key, [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)]]; })));
/** Everything on the sheet is a 44 px target inside the viewport and the scene (as tests/e2e/creator.test.js checks each page). */
const offSheet = (page, [W, H]) => page.evaluate(([W, H]) => {
  const out = [], sc = document.querySelector('#scene-box').getBoundingClientRect();
  for (const el of document.querySelectorAll('.opt, .tab, #btn-random, #btn-start-game, #hero-view, .sheet-row')) {
    const r = el.getBoundingClientRect(), target = el.classList.contains('opt') || el.classList.contains('tab') || el.id.startsWith('btn-');
    if (r.left < -0.5 || r.top < 19.5 || r.right > W + 0.5 || r.bottom > H + 0.5) out.push(`${el.id || el.className} off-screen ${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.right)},${Math.round(r.bottom)}`);
    if (el.classList.contains('sheet-row') && r.bottom > sc.bottom + 0.5) out.push(`row ${el.querySelector('.opt')?.dataset.key} below the scene ${Math.round(r.bottom)} > ${Math.round(sc.bottom)}`);
    if (target && (r.width < 44 || r.height < 44)) out.push(`${el.id || el.className} ${Math.round(r.width)}x${Math.round(r.height)}`);
  }
  return out;
}, [W, H]);

for (const size of SIZES) {
  test(`${size.join('x')}: the Build row is first on Face, two picture choices named Build 1 and Build 2, no words; each is a painted figure and they differ`, async () => {
    const { ctx, page } = await openCreator(size);
    const r = await rows(page);
    assert.deepEqual(r[0], { label: 'Build', key: 'build', n: 2 });
    assert.deepEqual(r.map((x) => x.key), ['build', 'skin', 'hair', 'style', 'beard']);
    const opts = page.locator('.opt[data-key="build"]');
    assert.deepEqual(await opts.evaluateAll((els) => els.map((e) => [e.dataset.value, e.getAttribute('aria-label'), e.textContent.trim(), e.querySelectorAll('canvas').length, e.getAttribute('aria-pressed')])),
      [['1', 'Build 1', '', 1, 'true'], ['2', 'Build 2', '', 1, 'false']]);
    const pics = await opts.evaluateAll((els) => els.map((e) => { const c = e.querySelector('canvas'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return { n, px: d.join(',') }; }));
    assert.ok(pics[0].n > 400 && pics[1].n > 400, `painted ${pics[0].n}, ${pics[1].n}`);
    assert.notEqual(pics[0].px, pics[1].px, 'the two pictures read apart');
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });

  test(`${size.join('x')}: Build 2 changes the preview and hides Beard with nothing else moving; Build 1 again shows Beard with the beard as it was`, async () => {
    const { ctx, page } = await openCreator(size);
    await page.click('.opt[data-key="beard"][data-value="none"]');
    const before = await preview(page), boxes1 = await rowBoxes(page);
    await page.click('.opt[data-key="build"][data-value="2"]');
    assert.equal((await hero(page)).build, 2);
    assert.notEqual(await preview(page), before, 'the big preview shows her at once');
    assert.equal(await page.locator('.opt[data-key="beard"]').count(), 0, 'no Beard row on build 2');
    assert.deepEqual((await rows(page)).map((x) => x.key), ['build', 'skin', 'hair', 'style']);
    assert.equal(await page.locator('.opt[data-key="build"][data-value="2"]').getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('.opt[data-key="build"][data-value="1"]').getAttribute('aria-pressed'), 'false');
    const boxes2 = await rowBoxes(page);
    for (const k of ['build', 'skin', 'hair', 'style']) assert.deepEqual(boxes2[k], boxes1[k], `${k} row did not move`);
    assert.equal((await hero(page)).beard, 'none', 'the beard setting is kept');
    await page.click('.opt[data-key="build"][data-value="1"]');
    assert.equal((await hero(page)).build, 1);
    assert.equal(await preview(page), before, 'the same figure as before');
    assert.deepEqual((await rows(page)).map((x) => x.key), ['build', 'skin', 'hair', 'style', 'beard']);
    assert.equal(await page.locator('.opt[data-key="beard"][data-value="none"]').getAttribute('aria-pressed'), 'true');
    assert.deepEqual(await rowBoxes(page), boxes1);
    // with a beard on: switching away and back keeps it
    await page.click('.opt[data-key="beard"][data-value="short"]');
    const bearded = await preview(page);
    await page.click('.opt[data-key="build"][data-value="2"]');
    assert.equal((await hero(page)).beard, 'short');
    await page.click('.opt[data-key="build"][data-value="1"]');
    assert.equal(await page.locator('.opt[data-key="beard"][data-value="short"]').getAttribute('aria-pressed'), 'true');
    assert.equal(await preview(page), bearded);
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });

  test(`${size.join('x')}: the Face tab fits inside the scene on both builds, every control a 44 px target`, async () => {
    const { ctx, page } = await openCreator(size);
    assert.deepEqual(await offSheet(page, size), [], 'build 1');
    await page.click('.opt[data-key="build"][data-value="2"]');
    assert.deepEqual(await offSheet(page, size), [], 'build 2');
    await page.click('#btn-random');                      // whatever RANDOM rolls fits too
    assert.deepEqual(await offSheet(page, size), [], 'after RANDOM');
    await ctx.close();
  });
}

test('Build 2 survives a reload: saved with the hero, read back as build 2 with Beard hidden', async () => {
  const { ctx, page } = await openCreator(SIZES[0]);
  await page.click('.opt[data-key="build"][data-value="2"]');
  await page.click('#btn-start-game');
  await page.click('#btn-skip');
  await page.waitForFunction(() => document.body.dataset.screen === 'MENU');
  assert.equal(await page.evaluate(() => JSON.parse(sessionStorage.getItem('oq.hero')).build), 2);
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => window.__oq?.ready === true);
  await page.click('#btn-start');
  await page.waitForFunction(() => document.body.dataset.screen === 'CREATOR');
  assert.equal((await hero(page)).build, 2);
  assert.equal(await page.locator('.opt[data-key="build"][data-value="2"]').getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('.opt[data-key="beard"]').count(), 0);
  await ctx.close();
  // a hero saved without a build, as every hero before this brief was, is build 1 with his beard
  const old = await openCreator(SIZES[0], () => { sessionStorage.setItem('oq.hero', JSON.stringify({ skin: 1, hair: 'brown', style: 'long', beard: 'short', hoodie: 'honey', jeans: 'black', glasses: 'glasses', name: 'Ada' })); });
  assert.equal((await hero(old.page)).build, 1);
  assert.equal(await old.page.locator('.opt[data-key="beard"][data-value="short"]').getAttribute('aria-pressed'), 'true');
  await old.ctx.close();
});

test('in room 1 the hero drawn is the build chosen: window.__oq.chapter.heroBox.build says 2, and the scene shows her figure, not his', async () => {
  const { ctx, page } = await openCreator(SIZES[0]);
  await page.click('.opt[data-key="build"][data-value="2"]');
  const cfg = await hero(page);
  await page.click('#btn-start-game');
  await page.click('#btn-skip');
  await page.waitForFunction(() => document.body.dataset.screen === 'MENU');
  await page.waitForTimeout(400);
  await page.click('.menu-row[data-ch="1"]');
  await page.waitForFunction(() => document.body.dataset.screen === 'CHAPTER' && window.__oq.chapter?.state === 'card');
  await page.click('#class-card');
  assert.equal(await dismiss(page), SCRIPT[CHAPTERS[1].enter]);
  await page.waitForFunction(() => window.__oq.chapter.state === 'room' && !window.__oq.chapter.busy && window.__oq.chapter.walking === false && window.__oq.chapter.pose === 'idle', null, { timeout: 9000 });
  await page.waitForTimeout(700);
  const box = await page.evaluate(() => window.__oq.chapter.heroBox);
  assert.equal(box.build, 2, JSON.stringify(box));
  assert.equal(box.body, bodyFor('idle'));
  const share = (fig) => page.evaluate(([f, x0, y]) => {
    const x = x0 + window.__oq.chapter.inset;                                          // the plate sits inset in the wide room (brief 21)
    const g = document.querySelector('#scene').getContext('2d'), d = g.getImageData(x, y, f.w, f.h).data;
    let n = 0, all = 0;
    for (let i = 0; i < f.data.length; i += 4) { if (!f.data[i + 3]) continue; all++; if (d[i] === f.data[i] && d[i + 1] === f.data[i + 1] && d[i + 2] === f.data[i + 2]) n++; }
    return n / all;
  }, [{ w: fig.w, h: fig.h, data: [...fig.data] }, box.x, box.y]);
  const hers = scaleFigure(composeFigure(cfg, 'front'), box.scale), his = scaleFigure(composeFigure({ ...cfg, build: 1 }, 'front'), box.scale);
  assert.deepEqual([hers.w, hers.h], [box.w, box.h]);
  const sh = await share(hers), sm = await share(his);
  assert.ok(sh > 0.85, `her figure is on the scene: ${sh}`);
  assert.ok(sh > sm, `and it is hers, not his: ${sh} vs ${sm}`);
  assert.deepEqual(page.errors, []);
  await ctx.close();
});

// Review (Cloud Claude, 2026-11-29): on a clean-shaven hero the face alone barely tells the builds apart, so the Build
// thumbnail is the figure from the top of the hair to the waist, scaled to fit: the shoulders, the waist and the hips read.
for (const size of SIZES) {
  test(`${size.join('x')}: on a clean-shaven hero the two Build pictures read apart, and each shows the figure to the waist with the hair whole`, async () => {
    const { ctx, page } = await openCreator(size);
    for (const style of ['standard', 'mohawk']) {
      await page.click('.opt[data-key="beard"][data-value="none"]').catch(() => {});
      await page.click(`.opt[data-key="style"][data-value="${style}"]`);
      const pics = await page.locator('.opt[data-key="build"] canvas').evaluateAll((cs) => cs.map((c) => {
        const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, W = c.width, H = c.height;
        const on = (x, y) => d[(y * W + x) * 4 + 3] > 0;
        let top = H; for (let y = 0; y < H && top === H; y++) for (let x = 0; x < W; x++) if (on(x, y)) { top = y; break; }
        let bottom = -1; for (let y = H - 1; y >= 0 && bottom < 0; y--) for (let x = 0; x < W; x++) if (on(x, y)) { bottom = y; break; }
        return { W, H, top, bottom, px: [...d] };
      }));
      // what reads at a glance is the shape: the two outlines differ (her face shades differently, which does not read)
      let differ = 0, shown = 0;
      for (let i = 0; i < pics[0].px.length; i += 4) {
        const a = pics[0].px[i + 3] > 0, b = pics[1].px[i + 3] > 0;
        if (a || b) shown++;
        if (a !== b) differ++;
      }
      assert.ok(differ >= shown * 0.06, `${style}: the outlines differ in ${differ} of ${shown} pixels`);   // 7% to the waist; the face alone was 1%
      for (const p of pics) {
        assert.ok(p.top >= 1, `${style}: the hair is whole, not cut at the top (${p.top})`);
        assert.equal(p.bottom, p.H - 1, `${style}: the figure runs to the bottom edge`);
      }
    }
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });
}
