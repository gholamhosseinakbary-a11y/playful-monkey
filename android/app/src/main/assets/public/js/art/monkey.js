/* -----------------------------------------------------------
 * میمون بازیگوش - هنر SVG شخصیت میمون (کاملاً اورجینال)
 * Playful Monkey - original monkey character SVG art
 * ----------------------------------------------------------- */

const FUR = '#A9714B';
const FUR_DARK = '#8A5A38';
const BEIGE = '#F6DDBB';
const LINE = '#6B4423';

/**
 * ساخت SVG کامل میمون کارتونی با بخش‌های انیمیت‌شونده
 * expression: idle | happy | sad | wow
 */
export function monkeySVG(expression = 'idle', cls = '') {
  return `
<svg class="monkey ${cls} m-${expression}" viewBox="0 0 220 250" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- دم -->
  <path class="tail" d="M168 200 C 208 196 214 158 197 148 C 186 141 174 149 180 161"
        fill="none" stroke="${FUR}" stroke-width="11" stroke-linecap="round"/>
  <!-- بدن -->
  <ellipse cx="110" cy="206" rx="56" ry="42" fill="${FUR}"/>
  <ellipse cx="110" cy="212" rx="34" ry="26" fill="${BEIGE}"/>
  <!-- پاها -->
  <ellipse cx="84" cy="242" rx="19" ry="9" fill="${FUR_DARK}"/>
  <ellipse cx="136" cy="242" rx="19" ry="9" fill="${FUR_DARK}"/>
  <!-- بازوها -->
  <path class="arm-l" d="M62 192 C 40 198 32 214 42 226" fill="none" stroke="${FUR}" stroke-width="14" stroke-linecap="round"/>
  <path class="arm-r" d="M158 192 C 182 186 192 168 187 148" fill="none" stroke="${FUR}" stroke-width="14" stroke-linecap="round"/>
  <!-- گوش‌ها -->
  <circle cx="50" cy="72" r="21" fill="${FUR}"/>
  <circle cx="50" cy="72" r="11" fill="${BEIGE}"/>
  <circle cx="170" cy="72" r="21" fill="${FUR}"/>
  <circle cx="170" cy="72" r="11" fill="${BEIGE}"/>
  <!-- سر -->
  <ellipse cx="110" cy="92" rx="63" ry="57" fill="${FUR}"/>
  <!-- لکه‌های صورت -->
  <circle cx="84" cy="74" r="22" fill="${BEIGE}"/>
  <circle cx="136" cy="74" r="22" fill="${BEIGE}"/>
  <ellipse cx="110" cy="110" rx="45" ry="33" fill="${BEIGE}"/>
  <!-- چشم‌ها -->
  <g class="eye eye-l">
    <ellipse cx="84" cy="72" rx="12.5" ry="14" fill="#FFFFFF"/>
    <circle class="pupil" cx="86" cy="75" r="6.2" fill="#3E2B1B"/>
    <circle cx="88.5" cy="72" r="2.2" fill="#FFFFFF"/>
    <rect class="lid" x="69" y="55" width="30" height="32" rx="12" fill="${FUR}"/>
  </g>
  <g class="eye eye-r">
    <ellipse cx="136" cy="72" rx="12.5" ry="14" fill="#FFFFFF"/>
    <circle class="pupil" cx="134" cy="75" r="6.2" fill="#3E2B1B"/>
    <circle cx="136.5" cy="72" r="2.2" fill="#FFFFFF"/>
    <rect class="lid" x="121" y="55" width="30" height="32" rx="12" fill="${FUR}"/>
  </g>
  <!-- ابروها -->
  <path class="brow" d="M74 55 Q 84 49 94 54" fill="none" stroke="${LINE}" stroke-width="3.5" stroke-linecap="round"/>
  <path class="brow" d="M126 54 Q 136 49 146 55" fill="none" stroke="${LINE}" stroke-width="3.5" stroke-linecap="round"/>
  <!-- گونه‌ها -->
  <circle class="cheek" cx="72" cy="104" r="7.5" fill="#F2A2B0" opacity="0.55"/>
  <circle class="cheek" cx="148" cy="104" r="7.5" fill="#F2A2B0" opacity="0.55"/>
  <!-- بینی -->
  <circle cx="105" cy="101" r="2.6" fill="${LINE}"/>
  <circle cx="115" cy="101" r="2.6" fill="${LINE}"/>
  <!-- دهان: حالت‌های مختلف -->
  <g class="mouth mouth-smile">
    <path d="M92 118 Q 110 135 128 118" fill="none" stroke="${LINE}" stroke-width="4" stroke-linecap="round"/>
  </g>
  <g class="mouth mouth-open">
    <path d="M91 117 Q 110 144 129 117 Z" fill="#7A3B2E"/>
    <ellipse cx="110" cy="130" rx="8" ry="5" fill="#E57373"/>
  </g>
  <g class="mouth mouth-sad">
    <path d="M94 128 Q 110 114 126 128" fill="none" stroke="${LINE}" stroke-width="4" stroke-linecap="round"/>
  </g>
  <g class="mouth mouth-wow">
    <ellipse cx="110" cy="123" rx="7" ry="9" fill="#7A3B2E"/>
  </g>
  <!-- موی سر -->
  <path d="M104 33 C 100 20 118 18 114 31" fill="none" stroke="${FUR_DARK}" stroke-width="5" stroke-linecap="round"/>
</svg>`;
}

