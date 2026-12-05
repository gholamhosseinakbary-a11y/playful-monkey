/* -----------------------------------------------------------
 * میمون بازیگوش - ابزارهای رابط کاربری
 * ----------------------------------------------------------- */

/** ساخت عنصر از HTML رشته‌ای */
export function el(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

export function randomOf(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** انیمیشن ورود با کلاس */
export function popIn(elm, delay = 0) {
  elm.style.animationDelay = `${delay}ms`;
  elm.classList.add('pop-in');
  return elm;
}

/** باران کاغذرنگی (کنفتی) */
export function confetti(count = 40) {
  const layer = document.getElementById('confetti-layer');
  if (!layer) return;
  const colors = ['#E5484D', '#FDD835', '#42A5F5', '#66BB6A', '#F48FB1', '#8E24AA', '#FB8C00'];
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.cssText = `
      left:${Math.random() * 100}%;
      background:${randomOf(colors)};
      width:${6 + Math.random() * 8}px;
      height:${8 + Math.random() * 10}px;
      animation-delay:${Math.random() * 0.8}s;
      animation-duration:${1.6 + Math.random() * 1.6}s;
      transform:rotate(${Math.random() * 360}deg);
      border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
    `;
    layer.appendChild(p);
    p.addEventListener('animationend', () => p.remove());
  }
}

/** حباب بالا رونده (برای تشویق) */
export function floatBubble(text, host) {
  if (!host) return;
  const b = el(`<div class="float-bubble">${text}</div>`);
  b.style.left = `${30 + Math.random() * 40}%`;
  host.appendChild(b);
  b.addEventListener('animationend', () => b.remove());
}

/** تاخیر به شکل Promise */
export const wait = (ms) => new Promise(r => setTimeout(r, ms));

/** جلوگیری از زوم دوبل روی اندروید */
export function preventDoubleTapZoom() {
  let last = 0;
  document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - last <= 300) e.preventDefault();
    last = now;
  }, { passive: false });
}
