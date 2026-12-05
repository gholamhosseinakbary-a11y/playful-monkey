/* -----------------------------------------------------------
 * میمون بازیگوش - فایل تجمیعی هنر و نصب نمادها
 * ----------------------------------------------------------- */
import { FRUIT_SYMBOLS, FRUITS } from './fruits.js';
import { STICKER_SYMBOLS, STICKERS } from './stickers.js';
import { ICONS } from './icons.js';
import { SCENES } from './scenes.js';
import { monkeySVG, lunchboxSVG, basketSVG } from './monkey.js';

export { FRUITS, STICKERS, SCENES, ICONS, monkeySVG, lunchboxSVG, basketSVG };

let installed = false;

/** یک‌بار نمادها را در صفحه نصب می‌کند */
export function installSymbols() {
  if (installed) return;
  installed = true;
  const holder = document.createElement('div');
  holder.id = 'svg-defs';
  holder.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  holder.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg">${FRUIT_SYMBOLS}${STICKER_SYMBOLS}</svg>`;
  document.body.appendChild(holder);
}

/** ساخت تگ استفاده از نماد */
export function sym(id, cls = '') {
  return `<svg class="sym ${cls}" aria-hidden="true"><use href="#${id}"></use></svg>`;
}

/** آیکون رابط کاربری */
export function icon(name, cls = '') {
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}

/** تبدیل رشته SVG به data URI برای background */
export function svgToDataUri(svgStr) {
  return `url("data:image/svg+xml,${encodeURIComponent(svgStr.trim())}")`;
}
