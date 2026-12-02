// The scenario menu: five lit windows (brief 20), every one playable; solved scenarios ticked and greyed (no number, no DONE) and kept across a
// reload; a replay keeps the fewer missteps and restarts the clock; ?ch=1 skips the menu; Charity on Claim.
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { startServer, windowed } from './_server.js';
import { SCRIPT } from '../../js/script.js';
import { openGame, throughIntro, pickScenario, run, dismiss, playShortest, charitySays } from './_play.js';
import { menuLayout, cropBox, WINDOWS, serializeDone } from '../../js/menu.js';
import { fitStage } from '../../js/engine/stage.js';

let server, browser;
before(async () => { server = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser?.close(); await server?.close(); });

const backToMenu = async (page) => {
  await page.click('#btn-more');
  await page.waitForFunction(() => document.body.dataset.screen === 'MENU');
  await page.waitForTimeout(400);
};

// ---- five lit windows (Warp brief 20) ----
const SIZES = [[844, 390], [667, 375]];
const seeded = (done) => (page) => page.addInitScript((raw) => { if (!sessionStorage.getItem('oq.seeded')) { sessionStorage.setItem('oq.done', raw); sessionStorage.setItem('oq.seeded', '1'); } }, serializeDone(done));
/** What the menu shows: per column its words, its picture's state, its boxes. */
const columns = (page) => page.evaluate(() => [...document.querySelectorAll('.menu-row')].map((b) => {
  const img = b.querySelector('img.mr-room'), r = (el) => { const q = el.getBoundingClientRect(); return { x: q.left, y: q.top, w: q.width, h: q.height, b: q.bottom, r: q.right }; };
  const hook = b.querySelector('.mr-hook'), plate = b.querySelector('.mr-plate'), cs = img && getComputedStyle(img);
  return {
    ch: b.dataset.ch, disabled: b.disabled, ariaDisabled: b.getAttribute('aria-disabled'), label: b.getAttribute('aria-label'), text: b.innerText.replace(/\s+/g, ' ').trim(),
    name: b.querySelector('.mr-name')?.innerText, hook: hook?.innerText, soon: b.querySelector('.mr-soon')?.innerText ?? null,
    tick: b.querySelectorAll('.mr-tick').length, blinds: b.querySelectorAll('.mr-blinds').length, done: b.classList.contains('done'),
    img: img && { src: img.getAttribute('src'), complete: img.complete, nw: img.naturalWidth, nh: img.naturalHeight, fit: cs.objectFit, pos: cs.objectPosition, filter: cs.filter, render: cs.imageRendering, box: r(img) },
    box: r(b), plate: r(plate), hookBox: r(hook), hookOverflow: hook.scrollHeight - hook.clientHeight, plateOverflow: plate.scrollHeight - plate.clientHeight,
    plateBg: getComputedStyle(plate).backgroundColor, nameColor: getComputedStyle(b.querySelector('.mr-name')).color, hookColor: getComputedStyle(hook).color, cursor: getComputedStyle(b).cursor,
  };
}));
const sceneBox = (page) => page.evaluate(() => { const q = document.querySelector('#scene-box').getBoundingClientRect(), a = document.querySelector('#area').getBoundingClientRect(), r = document.querySelector('#col-r').getBoundingClientRect(); return { x: q.left, y: q.top, w: q.width, h: q.height, b: q.bottom, r: q.right, colL: a.left, colR: r.left }; });   // one column, on the right (brief 21)

