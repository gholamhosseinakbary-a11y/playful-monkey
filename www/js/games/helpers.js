/* -----------------------------------------------------------
 * میمون بازیگوش - ابزارهای مشترک مینی‌گیم‌ها
 * ----------------------------------------------------------- */
import { el, wait } from '../ui.js';
import { sym } from '../art/index.js';

/** ساخت گزینه‌های شافل‌شده: [{item, correct}] */
export function makeChoices(correct, pool, n) {
  const distractors = pool.filter(x => JSON.stringify(x) !== JSON.stringify(correct));
  const count = Math.min(n - 1, distractors.length);
  const chosen = distractors.sort(() => Math.random() - 0.5).slice(0, count);
  const all = [...chosen, correct].sort(() => Math.random() - 0.5);
  return all.map(item => ({ item, correct: item === correct }));
}

/** کارت گزینه کلیک‌پذیر با بازخورد درست/غلط */
export function optionButton({ html, correct, onPick, cls = '' }) {
  const btn = el(`<button class="opt-btn ${cls}" type="button">${html}</button>`);
  btn.addEventListener('click', async () => {
    if (btn.disabled) return;
    if (correct) {
      btn.disabled = true;
      btn.classList.add('is-correct');
      onPick(true, btn);
    } else {
      btn.classList.add('is-wrong');
      onPick(false, btn);
      await wait(700);
      btn.classList.remove('is-wrong');
    }
  });
  return btn;
}

/** کارت میوه بزرگ */
export function fruitCard(fruitId, size = 90) {
  return el(`<div class="fruit-card" style="width:${size}px;height:${size}px">${sym(fruitId)}</div>`);
}

/** بادکنک رنگی */
export function balloon(color, size = 90) {
  return el(`<div class="balloon" style="width:${size}px;height:${size}px;color:${color}">${sym('obj-balloon')}</div>`);
}

/** نمایش مرتب میوه‌ها برای شمارش */
export function scatterFruits(fruitId, n) {
  const wrap = el('<div class="count-area"></div>');
  for (let i = 0; i < n; i++) {
    const f = fruitCard(fruitId, 72);
    f.style.setProperty('--dx', `${(i % 4) * 84 - 30 + (Math.random() * 22 - 11)}px`);
    f.style.setProperty('--dy', `${Math.floor(i / 4) * 84 + (Math.random() * 16 - 8)}px`);
    f.style.setProperty('--rot', `${Math.random() * 24 - 12}deg`);
    f.style.animationDelay = `${i * 90}ms`;
    f.classList.add('scatter-in');
    wrap.appendChild(f);
  }
  return wrap;
}
