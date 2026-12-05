/* -----------------------------------------------------------
 * میمون بازیگوش - مینی‌گیم رنگ‌ها
 * ----------------------------------------------------------- */
import { el, wait } from '../ui.js';
import { COLORS } from '../data.js';
import { balloon, optionButton } from './helpers.js';

export const colorsGame = {
  id: 'colors',

  async create(host, ctx, difficulty) {
    const TASKS = 5;
    const optionCount = difficulty === 0 ? 3 : 4;

    for (let task = 0; task < TASKS; task++) {
      ctx.setProgress(task);
      const target = COLORS[Math.floor(Math.random() * COLORS.length)];
      const others = COLORS.filter(c => c !== target).sort(() => Math.random() - 0.5).slice(0, optionCount - 1);
      const choices = [...others, target].sort(() => Math.random() - 0.5);

      const board = el(`
        <div class="game-board">
          <div class="prompt-card">
            <div class="prompt-text">
              بادکنکِ <b class="color-chip" style="background:${target.hex}"></b> <b>${target.name}</b> را پیدا کن
            </div>
          </div>
          <div class="balloon-area options-row options-row-${choices.length}"></div>
        </div>
      `);
      host.innerHTML = '';
      host.appendChild(board);

      ctx.say(`بادکنک ${target.name} را پیدا کن`, 3200);
      ctx.speak(target.name);

      const row = board.querySelector('.balloon-area');
      let done = false;

      choices.forEach(c => {
        const b = balloon(c.hex, 86);
        b.style.animationDelay = `${Math.random() * 900}ms`;
        b.classList.add('balloon-float');
        const btn = optionButton({
          html: '',
          correct: c === target,
          cls: 'balloon-btn',
          onPick: async (ok, btnElm) => {
            if (ok) {
              ctx.sfx.pop();
              ctx.sfx.correct();
              ctx.correctFx(btnElm.querySelector('.balloon'));
              btnElm.querySelector('.balloon').classList.add('balloon-pop');
              done = true;
              await wait(900);
            } else {
              ctx.wrongFx(btnElm);
              ctx.sfx.wrong();
              ctx.wrong();
            }
          },
        });
        btn.appendChild(b);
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
