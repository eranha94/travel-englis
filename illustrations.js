// איורי סצנה ודמויות בסגנון קומיקס (SVG). נכון לעכשיו: אב-טיפוס לשתי תחנות.
// דמות נבנית מאותם חלקים: ראש, שיער, פנים לפי מצב רוח, גוף ואביזרים.
(() => {
  const C = { skin: '#f1c7a1', skin2: '#c98f68', ink: '#2a2420', navy: '#1f3563', gold: '#d8b46a', red: '#c2463a', paper: '#fffbf3' };

  // mood: neutral | happy | talk | confused
  function face(mood) {
    const eyes = mood === 'happy'
      ? `<path d="M-11 1q3-4 6 0M5 1q3-4 6 0" fill="none" stroke="${C.ink}" stroke-width="2.2" stroke-linecap="round"/>`
      : `<circle cx="-8" cy="2" r="2.6" fill="${C.ink}"/><circle cx="8" cy="2" r="2.6" fill="${C.ink}"/>`;
    const brows = mood === 'confused'
      ? `<path d="M-12 -7l7 2M5 -9l7-1" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/>`
      : `<path d="M-12 -6q4-2 7 0M5 -6q4-2 7 0" fill="none" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/>`;
    const mouth = {
      happy: `<path d="M-8 10q8 9 16 0" fill="#fff" stroke="${C.ink}" stroke-width="2" stroke-linejoin="round"/>`,
      talk: `<ellipse cx="0" cy="12" rx="5" ry="4" fill="#7a2e26"/>`,
      confused: `<path d="M-6 13q3-3 6 0t6 0" fill="none" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/>`,
      neutral: `<path d="M-6 12q6 3 12 0" fill="none" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/>`
    }[mood] || '';
    const blush = mood === 'happy' ? `<circle cx="-13" cy="8" r="3.5" fill="#e8907a" opacity=".45"/><circle cx="13" cy="8" r="3.5" fill="#e8907a" opacity=".45"/>` : '';
    const q = mood === 'confused' ? `<text x="24" y="-18" font-family="Suez One,serif" font-size="20" fill="${C.red}">?</text>` : '';
    return eyes + brows + mouth + blush + q;
  }

  // p: {x,y,s,skin,hair,hairColor,shirt,mood,acc:[...],arm}
  function person(p) {
    const skin = p.skin || C.skin, hc = p.hairColor || '#3b2a20';
    const hairBack = p.hair === 'long' ? `<path d="M-25 2C-29-30 29-30 25 2L27 30C19 34 15 22 17 6 11-8-11-8-17 6-15 22-19 34-27 30Z" fill="${hc}"/>` : '';
    const hairTop = {
      short: `<path d="M-23 0C-25-27 25-27 23 0 19-13-19-13-23 0Z" fill="${hc}"/>`,
      long: `<path d="M-23 2C-24-27 24-27 23 2 17-12 0-15-9-9-15-5-20-2-23 2Z" fill="${hc}"/>`,
      bun: `<circle cx="0" cy="-26" r="9" fill="${hc}"/><path d="M-23 0C-25-27 25-27 23 0 19-13-19-13-23 0Z" fill="${hc}"/>`,
      bald: `<path d="M-23 -2C-22-8-18-10-16-10" fill="none" stroke="${hc}" stroke-width="5" stroke-linecap="round"/><path d="M23 -2C22-8 18-10 16-10" fill="none" stroke="${hc}" stroke-width="5" stroke-linecap="round"/>`
    }[p.hair || 'short'];
    const acc = p.acc || [];
    const body = `<path d="M-32 72C-32 40-20 30 0 30S32 40 32 72Z" fill="${p.shirt || C.red}"/><rect x="-6" y="18" width="12" height="14" fill="${skin}"/>`;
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
      ? `<path d="M-24 44C-34 30-30 12-22 6" stroke="${p.shirt || C.red}" stroke-width="12" stroke-linecap="round" fill="none"/><rect x="-30" y="-6" width="10" height="18" rx="2" fill="#222" transform="rotate(-12 -25 3)"/>`
      : p.arm === 'passport'
      ? `<path d="M-24 46C-36 40-40 30-38 24" stroke="${p.shirt || C.red}" stroke-width="12" stroke-linecap="round" fill="none"/><rect x="-48" y="12" width="14" height="18" rx="2" fill="${C.navy}"/><circle cx="-41" cy="20" r="3" fill="none" stroke="${C.gold}" stroke-width="1.3"/>`
      : '';
    return `<g transform="translate(${p.x} ${p.y}) scale(${p.s || 1})${p.flip ? ' scale(-1 1)' : ''}">${hairBack}${body}${extras}${arm}<circle r="23" fill="${skin}"/><circle cx="-23" cy="4" r="4" fill="${skin}"/><circle cx="23" cy="4" r="4" fill="${skin}"/>${hairTop}${onTop}<g transform="translate(0 2)">${face(p.mood || 'neutral')}</g></g>`;
  }

  const TRAVELER = {
    m: { hair: 'short', hairColor: '#3b2a20', shirt: '#c2463a', skin: C.skin },
    f: { hair: 'long', hairColor: '#5a3524', shirt: '#2d7a52', skin: C.skin }
  };
  const traveler = (av, extra) => person(Object.assign({}, TRAVELER[av] || TRAVELER.m, extra));

  const LOCALS = {
    packing: { hair: 'bun', hairColor: '#1f1a17', shirt: C.navy, skin: '#e0a882', acc: ['headset', 'tag'] },
    airport: { hair: 'short', hairColor: '#7a5230', shirt: C.navy, skin: '#f3d2b3', acc: ['cap', 'scarf', 'tag'] }
  };
  const local = (id, extra) => person(Object.assign({}, LOCALS[id], extra));

  const SCENES = {
    packing(av, mood) {
      return `<svg viewBox="0 0 360 210" style="direction:ltr" role="img" aria-label="בבית לפני הטיסה: מתקשרים למלון ואורזים מזוודה">
        <rect width="360" height="210" fill="#efe3cc"/>
        <rect y="160" width="360" height="50" fill="#d9c4a0"/>
        <rect x="200" y="22" width="120" height="78" rx="6" fill="#bfe0f0" stroke="#fffbf3" stroke-width="6"/>
        <path d="M260 22v78M200 61h120" stroke="#fffbf3" stroke-width="4"/>
        <path d="M222 44l16-4 4-8 3 1-2 8 10 2-1 3-10-1-5 6-3-1 3-6-14 3z" fill="#fffbf3" opacity=".9"/>
        <circle cx="300" cy="40" r="9" fill="#ffe9a8"/>
        <g transform="translate(206 150)"><rect x="0" y="0" width="120" height="44" rx="6" fill="${C.red}"/><rect x="0" y="-20" width="120" height="24" rx="6" fill="#a83a30" transform="skewX(-20) translate(10 0)"/>
          <rect x="12" y="6" width="34" height="14" rx="3" fill="#f2d16b"/><rect x="52" y="4" width="28" height="16" rx="3" fill="#6fa8d6"/><rect x="86" y="8" width="24" height="12" rx="3" fill="#fffbf3"/><rect x="50" y="36" width="20" height="6" rx="2" fill="#7a2e26"/></g>
        ${traveler(av, { x: 120, y: 92, s: 1.15, mood: mood.you || 'neutral', arm: 'phone' })}
        <g transform="translate(46 50)"><circle r="40" fill="#fffbf3" stroke="${C.navy}" stroke-width="3"/>
          <clipPath id="cp-pk"><circle r="37"/></clipPath><g clip-path="url(#cp-pk)"><rect x="-40" y="-40" width="80" height="80" fill="#e6eef8"/>${local('packing', { x: 0, y: 2, s: .62, mood: mood.them || 'neutral' })}</g>
          <text y="56" text-anchor="middle" font-family="Rubik,sans-serif" font-size="11" font-weight="700" fill="${C.navy}">GRAND HOTEL</text></g>
        <path d="M84 62q10 6 6 16M92 54q16 10 8 30" fill="none" stroke="${C.navy}" stroke-width="2.5" stroke-linecap="round" opacity=".55"/>
      </svg>`;
    },
    airport(av, mood) {
      return `<svg viewBox="0 0 360 210" style="direction:ltr" role="img" aria-label="דלפק צ׳ק-אין בשדה התעופה">
        <rect width="360" height="210" fill="#e9eef3"/>
        <rect y="168" width="360" height="42" fill="#cfd6de"/>
        <rect x="18" y="16" width="150" height="58" rx="4" fill="#1d2330"/>
        <g font-family="Rubik,monospace" font-size="10" font-weight="700" fill="#f5b942"><text x="28" y="34">LONDON</text><text x="96" y="34">10:00</text><text x="138" y="34">B12</text>
          <text x="28" y="50">ROME</text><text x="96" y="50">10:45</text><text x="138" y="50">C3</text><text x="28" y="66">PARIS</text><text x="96" y="66">11:20</text><text x="138" y="66">A7</text></g>
        <rect x="190" y="22" width="80" height="20" rx="4" fill="${C.navy}"/><text x="230" y="36" text-anchor="middle" font-family="Rubik,sans-serif" font-size="11" font-weight="700" fill="${C.gold}">CHECK-IN</text>
        ${local('airport', { x: 96, y: 112, s: 1.05, mood: mood.them || 'neutral' })}
        <rect x="20" y="138" width="170" height="44" rx="4" fill="${C.navy}"/><rect x="20" y="134" width="170" height="8" rx="3" fill="#2f4b80"/>
        <circle cx="60" cy="160" r="9" fill="none" stroke="${C.gold}" stroke-width="2"/><path d="M55 160h10M60 155l3 5-3 5" stroke="${C.gold}" stroke-width="1.6" fill="none"/>
        <rect x="194" y="160" width="46" height="10" rx="2" fill="#9aa4b0"/><rect x="198" y="118" width="38" height="44" rx="5" fill="#c2463a"/><rect x="210" y="110" width="14" height="10" rx="3" fill="none" stroke="#7a2e26" stroke-width="3"/>
        <rect x="206" y="128" width="22" height="5" rx="2" fill="#f2d16b"/>
        ${traveler(av, { x: 292, y: 100, s: 1.15, mood: mood.you || 'neutral', arm: 'passport', acc: ['strap'] })}
      </svg>`;
    }
  };

  // ראש בלבד לבועות הדיאלוג
  function head(kind, id, av, mood) {
    const p = kind === 'you' ? Object.assign({}, TRAVELER[av] || TRAVELER.m) : Object.assign({}, LOCALS[id]);
    p.x = 0; p.y = 0; p.s = 1; p.mood = mood;
    return `<svg viewBox="-30 -30 60 60" style="direction:ltr" aria-hidden="true">${person(p)}</svg>`;
  }

  window.ILLU = { has: id => !!SCENES[id], scene: (id, av, mood = {}) => SCENES[id] ? SCENES[id](av, mood) : '', head };
})();
