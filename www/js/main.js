/* -----------------------------------------------------------
 * میمون بازیگوش - فایل اصلی برنامه
 * صفحات، نشست‌ها، مراسم پاداش، آلبوم و تنظیمات
 * ----------------------------------------------------------- */
import { installSymbols, icon, sym, basketSVG, lunchboxSVG } from './art/index.js';
import { GAMES, STICKERS, FRUITS, PRAISE, ENCOURAGE, pick, sample } from './data.js';
import { sfx, music, speak, stopSpeech } from './audio.js';
import { load, save, addSticker, addFruits, setSetting, settings, resetAll } from './storage.js';
import { el, confetti, wait, randomOf, floatBubble, preventDoubleTapZoom } from './ui.js';
import { Monkey } from './monkey.js';
import { GAME_REGISTRY } from './games/index.js';

const APP_VERSION = '1.0.0';

const state = {
  session: null,        // {rounds, done, lastGameId}
  active: false,        // آیا مرحله‌ای در جریان است
  homeMonkey: null,
  gameMonkey: null,
  rewardSticker: null,
};

/* ================= راه‌اندازی ================= */

function init() {
  installSymbols();
  preventDoubleTapZoom();
  buildHome();
  buildStickerScreen();
  buildSettingsScreen();
  bindGlobal();
  showScreen('home');
  refreshHomeCounters();
}

function bindGlobal() {
  // فعال‌سازی صدا با اولین لمس (الزام مرورگرها)
  const unlock = () => {
    sfx.unlock();
    if (settings().music) music.start();
    document.removeEventListener('pointerdown', unlock);
  };
  document.addEventListener('pointerdown', unlock);

  // خروج از حالت بازی با دکمه برگشت
  document.getElementById('btn-back').addEventListener('click', () => {
    if (state.active) {
      state.active = false;
      sfx.click();
    }
    stopSpeech();
    goHome();
  });

  // دکمه بی‌صدا/باصدا داخل بازی
  const muteBtn = document.getElementById('btn-mute');
  muteBtn.addEventListener('click', () => {
    const muted = !(settings().sfx || settings().music);
    setSetting('sfx', muted);
    setSetting('music', muted);
    if (!muted) music.start(); else music.stop();
    updateMuteIcon();
    sfx.click();
  });
  updateMuteIcon();
}

function updateMuteIcon() {
  const muted = !settings().sfx && !settings().music;
  document.getElementById('btn-mute').innerHTML = icon(muted ? 'mute' : 'sound');
}

/* ================= مسیریابی صفحه‌ها ================= */

function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(`screen-${name}`).classList.add('active');
  if (name === 'home') refreshHomeCounters();
}

function goHome() {
  state.session = null;
  host().innerHTML = '';
  showScreen('home');
}

const host = () => document.getElementById('game-host');

/* ================= صفحه خانه ================= */

function buildHome() {
  const home = document.getElementById('screen-home');
  home.innerHTML = `
    <div class="home-wrap">
      <div class="home-top">
        <button id="btn-parent" class="round-btn small" type="button" aria-label="تنظیمات والدین">${icon('settings')}</button>
        <div class="fruit-counter" id="fruit-counter">
          ${basketSVG()}
          <span class="fruit-count" id="fruit-count">۰</span>
        </div>
      </div>

      <div class="home-hero">
        <h1 class="app-title">میمون بازیگوش</h1>
        <p class="app-sub">بازی آموزشی پیش‌دبستانی - یادگیری با شادی!</p>
        <div class="home-monkey" id="home-monkey"></div>
      </div>

      <button id="btn-play" class="play-big" type="button">
        ${icon('play')} شروع ماجرا
      </button>

      <div class="game-cards" id="game-cards"></div>

      <button id="btn-stickers" class="sticker-book-btn" type="button">
        ${icon('book')} آلبوم برچسب‌ها <span class="badge" id="sticker-badge">۰/۱۴</span>
      </button>
    </div>
  `;

  // کارت بازی‌ها
  const cards = document.getElementById('game-cards');
  GAMES.forEach(g => {
    const c = el(`
      <button class="game-card" type="button" style="--gc:${g.color}">
        <span class="game-card-icon">${icon(g.icon)}</span>
        <span class="game-card-title">${g.title}</span>
      </button>
    `);
    c.addEventListener('click', () => { sfx.click(); startSession(1, g.id); });
    cards.appendChild(c);
  });

  // میمون خانه
  const monkeyHost = document.getElementById('home-monkey');
  state.homeMonkey = new Monkey(monkeyHost, { size: 170 });
  monkeyHost.addEventListener('click', () => {
    sfx.correct();
    state.homeMonkey.jump();
    const praise = randomOf(PRAISE);
    floatBubble(praise, monkeyHost);
    speak(praise);
  });

  document.getElementById('btn-play').addEventListener('click', () => {
    sfx.click();
    startSession(3);
  });

  document.getElementById('btn-stickers').addEventListener('click', () => {
    sfx.click();
    renderStickerGrid();
    showScreen('stickers');
  });

  bindParentGate();
}

