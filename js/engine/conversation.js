// The persona speaks from a close-up portrait (Warp brief 10), the pure part: which lines are theirs, what the
// window shows, how the portrait moves, where the window sits. The DOM is js/engine/window.js; the chapter's
// data names the persona (`persona: { name, portrait, where }` in js/chapters/chN.js) — nothing here does.

import { blinkOpen, mouthFrame } from '../anim/portrait.js';

/** The square of the 640×428 portrait the window shows: head and shoulders. */
export const PORTRAIT_CROP = { x: 170, y: 20, w: 300, h: 300 };
/** One animation frame of the portrait: rest → talk1 → talk2 → talk1 while typing, a blink every few seconds. */
export const FRAME_MS = 120;

/** The title the script writes before the persona's lines: their name without its article (THE CTO → CTO). */
export function speakerOf(name) {
  return String(name).replace(/^THE\s+/, '');
}

/**
 * A line whose text starts with the persona's title and a colon is theirs: it goes in the conversation window
 * with the prefix dropped (the name is on the window). Anything else — narration that quotes them, another
 * speaker — is an ordinary line, untouched.
 * @returns {{ spoken: boolean, text: string }}
 */
export function personaLine(text, title) {
  const s = String(text), prefix = `${title}:`;
  if (!s.startsWith(prefix)) return { spoken: false, text: s };
  return { spoken: true, text: s.slice(prefix.length).replace(/^\s+/, '') };
}

/** The portrait's frame at `elapsedMs`: mouth 0 (rest), 1 (talk1) or 2 (talk2); blink true when the eyes are shut. */
export function portraitFrame(elapsedMs, typing, reduced, seed = 1) {
  if (reduced) return { mouth: 0, blink: false };
  const frame = Math.floor(Math.max(0, elapsedMs) / FRAME_MS);
  return { mouth: mouthFrame(frame, typing), blink: !blinkOpen(frame, seed) };
}

/**
 * Where the conversation window goes so it hides the persona least: at the top, on the side away from them,
 * no wider than the room left of (or right of) their patch. `patch` is the persona's frame rectangle in scene px
 * (from chN.json, shifted by the room's inset in a wide room), `scale` CSS px per scene px, `margin` the window's inset
 * from the scene's edge in CSS px, `sceneW` the room's width in its own pixels (320, or 384: brief 21).
 * @returns {{ className: string, maxWidth: number }}
 */
export function talkWindow(where, patch, scale, margin = 10, sceneW = 320) {
  let free = sceneW;
  if (patch) free = where === 'top-right' ? sceneW - (patch.x + patch.w) : patch.x;
  return { className: where === 'top-right' ? 'top-right' : 'top-left', maxWidth: Math.floor(free * scale) - 2 * margin };
}

/**
 * A conversation window's lines: two in every room (Warp brief 18 and its review). Two is the most that clears the
 * hero's head in the room where he stands highest; Rick, 2026-11-25: "They should be consistent in scale. Pick the
 * relative smallest and use that as a basis for the others." So every persona's window is that size.
 */
export const TALK_LINES = 2;
/**
 * The room's narration (a line that is not the persona speaking, with the room behind it) opens where the persona's
 * window does, and three lines tall: no name line, so three lines are the height of a persona's window (its name and
 * two lines), which clears his head as theirs does. Rick, 2026-12-01: "move those boxes off into a corner that doesn't
 * cover the character or the NPC."
 */
export const NARRATE_LINES = 3;
/** And never wider than half the room (room px): room 2's window ran 207 px across the system map; Rick: "too big and
 * dominates the screen. Lets shrink the width some." The guitar room's, which he liked, was 165. */
export const NARRATE_W = 160;
/** Clear of his head means the window's outline ends at least this many CSS px above the top of his hair (brief 18). */
export const HEAD_CLEAR = 2;
