/* -----------------------------------------------------------
 * میمون بازیگوش - ذخیره‌سازی پیشرفت (localStorage)
 * ----------------------------------------------------------- */

const KEY = 'playful-monkey-v1';

const DEFAULTS = {
  stickers: [],      // شناسه استیکرهای جمع‌شده
  fruits: [],        // میوه‌های جمع‌شده (id نماد)
  roundsDone: 0,     // تعداد مراحل کامل‌شده
  bestStreak: 0,
  settings: {
    music: true,
    sfx: true,
    speech: true,
  },
};

let cache = null;

export function load() {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    cache = raw ? { ...structuredClone(DEFAULTS), ...JSON.parse(raw) } : structuredClone(DEFAULTS);
    cache.settings = { ...DEFAULTS.settings, ...(cache.settings || {}) };
  } catch {
    cache = structuredClone(DEFAULTS);
  }
  return cache;
}

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch { /* حیاتی نیست */ }
}

export function settings() { return load().settings; }

export function setSetting(key, val) {
  const d = load();
  d.settings[key] = val;
  save();
}

export function addSticker(id) {
  const d = load();
  if (!d.stickers.includes(id)) d.stickers.push(id);
  d.roundsDone += 1;
  save();
}

export function addFruits(ids) {
  const d = load();
  d.fruits.push(...ids);
  save();
}

export function resetAll() {
  cache = structuredClone(DEFAULTS);
  save();
}
