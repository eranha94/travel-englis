// איורי סצנה מונפשים בסגנון קומיקס (SVG + CSS).
// כל סצנה בנויה מרקע, דמויות (שמתעדכנות לפי מצב רוח בלי לצייר מחדש את כל הסצנה) וחזית.
(() => {
  const C = { skin: '#f1c7a1', ink: '#2a2420', navy: '#1f3563', gold: '#d8b46a', red: '#c2463a' };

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

  function person(p) {
    const skin = p.skin || C.skin, hc = p.hairColor || '#3b2a20', mood = p.mood || 'neutral', shirt = p.shirt || C.red;
    const hairBack = p.hair === 'long' ? `<path d="M-25 2C-29-30 29-30 25 2L27 30C19 34 15 22 17 6 11-8-11-8-17 6-15 22-19 34-27 30Z" fill="${hc}"/>` : '';
    const hairTop = {
      short: `<path d="M-23 0C-25-27 25-27 23 0 19-13-19-13-23 0Z" fill="${hc}"/>`,
      long: `<path d="M-23 2C-24-27 24-27 23 2 17-12 0-15-9-9-15-5-20-2-23 2Z" fill="${hc}"/>`,
      bun: `<circle cx="0" cy="-26" r="9" fill="${hc}"/><path d="M-23 0C-25-27 25-27 23 0 19-13-19-13-23 0Z" fill="${hc}"/>`
    }[p.hair || 'short'];
    const acc = p.acc || [];
    const extras = [
      acc.includes('scarf') ? `<path d="M-10 30 0 44 10 30Z" fill="${C.gold}"/>` : '',
      acc.includes('tag') ? `<rect x="12" y="44" width="14" height="8" rx="1.5" fill="#fff"/><rect x="14" y="47" width="10" height="2" fill="${C.navy}"/>` : '',
      acc.includes('strap') ? `<path d="M-24 36 20 70" stroke="#6b4a2a" stroke-width="6"/>` : ''
    ].join('');
    const onTop = [
      acc.includes('cap') ? `<path d="M-21-12C-20-30 20-30 21-12Z" fill="${C.navy}"/><rect x="-23" y="-14" width="46" height="6" rx="3" fill="${C.navy}"/><circle cx="0" cy="-20" r="3" fill="${C.gold}"/>` : '',
      acc.includes('headset') ? `<path d="M-24 0C-24-30 24-30 24 0" fill="none" stroke="#333" stroke-width="3"/><rect x="-28" y="-4" width="8" height="12" rx="3" fill="#333"/><path d="M-24 6Q-22 18-8 16" fill="none" stroke="#333" stroke-width="2"/>` : ''
    ].join('');
    const arm = p.arm === 'phone'
      ? `<path d="M-24 44C-34 30-30 12-22 6" stroke="${shirt}" stroke-width="12" stroke-linecap="round" fill="none"/><rect x="-30" y="-6" width="10" height="18" rx="2" fill="#222" transform="rotate(-12 -25 3)"/>`
      : p.arm === 'passport'
      ? `<g class="wave-arm"><path d="M-24 46C-36 40-40 30-38 24" stroke="${shirt}" stroke-width="12" stroke-linecap="round" fill="none"/><rect x="-48" y="12" width="14" height="18" rx="2" fill="${C.navy}"/><circle cx="-41" cy="20" r="3" fill="none" stroke="${C.gold}" stroke-width="1.3"/></g>`
      : '';
    const head = `<g class="hd">${hairBack}<circle r="23" fill="${skin}"/><circle cx="-23" cy="4" r="4" fill="${skin}"/><circle cx="23" cy="4" r="4" fill="${skin}"/>${hairTop}${onTop}<g transform="translate(0 2)">${face(mood)}</g></g>`;
    const body = `<path d="M-32 72C-32 40-20 30 0 30S32 40 32 72Z" fill="${shirt}"/><rect x="-6" y="18" width="12" height="14" fill="${skin}"/>${extras}${arm}`;
    return `<g transform="translate(${p.x} ${p.y}) scale(${p.s || 1})"><g class="mv mood-${mood}"><g class="pp" style="animation-delay:${p.delay || 0}s">${body}${head}</g></g></g>`;
  }

  const TRAVELER = {
    m: { hair: 'short', hairColor: '#3b2a20', shirt: '#c2463a' },
    f: { hair: 'long', hairColor: '#5a3524', shirt: '#2d7a52' }
  };
  const LOCALS = {
    packing: { hair: 'bun', hairColor: '#1f1a17', shirt: C.navy, skin: '#e0a882', acc: ['headset', 'tag'] },
    airport: { hair: 'short', hairColor: '#7a5230', shirt: C.navy, skin: '#f3d2b3', acc: ['cap', 'scarf', 'tag'] }
  };

  // כל סצנה: רקע, דמויות (בסדר ציור), חזית, ומיקום הבועות באחוזים מהאיור
  const SCENES = {
    packing: av => ({
      bg: `<rect width="360" height="210" fill="#efe3cc"/><rect y="160" width="360" height="50" fill="#d9c4a0"/>
        <clipPath id="win-pk"><rect x="200" y="22" width="120" height="78" rx="6"/></clipPath>
        <rect x="200" y="22" width="120" height="78" rx="6" fill="#bfe0f0"/>
        <g clip-path="url(#win-pk)"><circle class="sun" cx="300" cy="40" r="9" fill="#ffe9a8"/>
          <g class="cloud"><ellipse cx="230" cy="80" rx="16" ry="6" fill="#fff" opacity=".8"/><ellipse cx="240" cy="76" rx="10" ry="6" fill="#fff" opacity=".8"/></g>
          <path class="fly" d="M222 44l16-4 4-8 3 1-2 8 10 2-1 3-10-1-5 6-3-1 3-6-14 3z" fill="#fffbf3"/></g>
        <rect x="200" y="22" width="120" height="78" rx="6" fill="none" stroke="#fffbf3" stroke-width="6"/><path d="M260 22v78M200 61h120" stroke="#fffbf3" stroke-width="4"/>
        <g transform="translate(206 150)"><rect x="0" y="0" width="120" height="44" rx="6" fill="${C.red}"/>
          <g class="lid"><rect x="0" y="-20" width="120" height="24" rx="6" fill="#a83a30" transform="skewX(-20) translate(10 0)"/></g>
          <rect class="pop p1" x="12" y="6" width="34" height="14" rx="3" fill="#f2d16b"/><rect class="pop p2" x="52" y="4" width="28" height="16" rx="3" fill="#6fa8d6"/><rect class="pop p3" x="86" y="8" width="24" height="12" rx="3" fill="#fffbf3"/><rect x="50" y="36" width="20" height="6" rx="2" fill="#7a2e26"/></g>`,
      chars: [
        ['you', Object.assign({}, TRAVELER[av] || TRAVELER.m, { x: 120, y: 92, s: 1.15, arm: 'phone', delay: 0 })],
        ['them', Object.assign({}, LOCALS.packing, { x: 0, y: 2, s: .62, delay: .8 }), inner => `<g transform="translate(46 50)"><circle r="40" fill="#fffbf3" stroke="${C.navy}" stroke-width="3"/><clipPath id="cp-pk"><circle r="37"/></clipPath><g clip-path="url(#cp-pk)"><rect x="-40" y="-40" width="80" height="80" fill="#e6eef8"/>${inner}</g><text y="56" text-anchor="middle" font-family="Rubik,sans-serif" font-size="11" font-weight="700" fill="${C.navy}">GRAND HOTEL</text></g>`]
      ],
      fg: `<g class="ring"><path d="M84 62q10 6 6 16" fill="none" stroke="${C.navy}" stroke-width="2.5" stroke-linecap="round"/><path d="M92 54q16 10 8 30" fill="none" stroke="${C.navy}" stroke-width="2.5" stroke-linecap="round"/></g>`,
      bubbles: { them: [24, 4], you: [46, 6] }
    }),
    airport: av => ({
      bg: `<rect width="360" height="210" fill="#e9eef3"/><rect y="168" width="360" height="42" fill="#cfd6de"/>
        <rect x="18" y="16" width="150" height="58" rx="4" fill="#1d2330"/>
        <g font-family="Rubik,monospace" font-size="10" font-weight="700" fill="#f5b942"><text x="28" y="34">LONDON</text><text x="96" y="34">10:00</text><text class="blinkt" x="138" y="34">B12</text>
          <text x="28" y="50">ROME</text><text x="96" y="50">10:45</text><text x="138" y="50">C3</text><text x="28" y="66">PARIS</text><text x="96" y="66">11:20</text><text x="138" y="66">A7</text></g>
        <rect class="scan" x="18" y="16" width="150" height="3" fill="#f5b942" opacity=".25"/>
        <rect x="190" y="22" width="80" height="20" rx="4" fill="${C.navy}"/><text x="230" y="36" text-anchor="middle" font-family="Rubik,sans-serif" font-size="11" font-weight="700" fill="${C.gold}">CHECK-IN</text>
        <g class="walker"><circle cx="0" cy="150" r="6" fill="#9aa4b0"/><rect x="-6" y="156" width="12" height="16" rx="5" fill="#9aa4b0"/><rect x="8" y="160" width="8" height="12" rx="2" fill="#b3bcc6"/></g>`,
      chars: [
        ['them', Object.assign({}, LOCALS.airport, { x: 96, y: 112, s: 1.05, delay: .6 })],
        ['you', Object.assign({}, TRAVELER[av] || TRAVELER.m, { x: 292, y: 100, s: 1.15, arm: 'passport', acc: ['strap'], delay: 0 })]
      ],
      fg: `<rect x="20" y="138" width="170" height="44" rx="4" fill="${C.navy}"/><rect x="20" y="134" width="170" height="8" rx="3" fill="#2f4b80"/>
        <circle cx="60" cy="160" r="9" fill="none" stroke="${C.gold}" stroke-width="2"/><path d="M55 160h10M60 155l3 5-3 5" stroke="${C.gold}" stroke-width="1.6" fill="none"/>
        <rect x="194" y="160" width="46" height="10" rx="2" fill="#9aa4b0"/>
        <g class="bag"><rect x="198" y="118" width="38" height="44" rx="5" fill="#c2463a"/><rect x="210" y="110" width="14" height="10" rx="3" fill="none" stroke="#7a2e26" stroke-width="3"/><rect x="206" y="128" width="22" height="5" rx="2" fill="#f2d16b"/></g>
        <rect x="202" y="172" width="30" height="8" rx="2" fill="#1d2330"/><text class="kg" x="217" y="179" text-anchor="middle" font-family="Rubik,monospace" font-size="7" fill="#7cf29a">23.0kg</text>`,
      bubbles: { them: [4, 6], you: [44, 18] }
    })
  };

  const state = {};
  function charSvg(spec, mood) {
    const [, params, wrap] = spec;
    const inner = person(Object.assign({}, params, { mood }));
    return wrap ? wrap(inner) : inner;
  }
  function scene(id, av, mood = {}) {
    const f = SCENES[id]; if (!f) return '';
    const sc = f(av); state[id] = { sc, av };
    return `<svg viewBox="0 0 360 210" style="direction:ltr" role="img" aria-label="${id}">${sc.bg}${sc.chars.map(c => `<g data-who="${c[0]}">${charSvg(c, mood[c[0]] || 'neutral')}</g>`).join('')}${sc.fg}</svg>`;
  }
  // מעדכן רק את הדמות, כך שההנפשות של הרקע ממשיכות בלי קפיצה
  function setMood(svg, id, who, mood) {
    const st = state[id]; if (!svg || !st) return;
    const c = st.sc.chars.find(x => x[0] === who); const g = svg.querySelector(`[data-who="${who}"]`);
    if (c && g) g.innerHTML = charSvg(c, mood);
  }
  const bubblePos = id => (state[id] && state[id].sc.bubbles) || { them: [4, 4], you: [55, 4] };

  function head(kind, id, av, mood) {
    const p = kind === 'you' ? Object.assign({}, TRAVELER[av] || TRAVELER.m) : Object.assign({}, LOCALS[id]);
    p.x = 0; p.y = 0; p.s = 1; p.mood = mood;
    return `<svg viewBox="-30 -30 60 60" style="direction:ltr" aria-hidden="true">${person(p)}</svg>`;
  }

  window.ILLU = { has: id => !!SCENES[id], scene, setMood, bubblePos, head };
})();
