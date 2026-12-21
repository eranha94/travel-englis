// איורי סצנה מונפשים בסגנון קומיקס (SVG + CSS).
// כל סצנה: רקע, דמויות (מתעדכנות לפי מצב רוח בלי לצייר מחדש את הסצנה), חזית, ומיקום בועות.
// אלמנט שמונפש ב-CSS לא מקבל transform בתכונה שלו (CSS דורס אותה), לכן עוטפים אותו ב-<g> נפרד.
(() => {
  const C = { skin: '#f1c7a1', ink: '#2a2420', navy: '#1f3563', gold: '#d8b46a', red: '#c2463a', green: '#2d7a52', cream: '#fffbf3', sky: '#bfe0f0' };

  /* ---------- פנים ---------- */
  // mood: neutral | happy | talk | confused | think
  function face(mood) {
    const eyes = mood === 'happy'
      ? `<path d="M-11 1q3-4 6 0M5 1q3-4 6 0" fill="none" stroke="${C.ink}" stroke-width="2.2" stroke-linecap="round"/>`
      : mood === 'think'
      ? `<g class="eyes"><circle cx="-6" cy="-1" r="2.6" fill="${C.ink}"/><circle cx="10" cy="-1" r="2.6" fill="${C.ink}"/></g>`
      : `<g class="eyes"><circle cx="-8" cy="2" r="2.6" fill="${C.ink}"/><circle cx="8" cy="2" r="2.6" fill="${C.ink}"/></g>`;
    const brows = mood === 'confused'
      ? `<path d="M-12 -7l7 2M5 -10l7-1" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/>`
      : `<path d="M-12 -6q4-2 7 0M5 -6q4-2 7 0" fill="none" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/>`;
    const mouth = {
      happy: `<path d="M-8 10q8 9 16 0" fill="#fff" stroke="${C.ink}" stroke-width="2" stroke-linejoin="round"/>`,
      talk: `<ellipse class="mouth" cx="0" cy="12" rx="5" ry="4" fill="#7a2e26"/>`,
      confused: `<path d="M-6 13q3-3 6 0t6 0" fill="none" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/>`,
      think: `<path d="M-2 12h7" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/>`,
      neutral: `<path d="M-6 12q6 3 12 0" fill="none" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/>`
    }[mood] || '';
    const blush = mood === 'happy' ? `<circle cx="-13" cy="8" r="3.5" fill="#e8907a" opacity=".45"/><circle cx="13" cy="8" r="3.5" fill="#e8907a" opacity=".45"/>` : '';
    const q = mood === 'confused' ? `<text class="qm" x="24" y="-18" font-family="Suez One,serif" font-size="22" fill="${C.red}">?</text>` : '';
    const sparkle = mood === 'happy' ? `<path class="spark" d="M30-24l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="${C.gold}"/>` : '';
    return eyes + brows + mouth + blush + q + sparkle;
  }

  /* ---------- ידיים: תנועות ואביזרים ביד ---------- */
  function arm(kind, shirt, skin) {
    const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="${skin}"/>`;
    const sleeve = d => `<path d="${d}" stroke="${shirt}" stroke-width="12" stroke-linecap="round" fill="none"/>`;
    switch (kind) {
      case 'phone': return sleeve('M-24 44C-34 30-30 12-22 6') + `<rect x="-30" y="-6" width="10" height="18" rx="2" fill="#222" transform="rotate(-12 -25 3)"/>`;
      case 'passport': return `<g class="wave-arm">${sleeve('M-24 46C-36 40-40 30-38 24')}<rect x="-48" y="12" width="14" height="18" rx="2" fill="${C.navy}"/><circle cx="-41" cy="20" r="3" fill="none" stroke="${C.gold}" stroke-width="1.3"/></g>`;
      case 'card': return `<g class="wave-arm">${sleeve('M-24 46C-36 40-40 30-38 24')}<rect x="-50" y="16" width="20" height="13" rx="2" fill="${C.gold}"/><rect x="-47" y="19" width="6" height="4" rx="1" fill="#8a6a2a"/></g>`;
      case 'key': return `<g class="wave-arm">${sleeve('M24 46C36 40 40 30 38 24')}${hand(38, 22)}<g transform="translate(46 14)"><circle r="4" fill="none" stroke="${C.gold}" stroke-width="2.4"/><path d="M3 3l8 8M8 8l3-2M10 10l2-3" stroke="${C.gold}" stroke-width="2.4"/></g></g>`;
      case 'point': return `<g class="point-arm">${sleeve('M24 46C36 40 46 30 54 22')}${hand(56, 20)}</g>`;
      case 'wave': return `<g class="wave-hand">${sleeve('M24 44C34 30 34 16 30 6')}${hand(30, 2)}</g>`;
      case 'notepad': return sleeve('M20 50C30 54 36 50 36 44') + `<rect x="30" y="30" width="16" height="20" rx="2" fill="#fff" stroke="${C.ink}" stroke-width="1.2"/><path d="M33 36h10M33 40h10M33 44h6" stroke="#9aa4b0" stroke-width="1.2"/>`;
      case 'map': return `<g class="map-arm">${sleeve('M-22 46C-26 52-26 56-22 58')}${sleeve('M22 46C26 52 26 56 22 58')}<rect x="-30" y="40" width="44" height="28" rx="2" fill="#f2e2b0" stroke="#b9a06a" stroke-width="1.2"/><path d="M-16 40v28M-2 40v28" stroke="#b9a06a" stroke-width="1.2"/><path d="M-26 60q10-14 20-6t14-10" fill="none" stroke="${C.red}" stroke-width="1.6" stroke-dasharray="3 2"/></g>`;
      case 'camera': return sleeve('M-22 46C-28 52-24 58-16 56') + sleeve('M22 46C26 52 22 58 14 56') + `<rect x="-20" y="42" width="34" height="22" rx="4" fill="#333"/><circle cx="-3" cy="53" r="7" fill="#6fa8d6" stroke="#111" stroke-width="2"/><rect x="6" y="38" width="7" height="5" rx="1" fill="#333"/><circle class="flash" cx="9" cy="40" r="4" fill="#fff"/>`;
      case 'bag': return sleeve('M-26 46C-34 54-36 60-36 66') + `<path d="M-46 64q8-10 16 0" fill="none" stroke="#7a5230" stroke-width="2"/><rect x="-50" y="64" width="26" height="26" rx="3" fill="#e8b04a"/><path d="M-44 72h14" stroke="#c48a2a" stroke-width="2"/>`;
      case 'tray': return sleeve('M-22 46C-30 50-36 52-44 52') + `<rect x="-74" y="46" width="40" height="10" rx="2" fill="#9aa4b0"/><rect x="-68" y="38" width="26" height="9" rx="1.5" fill="#444"/>`;
      case 'head': return sleeve('M-24 44C-32 24-22 2-10 -6') + hand(-8, -8);
      case 'pen': return sleeve('M24 48C34 50 40 48 42 44') + hand(42, 42) + `<path d="M44 40l10-10" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round"/>`;
      case 'menu': return sleeve('M-24 46C-34 48-38 44-40 38') + `<rect x="-56" y="20" width="18" height="26" rx="2" fill="${C.red}"/><path d="M-53 26h12M-53 30h12M-53 34h8" stroke="#fff" stroke-width="1.2"/>`;
      default: return '';
    }
  }

  /* ---------- דמות ---------- */
  function person(p) {
    const skin = p.skin || C.skin, hc = p.hairColor || '#3b2a20', mood = p.mood || 'neutral', shirt = p.shirt || C.red;
    const acc = p.acc || [];
    const hairBack = p.hair === 'long' ? `<path d="M-25 2C-29-30 29-30 25 2L27 30C19 34 15 22 17 6 11-8-11-8-17 6-15 22-19 34-27 30Z" fill="${hc}"/>` : '';
    const hairTop = {
      short: `<path d="M-23 0C-25-27 25-27 23 0 19-13-19-13-23 0Z" fill="${hc}"/>`,
      long: `<path d="M-23 2C-24-27 24-27 23 2 17-12 0-15-9-9-15-5-20-2-23 2Z" fill="${hc}"/>`,
      bun: `<circle cx="0" cy="-26" r="9" fill="${hc}"/><path d="M-23 0C-25-27 25-27 23 0 19-13-19-13-23 0Z" fill="${hc}"/>`,
      curly: `<g fill="${hc}"><circle cx="-16" cy="-12" r="9"/><circle cx="-4" cy="-19" r="10"/><circle cx="10" cy="-18" r="10"/><circle cx="19" cy="-8" r="8"/><circle cx="-21" cy="-2" r="6"/></g>`,
      side: `<path d="M-23 0C-25-28 25-28 23 0 22-12 6-16-6-12-14-10-20-6-23 0Z" fill="${hc}"/>`,
      none: ''
    }[p.hair || 'short'];
    const under = [
      acc.includes('coat') ? `<path d="M-32 72C-32 40-20 30 0 30S32 40 32 72Z" fill="#f7f7f2"/><path d="M-8 31 0 46 8 31" fill="${shirt}"/><path d="M0 46v26" stroke="#d6d6cc" stroke-width="1.5"/><path d="M-20 48h8" stroke="#8fb8d8" stroke-width="3"/>` : '',
      acc.includes('vest') ? `<path d="M-31 72C-31 46-24 36-12 33L-8 72Z" fill="#f2c230"/><path d="M31 72C31 46 24 36 12 33L8 72Z" fill="#f2c230"/><path d="M-28 56h18M10 56h18" stroke="#e6e6e6" stroke-width="3"/>` : '',
      acc.includes('apron') ? `<path d="M-16 40h32v32h-32z" fill="#fff"/><path d="M-16 40l-6-8M16 40l6-8" stroke="#fff" stroke-width="3"/><path d="M-6 52h12" stroke="#d6d6cc" stroke-width="2"/>` : '',
      acc.includes('tie') ? `<path d="M-3 32h6l-2 6 4 22-5 6-5-6 4-22z" fill="${C.red}"/>` : '',
      acc.includes('scarf') ? `<path d="M-10 30 0 44 10 30Z" fill="${C.gold}"/>` : '',
      acc.includes('tag') ? `<rect x="12" y="44" width="14" height="8" rx="1.5" fill="#fff"/><rect x="14" y="47" width="10" height="2" fill="${C.navy}"/>` : '',
      acc.includes('badge') ? `<path d="M-18 42l4-2 4 2-1 5-3 2-3-2z" fill="${C.gold}"/>` : '',
      acc.includes('strap') ? `<path d="M-24 36 20 70" stroke="#6b4a2a" stroke-width="6"/>` : '',
      acc.includes('backpack') ? `<path d="M-26 40C-30 34-30 30-26 28M26 40C30 34 30 30 26 28" stroke="#6b4a2a" stroke-width="5" fill="none"/>` : '',
      acc.includes('greencross') ? `<path d="M14 42h4v-4h4v4h4v4h-4v4h-4v-4h-4z" fill="${C.green}"/>` : ''
    ].join('');
    const hatTop = [
      acc.includes('cap') ? `<path d="M-21-12C-20-30 20-30 21-12Z" fill="${C.navy}"/><rect x="-23" y="-14" width="46" height="6" rx="3" fill="${C.navy}"/><circle cx="0" cy="-20" r="3" fill="${C.gold}"/>` : '',
      acc.includes('headset') ? `<path d="M-24 0C-24-30 24-30 24 0" fill="none" stroke="#333" stroke-width="3"/><rect x="-28" y="-4" width="8" height="12" rx="3" fill="#333"/><path d="M-24 6Q-22 18-8 16" fill="none" stroke="#333" stroke-width="2"/>` : '',
      acc.includes('sunhat') ? `<ellipse cx="0" cy="-13" rx="34" ry="7" fill="#e3c27a"/><path d="M-18-13C-18-34 18-34 18-13Z" fill="#e3c27a"/><rect x="-18" y="-18" width="36" height="4" fill="${C.red}"/>` : '',
      acc.includes('beanie') ? `<path d="M-23-4C-24-32 24-32 23-4Z" fill="${C.green}"/><rect x="-24" y="-8" width="48" height="7" rx="3" fill="#25644a"/><circle cx="0" cy="-30" r="5" fill="${C.gold}"/>` : ''
    ].join('');
    const beard = acc.includes('beard') ? `<path d="M-19 4C-20 24-8 31 0 31S20 24 19 4C16 18 8 23 0 23S-16 18-19 4Z" fill="${hc}"/><path d="M-9 9q9-5 18 0q-9 3-18 0z" fill="${hc}"/>` : '';
    const glasses = acc.includes('glasses') ? `<g fill="none" stroke="#222" stroke-width="1.8"><circle cx="-8" cy="2" r="6"/><circle cx="8" cy="2" r="6"/><path d="M-2 2h4M-14 1l-8-2M14 1l8-2"/></g>` : '';
    const head = `<g class="hd">${hairBack}<circle r="23" fill="${skin}"/><circle cx="-23" cy="4" r="4" fill="${skin}"/><circle cx="23" cy="4" r="4" fill="${skin}"/>${beard}${hairTop}${hatTop}<g transform="translate(0 2)">${face(mood)}${glasses}</g></g>`;
    const body = `<path d="M-32 72C-32 40-20 30 0 30S32 40 32 72Z" fill="${shirt}"/><rect x="-6" y="18" width="12" height="14" fill="${skin}"/>${under}${arm(p.arm, shirt, skin)}`;
    return `<g transform="translate(${p.x} ${p.y}) scale(${p.s || 1})"><g class="mv mood-${mood}"><g class="pp" style="animation-delay:${p.delay || 0}s">${body}${head}</g></g></g>`;
  }

  const TRAVELER = {
    m: { hair: 'short', hairColor: '#3b2a20', shirt: '#c2463a' },
    f: { hair: 'long', hairColor: '#5a3524', shirt: '#2d7a52' }
  };
  // הדמויות המקומיות של כל תחנה
  const LOCALS = {
    packing: { hair: 'bun', hairColor: '#1f1a17', shirt: C.navy, skin: '#e0a882', acc: ['headset', 'tag'] },
    airport: { hair: 'short', hairColor: '#7a5230', shirt: C.navy, skin: '#f3d2b3', acc: ['cap', 'scarf', 'tag'] },
    security: { hair: 'none', hairColor: '#2a2420', shirt: '#2b3a55', skin: '#8d5a3b', acc: ['cap', 'vest', 'badge'] },
    plane: { hair: 'bun', hairColor: '#c9883a', shirt: '#7a2e5a', skin: '#f3d2b3', acc: ['scarf', 'tag'], arm: 'notepad' },
    arrival: { hair: 'curly', hairColor: '#2a2420', shirt: '#3b6e8f', skin: '#b07a52', acc: ['tag'] },
    transport: { hair: 'short', hairColor: '#555', shirt: '#4a4a4a', skin: '#e9b88f', acc: ['beard', 'cap'] },
    hotel: { hair: 'bun', hairColor: '#7a4a2a', shirt: '#5a2e3a', skin: '#f1c7a1', acc: ['scarf', 'tag'], arm: 'key' },
    connect: { hair: 'curly', hairColor: '#c9883a', shirt: '#e86a3a', skin: '#f3d2b3', acc: ['tag'] },
    money: { hair: 'side', hairColor: '#2a2420', shirt: '#dfe6ee', skin: '#e0a882', acc: ['tie', 'glasses'] },
    directions: { hair: 'side', hairColor: '#9a9a9a', shirt: '#6a8f4a', skin: '#f1c7a1', acc: ['glasses'], arm: 'point' },
    restaurant: { hair: 'short', hairColor: '#2a2420', shirt: '#2a2420', skin: '#c98f68', acc: ['apron'], arm: 'notepad' },
    sightseeing: { hair: 'long', hairColor: '#2a2420', shirt: C.navy, skin: '#f3d2b3', acc: ['scarf', 'tag'] },
    shopping: { hair: 'short', hairColor: '#4a2a1a', shirt: '#c2463a', skin: '#b07a52', acc: ['beard', 'apron'] },
    activities: { hair: 'long', hairColor: '#e0b060', shirt: '#2d7a52', skin: '#f1c7a1', acc: ['sunhat'] },
    carrental: { hair: 'side', hairColor: '#3b2a20', shirt: '#f2c230', skin: '#e9b88f', acc: ['tag'], arm: 'key' },
    smalltalk: { hair: 'curly', hairColor: '#3b2a20', shirt: '#3b6e8f', skin: '#8d5a3b', acc: ['beanie', 'backpack'], arm: 'wave' },
    departure: { hair: 'bun', hairColor: '#7a4a2a', shirt: '#5a2e3a', skin: '#f1c7a1', acc: ['scarf', 'tag'], arm: 'pen' },
    emergency: { hair: 'side', hairColor: '#7a7a7a', shirt: '#6fa8d6', skin: '#f3d2b3', acc: ['coat', 'glasses', 'greencross'] }
  };

  /* ---------- רכיבי רקע ---------- */
  const room = (wall, floor, y = 160) => `<rect width="360" height="210" fill="${wall}"/><rect y="${y}" width="360" height="${210 - y}" fill="${floor}"/>`;
  const sign = (x, y, w, h, text, bg = C.navy, fg = C.gold, fs = 11, cls = '') => `<g class="${cls}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${bg}"/><text x="${x + w / 2}" y="${y + h / 2 + fs * .36}" text-anchor="middle" font-family="Rubik,sans-serif" font-size="${fs}" font-weight="700" fill="${fg}">${text}</text></g>`;
  const counter = (x, y, w, color, top) => `<rect x="${x}" y="${y}" width="${w}" height="${210 - y}" rx="4" fill="${color}"/><rect x="${x - 2}" y="${y - 6}" width="${w + 4}" height="9" rx="3" fill="${top || color}"/>`;
  // חלון עם שמיים ועננים נעים (id ייחודי לכל חלון)
  const win = (id, x, y, w, h, extra = '') => `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/></clipPath><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${C.sky}"/>
    <g clip-path="url(#${id})"><g class="cloud"><ellipse cx="${x + w * .3}" cy="${y + h * .6}" rx="16" ry="6" fill="#fff" opacity=".85"/><ellipse cx="${x + w * .3 + 10}" cy="${y + h * .6 - 4}" rx="10" ry="6" fill="#fff" opacity=".85"/></g>${extra}</g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="none" stroke="${C.cream}" stroke-width="5"/>`;
  const plant = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-8 0h16l-3 18h-10z" fill="#b5653a"/><g class="sway"><path d="M0 0C-14-10-12-26-2-30M0 0C10-12 16-20 10-32M0 0C-2-14 4-22 2-36" stroke="${C.green}" stroke-width="5" fill="none" stroke-linecap="round"/></g></g>`;
  const building = (x, w, h, color, wins = '#f5d98a') => { let s = `<rect x="${x}" y="${170 - h}" width="${w}" height="${h}" fill="${color}"/>`; for (let yy = 180 - h; yy < 158; yy += 18) for (let xx = x + 6; xx < x + w - 10; xx += 16) s += `<rect class="${(xx + yy) % 3 ? '' : 'twinkle'}" x="${xx}" y="${yy}" width="8" height="10" rx="1" fill="${wins}" opacity=".85"/>`; return s; };
  const suitcase = (x, y, color = C.red, cls = '') => `<g class="${cls}"><rect x="${x}" y="${y}" width="30" height="36" rx="4" fill="${color}"/><rect x="${x + 9}" y="${y - 8}" width="12" height="9" rx="3" fill="none" stroke="#5a2a20" stroke-width="2.5"/><rect x="${x + 6}" y="${y + 12}" width="18" height="4" rx="2" fill="${C.gold}"/></g>`;

  const T = av => TRAVELER[av] || TRAVELER.m;
  const you = (av, extra) => ['you', Object.assign({}, T(av), { x: 292, y: 100, s: 1.15, delay: 0 }, extra)];
  const them = (id, extra) => ['them', Object.assign({}, LOCALS[id], { x: 96, y: 112, s: 1.05, delay: .6 }, extra)];
  const B = { them: [4, 6], you: [44, 16] };
  const up = s => String(s || '').toUpperCase().replace(/[<>&"]/g, '');

  /* ---------- הסצנות ---------- */
  const SCENES = {
    packing: av => ({
      bg: room('#efe3cc', '#d9c4a0') + win('w-pk', 200, 22, 120, 78, `<circle class="sun" cx="300" cy="40" r="9" fill="#ffe9a8"/><path class="fly" d="M222 44l16-4 4-8 3 1-2 8 10 2-1 3-10-1-5 6-3-1 3-6-14 3z" fill="#fffbf3"/>`) + `<path d="M260 22v78M200 61h120" stroke="${C.cream}" stroke-width="4"/>
        <g transform="translate(206 150)"><rect width="120" height="44" rx="6" fill="${C.red}"/><g class="lid"><rect y="-20" width="120" height="24" rx="6" fill="#a83a30" transform="skewX(-20) translate(10 0)"/></g>
          <rect class="pop p1" x="12" y="6" width="34" height="14" rx="3" fill="#f2d16b"/><rect class="pop p2" x="52" y="4" width="28" height="16" rx="3" fill="#6fa8d6"/><rect class="pop p3" x="86" y="8" width="24" height="12" rx="3" fill="#fffbf3"/></g>`,
      chars: [
        ['you', Object.assign({}, T(av), { x: 120, y: 92, s: 1.15, arm: 'phone' })],
        ['them', Object.assign({}, LOCALS.packing, { x: 0, y: 2, s: .62, delay: .8 }), inner => `<g transform="translate(46 50)"><circle r="40" fill="${C.cream}" stroke="${C.navy}" stroke-width="3"/><clipPath id="cp-pk"><circle r="37"/></clipPath><g clip-path="url(#cp-pk)"><rect x="-40" y="-40" width="80" height="80" fill="#e6eef8"/>${inner}</g><text y="56" text-anchor="middle" font-family="Rubik,sans-serif" font-size="11" font-weight="700" fill="${C.navy}">GRAND HOTEL</text></g>`]
      ],
      fg: `<g class="ring"><path d="M84 62q10 6 6 16" fill="none" stroke="${C.navy}" stroke-width="2.5" stroke-linecap="round"/><path d="M92 54q16 10 8 30" fill="none" stroke="${C.navy}" stroke-width="2.5" stroke-linecap="round"/></g>`,
      bubbles: { them: [24, 4], you: [46, 6] }
    }),
    airport: (av, o) => ({
      bg: room('#e9eef3', '#cfd6de', 168) + `<rect x="18" y="16" width="150" height="58" rx="4" fill="#1d2330"/>
        <g font-family="Rubik,monospace" font-size="10" font-weight="700" fill="#f5b942"><text x="28" y="34">${up(o.dest).slice(0, 11) || 'LONDON'}</text><text x="104" y="34">10:00</text><text class="blinkt" x="140" y="34">B12</text>
          <text x="28" y="50">ROME</text><text x="104" y="50">10:45</text><text x="140" y="50">C3</text><text x="28" y="66">PARIS</text><text x="104" y="66">11:20</text><text x="140" y="66">A7</text></g>
        <rect class="scan" x="18" y="16" width="150" height="3" fill="#f5b942" opacity=".25"/>${sign(190, 22, 80, 20, 'CHECK-IN')}
        <g class="walker"><circle cx="0" cy="150" r="6" fill="#9aa4b0"/><rect x="-6" y="156" width="12" height="16" rx="5" fill="#9aa4b0"/><rect x="8" y="160" width="8" height="12" rx="2" fill="#b3bcc6"/></g>`,
      chars: [them('airport'), you(av, { arm: 'passport', acc: ['strap'] })],
      fg: counter(20, 140, 170, C.navy, '#2f4b80') + `<circle cx="60" cy="166" r="9" fill="none" stroke="${C.gold}" stroke-width="2"/><path d="M55 166h10M60 161l3 5-3 5" stroke="${C.gold}" stroke-width="1.6" fill="none"/>
        <rect x="194" y="160" width="46" height="10" rx="2" fill="#9aa4b0"/>${suitcase(200, 122, C.red, 'bag')}
        <rect x="202" y="172" width="30" height="8" rx="2" fill="#1d2330"/><text class="kg" x="217" y="179" text-anchor="middle" font-family="Rubik,monospace" font-size="7" fill="#7cf29a">23.0kg</text>`,
      bubbles: { them: [4, 6], you: [44, 18] }
    }),
    security: av => ({
      bg: room('#e4e8ee', '#c8cfd8', 168) + sign(130, 14, 100, 20, 'SECURITY') + `
        <g transform="translate(150 40)"><rect x="0" y="0" width="10" height="130" fill="#9aa4b0"/><rect x="60" y="0" width="10" height="130" fill="#9aa4b0"/><rect x="0" y="0" width="70" height="12" rx="3" fill="#7f8a98"/><circle class="arch-led" cx="35" cy="6" r="3.5" fill="#4cd27a"/></g>
        <clipPath id="belt-cl"><rect x="0" y="120" width="140" height="40"/></clipPath>
        <rect x="0" y="150" width="140" height="14" fill="#555"/><g clip-path="url(#belt-cl)"><g class="belt-move"><rect x="10" y="138" width="40" height="12" rx="2" fill="#9aa4b0"/><rect x="16" y="131" width="26" height="8" rx="1.5" fill="#333"/><rect x="80" y="138" width="40" height="12" rx="2" fill="#9aa4b0"/><rect x="86" y="128" width="16" height="11" rx="3" fill="${C.red}"/><rect x="150" y="138" width="40" height="12" rx="2" fill="#9aa4b0"/></g></g>
        <rect x="40" y="96" width="70" height="44" rx="4" fill="#7f8a98"/><rect x="52" y="108" width="46" height="26" rx="2" fill="#1d2330"/><path d="M52 120h46" stroke="#5fd0ff" stroke-width="1" class="scan2" opacity=".7"/>`,
      chars: [them('security', { x: 74, y: 70, s: .9 }), you(av, { arm: 'tray', x: 300 })],
      fg: '',
      bubbles: { them: [2, 2], you: [44, 16] }
    }),
    plane: av => ({
      bg: `<rect width="360" height="210" fill="#e9e4da"/><path d="M0 0h360v40C300 30 60 30 0 40z" fill="#d6cfc2"/>
        ${[30, 130, 230, 330].map((x, k) => `<g transform="translate(${x} 58)"><clipPath id="pw${k}"><rect x="-14" y="-18" width="28" height="36" rx="13"/></clipPath><rect x="-14" y="-18" width="28" height="36" rx="13" fill="${C.sky}"/><g clip-path="url(#pw${k})"><g class="cloud-fast" style="animation-delay:-${k * 1.1}s"><ellipse cx="0" cy="4" rx="12" ry="5" fill="#fff"/></g></g><rect x="-14" y="-18" width="28" height="36" rx="13" fill="none" stroke="#cfc6b6" stroke-width="4"/></g>`).join('')}
        <g transform="translate(180 18)"><rect x="-22" y="-8" width="44" height="16" rx="4" fill="#333"/><g class="sign-blink"><circle cx="-10" cy="0" r="4" fill="#f5b942"/><path d="M4-4v8M0 0h8" stroke="#f5b942" stroke-width="2"/></g></g>
        <rect x="0" y="176" width="360" height="34" fill="#4a5a7a"/>`,
      chars: [them('plane', { x: 92, y: 104 }), you(av, { x: 296, y: 118 })],
      fg: `<g class="cart"><rect x="128" y="124" width="56" height="58" rx="4" fill="#b8c0cc"/><rect x="132" y="130" width="48" height="8" rx="2" fill="#8a94a2"/><rect x="138" y="114" width="8" height="12" rx="2" fill="#fff"/><rect x="150" y="116" width="8" height="10" rx="2" fill="#6fa8d6"/><rect x="162" y="112" width="8" height="14" rx="2" fill="${C.red}"/><circle cx="138" cy="186" r="4" fill="#333"/><circle cx="174" cy="186" r="4" fill="#333"/></g>
        <path d="M240 122h100a10 10 0 0 1 10 10v54H240z" fill="${C.navy}"/><rect x="236" y="110" width="22" height="80" rx="8" fill="#2f4b80"/><rect x="250" y="160" width="100" height="10" rx="3" fill="#2f4b80"/>`,
      bubbles: { them: [2, 4], you: [44, 8] }
    }),
    arrival: (av, o) => ({
      bg: room('#e7eaee', '#cbd2da', 168) + sign(18, 14, 130, 20, 'BAGGAGE CLAIM 3') + sign(200, 14, 140, 20, o.dest ? 'WELCOME TO ' + up(o.dest).slice(0, 10) : 'WELCOME', C.red, '#fff', 10) + `
        <rect x="0" y="150" width="360" height="20" fill="#3a3f48"/><rect x="0" y="146" width="360" height="5" fill="#5a606b"/>
        <clipPath id="car-cl"><rect x="0" y="100" width="360" height="52"/></clipPath><g clip-path="url(#car-cl)"><g class="carousel">${[0, 90, 180, 270, 360, 450].map((x, k) => suitcase(x, 112, ['#c2463a', '#2d7a52', '#1f3563', '#e8b04a', '#6b4a9a', '#c2463a'][k])).join('')}</g></g>`,
      chars: [them('arrival', { x: 86, y: 96, s: .95 }), you(av, { arm: 'passport', y: 96 })],
      fg: counter(30, 158, 120, '#3b6e8f', '#4d84a8') + `<text x="90" y="186" text-anchor="middle" font-family="Rubik,sans-serif" font-size="9" font-weight="700" fill="#fff">LOST &amp; FOUND</text>`,
      bubbles: { them: [2, 22], you: [44, 22] }
    }),
    transport: av => ({
      bg: `<rect width="360" height="210" fill="#bfe0f0"/>${building(0, 70, 120, '#c9b79c')}${building(66, 60, 150, '#a8927a')}${building(240, 60, 140, '#b7a48c')}${building(296, 70, 110, '#9e8a74')}
        <rect y="168" width="360" height="42" fill="#6b6f77"/><path class="road" d="M0 188h400" stroke="#f2f2f2" stroke-width="3" stroke-dasharray="20 14"/>
        <g class="bird"><path d="M150 40q6-6 12 0q6-6 12 0" fill="none" stroke="#333" stroke-width="2"/></g>
        <g transform="translate(40 102)"><path d="M0 70V36C0 26 8 18 18 16L60 8h70c12 0 20 6 26 16l12 18c4 6 6 12 6 18v12H0z" fill="#f2c230"/>
          <path d="M66 14h58l20 30H58z" fill="#2b3340"/><rect x="62" y="-8" width="40" height="14" rx="3" fill="#2a2420"/><text class="taxi-glow" x="82" y="3" text-anchor="middle" font-family="Rubik,sans-serif" font-size="9" font-weight="700" fill="#f2c230">TAXI</text>
          <circle cx="40" cy="72" r="14" fill="#2a2420"/><circle cx="40" cy="72" r="6" fill="#9aa4b0"/><circle cx="140" cy="72" r="14" fill="#2a2420"/><circle cx="140" cy="72" r="6" fill="#9aa4b0"/><rect class="headlights" x="166" y="46" width="10" height="8" rx="2" fill="#fff6c9"/>
          <path d="M0 48h176" stroke="#2a2420" stroke-width="2" stroke-dasharray="6 4"/></g>`,
      chars: [them('transport', { x: 140, y: 132, s: .6 }, ), you(av, { x: 300, y: 104 })].map((c, k) => k ? c : [c[0], c[1], inner => `<clipPath id="taxi-win"><path d="M106 116h58l20 30H98z"/></clipPath><g clip-path="url(#taxi-win)">${inner}</g>`]),
      fg: `<path d="M106 116h58l20 30H98z" fill="#bfe0f0" opacity=".18"/><path d="M110 118l10 0-14 24" stroke="#fff" stroke-width="2" opacity=".5"/>`,
      bubbles: { them: [6, 4], you: [50, 14] }
    }),
    hotel: (av, o) => ({
      bg: room('#efe0cf', '#c9a982') + `<rect x="20" y="22" width="120" height="66" rx="4" fill="#7a4a2a"/>
        ${[0, 1, 2, 3, 4, 5].map(k => `<g transform="translate(${34 + (k % 3) * 34} ${36 + Math.floor(k / 3) * 28})"><rect x="-8" y="-6" width="24" height="20" fill="#5a341c"/><g class="sway" style="animation-delay:-${k * .4}s"><circle cx="4" cy="2" r="3" fill="${C.gold}"/><path d="M4 5v8" stroke="${C.gold}" stroke-width="2"/></g></g>`).join('')}
        ${sign(200, 18, 130, 22, o.dest ? 'HOTEL ' + up(o.dest).slice(0, 10) : 'GRAND HOTEL', '#5a2e3a', C.gold, 11)}${plant(330, 160)}`,
      chars: [them('hotel', { y: 98 }), you(av, { arm: 'card' })],
      fg: counter(10, 140, 190, '#7a4a2a', '#9a6a40') + `<g transform="translate(160 130)"><g class="bell"><path d="M-10 0a10 10 0 0 1 20 0z" fill="${C.gold}"/><circle cy="-11" r="2" fill="${C.gold}"/></g><rect x="-13" y="0" width="26" height="3" fill="#8a6a2a"/></g>${suitcase(214, 140, C.green)}`,
      bubbles: B
    }),
    connect: av => ({
      bg: room('#e8eef2', '#c9d3dc') + `<rect x="14" y="16" width="160" height="80" rx="4" fill="#fff"/>
        ${[0, 1, 2, 3, 4, 5, 6, 7].map(k => `<rect x="${24 + (k % 4) * 38}" y="${24 + Math.floor(k / 4) * 36}" width="16" height="28" rx="3" fill="#2a2a2a"/><rect x="${26 + (k % 4) * 38}" y="${27 + Math.floor(k / 4) * 36}" width="12" height="20" rx="1" fill="${['#6fa8d6', '#e86a3a', '#2d7a52', '#f2c230'][k % 4]}" opacity=".8"/>`).join('')}
        <g transform="translate(270 44)"><path class="w3" d="M-24-4a34 34 0 0 1 48 0" fill="none" stroke="${C.navy}" stroke-width="5" stroke-linecap="round"/><path class="w2" d="M-15 5a21 21 0 0 1 30 0" fill="none" stroke="${C.navy}" stroke-width="5" stroke-linecap="round"/><circle class="w1" cx="0" cy="14" r="5" fill="${C.navy}"/></g>
        ${sign(232, 68, 76, 18, 'FREE WI-FI', '#e86a3a', '#fff', 9)}`,
      chars: [them('connect', { y: 100 }), you(av, { arm: 'phone', x: 296 })],
      fg: counter(14, 142, 180, '#2a2a2a', '#444') + `<rect x="120" y="128" width="40" height="10" rx="2" fill="#e86a3a"/><text x="140" y="136" text-anchor="middle" font-family="Rubik,sans-serif" font-size="7" font-weight="700" fill="#fff">eSIM</text>`,
      bubbles: B
    }),
    money: av => ({
      bg: room('#ece6da', '#cfc2a8') + `<rect x="14" y="14" width="190" height="130" rx="6" fill="#2b3a55"/>${sign(24, 20, 170, 18, 'CURRENCY EXCHANGE', '#2b3a55', C.gold, 10)}
        <rect x="24" y="44" width="80" height="54" rx="3" fill="#1d2330"/><g font-family="Rubik,monospace" font-size="9" font-weight="700" fill="#7cf29a"><text x="30" y="58">EUR</text><text x="30" y="74">USD</text><text x="30" y="90">GBP</text>
          <g class="rate"><text x="62" y="58">3.98</text></g><g class="rate" style="animation-delay:-1.2s"><text x="62" y="74">3.67</text></g><g class="rate" style="animation-delay:-2.4s"><text x="62" y="90">4.61</text></g></g>
        <rect x="112" y="44" width="84" height="96" fill="#cfe6f2" opacity=".55"/>
        <g transform="translate(250 30)"><rect width="76" height="120" rx="6" fill="#7f8a98"/><rect x="10" y="12" width="56" height="38" rx="3" fill="#1d2330"/><rect class="atm-screen" x="14" y="16" width="48" height="30" rx="2" fill="#5fd0ff"/><text x="38" y="35" text-anchor="middle" font-family="Rubik,sans-serif" font-size="9" font-weight="700" fill="#1d2330">ATM</text>
          <rect x="16" y="60" width="44" height="6" rx="2" fill="#333"/><g fill="#d6dbe2">${[0, 1, 2, 3, 4, 5].map(k => `<rect x="${18 + (k % 3) * 14}" y="${74 + Math.floor(k / 3) * 12}" width="10" height="8" rx="1.5"/>`).join('')}</g></g>`,
      chars: [them('money', { x: 154, y: 96, s: .95 }), you(av, { x: 300, y: 112, arm: 'card' })],
      fg: `<rect x="112" y="44" width="84" height="96" fill="none" stroke="#9aa4b0" stroke-width="3"/><rect x="100" y="140" width="110" height="70" rx="4" fill="#2b3a55"/><rect x="96" y="134" width="118" height="9" rx="3" fill="#3d5070"/>`,
      bubbles: { them: [20, 4], you: [52, 20] }
    }),
    directions: (av, o) => ({
      bg: `<rect width="360" height="210" fill="#cfe7f2"/>${building(0, 80, 130, '#d9c4a0', '#f6e9c8')}${building(250, 110, 120, '#c9a982', '#f6e9c8')}
        <rect y="160" width="360" height="50" fill="#bfb6a5"/><path d="M0 168h360" stroke="#a89e8b" stroke-width="2"/>
        <g class="bird" style="animation-delay:-3s"><path d="M120 30q5-5 10 0q5-5 10 0" fill="none" stroke="#333" stroke-width="2"/></g>
        <g transform="translate(184 40)"><rect x="-3" y="0" width="6" height="128" fill="#555"/><g class="sway-sign"><path d="M0 8h60l10 9-10 9H0z" fill="${C.green}"/><text x="30" y="21" text-anchor="middle" font-family="Rubik,sans-serif" font-size="9" font-weight="700" fill="#fff">MUSEUM</text></g>
          <g class="sway-sign" style="animation-delay:-1s"><path d="M0 34h-58l-10 9 10 9H0z" fill="${C.navy}"/><text x="-32" y="47" text-anchor="middle" font-family="Rubik,sans-serif" font-size="9" font-weight="700" fill="#fff">STATION</text></g>
          ${o.dest ? `<path d="M0 60h64l8 8-8 8H0z" fill="${C.red}"/><text x="34" y="71" text-anchor="middle" font-family="Rubik,sans-serif" font-size="8" font-weight="700" fill="#fff">${up(o.dest).slice(0, 11)}</text>` : ''}</g>`,
      chars: [them('directions', { x: 100, y: 104 }), you(av, { arm: 'map', x: 300, y: 104 })],
      fg: '',
      bubbles: { them: [2, 4], you: [44, 14] }
    }),
    restaurant: av => ({
      bg: room('#e9d6c0', '#8a5a3a', 150) + `<rect x="20" y="20" width="90" height="70" rx="4" fill="#fffbf3" stroke="#7a4a2a" stroke-width="4"/>
        <text x="65" y="40" text-anchor="middle" font-family="Suez One,serif" font-size="13" fill="${C.red}">MENU</text><path d="M34 52h62M34 62h50M34 72h56" stroke="#9aa4b0" stroke-width="2"/>
        <g transform="translate(250 10)"><path d="M0 0v20" stroke="#333" stroke-width="2"/><path d="M-16 34a16 14 0 0 1 32 0z" fill="${C.gold}"/><ellipse class="lamp" cx="0" cy="36" rx="22" ry="6" fill="#ffe9a8" opacity=".5"/></g>`,
      chars: [them('restaurant', { x: 90, y: 100 }), you(av, { x: 296, y: 108, arm: 'menu' })],
      fg: `<rect x="160" y="146" width="190" height="10" rx="3" fill="#fffbf3"/><rect x="170" y="156" width="8" height="54" fill="#7a4a2a"/><rect x="332" y="156" width="8" height="54" fill="#7a4a2a"/>
        <ellipse cx="226" cy="144" rx="22" ry="5" fill="#fff" stroke="#ddd"/><path d="M212 140q14-12 28 0" fill="#e8b04a"/><g class="steam"><path d="M220 130q-4-6 0-12q4-6 0-12M232 130q-4-6 0-12q4-6 0-12" fill="none" stroke="#bbb" stroke-width="2" stroke-linecap="round"/></g>
        <rect x="190" y="128" width="6" height="16" rx="2" fill="#fffbf3"/><ellipse class="flicker" cx="193" cy="124" rx="3" ry="5" fill="#f5b942"/>`,
      bubbles: B
    }),
    sightseeing: (av, o) => ({
      bg: `<rect width="360" height="210" fill="#d8ecf5"/><path d="M40 40h170l-85-26z" fill="#e3dccd"/><rect x="40" y="40" width="170" height="10" fill="#d6cfbf"/>
        ${[52, 88, 124, 160, 196].map(x => `<rect x="${x - 6}" y="52" width="12" height="100" fill="#efe8da"/>`).join('')}<rect x="30" y="150" width="190" height="12" fill="#d6cfbf"/>
        <text x="125" y="34" text-anchor="middle" font-family="Suez One,serif" font-size="11" fill="#6a5f4a">${o.dest ? 'MUSEUM · ' + up(o.dest).slice(0, 10) : 'MUSEUM'}</text>
        <g transform="translate(250 30)"><rect x="-2" width="4" height="60" fill="#555"/><g class="flag"><path d="M2 2h36l-6 9 6 9H2z" fill="${C.red}"/></g></g>
        <rect y="162" width="360" height="48" fill="#c9bfa8"/>`,
      chars: [them('sightseeing', { x: 96, y: 110, s: .95 }), you(av, { arm: 'camera', x: 296, y: 104 })],
      fg: counter(50, 150, 110, '#7a4a2a', '#9a6a40') + sign(66, 160, 78, 16, 'TICKETS', '#5a341c', C.gold, 9),
      bubbles: { them: [2, 10], you: [44, 12] }
    }),
    shopping: av => ({
      bg: `<rect width="360" height="210" fill="#f2e6d0"/><rect y="164" width="360" height="46" fill="#c9b08a"/>
        <path d="M10 30h220l-10 24H20z" fill="#fff"/>${[0, 1, 2, 3, 4, 5].map(k => `<path d="M${10 + k * 37} 30h18l-2 24h-18z" fill="${C.red}"/>`).join('')}
        <rect x="26" y="54" width="6" height="110" fill="#7a5230"/><rect x="208" y="54" width="6" height="110" fill="#7a5230"/>
        ${[0, 1, 2].map(k => `<g class="sway" style="animation-delay:-${k * .6}s"><path d="M${70 + k * 50} 54v14" stroke="#7a5230"/><rect x="${58 + k * 50}" y="68" width="24" height="28" rx="3" fill="${['#e8b04a', '#6b4a9a', '#2d7a52'][k]}"/><rect x="${64 + k * 50}" y="76" width="12" height="8" fill="#fffbf3"/></g>`).join('')}`,
      chars: [them('shopping', { x: 118, y: 108 }), you(av, { arm: 'bag', x: 300 })],
      fg: `<rect x="20" y="146" width="200" height="64" fill="#7a5230"/><rect x="16" y="140" width="208" height="9" rx="3" fill="#9a6a40"/>
        ${[0, 1, 2, 3, 4, 5, 6].map(k => `<circle cx="${40 + k * 26}" cy="${138 - (k % 2) * 4}" r="10" fill="${['#e8572a', '#f2c230', '#7ab648', '#c2463a'][k % 4]}"/>`).join('')}
        <g class="tag-swing"><rect x="150" y="150" width="40" height="18" rx="3" fill="#fffbf3"/><text x="170" y="163" text-anchor="middle" font-family="Rubik,sans-serif" font-size="10" font-weight="700" fill="${C.red}">€35</text></g>`,
      bubbles: B
    }),
    activities: (av, o) => ({
      bg: `<rect width="360" height="210" fill="#cfe7f2"/><circle class="sun" cx="310" cy="34" r="16" fill="#ffd56a"/>
        <path d="M0 150l70-80 40 40 50-60 80 100z" fill="#7a9a6a"/><path d="M110 110l50-60 40 50" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
        <rect x="150" y="70" width="12" height="80" fill="#8fd0f0"/><path class="waterfall" d="M152 70v80M156 70v80M160 70v80" stroke="#fff" stroke-width="1.6" stroke-dasharray="6 6"/>
        <path d="M0 150h360v60H0z" fill="#8ab06a"/>`,
      chars: [them('activities', { x: 96, y: 106 }), you(av, { acc: ['backpack'], x: 296, y: 104 })],
      fg: `<rect x="24" y="142" width="150" height="68" rx="4" fill="#e3c27a"/><rect x="20" y="136" width="158" height="9" rx="3" fill="#c9a050"/>
        ${[0, 1, 2].map(k => `<rect x="${40 + k * 44}" y="150" width="32" height="40" rx="2" fill="${['#2d7a52', '#6fa8d6', C.red][k]}" transform="rotate(${k * 4 - 4} ${56 + k * 44} 170)"/>`).join('')}
        ${sign(40, 194, 120, 14, o.dest ? 'TOURS · ' + up(o.dest).slice(0, 10) : 'DAY TOURS', '#2a2420', '#fff', 8)}`,
      bubbles: B
    }),
    carrental: av => ({
      bg: room('#e9eef3', '#cfd6de', 168) + `<rect x="196" y="20" width="150" height="100" rx="6" fill="${C.sky}"/><rect x="196" y="96" width="150" height="24" fill="#9aa4b0"/>
        <g transform="translate(220 70)"><path d="M0 34V22C0 16 4 12 10 10L28 2h44c8 0 12 4 16 10l6 10v12z" fill="${C.red}"/><path d="M32 6h34l10 14H26z" fill="#bfe0f0"/><circle cx="20" cy="36" r="8" fill="#2a2420"/><circle cx="76" cy="36" r="8" fill="#2a2420"/><rect class="headlights" x="88" y="20" width="8" height="6" rx="2" fill="#fff6c9"/></g>
        <rect x="196" y="20" width="150" height="100" rx="6" fill="none" stroke="${C.cream}" stroke-width="5"/>${sign(20, 18, 140, 22, 'CAR RENTAL', '#f2c230', '#2a2420', 11)}`,
      chars: [them('carrental', { y: 98 }), you(av, { arm: 'passport' })],
      fg: counter(20, 140, 170, '#2a2a2a', '#444') + `<g transform="translate(150 132)"><rect width="22" height="8" rx="2" fill="#fff"/><path d="M4 4h14" stroke="${C.red}" stroke-width="2"/></g>`,
      bubbles: B
    }),
    smalltalk: av => ({
      bg: room('#3b3048', '#5a4a3a', 160) + `<path d="M0 20q45 22 90 0t90 0 90 0 90 0" fill="none" stroke="#2a2030" stroke-width="2"/>
        ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => `<circle class="twinkle" style="animation-delay:-${k * .3}s" cx="${20 + k * 40}" cy="${20 + 10 * Math.sin(k * 1.6)}" r="4" fill="${['#ffd56a', '#ff8a6a', '#8ad0ff'][k % 3]}"/>`).join('')}
        <rect x="150" y="50" width="60" height="44" rx="3" fill="#6b5a7a"/><path d="M158 86l14-20 10 12 8-8 12 16z" fill="#8ab06a"/><circle cx="196" cy="62" r="5" fill="#ffd56a"/>`,
      chars: [them('smalltalk', { x: 90, y: 104 }), you(av, { x: 292, y: 104 })],
      fg: `<path d="M20 150h300c10 0 16 6 16 16v20H4v-20c0-10 6-16 16-16z" fill="#c2463a"/><rect x="4" y="176" width="332" height="20" rx="6" fill="#a83a30"/><rect x="0" y="140" width="20" height="56" rx="8" fill="#a83a30"/><rect x="320" y="140" width="20" height="56" rx="8" fill="#a83a30"/>
        <g transform="translate(176 126)"><rect width="34" height="26" rx="4" fill="#2d7a52"/><rect x="6" y="-8" width="22" height="10" rx="4" fill="none" stroke="#1f5a3a" stroke-width="3"/></g>`,
      bubbles: B
    }),
    departure: av => ({
      bg: room('#efe0cf', '#c9a982') + win('w-dp', 196, 20, 140, 90, `<g class="takeoff"><path d="M206 86l22-6 6-12 4 1-3 12 14 3-1 4-14-2-7 9-4-1 4-9-20 5z" fill="#fffbf3"/></g>`) + sign(20, 18, 140, 22, 'CHECK-OUT', '#5a2e3a', C.gold, 11),
      chars: [them('departure', { y: 98 }), you(av, { arm: 'card' })],
      fg: counter(10, 140, 190, '#7a4a2a', '#9a6a40') + `<rect x="130" y="122" width="40" height="16" rx="2" fill="#fff"/><path d="M134 128h30M134 133h22" stroke="#9aa4b0" stroke-width="1.5"/>${suitcase(214, 140, C.navy, 'bag')}${suitcase(248, 148, C.red)}`,
      bubbles: B
    }),
    emergency: av => ({
      bg: room('#eef3ef', '#cfdad2') + `<g transform="translate(70 40) scale(.62)"><g class="cross-glow"><path d="M-10-26h20v16h16v20h-16v16h-20v-16h-16v-20h16z" fill="${C.green}"/></g></g>
        <rect x="110" y="16" width="230" height="110" rx="4" fill="#fff"/>${[0, 1, 2].map(r => `<rect x="110" y="${50 + r * 36}" width="230" height="4" fill="#d6dbe2"/>`).join('')}
        ${Array.from({ length: 18 }, (_, k) => `<rect x="${120 + (k % 9) * 24}" y="${26 + Math.floor(k / 9) * 36 + (k % 2) * 4}" width="16" height="${20 - (k % 2) * 4}" rx="2" fill="${['#6fa8d6', '#e86a3a', '#2d7a52', '#f2c230', '#c2463a'][k % 5]}"/>`).join('')}
        ${sign(14, 8, 100, 18, 'PHARMACY', C.green, '#fff', 10)}`,
      chars: [them('emergency', { y: 88 }), you(av, { arm: 'head' })],
      fg: counter(10, 140, 190, '#e3ece6', '#cbd9cf') + `<rect x="150" y="124" width="16" height="16" rx="2" fill="#fff" stroke="#ccc"/><path d="M155 132h6M158 129v6" stroke="${C.red}" stroke-width="2"/>`,
      bubbles: B
    })
  };

  /* ---------- API ---------- */
  const state = {};
  function charSvg(spec, mood) {
    const [, params, wrap] = spec;
    const inner = person(Object.assign({}, params, { mood }));
    return wrap ? wrap(inner) : inner;
  }
  function scene(id, av, mood = {}, opts = {}) {
    const f = SCENES[id]; if (!f) return '';
    const sc = f(av, opts || {}); state[id] = { sc, av };
    return `<svg viewBox="0 0 360 210" style="direction:ltr" role="img" aria-label="${id}">${sc.bg}${sc.chars.map(c => `<g data-who="${c[0]}" class="enter-${c[0]}">${charSvg(c, mood[c[0]] || 'neutral')}</g>`).join('')}${sc.fg}</svg>`;
  }
  function setMood(svg, id, who, mood) {
    const st = state[id]; if (!svg || !st) return;
    const c = st.sc.chars.find(x => x[0] === who); const g = svg.querySelector(`[data-who="${who}"]`);
    if (c && g) g.innerHTML = charSvg(c, mood);
  }
  const bubblePos = id => (state[id] && state[id].sc.bubbles) || B;
  function head(kind, id, av, mood) {
    const p = kind === 'you' ? Object.assign({}, T(av)) : Object.assign({}, LOCALS[id] || LOCALS.airport);
    p.x = 0; p.y = 0; p.s = 1; p.mood = mood; p.arm = '';
    return `<svg viewBox="-30 -30 60 60" style="direction:ltr" aria-hidden="true">${person(p)}</svg>`;
  }

  window.ILLU = { has: id => !!SCENES[id], scene, setMood, bubblePos, head };
})();
