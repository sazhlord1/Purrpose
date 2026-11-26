/**
 * The cats Purrpose has fed (purrpose.ir): their portraits, drawn in the app's cat style
 * (ink outlines, flat fills), each holding the can it got, plus the "next cat" silhouette.
 * Used by landing-ir-extras.mjs for the home-page section and the per-cat pages.
 */

const INK = '#26201D';

/** The can every fed cat holds: silver lid, orange label, a little fish. */
function can(cx = 120, top = 178) {
  const l = cx - 25, r = cx + 25, b = top + 50;
  return `
  <g class="can">
    <path d="M${l},${top} V${b} A25,6.5 0 0 0 ${r},${b} V${top}" fill="#E8833F" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M${l},${top + 10} A25,6.5 0 0 0 ${r},${top + 10} M${l},${b - 8} A25,6.5 0 0 0 ${r},${b - 8}" fill="none" stroke="${INK}" stroke-width="1.8"/>
    <path d="M${l + 1.5},${top + 13.5} A23.5,6 0 0 0 ${r - 1.5},${top + 13.5} V${b - 11} A23.5,6 0 0 1 ${l + 1.5},${b - 11} Z" fill="#FFF4E2"/>
    <g transform="translate(${cx} ${top + 24})">
      <path d="M-11,0 C-7,-6 3,-6 7,0 C3,6 -7,6 -11,0 Z M7,0 L13,-5 L13,5 Z" fill="#5C93C4" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <circle cx="-5.5" cy="-1" r="1.3" fill="${INK}"/>
    </g>
    <ellipse cx="${cx}" cy="${top}" rx="25" ry="6.5" fill="#DADFE6" stroke="${INK}" stroke-width="3"/>
    <ellipse cx="${cx}" cy="${top}" rx="18" ry="4" fill="none" stroke="${INK}" stroke-width="1.4" opacity=".7"/>
    <path d="M${cx + 8},${top - 2.5} q5,-1 7,1" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
  </g>`;
}

/** Two front paws hugging the can. */
function paws(fill, toes = INK) {
  const paw = (x, flip) => `
    <g transform="translate(${x} 207) scale(${flip} 1)">
      <path d="M-12,-14 C-16,-4 -14,10 -2,13 C8,15 13,6 12,-4 C11,-14 1,-20 -12,-14 Z" fill="${fill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M2,11 v-6 M8,7 v-5" stroke="${toes}" stroke-width="2" stroke-linecap="round"/>
    </g>`;
  return paw(93, 1) + paw(147, -1);
}

const BODY = 'M84,136 C70,160 56,190 58,225 C60,250 74,254 120,254 C166,254 180,250 182,225 C184,190 170,160 156,136 Z';
const HEAD = 'M68,106 C60,65 180,65 172,106 C176,142 154,152 120,152 C86,152 64,142 68,106 Z';
const EAR_L = 'M66,96 L74,48 L94,88 Z';
const EAR_R = 'M174,96 L166,48 L146,88 Z';
const EAR_IN_L = 'M73,86 L76,62 L87,84 Z';
const EAR_IN_R = 'M167,86 L164,62 L153,84 Z';

function whiskers(color = INK) {
  return `<g stroke="${color}" stroke-width="1.8" stroke-linecap="round">
    <line x1="80" y1="122" x2="46" y2="117"/><line x1="79" y1="129" x2="42" y2="131"/>
    <line x1="160" y1="122" x2="194" y2="117"/><line x1="161" y1="129" x2="198" y2="131"/></g>`;
}