for (const [w, h] of SIZES) {
  const L = menuLayout(fitStage(w, h).sceneW, fitStage(w, h).sceneH);
  test(`${w}x${h}: five lit windows in order, each room picture loaded and shown at its own pixels, the words from the script, everything inside the scene, nothing cut`, async () => {
    const { ctx, page } = await openGame(browser, server, { w, h });
    assert.equal(await page.evaluate(() => document.body.dataset.screen), 'MENU');
    assert.equal(await page.locator('.menu h2').innerText(), SCRIPT['menu.title']);
    assert.equal(await page.locator('.menu-hint').innerText(), SCRIPT['menu.hint']);
    await page.waitForFunction(() => [...document.querySelectorAll('img.mr-room')].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 9000 });
    const cols = await columns(page), sc = await sceneBox(page);
    assert.deepEqual(cols.map((c) => c.ch), ['1', '2', '3', '4', '5']);
    for (const c of cols) {
      const n = Number(c.ch), crop = cropBox(n, L);
      assert.equal(c.name, SCRIPT[`menu.ch${n}.name`]); assert.equal(c.hook, SCRIPT[`menu.ch${n}.hook`]);
      assert.equal(c.disabled, false); assert.equal(c.tick, 0); assert.equal(c.blinds, 0); assert.equal(c.soon, null);
      assert.equal(c.img.src, WINDOWS[n].plate); assert.ok(c.img.complete && c.img.nw === 320 && c.img.nh === 200, `the room plate at game size: ${JSON.stringify(c.img)}`);
      assert.equal(c.img.fit, 'none'); assert.equal(c.img.pos, `${-crop.x}px ${-crop.y}px`); assert.equal(c.img.render, 'pixelated');
      assert.deepEqual([c.img.box.w, c.img.box.h], [crop.w, crop.h], `drawn 1:1 at the crop's size ${JSON.stringify(c.img.box)}`);
      assert.equal(c.img.filter, 'none');
      assert.equal(Math.round(c.box.w), L.col, `a column of ${L.col}`);
      assert.ok(c.box.w >= 44 && c.box.h >= 44);
      assert.ok(c.box.x >= sc.x - 0.5 && c.box.r <= sc.r + 0.5 && c.box.y >= sc.y - 0.5 && c.box.b <= sc.b + 0.5, `column ${n} inside the scene: ${JSON.stringify(c.box)} in ${JSON.stringify(sc)}`);
      assert.ok(c.box.x >= sc.colL - 0.5 && c.box.r <= sc.colR + 0.5, `column ${n} clear of the side columns`);
      assert.ok(c.hookOverflow <= 1 && c.plateOverflow <= 1, `column ${n}: the hook fits its plate (${c.hookOverflow}, ${c.plateOverflow})`);
      assert.ok(c.hookBox.b <= c.plate.b - 2 + 0.5 && c.hookBox.b <= sc.b + 0.5, `column ${n}: the hook's last line is inside its plate and the scene (${c.hookBox.b} vs ${c.plate.b})`);
      assert.ok(c.plate.b <= sc.b + 0.5, `column ${n}: the plate ends inside the scene`);
    }
    const text = await page.locator('.menu').innerText();
    assert.doesNotMatch(text, /DONE|coming soon|\d{2,}|score/i);
    assert.equal(await page.locator('#btn-menu-claim').count(), 0, 'no claim before a scenario is done');
    await page.locator('.menu-row[data-ch="3"]').click();
    await page.waitForFunction(() => document.body.dataset.screen === 'CHAPTER');
    assert.equal(await page.evaluate(() => window.__oq.chapter.state), 'card', 'column 3 opens scenario 3');
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });

  test(`${w}x${h}: solved (two of them) shows the tick and the grey state on those columns only, with no DONE word, and still opens the scenario; Claim is there`, async () => {
    const ctx2 = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
    await windowed(ctx2);
    const page = await ctx2.newPage(); const errors = []; page.on('pageerror', (e) => errors.push(e));
    await seeded({ 2: 0, 4: 1 })(page);
    await page.goto(server.baseURL, { waitUntil: 'load' });
    await page.waitForFunction(() => window.__oq?.ready === true);
    await throughIntro(page);
    assert.equal(await page.locator('#sb-done').innerText(), 'Solved: 2 of 5');
    const cols = await columns(page), ready = cols.filter((c) => !['2', '4'].includes(c.ch)), done = cols.filter((c) => ['2', '4'].includes(c.ch));
    for (const c of done) {
      assert.equal(c.tick, 1); assert.ok(c.done); assert.equal(c.disabled, false);
      assert.equal(c.img.filter, 'grayscale(1)');
      assert.equal(c.plateBg, 'rgb(214, 214, 214)'); assert.equal(c.nameColor, 'rgb(122, 122, 122)'); assert.equal(c.hookColor, 'rgb(122, 122, 122)');
      assert.doesNotMatch(c.text, /DONE/); assert.match(c.label, /Done\. Play again\.$/);
      assert.ok(c.label.startsWith(SCRIPT[`menu.ch${c.ch}.name`]));
    }
    for (const c of ready) { assert.equal(c.tick, 0); assert.ok(!c.done); assert.equal(c.img.filter, 'none'); assert.equal(c.plateBg, 'rgb(255, 255, 255)'); }
    assert.equal(await page.locator('.mr-tick').evaluateAll((els) => els.map((e) => `${e.getAttribute('role')}|${e.getAttribute('aria-label')}|${e.getBoundingClientRect().width}x${e.getBoundingClientRect().height}`)).then((a) => a.join(',')), 'img|Solved|20x20,img|Solved|20x20');
    const tick = await page.evaluate(() => { const t = document.querySelector('.menu-row[data-ch="2"] .mr-tick').getBoundingClientRect(), win = document.querySelector('.menu-row[data-ch="2"] .mr-window').getBoundingClientRect(); return { dr: win.right - t.right, dt: t.top - win.top }; });
    assert.deepEqual(tick, { dr: 3, dt: 3 }, 'the tick sits 3 px in from the window\'s top right');
    assert.doesNotMatch(await page.locator('.menu').innerText(), /DONE|\d{2,}|score/i);
    assert.ok(await page.locator('#btn-menu-claim').isVisible(), 'Claim once something is solved');
    await page.locator('.menu-row[data-ch="2"]').click();
    await page.waitForFunction(() => document.body.dataset.screen === 'CHAPTER');
    assert.equal(await page.evaluate(() => window.__oq.chapter.state), 'card');
    assert.deepEqual(errors, []);
    await ctx2.close();
  });

  test(`${w}x${h}: a scenario made unavailable shows blinds and the coming-soon tag, is disabled and does not open; the rest still do`, async () => {
    const { ctx, page } = await openGame(browser, server, { w, h });
    await page.evaluate(() => window.__oq.menu.setAvailable([1, 2, 4, 5]));
    const cols = await columns(page), sc = await sceneBox(page), c3 = cols.find((c) => c.ch === '3');
    assert.equal(c3.disabled, true); assert.equal(c3.ariaDisabled, 'true'); assert.equal(c3.blinds, 1); assert.equal(c3.soon, SCRIPT['menu.soon']); assert.equal(c3.cursor, 'not-allowed');
    assert.equal(c3.tick, 0); assert.ok(c3.label.includes(SCRIPT['menu.soon']));
    assert.ok(c3.plate.b <= sc.b + 0.5 && c3.plateOverflow <= 1, `the tag fits in the plate: ${JSON.stringify(c3)}`);
    for (const c of cols.filter((c) => c.ch !== '3')) { assert.equal(c.disabled, false); assert.equal(c.blinds, 0); assert.equal(c.soon, null); }
    await page.locator('.menu-row[data-ch="3"]').click({ force: true }).catch(() => {});
    await page.waitForTimeout(500);
    assert.equal(await page.evaluate(() => document.body.dataset.screen), 'MENU', 'still on the menu');
    await page.locator('.menu-row[data-ch="4"]').click();
    await page.waitForFunction(() => document.body.dataset.screen === 'CHAPTER');
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });
}

