/* -----------------------------------------------------------
 * میمون بازیگوش - مینی‌گیم جورکاری (بازی حافظه)
 * ----------------------------------------------------------- */
import { el, wait } from '../ui.js';
import { FRUITS, sample } from '../data.js';
import { sym } from '../art/index.js';

export const matchingGame = {
  id: 'matching',

  async create(host, ctx, difficulty) {
    const pairCount = difficulty === 0 ? 3 : difficulty === 1 ? 4 : 6;
    const fruits = sample(FRUITS, pairCount);

    // کارت‌ها: هر میوه دو بار
    const cards = [];
    fruits.forEach(f => cards.push({ fruit: f }, { fruit: f }));
    cards.sort(() => Math.random() - 0.5);

    const cols = pairCount <= 3 ? 3 : pairCount === 4 ? 4 : 4;
    const board = el(`
      <div class="game-board">
        <div class="prompt-card">
          <div class="prompt-text">دو کارتِ مثل هم را پیدا کن!</div>
        </div>
        <div class="memory-grid" style="--cols:${cols}"></div>
      </div>
    `);
    host.innerHTML = '';
    host.appendChild(board);

    ctx.say('دو کارت مثل هم را پیدا کن', 3000);
    ctx.speak('دو کارت مثل هم را پیدا کن');

    const grid = board.querySelector('.memory-grid');
    let matched = 0;
    let first = null;
    let lock = false;

    cards.forEach((c, i) => {
      const card = el(`<button class="mem-card" type="button">
        <span class="mem-inner">
          <span class="mem-face mem-back">${sym('fr-lemon', 'mem-hidden')}</span>
          <span class="mem-face mem-front">${sym(c.fruit.id)}</span>
        </span>
      </button>`);
      card.dataset.fruit = c.fruit.id;

      card.addEventListener('click', async () => {
        if (lock || card.classList.contains('is-open') || card.classList.contains('is-matched')) return;
        ctx.sfx.flip();
        card.classList.add('is-open');

        if (!first) { first = card; return; }

        // کارت دوم
        lock = true;
        const a = first, b = card;
        first = null;

        if (a.dataset.fruit === b.dataset.fruit) {
          await wait(400);
          a.classList.add('is-matched');
          b.classList.add('is-matched');
          ctx.sfx.correct();
          ctx.sparkleAt(b);
          matched++;
          ctx.setProgress(matched);
          lock = false;
          if (matched === pairCount) {
            await wait(500);
            ctx.complete();
          }
        } else {
          ctx.wrong();
          await wait(750);
          a.classList.remove('is-open');
          b.classList.remove('is-open');
          lock = false;
        }
      });

      grid.appendChild(card);
    });
  },
};
