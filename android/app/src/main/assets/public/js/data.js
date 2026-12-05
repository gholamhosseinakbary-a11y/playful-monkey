/* -----------------------------------------------------------
 * میمون بازیگوش - داده‌های آموزشی فارسی
 * ----------------------------------------------------------- */
import { FRUITS } from './art/fruits.js';
import { STICKERS } from './art/stickers.js';
import { SCENES } from './art/scenes.js';

export { FRUITS, STICKERS, SCENES };

/** الفبای فارسی با نام برای گفتار */
export const LETTERS = [
  { ch: 'ا', name: 'آلفا' },  { ch: 'ب', name: 'بِ' },   { ch: 'پ', name: 'پِ' },
  { ch: 'ت', name: 'تِ' },    { ch: 'ث', name: 'ثِ' },   { ch: 'ج', name: 'جیم' },
  { ch: 'چ', name: 'چِ' },    { ch: 'ح', name: 'حِ' },   { ch: 'خ', name: 'خِ' },
  { ch: 'د', name: 'دال' },   { ch: 'ذ', name: 'ذال' }, { ch: 'ر', name: 'رِ' },
  { ch: 'ز', name: 'زِ' },    { ch: 'ژ', name: 'ژِ' },   { ch: 'س', name: 'سین' },
  { ch: 'ش', name: 'شین' },   { ch: 'ص', name: 'صاد' }, { ch: 'ض', name: 'ضاد' },
  { ch: 'ط', name: 'طا' },    { ch: 'ظ', name: 'ظا' },  { ch: 'ع', name: 'عین' },
  { ch: 'غ', name: 'غین' },   { ch: 'ف', name: 'فِ' },   { ch: 'ق', name: 'قاف' },
  { ch: 'ک', name: 'کاف' },   { ch: 'گ', name: 'گاف' }, { ch: 'ل', name: 'لام' },
  { ch: 'م', name: 'میم' },   { ch: 'ن', name: 'نون' }, { ch: 'و', name: 'واو' },
  { ch: 'ه', name: 'هِ' },    { ch: 'ی', name: 'یِ' },
];

/** ارقام فارسی ۱ تا ۱۰ با نام گفتاری */
export const NUMBERS = [
  { digit: '۱', word: 'یک' },
  { digit: '۲', word: 'دو' },
  { digit: '۳', word: 'سه' },
  { digit: '۴', word: 'چهار' },
  { digit: '۵', word: 'پنج' },
  { digit: '۶', word: 'شش' },
  { digit: '۷', word: 'هفت' },
  { digit: '۸', word: 'هشت' },
  { digit: '۹', word: 'نه' },
  { digit: '۱۰', word: 'ده' },
];

/** رنگ‌ها با کد و نام گفتاری */
export const COLORS = [
  { hex: '#E5484D', name: 'قرمز' },
  { hex: '#42A5F5', name: 'آبی' },
  { hex: '#FDD835', name: 'زرد' },
  { hex: '#66BB6A', name: 'سبز' },
  { hex: '#FB8C00', name: 'نارنجی' },
  { hex: '#8E24AA', name: 'بنفش' },
  { hex: '#F48FB1', name: 'صورتی' },
];

/** تشویق‌ها و دلداری‌ها */
export const PRAISE = ['آفرین!', 'عالی بود!', 'درست بود!', 'چه باهوش!', 'آخ‌جان!', 'همین‌طور ادامه بده!'];
export const ENCOURAGE = ['اشکالی نداره، دوباره امتحان کن!', 'نزدیک بود! یک بار دیگه!', 'فکر کن، می‌تونی!'];

/** تعریف مینی‌گیم‌ها (عنوان، رنگ کارت، آیکون) */
export const GAMES = [
  { id: 'letters',    title: 'حروف',      color: '#F06292', icon: 'letters' },
  { id: 'counting',   title: 'شمارش',     color: '#42A5F5', icon: 'counting' },
  { id: 'colors',     title: 'رنگ‌ها',     color: '#FB8C00', icon: 'colors' },
  { id: 'matching',   title: 'جورکاری',    color: '#7E57C2', icon: 'matching' },
  { id: 'patterns',   title: 'الگوها',     color: '#66BB6A', icon: 'patterns' },
  { id: 'puzzle',     title: 'پازل',      color: '#EF5350', icon: 'puzzle' },
  { id: 'difference', title: 'تفاوت‌ها',   color: '#26A69A', icon: 'diff' },
];

/** ابزار انتخاب تصادفی بدون تکرار */
export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function sample(arr, n) {
  return shuffle(arr).slice(0, n);
}