test('solving scenario 1 ticks it, with no number; the status bar counts it; the mark survives a reload; a replay keeps the fewer missteps', async () => {
  const { ctx, page } = await openGame(browser, server);
  assert.equal(await page.locator('#sb-done').innerText(), 'Solved: 0 of 5');
  await pickScenario(page);
  await playShortest(page);
  assert.equal(await page.locator('#sb-done').innerText(), 'Solved: 1 of 5');
  await backToMenu(page);
  const row = page.locator('.menu-row[data-ch="1"]');
  assert.equal(await row.locator('.mr-tick').count(), 1);
  assert.ok(await row.evaluate((b) => b.classList.contains('done')));
  assert.doesNotMatch(await page.locator('.menu').innerText(), /\d{2,}|score|DONE/i, 'no number and no DONE on the menu');
  assert.ok(await page.locator('#btn-menu-claim').isVisible(), 'the menu carries the claim button once one is solved');
  assert.deepEqual(await page.evaluate(() => JSON.parse(sessionStorage.getItem('oq.done'))), { v: 2, done: { 1: 0 } });

  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => window.__oq?.ready === true);
  await throughIntro(page);
  assert.equal(await page.locator('.menu-row[data-ch="1"] .mr-tick').count(), 1);
  assert.equal(await page.locator('#sb-done').innerText(), 'Solved: 1 of 5');

  await pickScenario(page);                                            // a replay with a misstep keeps the clean record
  await playShortest(page, { cave: true });
  assert.equal((await run(page)).missteps, 1);
  assert.deepEqual(await page.evaluate(() => JSON.parse(sessionStorage.getItem('oq.done'))), { v: 2, done: { 1: 0 } });
  assert.equal(await page.locator('#sb-done').innerText(), 'Solved: 1 of 5');
  await ctx.close();
});

