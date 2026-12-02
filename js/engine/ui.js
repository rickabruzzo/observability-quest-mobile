// Shared DOM helpers for the thumb columns.

/**
 * A Sierra button for a thumb column. `short` shows when the column is narrow
 * (body[data-cols="narrow"], set by the stage on resize), `long` otherwise.
 */
export function colButton({ id, long, short = long, className = '', onClick }) {
  const b = document.createElement('button');
  b.type = 'button'; b.id = id; b.className = `btn-sierra ${className}`.trim();
  b.setAttribute('aria-label', long);
  b.innerHTML = `<span class="long"></span><span class="short"></span>`;
  b.querySelector('.long').textContent = long;
  b.querySelector('.short').textContent = short;
  if (onClick) b.addEventListener('click', onClick);
  return b;
}

/** Where the icons live (assets/ui/, built by tools/build_ui.py from Art Claude's drawings): 24×24, shown at 2×. */
export const ICONS_DIR = 'assets/ui/';
export const iconSrc = (name) => `${ICONS_DIR}I_${name}.png`;

/**
 * An icon button for the thumb column (brief 21): the picture at 2× (48 CSS px, whole pixels) on the black, no box, a
 * 56 px target; `label` is its accessible name (the script's words). `setIcon` swaps the picture (`look` → `look_on`).
 */
export function iconButton({ id, label, icon, onClick }) {
  const b = document.createElement('button');
  b.type = 'button'; b.id = id; b.className = 'btn-icon';
  b.setAttribute('aria-label', label);
  const im = document.createElement('img');
  im.className = 'icon'; im.alt = ''; im.width = 48; im.height = 48; im.draggable = false; im.src = iconSrc(icon);
  b.appendChild(im);
  if (onClick) b.addEventListener('click', onClick);
  return b;
}
export function setIcon(btn, name) {
  const im = btn?.querySelector('img.icon');
  if (im && im.getAttribute('src') !== iconSrc(name)) im.src = iconSrc(name);
}