/** Nazi: a brown tabby with very big eyes. One year old. */
export function naziSVG() {
  const fur = '#A8957D', stripe = '#5B4A3C', light = '#DCCFBC';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 280" role="img" aria-label="نازی">
  <defs><clipPath id="nz-body"><path d="${BODY}"/></clipPath><clipPath id="nz-head"><path d="${HEAD}"/></clipPath></defs>
  <path d="${BODY}" fill="${fur}"/>
  <g clip-path="url(#nz-body)">
    <path d="M100,150 C94,180 100,206 120,212 C140,206 146,180 140,150 Z" fill="${light}"/>
    <g fill="none" stroke="${stripe}" stroke-width="6" stroke-linecap="round">
      <path d="M58,172 C68,170 76,174 82,182"/><path d="M56,196 C66,194 74,198 80,206"/><path d="M58,222 C66,220 74,224 80,232"/>
      <path d="M182,172 C172,170 164,174 158,182"/><path d="M184,196 C174,194 166,198 160,206"/><path d="M182,222 C174,220 166,224 160,232"/>
    </g>
  </g>
  <path d="${BODY}" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="${EAR_L}" fill="${fur}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="${EAR_R}" fill="${fur}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="${EAR_IN_L}" fill="#C9A48C"/><path d="${EAR_IN_R}" fill="#C9A48C"/>
  <path d="${HEAD}" fill="${fur}"/>
  <g clip-path="url(#nz-head)">
    <ellipse cx="120" cy="131" rx="21" ry="13" fill="${light}"/>
    <g fill="none" stroke="${stripe}" stroke-width="3.4" stroke-linecap="round">
      <path d="M111,78 L109,92"/><path d="M120,76 L120,92"/><path d="M129,78 L131,92"/>
      <path d="M100,82 C103,86 104,90 104,95"/><path d="M140,82 C137,86 136,90 136,95"/>
      <path d="M66,114 C72,114 77,117 81,121"/><path d="M67,126 C72,126 76,128 79,131"/>
      <path d="M174,114 C168,114 163,117 159,121"/><path d="M173,126 C168,126 164,128 161,131"/>
      <path d="M84,104 C80,101 75,100 69,101"/><path d="M156,104 C160,101 165,100 171,101"/>
    </g>
  </g>
  <path d="${HEAD}" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
  <g class="eyes">
    <circle cx="99" cy="109" r="14.5" fill="#C5B24F" stroke="${INK}" stroke-width="3"/>
    <circle cx="141" cy="109" r="14.5" fill="#C5B24F" stroke="${INK}" stroke-width="3"/>
    <circle cx="99" cy="110" r="10.2" fill="${INK}"/><circle cx="141" cy="110" r="10.2" fill="${INK}"/>
    <circle cx="94.5" cy="104.5" r="4.2" fill="#FFFDF9"/><circle cx="136.5" cy="104.5" r="4.2" fill="#FFFDF9"/>
    <circle cx="103.5" cy="114" r="1.9" fill="#FFFDF9"/><circle cx="145.5" cy="114" r="1.9" fill="#FFFDF9"/>
  </g>
  <path d="M115,125 L125,125 L120,131 Z" fill="#B76A5C" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M120,131 v3 M114.5,136 c2,3.6 5.5,3 5.5,0 c0,3 3.5,3.6 5.5,0" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
  ${whiskers()}
  ${can()}
  ${paws(fur)}
  <g fill="none" stroke="${stripe}" stroke-width="2.4" stroke-linecap="round"><path d="M86,198 l5,-2 M88,206 l5,-1"/><path d="M154,198 l-5,-2 M152,206 l-5,-1"/></g>
</svg>`;
}

/** Nasnas: white, with a tabby cap over the ears and eyes and a white blaze. Two years old. */
export function nasnasSVG() {
  const white = '#FBF8F2', patch = '#958776', stripe = '#5D5248';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 280" role="img" aria-label="نسناس">
  <defs><clipPath id="ns-body"><path d="${BODY}"/></clipPath><clipPath id="ns-head"><path d="${HEAD}"/></clipPath></defs>
  <path d="${BODY}" fill="${white}"/>
  <g clip-path="url(#ns-body)">
    <path d="M150,138 C170,150 188,170 190,200 C176,204 162,196 156,182 C150,170 146,154 150,138 Z" fill="${patch}"/>
    <path d="M62,186 C72,182 80,190 78,202 C76,212 64,214 56,208 Z" fill="${patch}"/>
    <g fill="none" stroke="${stripe}" stroke-width="3.4" stroke-linecap="round"><path d="M160,160 C168,160 174,164 178,170"/><path d="M162,174 C170,174 176,178 180,184"/></g>
  </g>
  <path d="${BODY}" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="${EAR_L}" fill="${patch}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="${EAR_R}" fill="${patch}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="${EAR_IN_L}" fill="#F0B8B2"/><path d="${EAR_IN_R}" fill="#F0B8B2"/>
  <path d="${HEAD}" fill="${white}"/>
  <g clip-path="url(#ns-head)">
    <path d="M58,60 L115,60 C113,78 111,92 108,104 C105,116 98,124 86,126 C76,127 66,124 58,120 Z" fill="${patch}"/>
    <path d="M182,60 L125,60 C127,78 129,92 132,104 C135,116 142,124 154,126 C164,127 174,124 182,120 Z" fill="${patch}"/>
    <g fill="none" stroke="${stripe}" stroke-width="3.2" stroke-linecap="round">
      <path d="M104,74 L102,86"/><path d="M95,76 L92,88"/><path d="M136,74 L138,86"/><path d="M145,76 L148,88"/>
      <path d="M68,108 C73,107 77,109 80,112"/><path d="M172,108 C167,107 163,109 160,112"/>
    </g>
  </g>
  <path d="${HEAD}" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
  <g class="eyes">
    <circle cx="101" cy="110" r="8.6" fill="#CFC35A" stroke="${INK}" stroke-width="2.6"/>
    <circle cx="139" cy="110" r="8.6" fill="#CFC35A" stroke="${INK}" stroke-width="2.6"/>
    <circle cx="101" cy="110.5" r="5.4" fill="${INK}"/><circle cx="139" cy="110.5" r="5.4" fill="${INK}"/>
    <circle cx="98.6" cy="107.6" r="2.2" fill="#FFFDF9"/><circle cx="136.6" cy="107.6" r="2.2" fill="#FFFDF9"/>
  </g>
  <path d="M115,124 L125,124 L120,130 Z" fill="#EE9C9C" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M120,130 v3 M114.5,135 c2,3.6 5.5,3 5.5,0 c0,3 3.5,3.6 5.5,0" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
  ${whiskers()}
  ${can()}
  ${paws(white)}
</svg>`;
}