test('an old-format oq.done (scenario → score) is read: 100 is a clean solve, and the game carries on', async () => {
  const ctx = await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true });
  await windowed(ctx);
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e));
  await page.addInitScript(() => { if (!sessionStorage.getItem('oq.seeded')) { sessionStorage.setItem('oq.done', '{"1":100}'); sessionStorage.setItem('oq.seeded', '1'); } });
  await page.goto(server.baseURL, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__oq?.ready === true);
  await throughIntro(page);
  assert.equal(await page.locator('#sb-done').innerText(), 'Solved: 1 of 5');
  assert.equal(await page.locator('.menu-row[data-ch="1"] .mr-tick').count(), 1);
  await page.click('#btn-menu-claim');
  const { lines } = await charitySays(page);
  assert.equal(lines[0], SCRIPT['final.clean']);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('a replay from the menu starts at the class card with the clock reset', async () => {
  const { ctx, page } = await openGame(browser, server);
  await pickScenario(page);
  await playShortest(page);
  const first = await run(page);
  await backToMenu(page);
  await pickScenario(page);
  const fresh = await run(page);
  assert.equal(await page.evaluate(() => window.__oq.chapter.state), 'card');
  assert.equal(fresh.done, false); assert.equal(fresh.phase, 'card');
  assert.ok(fresh.total < 1000 && fresh.total < first.total, `${fresh.total}`);
  assert.equal(fresh.counts.windows, 1);
  await ctx.close();
});

test('?ch=1 and ?ch=5 skip the menu; ?ch=6 and junk show it', async () => {
  for (const [q, want] of [['?ch=1', 'CHAPTER'], ['?ch=5', 'CHAPTER'], ['?ch=6', 'MENU'], ['?ch=x', 'MENU']]) {
    const { ctx, page } = await openGame(browser, server, { query: q });
    assert.equal(await page.evaluate(() => document.body.dataset.screen), want, q);
    if (want === 'CHAPTER') assert.equal(await page.evaluate(() => window.__oq.chapter.state), 'card');
    await ctx.close();
  }
});

