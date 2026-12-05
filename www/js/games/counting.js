/* -----------------------------------------------------------
 * میمون بازیگوش - مینی‌گیم شمارش
 * ----------------------------------------------------------- */
import { el, wait } from '../ui.js';
import { NUMBERS, FRUITS, pick } from '../data.js';
import { optionButton, scatterFruits } from './helpers.js';

export const countingGame = {
  id: 'counting',

  async create(host, ctx, difficulty) {
    const TASKS = 5;
    const maxCount = difficulty === 0 ? 5 : difficulty === 1 ? 7 : 10;
    const optionCount = 3;

    for (let task = 0; task < TASKS; task++) {
      ctx.setProgress(task);
      const n = Math.min(maxCount, 1 + Math.floor(Math.random() * maxCount));
      const target = NUMBERS[n - 1];
      const fruit = pick(FRUITS);

      // گزینه‌های عددی نزدیک به پاسخ
      const others = NUMBERS.filter(x => x !== target);
      const near = others
        .map(x => ({ x, d: Math.abs(NUMBERS.indexOf(x) - n) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, optionCount - 1)
        .map(o => o.x);
      const choices = [...near, target].sort(() => Math.random() - 0.5);

      const board = el(`
        <div class="game-board">
          <div class="prompt-card">
            <div class="prompt-text">شمارش کن! چند تا ${fruit.name} می‌بینی؟</div>
          </div>
          <div class="count-host"></div>
          <div class="options-row options-row-${optionCount}"></div>
        </div>
      `);
      host.innerHTML = '';
      host.appendChild(board);

      ctx.say(`شمارش کن! چند تا ${fruit.name} هست؟`, 3200);
      ctx.speak('شمارش کن');

      board.querySelector('.count-host').appendChild(scatterFruits(fruit.id, n));

      const row = board.querySelector('.options-row');
      let done = false;

      choices.forEach(c => {
        const btn = optionButton({
          html: `<span class="num-bubble-text">${c.digit}</span>`,
          correct: c === target,
          cls: 'num-bubble',
          onPick: async (ok, b) => {
            if (ok) {
              ctx.sfx.correct();
              ctx.correctFx(b);
              // شمارش شاد میوه‌ها
              const fruits = board.querySelectorAll('.fruit-card');
              fruits.forEach((f, i) => {
                setTimeout(() => {
                  f.classList.add('fruit-counted');
                  ctx.sfx.pop();
                }, i * 220);
              });
              done = true;
              await wait(Math.min(1400, 500 + n * 220));
            } else {
              ctx.wrongFx(b);
              ctx.sfx.wrong();
              ctx.wrong();
            }
          },
        });
        row.appendChild(btn);
      });

      await waitUntil(() => done);
      await wait(250);
    }
    ctx.setProgress(TASKS);
    ctx.complete();
  },
};

function waitUntil(fn, interval = 60) {
  return new Promise(res => {
    const t = setInterval(() => { if (fn()) { clearInterval(t); res(); } }, interval);
  });
}