function refreshHomeCounters() {
  const d = load();
  document.getElementById('fruit-count').textContent = toFa(d.fruits.length);
  document.getElementById('sticker-badge').textContent = `${toFa(d.stickers.length)}/${toFa(STICKERS.length)}`;
}

/** دکمه والدین: نگه‌داشتن ۳ ثانیه (مانند اپ‌های کودک) */
function bindParentGate() {
  const btn = document.getElementById('btn-parent');
  let timer = null;
  let progress = 0;
  btn.classList.add('hold-gate');

  const start = () => {
    progress = 0;
    btn.classList.add('holding');
    timer = setInterval(() => {
      progress += 100;
      btn.style.setProperty('--hold', `${Math.min(100, (progress / 3000) * 100)}%`);
      if (progress >= 3000) {
        stop();
        sfx.click();
        showScreen('settings');
      }
    }, 100);
  };
  const stop = () => {
    clearInterval(timer);
    timer = null;
    btn.classList.remove('holding');
    btn.style.setProperty('--hold', '0%');
  };
  btn.addEventListener('pointerdown', start);
  btn.addEventListener('pointerup', stop);
  btn.addEventListener('pointerleave', stop);
}

/* ================= نشست و اجرای مینی‌گیم ================= */

function difficultyFor() {
  const r = load().roundsDone;
  return r < 4 ? 0 : r < 12 ? 1 : 2;
}

function dotsFor(gameId, difficulty) {
  if (gameId === 'matching') return difficulty === 0 ? 3 : difficulty === 1 ? 4 : 6;
  if (gameId === 'puzzle') return difficulty === 0 ? 4 : 9;
  return 5;
}

function startSession(rounds, forceGameId = null) {
  state.session = { rounds, done: 0, lastGameId: null };
  nextRound(forceGameId);
}

function nextRound(forceGameId = null) {
  const s = state.session;
  if (!s || s.done >= s.rounds) { goHome(); return; }
  stopSpeech();

  let gameDef;
  if (forceGameId && s.done === 0) {
    gameDef = GAMES.find(g => g.id === forceGameId);
  } else {
    const pool = GAMES.filter(g => g.id !== s.lastGameId);
    gameDef = pick(pool);
  }
  s.lastGameId = gameDef.id;

  const difficulty = difficultyFor();
  runGame(gameDef, difficulty);
}

async function runGame(gameDef, difficulty) {
  showScreen('game');
  state.active = true;

  // نوار بالای بازی
  document.getElementById('game-title').textContent = gameDef.title;
  document.getElementById('game-round-chip').textContent = state.session.rounds > 1
    ? `مرحله ${toFa(state.session.done + 1)} از ${toFa(state.session.rounds)}` : '';
  buildDots(dotsFor(gameDef.id, difficulty));

  // میمون همبازی
  const monkeyArea = document.getElementById('monkey-area');
  monkeyArea.innerHTML = '';
  state.gameMonkey = new Monkey(monkeyArea, { size: 92, buddy: true });
  state.gameMonkey.say('آماده‌ای؟ بریم!', 2200);

  const ctx = {
    sfx,
    speak: (t) => speak(t),
    say: (t, d) => state.gameMonkey.say(t, d),
    setProgress(n) { setDots(n); },
    correctFx(elm) {
      if (elm) {
        elm.classList.add('fx-correct');
        setTimeout(() => elm.classList.remove('fx-correct'), 800);
      }
      state.gameMonkey.jump();
      const praise = randomOf(PRAISE);
      state.gameMonkey.say(praise, 1600);
      speak(praise);
    },
    wrongFx(elm) {
      if (elm) {
        elm.classList.add('fx-wrong');
        setTimeout(() => elm.classList.remove('fx-wrong'), 600);
      }
      state.gameMonkey.shake();
      const enc = randomOf(ENCOURAGE);
      state.gameMonkey.say(enc, 2000);
      speak(enc);
    },
    wrong() { this.wrongFx(null); },
    sparkleAt(elm) { sparkleBurst(elm); },
    complete() { finishRound(); },
  };

  const registry = GAME_REGISTRY[gameDef.id];
  host().innerHTML = '';
  try {
    await registry.create(host(), ctx, difficulty);
  } catch (err) {
    console.error(err);
  }
}

