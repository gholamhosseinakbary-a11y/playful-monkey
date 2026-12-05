/* -----------------------------------------------------------
 * میمون بازیگوش - هنر SVG میوه‌ها و بادکنک (اورجینال)
 * همه نمادها به صورت <symbol> با id یکتا
 * ----------------------------------------------------------- */

export const FRUIT_SYMBOLS = `
<symbol id="fr-apple" viewBox="0 0 64 64">
  <path d="M32 19 C 24 8 6 16 9 34 C 11 47 21 58 32 56 C 43 58 53 47 55 34 C 58 16 40 8 32 19 Z" fill="#E5484D"/>
  <path d="M32 19 C 31 13 31 9 33 5" stroke="#7A4A21" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M33 11 C 38 4 47 5 50 8 C 46 15 37 15 33 11 Z" fill="#57B94C"/>
  <ellipse cx="22" cy="31" rx="6" ry="8" fill="#FFFFFF" opacity="0.35"/>
</symbol>

<symbol id="fr-banana" viewBox="0 0 64 64">
  <path d="M45 9 C 55 20 54 38 41 49 C 33 55 22 57 12 53 C 9 52 9 48 12 48 C 23 51 33 49 40 42 C 49 33 49 20 42 12 C 40 9 43 6 45 9 Z" fill="#FDD835"/>
  <path d="M12 53 C 9 52 9 48 12 48 C 15 49 18 50 21 50 L 20 55 C 17 55 14 54 12 53 Z" fill="#8D6E63"/>
  <path d="M42 12 C 40 9 43 6 45 9 L 50 14 L 46 17 C 44 15 43 13 42 12 Z" fill="#8D6E63"/>
  <path d="M47 15 C 52 24 51 35 43 43" fill="none" stroke="#F9A825" stroke-width="3" stroke-linecap="round"/>
</symbol>

<symbol id="fr-orange" viewBox="0 0 64 64">
  <circle cx="32" cy="36" r="22" fill="#FB8C00"/>
  <circle cx="25" cy="29" r="6" fill="#FFFFFF" opacity="0.3"/>
  <circle cx="38" cy="34" r="1.6" fill="#E65100"/>
  <circle cx="42" cy="42" r="1.6" fill="#E65100"/>
  <circle cx="32" cy="46" r="1.6" fill="#E65100"/>
  <circle cx="24" cy="42" r="1.6" fill="#E65100"/>
  <path d="M32 14 C 33 9 36 8 38 10" stroke="#7A4A21" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <path d="M34 12 C 40 5 50 7 52 10 C 48 17 38 17 34 12 Z" fill="#57B94C"/>
</symbol>

<symbol id="fr-grapes" viewBox="0 0 64 64">
  <path d="M32 12 C 33 8 36 6 40 6" stroke="#7A4A21" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <path d="M34 10 C 40 4 49 5 52 9 C 48 16 38 16 34 10 Z" fill="#57B94C"/>
  <circle cx="32" cy="22" r="8" fill="#9C42B5"/>
  <circle cx="23" cy="30" r="8" fill="#8E24AA"/>
  <circle cx="41" cy="30" r="8" fill="#8E24AA"/>
  <circle cx="32" cy="38" r="8" fill="#9C42B5"/>
  <circle cx="24" cy="46" r="8" fill="#8E24AA"/>
  <circle cx="40" cy="46" r="8" fill="#8E24AA"/>
  <circle cx="32" cy="53" r="7.5" fill="#9C42B5"/>
  <circle cx="28" cy="20" r="2.5" fill="#FFFFFF" opacity="0.4"/>
</symbol>

<symbol id="fr-strawberry" viewBox="0 0 64 64">
  <path d="M32 14 C 20 14 12 24 14 34 C 16 45 26 56 32 58 C 38 56 48 45 50 34 C 52 24 44 14 32 14 Z" fill="#E5484D"/>
  <path d="M32 8 C 26 12 18 12 14 18 C 20 22 27 21 32 16 C 37 21 44 22 50 18 C 46 12 38 12 32 8 Z" fill="#57B94C"/>
  <path d="M30 8 L 30 14 M 34 8 L 34 14" stroke="#2E7D32" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="26" cy="30" r="1.7" fill="#FFE082"/>
  <circle cx="38" cy="30" r="1.7" fill="#FFE082"/>
  <circle cx="32" cy="38" r="1.7" fill="#FFE082"/>
  <circle cx="25" cy="42" r="1.7" fill="#FFE082"/>
  <circle cx="39" cy="42" r="1.7" fill="#FFE082"/>
  <ellipse cx="24" cy="24" rx="4" ry="5" fill="#FFFFFF" opacity="0.3"/>
</symbol>

<symbol id="fr-pear" viewBox="0 0 64 64">
  <path d="M30 14 C 28 22 20 26 18 36 C 15 48 24 57 32 57 C 40 57 49 48 46 36 C 44 26 36 22 34 14 Z" fill="#9CCC65"/>
  <path d="M32 14 C 32 9 33 6 35 4" stroke="#7A4A21" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M35 8 C 40 3 48 4 50 7 C 46 13 38 13 35 8 Z" fill="#57B94C"/>
  <ellipse cx="25" cy="38" rx="5" ry="7" fill="#FFFFFF" opacity="0.35"/>
</symbol>

<symbol id="fr-watermelon" viewBox="0 0 64 64">
  <path d="M8 44 A 26 26 0 0 1 56 44 L 32 58 Z" fill="#43A047" transform="rotate(-8 32 44)"/>
  <path d="M13 44 A 21 21 0 0 1 51 44 L 32 54 Z" fill="#E5484D" transform="rotate(-8 32 44)"/>
  <circle cx="30" cy="38" r="2" fill="#37474F" transform="rotate(-8 32 44)"/>
  <circle cx="40" cy="36" r="2" fill="#37474F" transform="rotate(-8 32 44)"/>
  <circle cx="35" cy="46" r="2" fill="#37474F" transform="rotate(-8 32 44)"/>
  <circle cx="24" cy="45" r="2" fill="#37474F" transform="rotate(-8 32 44)"/>
</symbol>

<symbol id="fr-cherry" viewBox="0 0 64 64">
  <path d="M24 30 C 26 20 30 12 40 8" stroke="#5D4037" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <path d="M42 34 C 40 24 40 14 40 8" stroke="#5D4037" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <path d="M40 8 C 46 3 54 5 56 9 C 51 15 44 13 40 8 Z" fill="#57B94C"/>
  <circle cx="22" cy="40" r="11" fill="#C62828"/>
  <circle cx="43" cy="44" r="11" fill="#E5484D"/>
  <circle cx="19" cy="37" r="3" fill="#FFFFFF" opacity="0.4"/>
  <circle cx="40" cy="41" r="3" fill="#FFFFFF" opacity="0.4"/>
</symbol>

<symbol id="fr-lemon" viewBox="0 0 64 64">
  <ellipse cx="32" cy="36" rx="21" ry="15" fill="#FDD835"/>
  <path d="M11 36 C 7 33 7 39 11 36 Z" fill="#FDD835"/>
  <path d="M53 36 C 57 33 57 39 53 36 Z" fill="#FDD835"/>
  <ellipse cx="25" cy="31" rx="6" ry="4" fill="#FFFFFF" opacity="0.4"/>
  <circle cx="38" cy="36" r="1.5" fill="#F9A825"/>
  <circle cx="42" cy="30" r="1.5" fill="#F9A825"/>
  <circle cx="34" cy="42" r="1.5" fill="#F9A825"/>
</symbol>

<symbol id="fr-peach" viewBox="0 0 64 64">
  <circle cx="32" cy="37" r="21" fill="#F48FB1"/>
  <path d="M32 16 C 30 24 30 32 32 38" stroke="#EC7B9D" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M32 16 C 32 10 33 7 35 5" stroke="#7A4A21" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <path d="M35 9 C 41 3 50 5 52 8 C 48 15 39 14 35 9 Z" fill="#57B94C"/>
  <ellipse cx="24" cy="31" rx="5" ry="7" fill="#FFFFFF" opacity="0.35"/>
</symbol>

<symbol id="obj-balloon" viewBox="0 0 64 64">
  <ellipse cx="32" cy="25" rx="16.5" ry="19.5" fill="currentColor"/>
  <ellipse cx="26" cy="19" rx="5" ry="7" fill="#FFFFFF" opacity="0.35"/>
  <path d="M28.5 44 L 35.5 44 L 32 51 Z" fill="currentColor"/>
  <path d="M32 51 C 33 55 28 57 30 62" stroke="#90A4AE" stroke-width="2.5" fill="none" stroke-linecap="round"/>
</symbol>
`;

/** نام و رنگ میوه‌ها - برای بازی‌های مختلف */
export const FRUITS = [
  { id: 'fr-apple',       name: 'سیب',      color: '#E5484D' },
  { id: 'fr-banana',      name: 'موز',      color: '#FDD835' },
  { id: 'fr-orange',      name: 'پرتقال',   color: '#FB8C00' },
  { id: 'fr-grapes',      name: 'انگور',    color: '#8E24AA' },
  { id: 'fr-strawberry',  name: 'توت‌فرنگی', color: '#E5484D' },
  { id: 'fr-pear',        name: 'گلابی',    color: '#9CCC65' },
  { id: 'fr-watermelon',  name: 'هندوانه',  color: '#43A047' },
  { id: 'fr-cherry',      name: 'گیلاس',    color: '#C62828' },
  { id: 'fr-lemon',       name: 'لیمو',     color: '#FDD835' },
  { id: 'fr-peach',       name: 'هلو',      color: '#F48FB1' },
];
