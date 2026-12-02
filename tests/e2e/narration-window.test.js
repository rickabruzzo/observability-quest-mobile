// The room's narration clears the hero and the persona (Rick, 2026-12-01: "The biggest thing we need to fix is the text
// boxes right on top of the character's face, especially for the intro copy before you can start moving around ...
// move those boxes off into a corner that doesn't cover the character or the NPC"). A line that is not the persona
// speaking opens, while the room is behind it, where the persona's window does: the top corner away from them, no
// wider than the room left of (or right of) their picture, and three lines tall (the height of a persona's window, its
// name and two lines), which clears his head. Every expectation comes from the chapter's data, the room's manifest
// and the rules in js/engine/conversation.js; nothing names a room.
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { startServer } from './_server.js';
import { CHAPTERS } from '../../js/chapters/index.js';
import { NARRATE_LINES, NARRATE_W, HEAD_CLEAR } from '../../js/engine/conversation.js';
import { openGame, ch, tapRoom } from './_play.js';
import { SCRIPT } from '../../js/script.js';

let server, browser;
before(async () => { server = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser?.close(); await server?.close(); });

const PHONES = [[844, 390], [667, 375]];
const NS = Object.keys(CHAPTERS).map(Number);

const measure = (page) => page.evaluate(() => {
  const el = document.querySelector('.msg'), sc = document.querySelector('#scene').getBoundingClientRect(), r = el.getBoundingClientRect();
  const ow = parseFloat(getComputedStyle(el).outlineWidth) || 0, k = sc.width / window.__oq.sceneW, i = window.__oq.chapter.inset ?? 0, hb = window.__oq.chapter.heroBox;
  return {
    k, ow, inset: i, cls: el.className, lines: window.__oq.chapter.window.lines, page: window.__oq.chapter.window.page, pages: window.__oq.chapter.window.pages,
    shown: [...el.querySelectorAll('.msg-line')].map((l) => l.textContent),
    box: { left: r.left - sc.left - ow, right: r.right - sc.left + ow, top: r.top - sc.top - ow, bottom: r.bottom - sc.top + ow },
    head: hb.y * k, hero: { left: (hb.x + i) * k, right: (hb.x + hb.w + i) * k, top: hb.y * k, bottom: (hb.y + hb.h) * k },
  };
});

for (const n of NS) {
  const c = CHAPTERS[n], patch = JSON.parse(readFileSync(`assets/rooms/ch${n}.json`, 'utf8')).patches[c.room.image];
  const side = c.persona.where ?? 'top-left';
  for (const [w, h] of PHONES) {
    test(`room ${n}, ${w}x${h}: the opening narration sits in the ${side} corner, three lines a page (two where three would touch his head), clear of the hero and the persona, every word shown`, async () => {
      const { ctx, page } = await openGame(browser, server, { w, h, query: `?ch=${n}` });
      await page.click('#class-card');
      await page.waitForFunction(() => window.__oq.chapter.window?.id != null);
      await page.waitForTimeout(250);
      const m = await measure(page), at = `room ${n} ${w}x${h}: bottom ${m.box.bottom.toFixed(1)}, head ${m.head.toFixed(1)}`;
      console.log(`# ${at}`);
      assert.ok(m.cls.split(' ').includes(side), `${at}: in the ${side} corner (${m.cls})`);
      assert.ok(!m.cls.split(' ').includes('center'), `${at}: not in the middle`);
      assert.ok(m.lines === NARRATE_LINES || m.lines === 2, at);                  // three, or two where three would touch his head
      assert.ok(m.box.bottom <= m.head - HEAD_CLEAR + 0.5, `${at}: covers his head`);
      assert.ok(m.box.right - m.box.left - 2 * m.ow <= NARRATE_W * m.k + 0.5, `${at}: ${(m.box.right - m.box.left).toFixed(1)} wide, more than ${NARRATE_W} room px`);   // Rick: the system map box "dominates the screen"
      const p = { left: (patch.x + m.inset) * m.k, right: (patch.x + patch.w + m.inset) * m.k, top: patch.y * m.k, bottom: (patch.y + patch.h) * m.k };
      const hits = m.box.right > p.left + 0.5 && m.box.left < p.right - 0.5 && m.box.bottom > p.top + 0.5 && m.box.top < p.bottom - 0.5;
      assert.ok(!hits, `${at}: the window ${JSON.stringify(m.box)} is over the persona's patch ${JSON.stringify(p)}`);
      // every word of the line is shown, three lines a page
      const id = (await ch(page)).window.id, same = async () => (await ch(page)).window?.id === id, words = [];
      for (let guard = 0; guard < 40; guard++) {
        if (!(await same())) break;
        const now = await measure(page);
        if (now.page < now.pages - 1) assert.equal(now.shown.length, m.lines, `${at}: page ${now.page + 1} of ${now.pages}`);
        const before = now.page;
        await page.click('.msg');
        if ((await same()) && (await ch(page)).window.page === before) { words.push(...(await measure(page)).shown); await page.click('.msg'); }
        else words.push(...now.shown);
      }
      assert.equal(words.join(' ').replace(/\s+/g, ' ').trim(), SCRIPT[c.enter].replace(/\s+/g, ' ').trim(), `${at}: the whole line`);
      assert.deepEqual(page.errors, []);
      await ctx.close();
    });
  }
}

