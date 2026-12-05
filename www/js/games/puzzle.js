/* -----------------------------------------------------------
 * میمون بازیگوش - مینی‌گیم پازل
 * ----------------------------------------------------------- */
import { el, wait } from '../ui.js';
import { SCENES, pick } from '../data.js';
import { svgToDataUri } from '../art/index.js';

export const puzzleGame = {
  id: 'puzzle',

  async create(host, ctx, difficulty) {
    const size = difficulty === 0 ? 2 : difficulty === 1 ? 3 : 3;
    const scene = pick(SCENES);
    const dataUri = svgToDataUri(scene.svg);
    const total = size * size;

    const board = el(`
      <div class="game-board">
        <div class="prompt-card"><div class="prompt-text">تکه‌ها را سر جایشان بگذار: ${scene.name}</div></div>
        <div class="puzzle-wrap">
          <div class="puzzle-board" style="--n:${size}"></div>
          <div class="puzzle-tray"></div>
        </div>
      </div>
    `);
    host.innerHTML = '';
    host.appendChild(board);

    ctx.say(`پازل ${scene.name} را کامل کن!`, 3000);
    ctx.speak('تکه‌ها را سر جایشان بگذار');

    const boardEl = board.querySelector('.puzzle-board');
    const trayEl = board.querySelector('.puzzle-tray');

    // خانه‌های تخته
    const slots = [];
    for (let i = 0; i < total; i++) {
      const slot = el(`<div class="puz-slot" data-slot="${i}"></div>`);
      slots.push(slot);
      boardEl.appendChild(slot);
    }

    // تکه‌های شافل‌شده
    const indices = Array.from({ length: total }, (_, i) => i).sort(() => Math.random() - 0.5);
    let placed = 0;

    indices.forEach(i => {
      const row = Math.floor(i / size);
      const col = i % size;
      const tile = el(`<button class="puz-tile" type="button" data-idx="${i}" aria-label="تکه پازل"></button>`);
      tile.style.backgroundImage = dataUri;
      tile.style.backgroundSize = `${size * 100}% ${size * 100}%`;
      tile.style.backgroundPosition = `${(col / (size - 1)) * 100}% ${(row / (size - 1)) * 100}%`;
      if (size === 2) {
        tile.style.backgroundPosition = `${col * 100}% ${row * 100}%`;
      }

      tile.addEventListener('click', async () => {
        if (tile.classList.contains('is-placed')) return;
        ctx.sfx.click();

        // قرارگیری ساده برای کودکان: تکه با یک لمس به خانه درستش می‌رود
        const targetIdx = Number(tile.dataset.idx);
        const slot = slots[targetIdx];
        tile.classList.remove('is-selected', 'is-hinted');

        tile.classList.add('is-placed');
        tile.disabled = true;
        slot.classList.add('is-filled');
        slot.style.backgroundImage = tile.style.backgroundImage;
        slot.style.backgroundSize = tile.style.backgroundSize;
        slot.style.backgroundPosition = tile.style.backgroundPosition;
        slot.classList.add('slot-pop');
        ctx.sfx.pop();
        placed++;
        ctx.setProgress(placed);

        if (placed === total) {
          await wait(400);
          ctx.sfx.sparkle();
          boardEl.classList.add('puzzle-done');
          ctx.sparkleAt(boardEl);
          await wait(800);
          ctx.complete();
        }
      });

      trayEl.appendChild(tile);
    });
  },
};