test('Claim: Charity\'s portrait, her header, the clean line, the count line, then the coda (brief 17); the menu\'s Claim does the same', async () => {
  const { ctx, page } = await openGame(browser, server, { query: '?ch=1' });
  await playShortest(page);
  await page.click('#btn-claim');
  const portrait = await page.locator('.charity-portrait').evaluate((img) => new Promise((ok) => (img.complete ? ok(img.naturalWidth) : img.addEventListener('load', () => ok(img.naturalWidth)))));
  assert.equal(portrait, 640);
  // laid out for a phone on its side (brief 12): her portrait on the left with its bottom on the scene's edge, the window wholly to its right
  await page.waitForSelector('#charity .msg');
  const lay = await page.evaluate(() => {
    const sc = document.querySelector('#scene').getBoundingClientRect(), p = document.querySelector('.charity-portrait').getBoundingClientRect(), m = document.querySelector('#charity .msg').getBoundingClientRect();
    return { sc: { x: sc.left, y: sc.top, w: sc.width, h: sc.height }, p: { x: p.left, y: p.top, w: p.width, h: p.height }, m: { x: m.left, y: m.top, w: m.width, h: m.height } };
  });
  // brief 14 F: the picture keeps its left crop (her face centred in the left 45 %) but runs through to its own right edge, at its
  // own proportions; the window sits over it, wholly right of the face's 45 %
  assert.ok(lay.p.x <= lay.sc.x + 0.5 && Math.abs((lay.p.y + lay.p.h) - (lay.sc.y + lay.sc.h)) < 1, `the portrait's crop starts at or left of the scene's edge and its bottom is the scene's: ${JSON.stringify(lay)}`);
  assert.ok(Math.abs(lay.p.w / lay.p.h - 640 / 428) < 0.02, 'at its own proportions, not squeezed into 45 %');
  assert.ok(lay.p.x + lay.p.w > lay.sc.x + lay.sc.w * 0.45 + 1, 'the picture runs past the 45 % line');
  assert.ok(lay.m.x >= lay.sc.x + lay.sc.w * 0.45 - 0.5 && lay.m.x + lay.m.w <= lay.sc.x + lay.sc.w + 0.5 && lay.m.y >= lay.sc.y && lay.m.y + lay.m.h <= lay.sc.y + lay.sc.h + 0.5, `the window is wholly right of her face's 45 %, inside the scene: ${JSON.stringify(lay)}`);
  const clipped = await page.evaluate(() => getComputedStyle(document.querySelector('#charity')).overflow);
  assert.equal(clipped, 'hidden', 'the layer clips her at the scene\'s edge');
  const a = await charitySays(page);
  assert.equal(a.head, SCRIPT['final.header']);
  assert.deepEqual(a.lines, [SCRIPT['final.clean'], SCRIPT['final.count.one']], 'two lines: the "prize desk opens later" line is gone');
  await page.waitForFunction(() => document.body.dataset.screen === 'CODA', null, { timeout: 3000 });
  await page.click('#btn-skip');
  await page.waitForFunction(() => document.body.dataset.screen === 'COMPLETE', null, { timeout: 3000 });
  await page.waitForTimeout(400);                                   // past the double-tap guard, like a person
  await page.click('#btn-again');
  await page.waitForFunction(() => document.body.dataset.screen === 'MENU');
  await page.waitForTimeout(400);
  assert.equal(await page.locator('#btn-menu-claim').getAttribute('aria-label'), SCRIPT['complete.show'], 'claimed: the button is "My prize"');   // the one column is narrow (brief 21): the short label shows, the name is the whole word
  assert.ok([SCRIPT['complete.show'], SCRIPT['complete.show.short'] ?? 'Prize'].includes(await page.locator('#btn-menu-claim').innerText()));
  await page.click('#btn-menu-claim');
  await page.waitForFunction(() => document.body.dataset.screen === 'COMPLETE', null, { timeout: 3000 });
  assert.equal(await page.locator('#charity').count(), 0, 'no Charity the second time');
  await ctx.close();
});

// Review (Cloud Claude, 2026-12-01): every label in the side columns fits its button. At 667x375 the columns are
// narrow and each button shows its short label; Claim and My prize had none, so the whole word ran out of the button.
for (const [w, h] of SIZES) {
  test(`${w}x${h}: the side columns' buttons show their whole label, Claim and My prize included`, async () => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
    await windowed(ctx);
    const page = await ctx.newPage();
    await seeded({ 1: 0 })(page);
    const open = async () => { await page.goto(server.baseURL, { waitUntil: 'load' }); await page.waitForFunction(() => window.__oq?.ready === true); await throughIntro(page); };
    await open();
    const fits = () => page.evaluate(() => [...document.querySelectorAll('#col-r .btn-sierra')].map((b) => {
      const shown = [...b.querySelectorAll('.long, .short')].find((s) => getComputedStyle(s).display !== 'none');
      const B = b.getBoundingClientRect(), T = shown.getBoundingClientRect();
      return { id: b.id, text: shown.textContent, inside: T.left >= B.left - 0.5 && T.right <= B.right + 0.5, label: b.getAttribute('aria-label') };
    }));
    for (const f of await fits()) assert.ok(f.inside, `${f.id}: "${f.text}" runs out of its button`);
    const claim = (await fits()).find((f) => f.id === 'btn-menu-claim');
    assert.ok(claim, 'Claim is shown once something is solved');
    assert.equal(claim.label, SCRIPT['claim.button'], 'its accessible name is the whole word');
    await page.evaluate(() => sessionStorage.setItem('oq.claimed', '1')); await open();
    const mine = (await fits()).find((f) => f.id === 'btn-menu-claim');
    assert.ok(mine.inside, `My prize: "${mine.text}" runs out of its button`); assert.equal(mine.label, SCRIPT['complete.show']);
    await ctx.close();
  });
}
