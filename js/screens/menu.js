// The scenario menu (spec: The scenario menu; Warp brief 20, "Five lit windows"): the office building's facade at night,
// five tall windows side by side, each looking into that scenario's room, a sill under each and a nameplate under that with
// the name and the hook. Every column is one button: a built scenario plays (and replays); a solved one is grey with a green
// tick and no DONE word; one not built has its blinds down and a "coming soon" tag, disabled. Once one is solved and the
// prize is unclaimed a claim button sits in the right thumb column; once claimed it reads "My prize" and opens the staff
// screen. The rules and the windows' crops are js/menu.js; the design is handbacks/2026-12-01-art-scenario-menu.md.

import { SCRIPT } from '../script.js';
import { menuRows, menuButton, menuLayout, cropBox, WINDOWS, AVAILABLE } from '../menu.js';
import { colButton } from '../engine/ui.js';
import { createWindows } from '../engine/window.js';
import { playCharity } from './charity.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/** The solved mark: a green tick in a circle, 20×20, drawn crisp (the hand-back's path). */
const TICK = '<svg class="mr-tick" role="img" aria-label="Solved" viewBox="0 0 20 20" width="20" height="20" shape-rendering="crispEdges">'
  + '<circle cx="10" cy="10" r="9" fill="#1F8A3B" stroke="#0B0B12" stroke-width="2"/>'
  + '<path d="M5.5 10.5 L8.5 13.5 L14.5 6.5" fill="none" stroke="#FFFFFF" stroke-width="2.5"/></svg>';
/** What a screen reader hears for a column: the name, the hook, then its state. No slot in the script: these words are not shown. */
function labelOf(r) {
  const words = `${r.name}. ${r.hook}`;
  if (r.done) return `${words} Done. Play again.`;
  if (!r.enabled) return `${words} ${SCRIPT['menu.soon']}.`;
  return words;
}

export function createMenuScreen(game) {
  let claim = null, wins = null, onDown = null, onResize = null, available = AVAILABLE, layout = null, rowsEl = null;

  /** One column: the window (its room cropped 1:1, the mullion, the blinds or the tick), the sill, the nameplate. */
  function column(r, L) {
    const c = cropBox(r.ch, L), state = r.done ? ' done' : r.enabled ? '' : ' soon';
    return `
      <button type="button" class="menu-row${state}" data-ch="${r.ch}" style="width:${L.col}px" aria-label="${esc(labelOf(r))}" ${r.enabled ? '' : 'disabled aria-disabled="true"'}>
        <span class="mr-window" style="height:${L.win}px">
          <img class="mr-room" src="${WINDOWS[r.ch].plate}" alt="" width="${c.w}" height="${c.h}" style="object-position:${-c.x}px ${-c.y}px" draggable="false">
          <i class="mr-mullion" aria-hidden="true"></i>
          ${r.enabled ? '' : '<i class="mr-blinds" aria-hidden="true"></i>'}
          ${r.done ? TICK : ''}
        </span>
        <span class="mr-sill" aria-hidden="true"></span>
        <span class="mr-plate">
          <span class="mr-name">${esc(r.name)}</span>
          <span class="mr-hook">${esc(r.hook)}</span>
          ${r.enabled ? '' : `<span class="mr-soon">${esc(SCRIPT['menu.soon'])}</span>`}
        </span>
      </button>`;
  }
  function render(ctx) {
    layout = menuLayout(ctx.fit.sceneW, ctx.fit.sceneH);
    rowsEl.innerHTML = menuRows(SCRIPT, ctx.loadDone(), available).map((r) => column(r, layout)).join('');
  }

  return {
    enter(ctx) {
      available = AVAILABLE;
      ctx.showSolved();
      const g = ctx.ctx2d; g.fillStyle = '#1A1A26'; g.fillRect(0, 0, 320, 200);
      ctx.overlay.innerHTML = `
        <div class="menu" id="menu" role="dialog" aria-label="${esc(SCRIPT['menu.title'])}">
          <div class="menu-head"><h2>${esc(SCRIPT['menu.title'])}</h2><p class="menu-hint">${esc(SCRIPT['menu.hint'])}</p></div>
          <div class="menu-rows"></div>
        </div>`;
      rowsEl = ctx.overlay.querySelector('.menu-rows');
      render(ctx);
      rowsEl.addEventListener('click', (e) => {
        const b = e.target.closest?.('.menu-row');
        if (!b || b.disabled || wins.open) return;
        ctx.chapterId = Number(b.dataset.ch);
        game.go('CHAPTER');
      });
      onResize = () => { if (rowsEl) render(ctx); };            // the stage's own resize ran first (it listened first): ctx.fit is new
      window.addEventListener('resize', onResize);
      wins = createWindows(ctx);
      onDown = (e) => { if (wins.open && !e.target.closest?.('button')) wins.tap(); };
      ctx.canvas.parentElement.addEventListener('pointerdown', onDown);
      const done = ctx.loadDone(), which = menuButton(done, ctx.claimed);
      if (which === 'claim') {                                       // Charity, then the sunrise, then the staff screen (brief 17)
        claim = colButton({ id: 'btn-menu-claim', long: SCRIPT['claim.button'], className: 'go', onClick: async () => {
          if (wins.open || ctx.overlay.querySelector('#charity')) return;
          if (await playCharity(ctx, wins, null, () => claim !== null)) game.go('CODA');
        } });
        ctx.colR.appendChild(claim);
      } else if (which === 'show') {                                 // claimed already: straight back to the staff screen
        claim = colButton({ id: 'btn-menu-claim', long: SCRIPT['complete.show'], short: SCRIPT['complete.show.short'], className: 'go', onClick: () => { if (!wins.open) game.go('COMPLETE'); } });
        ctx.colR.appendChild(claim);
      }
      /** What the browser tests read and poke: the layout in use, and the list of built scenarios (to see the coming-soon state). */
      window.__oq && (window.__oq.menu = { get layout() { return layout; }, get available() { return available; }, setAvailable(list) { available = list; render(ctx); } });
    },
    tick(dt) { wins?.tick(dt); },
    exit(ctx) {
      ctx.canvas.parentElement.removeEventListener('pointerdown', onDown); onDown = null;
      window.removeEventListener('resize', onResize); onResize = null;
      wins?.reset(); wins = null;
      claim?.remove(); claim = null;
      ctx.overlay.innerHTML = ''; rowsEl = null; layout = null;
      window.__oq && delete window.__oq.menu;
    },
  };
}
