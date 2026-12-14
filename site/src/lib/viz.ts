// Small animated pictures for the project cards. Each one shows the project doing its job.
// Built as SVG strings at build time; motion is CSS keyframes (see ProjectCard.astro) plus SMIL,
// so no JavaScript ships for them. prefers-reduced-motion stops all of it.

const W = 320, H = 190;
const svg = (c: string, fit: 'meet' | 'slice' = 'meet') =>
  `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid ${fit}" aria-hidden="true" focusable="false">${c}</svg>`;

function hearth() {
  const n = [[40,60],[95,30],[150,75],[210,40],[270,85],[70,130],[135,150],[200,130],[260,155],[300,30]];
  const e = [[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,2],[6,7],[7,4],[7,8],[3,9],[2,7]];
  return svg(
    e.map(([a, b], i) => `<line x1="${n[a][0]}" y1="${n[a][1]}" x2="${n[b][0]}" y2="${n[b][1]}" stroke="var(--a1)" stroke-width="1" style="animation:viz-pulse 4s ${(i * 0.33).toFixed(2)}s infinite"/>`).join('') +
    n.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === 2 ? 7 : 4}" fill="${i === 2 ? 'var(--a2)' : 'var(--bg)'}" stroke="var(--a1)" stroke-width="1.5"/>`).join(''),
  );
}

function lattice() {
  let r = '';
  for (let i = 0; i < 24; i++) {
    const w = Array.from({ length: 5 }, (_, j) => ((i * 7919 + j * 104729) % 65536).toString(16).padStart(4, '0')).join(' ');
    r += `<text x="16" y="${18 + i * 16}" font-size="11" fill="${i % 6 === 2 ? 'var(--a3)' : 'var(--faint)'}" font-family="var(--data)">RT${(i % 5) + 1}/SA${(i % 7) + 1}  ${w}</text>`;
  }
  return svg(
    `<defs><linearGradient id="lat-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--panel)"/><stop offset=".25" stop-color="var(--panel)" stop-opacity="0"/><stop offset=".75" stop-color="var(--panel)" stop-opacity="0"/><stop offset="1" stop-color="var(--panel)"/></linearGradient></defs>` +
    `<g style="animation:viz-up 14s linear infinite">${r}</g><rect width="${W}" height="${H}" fill="url(#lat-fade)"/>`,
    'slice',
  );
}

function flight() {
  const d = 'M30 150 L110 70 L200 95 L290 35';
  const pts: [number, number, string][] = [[30,150,'KHSV'],[110,70,'KDCU'],[200,95,'KMSL'],[290,35,'KBNA']];
  return svg(
    `<path d="${d}" fill="none" stroke="var(--a2)" stroke-width="2.5"/>` +
    pts.map(([x, y, l]) => `<circle cx="${x}" cy="${y}" r="5" fill="var(--bg)" stroke="var(--a1)" stroke-width="2"/><text x="${x + 8}" y="${y - 8}" font-size="11" fill="var(--mute)" font-family="var(--data)">${l}</text>`).join('') +
    `<g class="viz-plane"><path d="M-6 0 L8 0 M2 -7 L2 7 M-5 -3 L-5 3" stroke="var(--ink)" stroke-width="2"/><animateMotion dur="9s" repeatCount="indefinite" rotate="auto" path="${d}"/></g>`,
  );
}

function pidar() {
  let p = '';
  for (let i = 0; i < 70; i++) {
    const a = (i / 70) * Math.PI * 2, r = (i % 17 < 9 ? 62 : 48) + ((i * 37) % 9);
    p += `<circle cx="${(160 + Math.cos(a) * r * 1.5).toFixed(1)}" cy="${(95 + Math.sin(a) * r * 0.9).toFixed(1)}" r="1.6" fill="var(--a1)" style="animation:viz-pulse 3s ${((i / 70) * 3).toFixed(2)}s infinite"/>`;
  }
  return svg(
    p +
    `<g style="transform-origin:160px 95px;animation:viz-spin 3s linear infinite"><path d="M160 95 L260 95 A100 100 0 0 0 250 52 Z" fill="var(--a3)" fill-opacity=".14"/><line x1="160" y1="95" x2="260" y2="95" stroke="var(--a3)" stroke-width="1.5"/></g><circle cx="160" cy="95" r="4" fill="var(--a3)"/>`,
  );
}

function led() {
  // Flight-category colors: VFR green, MVFR blue, IFR red, LIFR magenta.
  const c = ['#4fe07a','#4fe07a','#4fe07a','#6b8cff','#4fe07a','#e04848','#4fe07a','#e055d6','#6b8cff','#4fe07a'];
  let s = '';
  for (let i = 0; i < 34; i++) {
    const x = 20 + ((i * 73) % 280), y = 20 + ((i * 131) % 150);
    s += `<circle cx="${x}" cy="${y}" r="10" fill="${c[i % 10]}" opacity=".12"/><circle cx="${x}" cy="${y}" r="4" fill="${c[i % 10]}" style="animation:viz-blink ${2 + (i % 5)}s ${((i % 7) * 0.4).toFixed(1)}s infinite"/>`;
  }
  return svg(`<path d="M0 120 C80 100 120 140 200 110 S300 60 320 70" fill="none" stroke="var(--line2)" stroke-width="6"/>` + s, 'slice');
}

function panel() {
  // Floorplan whose rooms light up in turn.
  const rooms: [number, number, number, number][] = [[30,25,110,70],[140,25,80,70],[220,25,70,70],[30,95,80,70],[110,95,110,70],[220,95,70,70]];
  return svg(
    rooms.map(([x, y, w, h], i) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--a1)" stroke="var(--line2)" stroke-width="2" style="animation:viz-room 9s ${(i * 1.5).toFixed(1)}s infinite;fill-opacity:.06"/>`).join('') +
    `<circle cx="180" cy="60" r="5" fill="var(--a3)"/><circle cx="60" cy="130" r="5" fill="var(--a2)" style="animation:viz-blink 2s infinite"/>`,
  );
}

export const VIZ: Record<string, () => string> = { hearth, lattice, flight, pidar, led, panel };
