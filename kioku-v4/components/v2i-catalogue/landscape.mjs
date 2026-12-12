// Original panoramas. Each palette has a sky, horizon, distant ink and foreground ink.
const prints = {
  onepiece: ['#136bb2', '#ffbf76', '#197a9f', '#123864', 'sea', 635],
  naruto: ['#9b3735', '#ffce89', '#a54c37', '#3c2540', 'valley', 320],
  mha: ['#0a708c', '#fae46c', '#388d8e', '#123258', 'city', 485],
  dragonball: ['#ac442c', '#ffd75a', '#d66731', '#552337', 'spires', 600],
  chainsawman: ['#541c3c', '#fd7635', '#993039', '#211932', 'wires', 280],
  kinnikuman: ['#252758', '#de5967', '#782855', '#191931', 'ring', 450],
  oshinoko: ['#451c74', '#f886c6', '#943589', '#311554', 'star', 450],
  lovelive: ['#4187d4', '#ffdda2', '#439cc0', '#225592', 'coast', 362],
  godzilla: ['#141c46', '#a9dfdc', '#315575', '#111931', 'skyline', 670],
  monsterhunter: ['#194b56', '#e0dc94', '#427560', '#102f38', 'forest', 400],
  hololive: ['#414199', '#7edce4', '#447dc3', '#213269', 'sound', 570],
  'yu-yu-hakusho': ['#24275d', '#67e9b1', '#266883', '#192042', 'valley', 555],
  'still-being-identified': ['#2936a3', '#d9bf86', '#454781', '#15182a', 'studio', 450]
};

function repeat(n, draw) {
  return Array.from({ length: n }, (_, i) => draw(i)).join('\n');
}

function silhouette(kind) {
  switch (kind) {
    case 'sea':
    case 'coast':
      return `<path d="M0 169H900V260H0Z"/>
        <g stroke="#fff4c8" opacity=".6">
          ${repeat(32, i => `<path d="M${i * 177 % 900} ${171 + i * 17 % 60}h${12 + i * 13 % 88}"/>`)}
        </g>
        ${kind === 'sea' ? '<path d="M383 164h98l-14 11h-68z M431 65v93h-46z M436 89l36 69h-36z"/>'
          : '<path d="M0 65 180 129 258 178H0ZM147 128l6-71h13l6 80z M144 57l15-14 16 14z"/>'}`;
    case 'city':
    case 'wires':
    case 'skyline':
      return repeat(38, i => {
        const y = 70 + (i * 47) % 100;
        return `<rect x="${i * 24}" y="${y}" width="26" height="200"/>
          <path stroke="#ffecaa" opacity=".65" stroke-dasharray="3 4" d="M${i * 24 + 4} ${y + 9}h16v12h-16"/>`;
      }) + (kind === 'wires' ? `<path stroke="currentColor" stroke-width="4" fill="none"
        d="M0 0Q150 155 340 40T900 40M0 16Q150 178 340 50T900 60M340 15V225M300 32H380"/>`
        : kind === 'skyline' ? '<path d="M212 200 248 35 254 56 295 17 313 88 351 59 363 200Z"/>'
          : '<path d="M333 0H458L390 73H475L310 209 367 100H290Z" fill="#ffe975"/>');
    case 'ring':
      return `<path d="M150 76h18v165h-18zM732 76h18v165h-18z"/>
        <path stroke="currentColor" stroke-width="6" fill="none" d="M0 146 160 95H740L900 146
        M0 180 160 129H740L900 180M0 214 160 163H740L900 214"/>`;
    case 'star':
      return '<path fill="#fff3cf" d="M450 1 470 88 602 106 470 123 450 217 430 123 298 106 430 88Z"/>';
    case 'sound':
      return repeat(75, i => `<rect x="${12 * i}" y="${95 + 62 * Math.sin(i / 6) * Math.sin(i / 3)}"
        width="7" height="180" rx="4"/>`);
    case 'studio':
      return repeat(7, i => `<ellipse cx="450" cy="252" rx="${60 + 59 * i}" ry="${38 + i * 28}"
        fill="none" stroke="currentColor" stroke-width="4"/>`);
    case 'forest':
      return repeat(60, i => `<path d="M${i * 16} ${52 + i * 37 % 120}l-45 160h90Z"/>`);
    case 'spires':
      return '<path d="M0 230 140 144 158 60 240 56 265 185 405 135 435 89 510 92 517 170 735 151 760 31 834 28 900 215Z"/>';
    default:
      return '<path d="M0 32 170 64 236 135 338 164 435 217 635 134 744 62 900 28V260H0Z"/>';
  }
}

export function landscape(anime, enhance = true) {
  const key = anime['3d_world'] === 'studio' ? anime.slug : anime['3d_world'];
  const [sky, horizon, mid, ink, kind, x] = prints[key];
  const id = 'sky-' + kind + x;
  return `<div class="kx-world" aria-hidden="true">
    <svg viewBox="0 0 900 260" focusable="false">
      <defs><linearGradient id="${id}" x2="0" y2="1">
        <stop stop-color="${sky}"/><stop offset=".68" stop-color="${horizon}"/>
      </linearGradient></defs>
      <path fill="url(#${id})" d="M0 0H900V260H0Z"/>
      <g fill="#fff4ce">
        <circle cx="${x}" cy="105" r="93" opacity=".18"/>
        <circle cx="${x}" cy="105" r="64"/>
        ${repeat(38, i => `<circle cx="${i * 251 % 900}" cy="${i * 43 % 146}" r="${i % 3 + 0.5}"/>`)}
      </g>
      <g fill="${mid}" color="${ink}">${silhouette(kind)}</g>
      <path fill="${ink}" d="M0 188Q96 154 240 210T522 219Q690 164 749 192T900 163V260H0Z"/>
      <path stroke="${horizon}" opacity=".55" fill="none" d="M0 205Q96 171 240 227T522 236Q690 181 749 209T900 180"/>
    </svg>
    ${enhance ? '<canvas data-v2i-world hidden></canvas>' : ''}
  </div>`;
}
