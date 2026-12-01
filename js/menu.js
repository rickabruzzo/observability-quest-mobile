// The scenario menu, the pure part (spec: The scenario menu, No score): five rows in order, which scenarios
// are solved and with how many missteps (sessionStorage `oq.done`), the `?ch=N` shortcut, and when the claim
// button shows. No points anywhere.

export const SCENARIOS = [1, 2, 3, 4, 5];
export const AVAILABLE = [1, 2, 3, 4, 5];   // all five play
export const DONE_KEY = 'oq.done';
const VERSION = 2;                          // 1 (unversioned) stored scenario → score

/**
 * { scenario: missteps } from storage; anything malformed is dropped. The old format, scenario → score with no
 * version, is read too: a stored 100 was a clean run (0 missteps), anything else had at least one (1).
 */
export function parseDone(raw) {
  let v;
  try { v = JSON.parse(raw); } catch { return {}; }
  if (!v || typeof v !== 'object' || Array.isArray(v)) return {};
  const old = v.v !== VERSION;
  const src = old ? v : v.done;
  if (!src || typeof src !== 'object' || Array.isArray(src)) return {};
  const out = {};
  for (const ch of SCENARIOS) {
    const m = src[ch];
    if (!Number.isInteger(m) || m < 0) continue;
    out[ch] = old ? (m === 100 ? 0 : 1) : m;
  }
  return out;
}

/** What `oq.done` stores. */
export function serializeDone(done) {
  return JSON.stringify({ v: VERSION, done });
}

/** A new record with `missteps` for scenario `ch`, keeping the fewer of old and new. */
export function recordDone(done, ch, missteps) {
  return { ...done, [ch]: Math.min(missteps, done[ch] ?? Infinity) };
}

/** How many scenarios are solved: the status bar's "Solved: N of 5". */
export function solvedCount(done) {
  return Object.keys(done).length;
}

// ---- five lit windows (Warp brief 20): the design is handbacks/2026-12-01-art-scenario-menu.md ----
/** The room plates are the game's, at game size. */
export const PLATE_W = 320, PLATE_H = 200;
/** Each scenario's window looks into its room: the plate, and the crop's centre column and its top row for the 88-row window (Rick's picks). */
export const WINDOWS = {
  1: { plate: 'assets/rooms/R1_exec_floor.png', x: 262, y: 70 },
  2: { plate: 'assets/rooms/R2_war_room.png', x: 286, y: 55 },
  3: { plate: 'assets/rooms/R3_bullpen.png', x: 90, y: 40 },          // moved right in the frame
  4: { plate: 'assets/rooms/R4_ops_room.png', x: 266, y: 60 },
  5: { plate: 'assets/rooms/R5_loft.png', x: 286, y: 77 },            // up, to see more of him
};
const ROW_PAD = 8, COL_GAP = 6, FRAME = 8;                             // the columns' side padding and gap; a window's frame, both sides together
const TALL = 88, SHORT = 62;                                           // the glass's rows: the design's 844×390 window, and its 667×375 one
/**
 * The columns for a scene (CSS px): five of `col`, the glass `crop` wide and tall (shown 1:1 from the plate) and the window `win`
 * tall with its frame. A scene 370 tall or more takes the tall window; shorter ones the short, so the nameplate keeps its lines.
 */
export function menuLayout(sceneW, sceneH) {
  const col = Math.floor((sceneW - 2 * ROW_PAD - 4 * COL_GAP) / 5), h = sceneH >= 370 ? TALL : SHORT;
  return { col, crop: { w: col - 2 * FRAME, h }, win: h + FRAME };
}
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
/** The plate pixels a scenario's window shows: centred on its column, its middle row the same at either height, kept inside the plate. */
export function cropBox(ch, layout) {
  const { x, y } = WINDOWS[ch], { w, h } = layout.crop;
  return { x: clamp(Math.round(x - w / 2), 0, PLATE_W - w), y: clamp(y + Math.round((TALL - h) / 2), 0, PLATE_H - h), w, h };
}

export function menuRows(script, done, available = AVAILABLE) {
  return SCENARIOS.map((ch) => ({
    ch,
    name: script[`menu.ch${ch}.name`],
    hook: script[`menu.ch${ch}.hook`],
    enabled: available.includes(ch),
    done: ch in done,
  }));
}

/** `?ch=N` → N when it is a whole number 1..5, else null. */
export function parseCh(search) {
  const v = new URLSearchParams(search).get('ch');
  if (v === null || !/^[1-9]$/.test(v)) return null;
  const n = Number(v);
  return SCENARIOS.includes(n) ? n : null;
}

/** Where the intro leads: straight into a built `?ch=N`, the preview room for `?preview=1`, else the menu. */
export function afterIntro(search, available = AVAILABLE) {
  if (new URLSearchParams(search).get('preview') === '1') return { screen: 'PREVIEW' };
  const ch = parseCh(search);
  return ch && available.includes(ch) ? { screen: 'CHAPTER', ch } : { screen: 'MENU' };
}

export function canClaim(done, claimed) {
  return !claimed && Object.keys(done).length > 0;
}

export const CLAIMED_KEY = 'oq.claimed';   // beside oq.done: the prize has been claimed this session (brief 17)
/** What `oq.claimed` holds → whether the prize is claimed. */
export function parseClaimed(raw) { return raw === '1'; }
export function serializeClaimed(claimed) { return claimed ? '1' : '0'; }
/** The menu's column button: 'claim' when something is solved and nothing claimed, 'show' ("My prize") once claimed, null when nothing is solved. */
export function menuButton(done, claimed) {
  if (claimed) return 'show';
  return canClaim(done, claimed) ? 'claim' : null;
}