/**
 * The next cat: an ink silhouette, drawn a little closer than the fed cats, with
 * "گربه‌ی بعدی رو تو سیر کن!" written inside its body. The lines are sized and placed in
 * the drawing's own units so they always sit within the body, at any card size: the widest
 * line (5.2 em) is 94 units wide where the body is ~110 units wide.
 */
export function nextSVG() {
  const F = 18;
  const lines = [['گربه‌ی بعدی', 189.6, 0.3], ['رو تو', 211.2, -0.3], ['سیر کن!', 232.8, 0.05]];
  const text = lines.map(([s, y, dx]) => `<text x="${(120 - dx).toFixed(1)}" y="${y}">${s}</text>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="40 40 180 225" preserveAspectRatio="xMidYMid meet" role="img" aria-label="گربه‌ی بعدی رو تو سیر کن!">
  <g fill="#2B231F">
    <path d="M172,235 C198,234 212,216 212,188 C212,158 198,142 184,146 C174,149 170,160 174,168 C178,176 190,172 189,164" fill="none" stroke="#2B231F" stroke-width="14" stroke-linecap="round"/>
    <path d="${BODY}"/><path d="${EAR_L}" stroke="#2B231F" stroke-width="3.2" stroke-linejoin="round"/><path d="${EAR_R}" stroke="#2B231F" stroke-width="3.2" stroke-linejoin="round"/><path d="${HEAD}"/>
  </g>
  <g fill="#FFFDF9" font-family="Anjoman, Tahoma, sans-serif" font-weight="900" font-size="${F}" text-anchor="middle" direction="rtl">${text}</g>
</svg>`;
}

export const FED_CATS = [
  {
    id: 'nazi', name: 'نازی', age: '۱ ساله', file: '۰۰۱', bg: '#DCE7EE', note: 'چشم‌های خیلی درشت',
    story: 'نازی یه گربه‌ی خیابونی یک‌ساله‌ست با چشم‌های خیلی درشت. یه کنسرو غذای گربه، از قرارهایی که انجام نشدن، رسید به نازی و نسناس. این اولین غذارسانی پرپسه.',
  },
  {
    id: 'nasnas', name: 'نسناس', age: '۲ ساله', file: '۰۰۲', bg: '#F6E2D2', note: 'سفید، با کلاه راه‌راه',
    story: 'نسناس یه گربه‌ی خیابونی دوساله‌ست؛ سفید، با یه کلاه راه‌راه روی سرش. یه کنسرو غذای گربه، از قرارهایی که انجام نشدن، رسید به نسناس و نازی. این اولین غذارسانی پرپسه.',
  },
];
