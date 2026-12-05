/* -----------------------------------------------------------
 * میمون بازیگوش - مینی‌گیم الگوها
 * ----------------------------------------------------------- */
import { el, wait } from '../ui.js';
import { FRUITS, sample } from '../data.js';
import { sym } from '../art/index.js';
import { optionButton } from './helpers.js';

const PATTERN_TYPES = [
  { id: 'ab',   len: 6, gap: 1, make: (a, b) => [a, b, a, b, a, b] },
  { id: 'aab',  len: 6, gap: 1, make: (a, b) => [a, a, b, a, a, b] },
  { id: 'abb',  len: 6, gap: 1, make: (a, b) => [a, b, b, a, b, b] },
  { id: 'abc',  len: 7, gap: 1, make: (a, b, c) => [a, b, c, a, b, c, a] },
];

export const patternsGame = {
  id: 'patterns',

  async create(host, ctx, difficulty) {
    const TASKS = 5;

    for (let task = 0; task < TASKS; task++) {
      ctx.setProgress(task);
      const types = difficulty === 0 ? [PATTERN_TYPES[0], PATTERN_TYPES[1]]
                  : difficulty === 1 ? PATTERN_TYPES.slice(0, 3)
                  : PATTERN_TYPES;
      const pt = types[Math.floor(Math.random() * types.length)];
      const need = pt.make.length; // تعداد آیتم‌های متمایز الگو
      const fruits = sample(FRUITS, 3);
      const seq = pt.make(...fruits);
      const answer = seq[seq.length - 1];

      // نمایش: همه به‌جز آخرین + جای خالی
      const shown = seq.slice(0, seq.length - 1);
      const distractors = fruits.filter(f => f !== answer);
      const choices = [...distractors, answer].sort(() => Math.random() - 0.5);

      const seqHtml = shown.map(f => `
        <div class="pat-item">${sym(f.id)}</div>
      `).join('') + `<div class="pat-item pat-gap">؟</div>`;

      const board = el(`
        <div class="game-board">
          <div class="prompt-card"><div class="prompt-text">ادامه‌ی این الگو کدام است؟</div></div>
          <div class="pattern-row">${seqHtml}</div>
          <div class="options-row options-row-3"></div>
        </div>
      `);
      host.innerHTML = '';
      host.appendChild(board);

      ctx.say('ادامه‌ی الگو کدام است؟', 3000);
      ctx.speak('ادامه‌ی الگو کدام است');

      const row = board.querySelector('.options-row');
      let done = false;

      choices.forEach(c => {
        const btn = optionButton({
          html: `<span class="pat-opt">${sym(c.id)}</span>`,
          correct: c === answer,
          onPick: async (ok, b) => {
            if (ok) {
              ctx.sfx.correct();
              ctx.correctFx(b);
              // پر شدن جای خالی با پاسخ درست
              const gap = board.querySelector('.pat-gap');
              gap.classList.add('pat-filled');
              gap.innerHTML = sym(answer.id);
              done = true;
              await wait(1000);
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