// Wherever he stands when a line shows (a Look line is said where he is), the window ends above his head: three lines,
// or two where three would touch it. Stand him at every point he walks to and along the front of the room, where he is
// largest, and look at the persona.
const spots = (c) => [...c.room.hotspots.filter((h) => h.stand).map((h) => [h.stand.x, h.stand.y]), [20, 199], [100, 199], [160, 199], [220, 199], [300, 199]];
for (const n of NS) {
  const c = CHAPTERS[n], patch = JSON.parse(readFileSync(`assets/rooms/ch${n}.json`, 'utf8')).patches[c.room.image];
  for (const [w, h] of PHONES) {
    test(`room ${n}, ${w}x${h}: a Look line clears his head wherever he stands, and the persona`, async () => {
      const { ctx, page } = await openGame(browser, server, { w, h, query: `?ch=${n}` });
      await page.click('#class-card');
      await page.waitForFunction(() => window.__oq.chapter.window?.id != null);
      for (let i = 0; i < 20 && (await ch(page)).window; i++) await page.click('.msg');
      await page.waitForTimeout(400);
      for (const [sx, sy] of spots(c)) {
        const at0 = await page.evaluate(([a, b]) => window.__oq.chapter.standAt(a, b), [sx, sy]);
        // Look at whatever is farthest from him, so the tap never lands on him
        const far = c.room.hotspots.map((hs) => hs.id);
        const rects = await page.evaluate((ids) => ids.map((i) => ({ i, r: window.__oq.chapter.hotspot(i).rect })), far);
        const { r } = rects.sort((a, b) => Math.abs(b.r.x + b.r.w / 2 - at0.x) - Math.abs(a.r.x + a.r.w / 2 - at0.x))[0];
        if ((await ch(page)).mode !== 'look') await page.click('#btn-look');
        await tapRoom(page, r.x + r.w / 2, r.y + r.h / 2);
        await page.waitForFunction(() => window.__oq.chapter.window?.id != null);
        await page.waitForTimeout(150);
        const m = await measure(page), at = `room ${n} ${w}x${h} standing at ${at0.x},${at0.y}: ${m.lines} lines, bottom ${m.box.bottom.toFixed(1)}, head ${m.head.toFixed(1)}`;
        assert.ok(m.lines === NARRATE_LINES || m.lines === 2, at);
        assert.ok(m.box.bottom <= m.head - HEAD_CLEAR + 0.5, `${at}: covers his head`);
        const p = { left: (patch.x + m.inset) * m.k, right: (patch.x + patch.w + m.inset) * m.k, top: patch.y * m.k, bottom: (patch.y + patch.h) * m.k };
        assert.ok(!(m.box.right > p.left + 0.5 && m.box.left < p.right - 0.5 && m.box.bottom > p.top + 0.5 && m.box.top < p.bottom - 0.5), `${at}: over the persona`);
        console.log(`# ${at}`);
        for (let i = 0; i < 20 && (await ch(page)).window; i++) await page.click('.msg');
        await page.waitForTimeout(400);
      }
      assert.deepEqual(page.errors, []);
      await ctx.close();
    });
  }
}