function buildDots(count) {
  const dots = document.getElementById('progress-dots');
  dots.innerHTML = Array.from({ length: count }, () =>
    '<span class="dot"></span>').join('');
}

function setDots(n) {
  const dots = document.querySelectorAll('#progress-dots .dot');
  dots.forEach((d, i) => { if (i < n) d.classList.add('filled'); });
}

/* ================= جرقه ================= */

function sparkleBurst(elm) {
  if (!elm) return;
  const rect = elm.getBoundingClientRect();
  const layer = document.getElementById('confetti-layer');
  for (let i = 0; i < 10; i++) {
    const s = el(`<div class="sparkle">${icon('star')}</div>`);
    const x = rect.left + rect.width / 2 + (Math.random() * 120 - 60);
    const y = rect.top + rect.height / 2 + (Math.random() * 80 - 40);
    s.style.cssText += `left:${x}px;top:${y}px;--sx:${Math.random() * 80 - 40}px;--sy:${Math.random() * -90 - 30}px;color:${randomOf(['#FFD54F', '#F06292', '#42A5F5', '#66BB6A'])};animation-delay:${Math.random() * 200}ms`;
    layer.appendChild(s);
    s.addEventListener('animationend', () => s.remove());
  }
}

/* ================= مراسم پاداش ================= */

function pickSticker() {
  const d = load();
  const remaining = STICKERS.filter(s => !d.stickers.includes(s.id));
  if (remaining.length === 0) return pick(STICKERS);
  return pick(remaining);
}

async function finishRound() {
  if (!state.active) return;
  state.active = false;
  stopSpeech();

  const sticker = pickSticker();
  const fruitIds = sample(FRUITS, 3).map(f => f.id);
  addSticker(sticker.id);
  addFruits(fruitIds);
  state.rewardSticker = sticker;

  const overlay = document.getElementById('reward-overlay');
  overlay.innerHTML = `
    <div class="reward-card">
      <div class="reward-stage">
        <div class="reward-monkey"></div>
        <div class="reward-lunchbox">${lunchboxSVG()}</div>
      </div>
      <div class="reward-hint" id="reward-hint">جعبه را لمس کن!</div>
      <div class="reward-fruits" id="reward-fruits"></div>
      <div class="reward-sticker hidden" id="reward-sticker">
        <div class="reward-sticker-inner">
          ${sym(sticker.id, 'reward-sticker-svg')}
          <div class="reward-sticker-name">برچسب ${sticker.name}!</div>
        </div>
      </div>
      <div class="reward-actions hidden" id="reward-actions">
        <button id="btn-reward-home" class="btn-soft" type="button">خانه</button>
        <button id="btn-reward-next" class="btn-primary" type="button">ادامه</button>
      </div>
    </div>
  `;
  overlay.classList.add('visible');

  const rewardMonkey = new Monkey(overlay.querySelector('.reward-monkey'), { size: 130 });
  rewardMonkey.setExpression('wow');

  const openBox = async () => {
    const lb = overlay.querySelector('.lunchbox');
    lb.classList.add('lb-open');
    rewardMonkey.jump();
    sfx.open();
    document.getElementById('reward-hint').classList.add('hidden');
    await wait(500);

    // میوه‌ها بیرون می‌پرند
    const strip = document.getElementById('reward-fruits');
    fruitIds.forEach((id, i) => {
      const f = el(`<div class="reward-fruit">${sym(id)}</div>`);
      f.style.animationDelay = `${i * 160}ms`;
      strip.appendChild(f);
    });
    fruitIds.forEach((_, i) => setTimeout(() => sfx.pop(), i * 160));
    await wait(800);

    // استیکر + جشن
    sfx.fanfare();
    confetti(60);
    document.getElementById('reward-sticker').classList.remove('hidden');
    speak(`یک برچسب ${sticker.name} گرفتی!`);
    await wait(900);
    document.getElementById('reward-actions').classList.remove('hidden');
  };

  overlay.querySelector('.reward-lunchbox').addEventListener('click', openBox, { once: true });

  document.getElementById('btn-reward-home').addEventListener('click', () => {
    overlay.classList.remove('visible');
    overlay.innerHTML = '';
    rewardMonkey.destroy();
    sfx.click();
    goHome();
  });

  document.getElementById('btn-reward-next').addEventListener('click', () => {
    overlay.classList.remove('visible');
    overlay.innerHTML = '';
    rewardMonkey.destroy();
    sfx.click();
    if (state.session && state.session.done < state.session.rounds) {
      nextRound();
    } else {
      goHome();
    }
  });
}

/* ================= آلبوم برچسب‌ها ================= */

