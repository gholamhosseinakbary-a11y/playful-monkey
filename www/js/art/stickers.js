/* -----------------------------------------------------------
 * میمون بازیگوش - استیکرهای پاداش (طراحی اورجینال)
 * ----------------------------------------------------------- */

export const STICKER_SYMBOLS = `
<symbol id="st-star" viewBox="0 0 64 64">
  <polygon points="32,4 39.1,22.3 58.6,23.4 43.4,35.7 48.5,54.7 32,44 15.6,54.7 20.6,35.7 5.4,23.4 24.9,22.3" fill="#FFD54F" stroke="#F9A825" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="26" cy="28" r="2.5" fill="#3E2B1B"/>
  <circle cx="38" cy="28" r="2.5" fill="#3E2B1B"/>
  <path d="M27 34 Q 32 39 37 34" fill="none" stroke="#3E2B1B" stroke-width="2.5" stroke-linecap="round"/>
</symbol>

<symbol id="st-sun" viewBox="0 0 64 64">
  <g stroke="#F9A825" stroke-width="4" stroke-linecap="round">
    <path d="M32 6 V 14 M32 50 V 58 M6 32 H 14 M50 32 H 58 M13 13 L 19 19 M45 45 L 51 51 M51 13 L 45 19 M19 45 L 13 51"/>
  </g>
  <circle cx="32" cy="32" r="14" fill="#FFD54F" stroke="#F9A825" stroke-width="2.5"/>
  <circle cx="27" cy="30" r="1.8" fill="#3E2B1B"/>
  <circle cx="37" cy="30" r="1.8" fill="#3E2B1B"/>
  <path d="M27 35 Q 32 40 37 35" fill="none" stroke="#3E2B1B" stroke-width="2" stroke-linecap="round"/>
</symbol>

<symbol id="st-flower" viewBox="0 0 64 64">
  <g fill="#F48FB1">
    <ellipse cx="32" cy="14" rx="9" ry="11"/>
    <ellipse cx="32" cy="50" rx="9" ry="11"/>
    <ellipse cx="14" cy="32" rx="11" ry="9"/>
    <ellipse cx="50" cy="32" rx="11" ry="9"/>
    <ellipse cx="19" cy="19" rx="9" ry="9"/>
    <ellipse cx="45" cy="19" rx="9" ry="9"/>
    <ellipse cx="19" cy="45" rx="9" ry="9"/>
    <ellipse cx="45" cy="45" rx="9" ry="9"/>
  </g>
  <circle cx="32" cy="32" r="10" fill="#FFD54F" stroke="#F9A825" stroke-width="2"/>
  <circle cx="29" cy="30" r="1.6" fill="#3E2B1B"/>
  <circle cx="35" cy="30" r="1.6" fill="#3E2B1B"/>
  <path d="M29 35 Q 32 38 35 35" fill="none" stroke="#3E2B1B" stroke-width="2" stroke-linecap="round"/>
</symbol>

<symbol id="st-butterfly" viewBox="0 0 64 64">
  <ellipse cx="20" cy="24" rx="13" ry="11" fill="#42A5F5" transform="rotate(-20 20 24)"/>
  <ellipse cx="44" cy="24" rx="13" ry="11" fill="#42A5F5" transform="rotate(20 44 24)"/>
  <ellipse cx="22" cy="40" rx="10" ry="9" fill="#7E57C2" transform="rotate(20 22 40)"/>
  <ellipse cx="42" cy="40" rx="10" ry="9" fill="#7E57C2" transform="rotate(-20 42 40)"/>
  <ellipse cx="32" cy="30" rx="4.5" ry="14" fill="#5D4037"/>
  <circle cx="32" cy="15" r="4" fill="#5D4037"/>
  <path d="M30 12 C 26 7 22 6 20 6 M34 12 C 38 7 42 6 44 6" fill="none" stroke="#5D4037" stroke-width="2" stroke-linecap="round"/>
  <circle cx="17" cy="22" r="3" fill="#FFFFFF" opacity="0.6"/>
  <circle cx="47" cy="22" r="3" fill="#FFFFFF" opacity="0.6"/>
</symbol>

<symbol id="st-fish" viewBox="0 0 64 64">
  <path d="M10 32 C 18 18 36 14 46 26 L 56 16 L 54 32 L 56 48 L 46 38 C 36 50 18 46 10 32 Z" fill="#4FC3F7"/>
  <path d="M28 22 C 32 26 32 38 28 42" fill="none" stroke="#29B6F6" stroke-width="3" stroke-linecap="round"/>
  <circle cx="18" cy="30" r="2.8" fill="#FFFFFF"/>
  <circle cx="18.8" cy="30.5" r="1.6" fill="#263238"/>
  <circle cx="24" cy="24" r="2.5" fill="#FFFFFF" opacity="0.5"/>
  <circle cx="30" cy="18" r="1.8" fill="#FFFFFF" opacity="0.5"/>
</symbol>

<symbol id="st-balloon" viewBox="0 0 64 64">
  <ellipse cx="32" cy="24" rx="16" ry="19" fill="#F06292"/>
  <ellipse cx="26" cy="18" rx="5" ry="7" fill="#FFFFFF" opacity="0.4"/>
  <path d="M28.5 42 L 35.5 42 L 32 49 Z" fill="#D81B60"/>
  <path d="M32 49 C 34 54 28 56 30 61" fill="none" stroke="#90A4AE" stroke-width="2.5" stroke-linecap="round"/>
</symbol>

<symbol id="st-icecream" viewBox="0 0 64 64">
  <path d="M22 32 L 32 58 L 42 32 Z" fill="#E8A25E"/>
  <path d="M24 38 L 40 38 M27 46 L 37 46" stroke="#C68642" stroke-width="2"/>
  <circle cx="32" cy="20" r="12" fill="#CE93D8"/>
  <circle cx="24" cy="28" r="9" fill="#FFD54F"/>
  <circle cx="40" cy="28" r="9" fill="#A5D6A7"/>
  <circle cx="27" cy="16" r="3" fill="#FFFFFF" opacity="0.5"/>
  <circle cx="20" cy="25" r="2.5" fill="#FFFFFF" opacity="0.5"/>
</symbol>

<symbol id="st-cat" viewBox="0 0 64 64">
  <path d="M16 24 L 12 8 L 28 16 Z" fill="#90A4AE"/>
  <path d="M48 24 L 52 8 L 36 16 Z" fill="#90A4AE"/>
  <path d="M19 20 L 17 12 L 26 17 Z" fill="#F2A2B0"/>
  <path d="M45 20 L 47 12 L 38 17 Z" fill="#F2A2B0"/>
  <circle cx="32" cy="36" r="21" fill="#B0BEC5"/>
  <circle cx="24" cy="32" r="3" fill="#263238"/>
  <circle cx="40" cy="32" r="3" fill="#263238"/>
  <path d="M30 41 L 34 41 L 32 44 Z" fill="#5D4037"/>
  <path d="M28 46 Q 32 50 36 46" fill="none" stroke="#5D4037" stroke-width="2.2" stroke-linecap="round"/>
  <g stroke="#546E7A" stroke-width="1.8" stroke-linecap="round">
    <path d="M10 38 H 20 M10 44 L 20 43 M54 38 H 44 M54 44 L 44 43"/>
  </g>
</symbol>

<symbol id="st-bird" viewBox="0 0 64 64">
  <circle cx="30" cy="34" r="18" fill="#7ACBF5"/>
  <circle cx="30" cy="30" r="12" fill="#A5DDF9"/>
  <path d="M30 30 C 40 28 44 34 40 40 C 36 44 30 42 30 38" fill="#42A5F5"/>
  <circle cx="24" cy="26" r="2.8" fill="#263238"/>
  <path d="M12 32 L 4 36 L 12 39 Z" fill="#FB8C00"/>
  <path d="M44 46 L 50 52 M38 49 L 41 56" stroke="#FB8C00" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M26 12 Q 30 8 34 12" fill="none" stroke="#42A5F5" stroke-width="2.5" stroke-linecap="round"/>
</symbol>

<symbol id="st-rainbow" viewBox="0 0 64 64">
  <path d="M10 52 A 22 22 0 0 1 54 52" fill="none" stroke="#E5484D" stroke-width="5"/>
  <path d="M15 52 A 17 17 0 0 1 49 52" fill="none" stroke="#FFD54F" stroke-width="5"/>
  <path d="M20 52 A 12 12 0 0 1 44 52" fill="none" stroke="#66BB6A" stroke-width="5"/>
  <path d="M25 52 A 7 7 0 0 1 39 52" fill="none" stroke="#42A5F5" stroke-width="5"/>
  <circle cx="10" cy="52" r="7" fill="#ECEFF1"/>
  <circle cx="54" cy="52" r="7" fill="#ECEFF1"/>
  <circle cx="18" cy="54" r="6" fill="#ECEFF1"/>
  <circle cx="46" cy="54" r="6" fill="#ECEFF1"/>
</symbol>

<symbol id="st-moon" viewBox="0 0 64 64">
  <path d="M40 8 A 24 24 0 1 0 40 56 A 30 30 0 0 1 40 8 Z" fill="#FFD54F"/>
  <circle cx="24" cy="20" r="3" fill="#F9A825"/>
  <circle cx="20" cy="36" r="4" fill="#F9A825"/>
  <path d="M52 14 L 53.5 18 L 57.5 18.5 L 54.5 21 L 55.5 25 L 52 22.8 L 48.5 25 L 49.5 21 L 46.5 18.5 L 50.5 18 Z" fill="#FFF176"/>
  <circle cx="50" cy="40" r="2" fill="#FFF176"/>
  <circle cx="46" cy="48" r="1.5" fill="#FFF176"/>
</symbol>

<symbol id="st-crown" viewBox="0 0 64 64">
  <path d="M10 46 L 10 20 L 22 32 L 32 14 L 42 32 L 54 20 L 54 46 Z" fill="#FFD54F" stroke="#F9A825" stroke-width="2.5" stroke-linejoin="round"/>
  <rect x="10" y="46" width="44" height="8" rx="4" fill="#F9A825"/>
  <circle cx="10" cy="18" r="4" fill="#E5484D"/>
  <circle cx="32" cy="12" r="4" fill="#42A5F5"/>
  <circle cx="54" cy="18" r="4" fill="#66BB6A"/>
  <circle cx="24" cy="40" r="2.5" fill="#EF5350"/>
  <circle cx="32" cy="40" r="2.5" fill="#42A5F5"/>
  <circle cx="40" cy="40" r="2.5" fill="#66BB6A"/>
</symbol>

<symbol id="st-heart" viewBox="0 0 64 64">
  <path d="M32 54 C 18 44 8 34 8 22 C 8 12 16 6 24 8 C 28 9 30 12 32 14 C 34 12 36 9 40 8 C 48 6 56 12 56 22 C 56 34 46 44 32 54 Z" fill="#EF5350"/>
  <ellipse cx="20" cy="20" rx="5" ry="6" fill="#FFFFFF" opacity="0.4"/>
</symbol>

<symbol id="st-owl" viewBox="0 0 64 64">
  <path d="M14 26 L 10 12 L 24 18 Z" fill="#8D6E63"/>
  <path d="M50 26 L 54 12 L 40 18 Z" fill="#8D6E63"/>
  <ellipse cx="32" cy="36" rx="21" ry="23" fill="#A1887F"/>
  <ellipse cx="32" cy="42" rx="14" ry="15" fill="#D7CCC8"/>
  <circle cx="24" cy="27" r="8.5" fill="#FFFFFF" stroke="#8D6E63" stroke-width="1.5"/>
  <circle cx="40" cy="27" r="8.5" fill="#FFFFFF" stroke="#8D6E63" stroke-width="1.5"/>
  <circle cx="24.5" cy="28" r="3.5" fill="#263238"/>
  <circle cx="39.5" cy="28" r="3.5" fill="#263238"/>
  <path d="M30 34 L 34 34 L 32 38 Z" fill="#FB8C00"/>
  <path d="M26 50 Q 32 54 38 50" fill="none" stroke="#8D6E63" stroke-width="2" stroke-linecap="round"/>
  <path d="M22 44 Q 28 46 26 52 M42 44 Q 36 46 38 52" fill="none" stroke="#8D6E63" stroke-width="1.8" stroke-linecap="round"/>
</symbol>
`;

/** استیکرها با نام فارسی */
export const STICKERS = [
  { id: 'st-star',     name: 'ستاره' },
  { id: 'st-sun',      name: 'خورشید' },
  { id: 'st-flower',   name: 'گل' },
  { id: 'st-butterfly', name: 'پروانه' },
  { id: 'st-fish',     name: 'ماهی' },
  { id: 'st-balloon',  name: 'بادکنک' },
  { id: 'st-icecream', name: 'بستنی' },
  { id: 'st-cat',      name: 'گربه' },
  { id: 'st-bird',     name: 'پرنده' },
  { id: 'st-rainbow',  name: 'رنگین‌کمان' },
  { id: 'st-moon',     name: 'ماه' },
  { id: 'st-crown',    name: 'تاج' },
  { id: 'st-heart',    name: 'قلب' },
  { id: 'st-owl',      name: 'جغد' },
];
