/* -----------------------------------------------------------
 * میمون بازیگوش - مینی‌گیم پیدا کردن تفاوت
 * ----------------------------------------------------------- */
import { el, wait } from '../ui.js';
import { FRUITS, pick, shuffle } from '../data.js';
import { sym as useSym } from '../art/index.js';

export const differenceGame = {
  id: 'difference',

  async create(host, ctx, difficulty) {
    const TASKS = 5;
    const items = difficulty === 0 ? 4 : 6; // تعداد آیتم هر پنل

    for (let task = 0; task < TASKS; task++) {
      ctx.setProgress(task);
      const fruitSet = shuffle(FRUITS).slice(0, items);
      const oddIndex = Math.floor(Math.random() * items);
      const oddFruit = pick(FRUITS.filter(f => f !== fruitSet[oddIndex]));

      const leftHtml = fruitSet.map(f =>
        `<div class="diff-item">${useSym(f.id)}</div>`).join('');
      const rightHtml = fruitSet.map((f, i) =>
        `<div class="diff-item ${i === oddIndex ? 'is-odd' : ''}" data-odd="${i === oddIndex}">${useSym(i === oddIndex ? oddFruit.id : f.id)}</div>`).join('');

      const board = el(`
        <div class="game-board">
          <div class="prompt-card"><div class="prompt-text">تفاوت دو پانل را پیدا کن و رویش بزن!</div></div>
          <div class="diff-panels">
            <div class="diff-panel diff-left" style="--dc:${items === 4 ? 2 : 3}">${leftHtml}</div>
            <div class="diff-panel diff-right" style="--dc:${items === 4 ? 2 : 3}">${rightHtml}</div>
          </div>
        </div>
      `);
      host.innerHTML = '';
      host.appendChild(board);

      ctx.say('تفاوت را پیدا کن!', 3000);
      ctx.speak('تفاوت را پیدا کن');

      let done = false;

      // فقط پانل راست کلیک‌پذیر است (اینجا تفاوت گذاشته شده)
      board.querySelectorAll('.diff-right .diff-item').forEach(itemEl => {
        itemEl.addEventListener('click', async () => {
          if (done) return;
          if (itemEl.dataset.odd === 'true') {
            done = true;
            ctx.sfx.correct();
            itemEl.classList.add('is-found');
            ctx.sparkleAt(itemEl);
            await wait(1000);
          } else {
            ctx.wrongFx(itemEl);
            ctx.sfx.wrong();
            ctx.wrong();
          }
        });
      });

      // پانل چپ هم اگر کلیک شد، یادآوری ملایم
      board.querySelectorAll('.diff-left .diff-item').forEach(itemEl => {
        itemEl.addEventListener('click', () => {
          if (done) return;
          ctx.say('تفاوت در پانل سمت چپ است! آن را در پانل مقابل پیدا کن', 2400);
        });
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