function buildStickerScreen() {
  const scr = document.getElementById('screen-stickers');
  scr.innerHTML = `
    <div class="panel-wrap">
      <div class="panel-top">
        <button class="round-btn small btn-back-panel" type="button" aria-label="برگشت">${icon('back')}</button>
        <h2 class="panel-title">آلبوم برچسب‌ها</h2>
        <span class="badge" id="sticker-progress"></span>
      </div>
      <div class="sticker-grid" id="sticker-grid"></div>
    </div>
  `;
  scr.querySelector('.btn-back-panel').addEventListener('click', () => { sfx.click(); goHome(); });
}

function renderStickerGrid() {
  const d = load();
  const grid = document.getElementById('sticker-grid');
  grid.innerHTML = '';
  STICKERS.forEach(s => {
    const owned = d.stickers.includes(s.id);
    const cell = el(`
      <div class="sticker-cell ${owned ? 'owned' : 'locked'}">
        ${sym(s.id, owned ? '' : 'sticker-locked')}
        <span class="sticker-name">${owned ? s.name : '؟'}</span>
      </div>
    `);
    grid.appendChild(cell);
  });
  document.getElementById('sticker-progress').textContent =
    `${toFa(d.stickers.length)} از ${toFa(STICKERS.length)}`;
}

/* ================= تنظیمات والدین ================= */

function buildSettingsScreen() {
  const scr = document.getElementById('screen-settings');
  scr.innerHTML = `
    <div class="panel-wrap">
      <div class="panel-top">
        <button class="round-btn small btn-back-panel" type="button" aria-label="برگشت">${icon('back')}</button>
        <h2 class="panel-title">تنظیمات والدین</h2>
        <span class="badge">نسخه ${toFa(APP_VERSION.replace(/\./g, '٫'))}</span>
      </div>
      <div class="settings-body">
        <label class="setting-row">
          <span>موسیقی پس‌زمینه</span>
          <input type="checkbox" class="switch" id="set-music">
        </label>
        <label class="setting-row">
          <span>افکت‌های صوتی</span>
          <input type="checkbox" class="switch" id="set-sfx">
        </label>
        <label class="setting-row">
          <span>گفتار فارسی (TTS)</span>
          <input type="checkbox" class="switch" id="set-speech">
        </label>
        <div class="stats-box">
          <div class="stat"><b id="stat-rounds">۰</b> مرحله کامل شده</div>
          <div class="stat"><b id="stat-fruits">۰</b> میوه جمع‌شده</div>
          <div class="stat"><b id="stat-stickers">۰</b> برچسب</div>
        </div>
        <button id="btn-reset" class="btn-danger" type="button">بازنشانی کل پیشرفت</button>
        <p class="about-note">
          «میمون بازیگوش» یک بازی آموزشی آزاد و اورجینال برای کودکان ۲ تا ۶ سال است.
          طراحی کاراکتر، گرافیک، کد و صداها همگی اورجینال هستند و با مجوز MIT منتشر شده‌اند.
        </p>
      </div>
    </div>
  `;

  scr.querySelector('.btn-back-panel').addEventListener('click', () => { sfx.click(); goHome(); });

  const musicCb = scr.querySelector('#set-music');
  const sfxCb = scr.querySelector('#set-sfx');
  const speechCb = scr.querySelector('#set-speech');
  const s = settings();
  musicCb.checked = s.music;
  sfxCb.checked = s.sfx;
  speechCb.checked = s.speech;

  musicCb.addEventListener('change', () => { setSetting('music', musicCb.checked); if (musicCb.checked) music.start(); else music.stop(); });
  sfxCb.addEventListener('change', () => setSetting('sfx', sfxCb.checked));
  speechCb.addEventListener('change', () => setSetting('speech', speechCb.checked));

  const btnReset = scr.querySelector('#btn-reset');
  let armed = false;
  btnReset.addEventListener('click', () => {
    if (!armed) {
      armed = true;
      btnReset.textContent = 'مطمئنی؟ برای تایید دوباره بزن';
      btnReset.classList.add('armed');
      setTimeout(() => { armed = false; btnReset.textContent = 'بازنشانی کل پیشرفت'; btnReset.classList.remove('armed'); }, 3000);
      return;
    }
    resetAll();
    refreshHomeCounters();
    btnReset.textContent = 'پیشرفت پاک شد';
    setTimeout(() => { btnReset.textContent = 'بازنشانی کل پیشرفت'; }, 1600);
    sfx.sparkle();
  });
}

/* ================= ابزار ================= */

const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
function toFa(n) {
  return String(n).replace(/\d/g, d => FA_DIGITS[d]);
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) music.stop();
  else if (settings().music) music.start();
});

init();
