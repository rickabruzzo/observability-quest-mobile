// Observability Quest v2 — shell: stage fitting, rotate gate, screen state machine, frame loop.

import { fitStage, applyStage, isPortrait, SCENE_W } from './engine/stage.js';
import { setIcon } from './engine/ui.js';
import { createSound } from './engine/sound.js';
import { shouldGoFullscreen, detectFullscreen, goFullscreen } from './engine/fullscreen.js';
import { createTitleScreen } from './screens/title.js';
import { createCreatorScreen } from './screens/creator.js';
import { createPreviewScreen } from './screens/preview.js';
import { createIntroScreen } from './screens/intro.js';
import { createMenuScreen } from './screens/menu.js';
import { createChapterScreen } from './screens/chapter.js';
import { createCodaScreen } from './screens/coda.js';
import { createCompleteScreen } from './screens/complete.js';
import { sanitizeHero } from './creator-state.js';
import { loadHero, heroReady } from './engine/hero.js';
import { parseDone, serializeDone, afterIntro, solvedCount, DONE_KEY, CLAIMED_KEY, parseClaimed, serializeClaimed } from './menu.js';
import { SCRIPT } from './script.js';

export const ADVANCE_GUARD_MS = 350;
const HERO_KEY = 'oq.hero';
const STATS_EVERY_MS = 500;      // how often the ?stats=1 sound readout refreshes
const query = new URLSearchParams(location.search);

const canvas = document.getElementById('scene');
const ctx2d = canvas.getContext('2d');
ctx2d.imageSmoothingEnabled = false;

const ctx = {
  canvas, ctx2d,
  overlay: document.getElementById('overlay'),
  area: document.getElementById('area'),                   // the space the scene is centred in (brief 21): a modal over the whole of it goes here
  colR: document.getElementById('col-r'),                 // the one thumb column (brief 21); every screen's buttons go here
  /** The picture's width in its own pixels: 320, or a room's 384 (brief 21). The canvas is that wide; the stage fits it. */
  get pxW() { return canvas.width; },
  /** Makes the scene `pxW` pixels wide (clearing the canvas) and refits the stage. True when it changed. */
  setScene(pxW) {
    if (canvas.width === pxW) return false;
    canvas.width = pxW; ctx2d.imageSmoothingEnabled = false;
    resize();
    return true;
  },
  hero: null,
  heroLoading: loadHero(),     // the painted hero's sheet and manifest (brief 15): started at boot, awaited by the creator; a failure draws no hero
  get heroReady() { return heroReady(); },
  reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
  stats: query.get('stats') === '1',   // ?stats=1: the play-test stopwatch table after a scenario (brief 12) and the sound readout in the bar (brief 13)
  sound: createSound(),               // the game's one audio context (brief 13 E); unlocked by the first tap anywhere
  /** Full screen and landscape where the phone allows it, never on a desktop. Call inside a tap; never wait for it. */
  fullscreen() { if (shouldGoFullscreen(detectFullscreen(window))) goFullscreen(); },
  fit: null,
  chapterId: 1,          // the scenario the CHAPTER screen plays; the menu sets it
  claimed: false,        // the prize is claimed this session (set by the staff screen, kept in sessionStorage; brief 17)
  loadClaimed() { let raw = null; try { raw = sessionStorage.getItem(CLAIMED_KEY); } catch { raw = null; } return parseClaimed(raw); },
  saveClaimed(v) { try { sessionStorage.setItem(CLAIMED_KEY, serializeClaimed(v)); } catch { /* storage unavailable: keep going */ } },
  runlog: null,          // the current scenario's stopwatch (js/engine/runlog.js)
  holds: { rotate: false, hidden: false },   // why the clock is stopped, if it is
  /** The status bar's right side: how many scenarios are solved (no score: spec, No score). */
  setSolved(n) { document.getElementById('sb-done').textContent = SCRIPT['status.done'].replace('{n}', String(n)); },
  showSolved() { ctx.setSolved(solvedCount(ctx.loadDone())); },
  loadDone() { let raw = null; try { raw = sessionStorage.getItem(DONE_KEY); } catch { raw = null; } return parseDone(raw); },
  saveDone(done) { try { sessionStorage.setItem(DONE_KEY, serializeDone(done)); } catch { /* storage unavailable: keep going */ } },
  saveHero(hero) { try { sessionStorage.setItem(HERO_KEY, JSON.stringify(hero)); } catch { /* storage unavailable: keep going */ } },
  loadHero() { let raw = null; try { raw = sessionStorage.getItem(HERO_KEY); } catch { raw = null; } return sanitizeHero(raw); },
};

const game = { go, screens: {}, ctx };
game.screens.TITLE = createTitleScreen(game);
game.screens.CREATOR = createCreatorScreen(game);
game.screens.INTRO = createIntroScreen(game);
game.screens.PREVIEW = createPreviewScreen(game);
game.screens.MENU = createMenuScreen(game);
game.screens.CHAPTER = createChapterScreen(game);
game.screens.CODA = createCodaScreen(game);
game.screens.COMPLETE = createCompleteScreen(game);

