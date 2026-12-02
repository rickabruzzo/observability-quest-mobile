// Landscape stage fitting (Warp brief 21): one thumb column on the right, one width on every screen; the scene is the
// picture's box (320×200, or 384×200 in a room) scaled to the largest box of its ratio that fits the rest of the width
// under the status bar, height first, then width, centred in that space with black either side. Pure math; applyStage
// writes CSS vars.

export const SCENE_W = 320;
export const SCENE_H = 200;
export const ROOM_W = 384;                  // a room's picture (brief 21): the 320 plate with 32 new columns each side
export const STATUS_H = 20;
export const ICON_TARGET = 56;              // an icon button's touch target: the 48 px picture and 4 px around it
export const COL_W = ICON_TARGET + 16;      // the column: the target and 8 px either side of it
/** The message windows over a room shrink with it, never below the name's 16 px floor (18 px type): brief 18's rule, the window
 * clear of the hero's head, is kept on a phone where the wide room is width-bound and smaller than the 320 scene was. */
export const MSG_SCALE_MIN = 16 / 18;

/**
 * @param {number} vw viewport width (CSS px)
 * @param {number} vh viewport height (CSS px)
 * @param {{ statusH?: number, colW?: number, pxW?: number, pxH?: number }} opts the picture's size in its own pixels
 * @returns {{ sceneW, sceneH, colW, scale, areaW, areaH, sceneX, sceneY, pxW, pxH }} the scene's box in CSS px, its offset
 *   inside the space left of the column, and the picture's size
 */
export function fitStage(vw, vh, { statusH = STATUS_H, colW = COL_W, pxW = SCENE_W, pxH = SCENE_H } = {}) {
  const areaW = Math.max(0, vw - colW), areaH = Math.max(0, vh - statusH);
  let sceneH = areaH, sceneW = Math.floor(sceneH * (pxW / pxH));
  if (sceneW > areaW) { sceneW = areaW; sceneH = Math.floor(sceneW / (pxW / pxH)); }   // height first, then width
  const scale = sceneW / pxW;
  // the windows' scale: how much smaller a room's pixel is than the 320 scene's at this size; 1 on a 320 screen or where the room is as big
  let msgScale = 1;
  if (pxW !== SCENE_W) {
    const base = fitStage(vw, vh, { statusH, colW, pxW: SCENE_W, pxH: SCENE_H }).scale;
    msgScale = base > 0 ? Math.max(MSG_SCALE_MIN, Math.min(1, scale / base)) : 1;
    if (msgScale > 0.98) msgScale = 1;
  }
  return { sceneW, sceneH, colW, scale, areaW, areaH, sceneX: Math.floor((areaW - sceneW) / 2), sceneY: Math.floor((areaH - sceneH) / 2), pxW, pxH, msgScale };
}

export const UI_W = 592, UI_H = 370;      // the scene size the overlay screens (sheet, name sheet) are laid out for: a 320 screen at 844x390

/** How much to enlarge overlay UI so it fills a scene bigger than a phone's. Never below 1: touch targets stay 44 px. A room's
 * wider box counts as its 320 share, so the sheet is never scaled by the room. */
export function uiScale(fit) {
  const w = fit.sceneW * (SCENE_W / (fit.pxW || SCENE_W));
  const s = Math.min(w / UI_W, fit.sceneH / UI_H);
  return Number.isFinite(s) && s > 1 ? s : 1;
}

/** Writes the fit as CSS custom properties on `root` (usually document.documentElement). */
export function applyStage(root, fit) {
  root.style.setProperty('--scene-w', `${fit.sceneW}px`);
  root.style.setProperty('--scene-h', `${fit.sceneH}px`);
  root.style.setProperty('--col-w', `${fit.colW}px`);
  root.style.setProperty('--ui-scale', String(uiScale(fit)));
  root.style.setProperty('--msg-scale', String(fit.msgScale ?? 1));
  root.style.setProperty('--area-w', `${fit.areaW}px`);
  root.style.setProperty('--area-h', `${fit.areaH}px`);
}

export function isPortrait(w, h) {
  return h > w;
}
