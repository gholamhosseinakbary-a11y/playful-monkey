/* -----------------------------------------------------------
 * میمون بازیگوش - صحنه‌های پازل (اورجینال) 400x400
 * ----------------------------------------------------------- */

export const SCENES = [
  {
    id: 'monkey-face',
    name: 'صورت میمون',
    svg: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <rect width="400" height="400" fill="#BEE9FF"/>
  <circle cx="330" cy="80" r="46" fill="#FFD54F"/>
  <g stroke="#F9A825" stroke-width="7" stroke-linecap="round">
    <path d="M330 22 V 40 M330 120 V 138 M272 80 H 290 M370 80 H 388 M288 38 L 300 50 M360 110 L 372 122 M372 38 L 360 50 M300 110 L 288 122"/>
  </g>
  <path d="M0 320 Q 100 280 200 320 Q 300 360 400 320 V 400 H 0 Z" fill="#8ED96B"/>
  <ellipse cx="330" cy="330" rx="34" ry="10" fill="#57B94C"/>
  <path d="M326 332 L 330 300 L 336 332 Z" fill="#E5484D"/>
  <circle cx="70" cy="140" r="14" fill="#FFFFFF" opacity="0.85"/>
  <ellipse cx="90" cy="148" rx="22" ry="12" fill="#FFFFFF" opacity="0.85"/>
  <ellipse cx="110" cy="146" rx="18" ry="10" fill="#FFFFFF" opacity="0.85"/>
  <!-- میمون بزرگ -->
  <circle cx="110" cy="230" r="46" fill="#A9714B"/>
  <circle cx="110" cy="230" r="24" fill="#F6DDBB"/>
  <circle cx="158" cy="240" r="44" fill="#A9714B"/>
  <circle cx="158" cy="240" r="23" fill="#F6DDBB"/>
  <circle cx="200" cy="200" r="110" fill="#A9714B"/>
  <circle cx="162" cy="180" r="38" fill="#F6DDBB"/>
  <circle cx="238" cy="180" r="38" fill="#F6DDBB"/>
  <ellipse cx="200" cy="240" rx="76" ry="55" fill="#F6DDBB"/>
  <ellipse cx="162" cy="178" rx="21" ry="24" fill="#FFFFFF"/>
  <ellipse cx="238" cy="178" rx="21" ry="24" fill="#FFFFFF"/>
  <circle cx="166" cy="183" r="10.5" fill="#3E2B1B"/>
  <circle cx="234" cy="183" r="10.5" fill="#3E2B1B"/>
  <circle cx="169.5" cy="179" r="3.6" fill="#FFFFFF"/>
  <circle cx="237.5" cy="179" r="3.6" fill="#FFFFFF"/>
  <circle cx="196" cy="222" r="4.5" fill="#6B4423"/>
  <circle cx="204" cy="222" r="4.5" fill="#6B4423"/>
  <path d="M170 246 Q 200 278 230 246" fill="none" stroke="#6B4423" stroke-width="7" stroke-linecap="round"/>
  <circle cx="146" cy="215" r="12" fill="#F2A2B0" opacity="0.5"/>
  <circle cx="254" cy="215" r="12" fill="#F2A2B0" opacity="0.5"/>
  <path d="M118 92 Q 128 78 140 90" fill="none" stroke="#6B4423" stroke-width="6" stroke-linecap="round"/>
  <path d="M260 90 Q 272 78 282 92" fill="none" stroke="#6B4423" stroke-width="6" stroke-linecap="round"/>
</svg>`,
  },
  {
    id: 'fruit-basket',
    name: 'سبد میوه',
    svg: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <rect width="400" height="400" fill="#FFF3D6"/>
  <rect width="400" height="150" fill="#FFE0A3"/>
  <circle cx="60" cy="70" r="38" fill="#FFD54F"/>
  <g stroke="#F9A825" stroke-width="6" stroke-linecap="round">
    <path d="M60 24 V 40 M60 100 V 116 M14 70 H 30 M90 70 H 106 M28 38 L 39 49 M81 91 L 92 102 M92 38 L 81 49 M39 91 L 28 102"/>
  </g>
  <ellipse cx="330" cy="60" rx="55" ry="20" fill="#FFFFFF" opacity="0.9"/>
  <ellipse cx="365" cy="70" rx="40" ry="16" fill="#FFFFFF" opacity="0.9"/>
  <rect y="320" width="400" height="80" fill="#C98A4B"/>
  <path d="M0 320 Q 100 310 200 320 Q 300 330 400 320" fill="none" stroke="#B47A3D" stroke-width="6"/>
  <!-- سبد -->
  <path d="M110 210 L 290 210 L 258 330 L 142 330 Z" fill="#C98A4B"/>
  <path d="M118 210 L 282 210" stroke="#B47A3D" stroke-width="7" stroke-linecap="round"/>
  <path d="M140 210 L 152 330 M175 210 L 182 330 M210 210 L 210 330 M245 210 L 238 330" stroke="#A96F35" stroke-width="5" opacity="0.7"/>
  <path d="M128 246 L 272 246 M134 288 L 266 288" stroke="#A96F35" stroke-width="5" opacity="0.7"/>
  <path d="M138 210 C 148 150 252 150 262 210" fill="none" stroke="#B47A3D" stroke-width="10" stroke-linecap="round"/>
  <!-- میوه‌ها -->
  <circle cx="160" cy="196" r="30" fill="#E5484D"/>
  <path d="M160 168 C 159 158 159 152 162 146" stroke="#7A4A21" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M162 154 C 170 142 186 144 190 149 C 184 161 168 160 162 154 Z" fill="#57B94C"/>
  <ellipse cx="150" cy="188" rx="8" ry="11" fill="#FFFFFF" opacity="0.35"/>
  <circle cx="215" cy="188" r="30" fill="#FDD835"/>
  <path d="M195 200 C 197 210 200 214 203 217" fill="none" stroke="#F9A825" stroke-width="5" stroke-linecap="round"/>
  <circle cx="262" cy="196" r="27" fill="#8E24AA"/>
  <circle cx="250" cy="180" r="9" fill="#9C42B5"/>
  <circle cx="270" cy="178" r="9" fill="#9C42B5"/>
  <ellipse cx="255" cy="188" rx="7" ry="9" fill="#FFFFFF" opacity="0.3"/>
  <path d="M188 168 Q 200 158 214 164" fill="none" stroke="#57B94C" stroke-width="6" stroke-linecap="round"/>
</svg>`,
  },
  {
    id: 'sunny-jungle',
    name: 'جنگل آفتابی',
    svg: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <rect width="400" height="400" fill="#A8E4FF"/>
  <circle cx="330" cy="76" r="50" fill="#FFD54F"/>
  <g stroke="#F9A825" stroke-width="7" stroke-linecap="round">
    <path d="M330 14 V 34 M330 118 V 138 M268 76 H 288 M372 76 H 392"/>
  </g>
  <ellipse cx="90" cy="70" rx="52" ry="19" fill="#FFFFFF" opacity="0.92"/>
  <ellipse cx="128" cy="82" rx="40" ry="15" fill="#FFFFFF" opacity="0.92"/>
  <path d="M0 300 Q 200 240 400 300 V 400 H 0 Z" fill="#8ED96B"/>
  <path d="M0 340 Q 200 290 400 340 V 400 H 0 Z" fill="#6DBB54"/>
  <!-- درخت بزرگ -->
  <rect x="70" y="200" width="26" height="110" rx="12" fill="#8D5B33"/>
  <circle cx="83" cy="180" r="60" fill="#57B94C"/>
  <circle cx="45" cy="210" r="36" fill="#6DBB54"/>
  <circle cx="120" cy="210" r="36" fill="#6DBB54"/>
  <circle cx="95" cy="150" r="32" fill="#6DBB54"/>
  <circle cx="66" cy="168" r="9" fill="#E5484D"/>
  <circle cx="102" cy="160" r="9" fill="#E5484D"/>
  <circle cx="112" cy="190" r="9" fill="#E5484D"/>
  <!-- درخت کوچک -->
  <rect x="288" y="252" width="18" height="70" rx="9" fill="#8D5B33"/>
  <circle cx="297" cy="238" r="38" fill="#57B94C"/>
  <circle cx="278" cy="254" r="20" fill="#6DBB54"/>
  <circle cx="318" cy="254" r="20" fill="#6DBB54"/>
  <!-- گل‌ها -->
  <g>
    <circle cx="180" cy="330" r="10" fill="#F48FB1"/>
    <circle cx="180" cy="330" r="4.5" fill="#FFD54F"/>
    <path d="M180 340 V 368" stroke="#2E7D32" stroke-width="4" stroke-linecap="round"/>
    <circle cx="230" cy="352" r="9" fill="#42A5F5"/>
    <circle cx="230" cy="352" r="4" fill="#FFD54F"/>
    <path d="M230 361 V 382" stroke="#2E7D32" stroke-width="4" stroke-linecap="round"/>
    <circle cx="150" cy="365" r="8" fill="#FFD54F"/>
    <circle cx="150" cy="365" r="3.5" fill="#FB8C00"/>
    <path d="M150 373 V 388" stroke="#2E7D32" stroke-width="4" stroke-linecap="round"/>
  </g>
  <!-- پروانه -->
  <g transform="translate(320 150)">
    <ellipse cx="-9" cy="0" rx="11" ry="8" fill="#7E57C2" transform="rotate(-25)"/>
    <ellipse cx="9" cy="0" rx="11" ry="8" fill="#7E57C2" transform="rotate(25)"/>
    <ellipse cx="0" cy="4" rx="3" ry="9" fill="#5D4037"/>
  </g>
</svg>`,
  },
];
