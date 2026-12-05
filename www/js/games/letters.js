/* -----------------------------------------------------------
 * میمون بازیگوش - مینی‌گیم حروف الفبا
 * ----------------------------------------------------------- */
import { el, wait } from '../ui.js';
import { LETTERS, pick, sample } from '../data.js';
import { optionButton } from './helpers.js';

export const lettersGame = {
  id: 'letters',

  async create(host, ctx, difficulty) {
    const TASKS = 5;
    const optionCount = difficulty === 0 ? 3 : difficulty === 1 ? 4 : 4;

    // حروف دیداری متفاوت برای دشواری بیشتر
    const hardLetters = ['ب', 'پ', 'ت', 'ث', 'ج', 'چ', 'ح', 'خ', 'ز', 'ژ', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق'];

    for (let task = 0; task < TASKS; task++) {
      ctx.setProgress(task);
      const pool = difficulty >= 2 ? LETTERS.filter(l => hardLetters.includes(l.ch)) : LETTERS;
      const target = pick(pool);
      const choices = makeLetterChoices(target, pool, optionCount);

      const board = el(`
        <div class="game-board">
          <div class="prompt-card">
            <div class="prompt-text">حرف <b class="prompt-letter">${target.ch}</b> را پیدا کن</div>
          </div>
          <div class="options-row options-row-${choices.length}"></div>
        </div>
      `);
      host.innerHTML = '';
      host.appendChild(board);

      ctx.say(`حرف ${target.name} را پیدا کن`, 3200);
      ctx.speak(target.name);

      const row = board.querySelector('.options-row');
      let done = false;

      choices.forEach(c => {
        const btn = optionButton({
          html: `<span class="letter-bubble-text">${c.item.ch}</span>`,
          correct: c.correct,
          cls: 'letter-bubble',
          onPick: async (ok, b) => {
            if (ok) {
              ctx.sfx.correct();
              ctx.correctFx(b);
              done = true;
              await wait(900);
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
      await wait(300);
    }
    ctx.setProgress(TASKS);
    ctx.complete();
  },
};

function makeLetterChoices(target, pool, n) {
  const distractors = pool.filter(l => l.ch !== target.ch);
  // انتخاب حروف ظاهراً متفاوت برای جلوگیری از سردرگمی
  const chosen = [];
  const shuffled = [...distractors].sort(() => Math.random() - 0.5);
  for (const d of shuffled) {
    if (chosen.length >= n - 1) break;
    chosen.push(d);
  }
  return [...chosen, target].sort(() => Math.random() - 0.5)
    .map(item => ({ item, correct: item === target }));
}

function waitUntil(fn, interval = 60) {
  return new Promise(res => {
    const t = setInterval(() => { if (fn()) { clearInterval(t); res(); } }, interval);
  });
}