/** جعبه‌ی ناهار (لانچ‌باکس) با درِ قابل باز شدن برای مراسم پاداش */
export function lunchboxSVG() {
  return `
<svg class="lunchbox" viewBox="0 0 260 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- دسته -->
  <path d="M95 38 C 95 14 165 14 165 38" fill="none" stroke="#C62828" stroke-width="12" stroke-linecap="round"/>
  <!-- درِ جعبه -->
  <g class="lb-lid">
    <rect x="42" y="34" width="176" height="34" rx="17" fill="#EF5350"/>
    <rect x="42" y="34" width="176" height="14" rx="7" fill="#FF8A80"/>
    <circle cx="130" cy="70" r="10" fill="#FFD54F" stroke="#F9A825" stroke-width="3"/>
  </g>
  <!-- بدنه جعبه -->
  <g class="lb-body">
    <rect x="34" y="70" width="192" height="96" rx="20" fill="#E53935"/>
    <rect x="34" y="70" width="192" height="26" rx="13" fill="#EE6E68"/>
    <path d="M60 118 q 14 -12 28 0 q 14 -12 28 0" fill="none" stroke="#FFD54F" stroke-width="5" stroke-linecap="round"/>
    <circle cx="160" cy="120" r="9" fill="#FFFFFF" opacity="0.85"/>
    <circle cx="186" cy="120" r="9" fill="#FFFFFF" opacity="0.85"/>
  </g>
  <!-- سایه -->
  <ellipse cx="130" cy="180" rx="105" ry="12" fill="#00000022"/>
</svg>`;
}

/** سبد میوه برای شمارنده صفحه خانه */
export function basketSVG(cls = '') {
  return `
<svg class="basket ${cls}" viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- میوه‌های داخل سبد -->
  <circle cx="42" cy="42" r="12" fill="#E5484D"/>
  <circle cx="62" cy="38" r="12" fill="#FDD835"/>
  <circle cx="80" cy="44" r="12" fill="#8E24AA"/>
  <path d="M60 26 C 60 20 66 18 68 22" stroke="#7A4A21" stroke-width="3" fill="none" stroke-linecap="round"/>
  <!-- بدنه سبد -->
  <path d="M20 50 L100 50 L88 92 L32 92 Z" fill="#C98A4B"/>
  <path d="M24 50 L96 50" stroke="#A96F35" stroke-width="4" stroke-linecap="round"/>
  <path d="M34 50 L40 92 M50 50 L54 92 M66 50 L66 92 M82 50 L78 92" stroke="#A96F35" stroke-width="3" opacity="0.7"/>
  <path d="M20 50 L100 50 L97 58 L23 58 Z" fill="#B47A3D"/>
  <!-- دسته سبد -->
  <path d="M32 50 C 36 26 84 26 88 50" fill="none" stroke="#B47A3D" stroke-width="6" stroke-linecap="round"/>
</svg>`;
}