let current = null, currentName = 'LOADING', lastGo = -Infinity, transitions = 0;
let paused = false, lastT = 0, statsAt = 0;

function go(name) {
  const now = performance.now();
  if (name === 'AFTER_INTRO') {           // the intro's way out: ?ch=N straight into a scenario, ?preview=1 the test room, else the menu
    const route = afterIntro(location.search);
    if (route.ch) ctx.chapterId = route.ch;
    name = route.screen;
  }
  if (name === currentName) return false;
  if (now - lastGo < ADVANCE_GUARD_MS && currentName !== 'LOADING') return false;
  const next = game.screens[name];
  if (!next) throw new Error(`unknown screen ${name}`);
  const initial = currentName === 'LOADING';
  current?.exit?.(ctx);
  ctx.setScene(SCENE_W);                   // every screen starts on the 320 picture; a room widens its own (brief 21)
  current = next; currentName = name;
  if (!initial) { lastGo = now; transitions++; }   // the boot transition neither arms the guard nor counts
  document.body.dataset.screen = name;
  current.enter(ctx);
  return true;
}

function resize() {
  const vw = window.innerWidth, vh = window.innerHeight;
  ctx.fit = fitStage(vw, vh, { pxW: canvas.width });
  applyStage(document.documentElement, ctx.fit);
  document.body.dataset.cols = ctx.fit.colW < 96 ? 'narrow' : 'wide';
  paused = isPortrait(vw, vh) && vw <= 700;
  hold('rotate', paused);
}

/** Stops (or restarts) the scenario clock for one reason; the rotate gate and a hidden tab are the reasons. */
function hold(reason, on) {
  ctx.holds[reason] = on;
  ctx.runlog?.hold(reason, on);
}

function frame(t) {
  const dt = lastT ? Math.min(100, t - lastT) : 0;
  lastT = t;
  if (!paused) current?.tick?.(dt, ctx);
  if (ctx.stats && t - statsAt >= STATS_EVERY_MS) { statsAt = t; showStats(); }
  requestAnimationFrame(frame);
}

/** ?stats=1: the bar's title says what this phone's audio is doing, so one photo tells us. */
function showStats() {
  const { state, session, sampleRate } = ctx.sound.info;
  document.getElementById('sb-title').textContent = `Observability Quest · sound: ${state} · ${session ?? 'no session API'} · ${sampleRate ?? 'no context'}`;
}

/** The Sound button in the shell: the ring switch no longer silences the game, so the player needs a way to. The speaker
 * with its sound waves, or without them (brief 21). */
const soundBtn = document.getElementById('btn-sound');
function showSound() {
  const on = !ctx.sound.muted;
  soundBtn.setAttribute('aria-pressed', String(on));
  soundBtn.setAttribute('aria-label', `Sound ${on ? 'on' : 'off'}`);
  setIcon(soundBtn, on ? 'sound_on' : 'sound_off');
}
soundBtn.addEventListener('click', () => { ctx.sound.setMuted(!ctx.sound.muted); showSound(); });
showSound();

// The first tap anywhere unlocks sound; any later tap brings it back after a phone call or a trip to another app.
for (const type of ['touchend', 'click', 'keydown']) document.addEventListener(type, () => ctx.sound.unlock(), { capture: true, passive: true });

// The rotate gate: where full screen exists the tap turns the screen whatever the phone's rotation lock says.
const fs = detectFullscreen(window), canTurn = fs.canFullscreen && !fs.ios;       // not on an iPad: see js/engine/fullscreen.js
document.body.dataset.fs = canTurn ? 'yes' : 'no';
document.getElementById('rotate').addEventListener('click', () => { if (canTurn && !fs.standalone) goFullscreen(); });
if (ctx.stats) document.body.dataset.stats = '1';
if (query.get('swipe') === '1') document.documentElement.dataset.swipe = '1';   // an experiment (brief 13 F): the page can scroll 80 px so Safari's bar may shrink

window.addEventListener('resize', resize);
window.addEventListener('orientationchange', resize);
window.visualViewport?.addEventListener('resize', resize);
document.addEventListener('visibilitychange', () => {
  const hidden = document.visibilityState === 'hidden';
  hold('hidden', hidden);
  if (hidden) ctx.sound.suspend(); else ctx.sound.resume();
});
resize();
ctx.hero = ctx.loadHero();
ctx.claimed = ctx.loadClaimed();
go('TITLE');
requestAnimationFrame(frame);

window.__oq = {
  get ready() { return true; },
  get state() { return currentName; },
  get hero() { return ctx.hero; },
  get claimed() { return ctx.claimed; },
  get heroReady() { return heroReady(); },
  get fit() { return ctx.fit; },
  /** The scene's width in its own pixels (320, or a room's 384): what the browser tests divide CSS px by. */
  get sceneW() { return canvas.width; },
  get paused() { return paused; },
  get transitions() { return transitions; },
  get run() { return ctx.runlog?.snapshot() ?? null; },
  get sound() { return ctx.sound; },
  go,
  ctx,
  game,
};

export { game, ctx };
