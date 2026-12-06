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
          <g class="lid" data-prop="key"><rect x="0" y="-20" width="120" height="24" rx="6" fill="#a83a30" transform="skewX(-20) translate(10 0)"/></g>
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
        <g class="bag" data-prop="roll"><rect x="198" y="118" width="38" height="44" rx="5" fill="#c2463a"/><rect x="210" y="110" width="14" height="10" rx="3" fill="none" stroke="#7a2e26" stroke-width="3"/><rect x="206" y="128" width="22" height="5" rx="2" fill="#f2d16b"/></g>
        <rect x="202" y="172" width="30" height="8" rx="2" fill="#1d2330"/><text class="kg" x="217" y="179" text-anchor="middle" font-family="Rubik,monospace" font-size="7" fill="#7cf29a">23.0kg</text>`,
      bubbles: { them: [4, 6], you: [44, 18] }
    })
  };

  // Each station has its own illustrated set and a physical prop.
  // Same characters, ink, paper and palette as the original two panels.
  const palette = { paper:'#efe3cc', sky:'#d8e8eb', floor:'#cbb99b', ink:C.ink, navy:C.navy, gold:C.gold, red:C.red, green:'#477b62' };
  const rect = (x,y,w,h,fill,rx=0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
  const line = (d,stroke=palette.ink,w=2) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const label = (x,y,t,fill=palette.navy,size=10) => `<text x="${x}" y="${y}" font-family="Rubik,Arial,sans-serif" font-size="${size}" font-weight="700" fill="${fill}" text-anchor="middle">${String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;')}</text>`;
  const sign = (x,y,w,t) => rect(x,y,w,22,C.navy,3)+label(x+w/2,y+15,t,C.gold,10);
  const panel = (color=palette.paper,floor=palette.floor) => rect(0,0,360,210,color)+rect(0,167,360,43,floor)+line('M0 167H360', '#a99c87',1);
  const windowView = (x,y,w,h) => `<g>${rect(x,y,w,h,'#bbdce7',8)}<g transform="translate(${x+2} ${y+2}) scale(${(w-4)/100} ${(h-4)/70})"><circle cx="79" cy="18" r="10" fill="#f7dc8f"/><path d="M0 56 22 36 43 48 70 23 100 49V70H0Z" fill="#94afae"/></g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="none" stroke="#fffbf3" stroke-width="5"/></g>`;
  const table = (x=24,y=151,w=160,color='#b38c62') => rect(x,y,w,10,color,3)+rect(x+10,y+10,8,35,'#72563a',2)+rect(x+w-18,y+10,8,35,'#72563a',2);
  const desk = (x=20,y=139,w=174,color=C.navy) => rect(x,y,w,45,color,4)+rect(x-3,y-5,w+6,9,'#d2b78b',2);
  const prop = (kind,html) => `<g data-prop="${kind}">${html}</g>`;
  const suitcase = (x,y,fill=C.red) => `<g transform="translate(${x} ${y})">${line('M10 9V2h17v7',C.ink,3)}${rect(0,9,37,43,fill,6)}${rect(7,14,3,31,'#fff8dc',1)}${rect(27,14,3,31,'#fff8dc',1)}<circle cx="7" cy="54" r="3" fill="${C.ink}"/><circle cx="30" cy="54" r="3" fill="${C.ink}"/></g>`;
  const mapSheet = (x,y) => `<g transform="translate(${x} ${y})"><path d="M0 5 18 0 36 6 55 1v35l-19 6-18-6-18 5Z" fill="#fff9e7" stroke="${C.ink}" stroke-width="1.6"/>${line('M18 0v36m18-30v36','#a7b5a1',1)}${line('M5 27q11-14 18-9t25-10',C.red,2)}<circle cx="48" cy="8" r="4" fill="${C.red}"/></g>`;
  const book = (x,y) => rect(x,y,43,29,C.navy,3)+rect(x+5,y+4,33,21,'#f7e9c7',1)+line(`M${x+21} ${y+4}v21`,C.navy,1);
  const cup = (x,y) => `<g transform="translate(${x} ${y})"><ellipse cx="13" cy="25" rx="18" ry="4" fill="#d9c6a5"/><path d="M2 5h22v15q-11 9-22 0Z" fill="#fff9ed" stroke="${C.ink}" stroke-width="1.5"/><path d="M24 8q12 0 7 9l-7 2" fill="none" stroke="${C.ink}" stroke-width="2"/><ellipse cx="13" cy="5" rx="11" ry="3" fill="#854e33"/></g>`;
  function counterScene(id,av,bg,fg,local={},positions={}) {
    const spec={hair:'short',hairColor:'#514235',shirt:palette.navy,skin:'#e4ad85',acc:['tag'],...local};
    return {bg,fg,chars:[
      ['them',{...spec,x:positions.themX||96,y:positions.themY||109,s:1.02,delay:.5}],
      ['you',{...(TRAVELER[av]||TRAVELER.m),x:positions.youX||280,y:positions.youY||113,s:1.06,acc:['strap']}]
    ], bubbles:{them:[4,5],you:[51,5]}};
  }
  const STAGES = {
    'passport-control': av => counterScene('passport-control',av,
      panel('#e1e5e1','#bbc8c7')+rect(18,13,164,29,C.navy,3)+label(100,32,'PASSPORT CONTROL',C.gold,11)+rect(13,55,157,111,'#a7b6b6',3)+rect(21,64,132,74,'#d9e1de',3)+line('M87 64v74','#b3c1c1',2)+rect(204,19,130,46,'#e7dfc2',4)+label(269,36,'ARRIVALS',C.navy,11)+label(269,51,'ALL PASSPORTS',C.navy,8),
      desk(16,145,186,'#61767c')+prop('key',rect(136,126,39,28,C.navy,3)+line('M154 133v14m-6-7h12',C.gold,1.5)+rect(136,152,39,2,C.gold,1))+rect(35,126,48,16,'#2c3e4c',2)+rect(207,152,5,35,'#6b7f82')+line('M212 154h42','#b84b40',5),
      {hair:'short',shirt:'#304b66',acc:['cap','tag']},{themX:98,themY:105,youY:112}),
    'boarding-gate': av => counterScene('boarding-gate',av,
      panel('#dbe7e9','#c1c9c7')+windowView(181,15,163,91)+rect(14,15,143,37,C.navy,3)+label(86,28,'BOARDING',C.gold,9)+`<text data-mission-gate="true" x="85" y="44" text-anchor="middle" font-family="Rubik,Arial,sans-serif" font-size="15" font-weight="700" fill="#fff3d7">GATE</text>`+rect(13,64,128,56,'#aabfc2',4)+rect(25,75,104,36,'#f1e8d4',2)+label(77,98,'NOW BOARDING',C.navy,9),
      desk(18,146,165,'#4b647a')+rect(37,123,48,21,'#263647',3)+prop('ticket',rect(127,131,54,24,'#f8e7bd',3)+line('M135 137h30m-30 6h19','#8d795b',1)+rect(167,136,7,14,C.red,1))+suitcase(310,148,'#ba5147'),
      {hair:'bun',shirt:C.navy,acc:['tag','scarf']},{themX:95,youY:118}),
    security: av => counterScene('security',av,
      panel('#e3e8e9')+sign(10,14,121,'SECURITY')+rect(177,35,64,132,C.navy,4)+rect(187,47,44,120,'#c9d6d7',3)+rect(181,40,8,120,'#718a9b',2)+prop('scan',rect(192,55,34,3,'#e9a65a',1))+rect(12,111,115,37,'#8d9ba4',3)+rect(22,117,44,18,'#2b3b4c',2),
      desk(15,148,140,'#617985')+rect(160,158,92,9,'#3e5261',2)+prop('slide',rect(164,145,56,13,'#f5dfaf',3)+rect(170,141,41,10,'#b47c4d',2)),
      {acc:['cap','tag'],shirt:'#4c6474'}),
    plane: av => counterScene('plane',av,
      panel('#d9e4e8','#b9c5cf')+windowView(20,20,69,72)+windowView(110,20,69,72)+windowView(200,20,69,72)+rect(0,0,360,12,'#f4ead9')+sign(282,24,62,'12A'),
      rect(245,151,96,46,'#8a9cbb',6)+rect(248,151,10,44,C.navy,4)+rect(26,157,115,33,'#8a9aa5',3)+rect(26,155,115,7,'#596f83',2)+prop('drift',rect(43,140,25,16,'#fdf8e4',3)+rect(82,136,23,19,'#d8b46a',3))+line('M43 190v8m81-8v8',C.ink,3),
      {hair:'bun',shirt:C.navy,acc:['scarf','tag']},{themY:104,youY:118}),
    arrival: av => counterScene('arrival',av,
      panel('#dbe7e7')+sign(14,15,136,'BAGGAGE CLAIM')+rect(176,17,164,66,'#beced0',3)+label(258,41,'BELT 04',C.navy,15)+label(258,59,'ARRIVALS',C.navy),
      desk(14,151,139,'#486577')+`<ellipse cx="251" cy="180" rx="100" ry="20" fill="#76828c"/><ellipse cx="251" cy="178" rx="87" ry="12" fill="#a3a9ae"/>`+prop('roll',suitcase(218,126,'#b8473e'))+suitcase(302,144,'#587c91'),
      {shirt:'#4b687a',hair:'long'}),
    transport: av => counterScene('transport',av,
      panel('#d7e7e6','#b5b7aa')+rect(0,91,360,76,'#a6b29c')+rect(0,158,360,52,'#68747b')+line('M0 185h50m20 0h50m20 0h50m20 0h50m20 0h50','#f6e4b5',3)+rect(10,35,65,56,'#d4b78c')+rect(78,18,60,73,'#c6c8b4')+sign(234,24,90,'TAXIS')+rect(275,46,6,99,C.navy,2),
      prop('roll',`<g><path d="M15 169v-24l20-25h91l27 25h20v24Z" fill="#d8b46a" stroke="${C.ink}" stroke-width="2"/><path d="M39 126h80l18 19H27Z" fill="#b5dce4" stroke="${C.ink}" stroke-width="2"/>${rect(69,111,38,11,C.navy,3)}${label(88,119,'TAXI','#f6e6c3',7)}<circle cx="44" cy="170" r="12" fill="${C.ink}"/><circle cx="142" cy="170" r="12" fill="${C.ink}"/></g>`),
      {shirt:'#57796b',acc:[]},{themX:116,themY:95,youY:117}),
    hotel: av => counterScene('hotel',av,
      panel('#e3cfac','#bfa080')+rect(12,15,154,62,'#b79a75',4)+sign(24,22,130,'GRAND HOTEL')+line('M23 63H155','#efe3cc',1)+rect(194,12,126,87,'#eddfc6',4)+rect(205,22,104,67,'#b0c5bc',3)+line('M205 72l24-21 21 13 27-32 32 35','#7d9a8d',5),
      desk(24,144,178,'#694f42')+prop('key',rect(124,132,41,24,'#f3ddb0',3)+label(144,147,'204',C.navy,10)+line('M126 137l-7-7-8 8 8 8 7-7','#d3a24d',3))+`<path d="M44 141q0-11 11-11t11 11Z" fill="${C.gold}"/><circle cx="55" cy="128" r="2" fill="${C.ink}"/>`,
      {hair:'bun',shirt:'#765343',acc:['tag','scarf']}),
    connect: av => counterScene('connect',av,
      panel('#d9e5dc')+sign(16,18,132,'SIM & WI-FI')+rect(186,14,141,85,'#f4eddb',3)+line('M215 52q40-35 80 0m-65 12q25-24 50 0m-34 11q9-9 18 0',C.navy,4)+`<circle cx="255" cy="83" r="4" fill="${C.navy}"/>`,
      desk(17,149,174,'#55796c')+prop('lift',rect(133,117,29,41,C.navy,4)+rect(137,123,21,29,'#a5d4c6',2)+rect(143,130,9,12,C.gold,2))+rect(178,147,25,15,'#f8e6ad',2),
      {shirt:'#32776e',hair:'short'}),
    money: av => counterScene('money',av,
      panel('#dce2ce')+sign(17,15,154,'CURRENCY EXCHANGE')+rect(190,19,150,76,'#1f3563',4)+label(265,39,'EXCHANGE',C.gold,11)+label(240,59,'EUR','#e8ecd5',10)+label(294,59,'USD','#e8ecd5',10)+line('M205 70H325','#d8b46a',1),
      desk(18,146,182,'#526c55')+prop('cash',`<g transform="rotate(-8 150 145)">${rect(122,134,53,24,'#bfd0a5',3)}${rect(128,138,41,16,'#8aaf84',2)}${label(149,150,'€',C.navy,13)}</g>`)+rect(32,127,49,17,C.navy,3),
      {hair:'long',shirt:'#476a58'}),
    directions: av => counterScene('directions',av,
      panel('#d9e7df','#caba9a')+rect(0,81,360,86,'#cbbf9f')+rect(12,25,68,106,'#e6d3ae',3)+rect(23,42,45,32,'#aabebf',2)+rect(85,43,73,91,'#b99273',2)+rect(97,55,14,25,'#e8e1cc',1)+rect(130,55,14,25,'#e8e1cc',1)+rect(191,36,7,115,C.navy,2)+sign(177,23,100,'MUSEUM →')+sign(159,51,94,'← METRO'),
      prop('unfold',mapSheet(165,143))+rect(6,187,348,2,'#b09b79'),{hair:'long',shirt:'#aa7750',acc:[]}),
    restaurant: av => counterScene('restaurant',av,
      panel('#efd9bf','#c4a88c')+rect(20,19,120,69,'#fbf0d8',3)+label(80,40,'CAFÉ',C.navy,17)+line('M35 54h90M45 66h70','#ac8b63',2)+windowView(195,16,137,71)+rect(0,0,360,9,'#a94a3e'),
      table(22,155,299,'#b18562')+prop('serve',cup(175,127))+rect(113,142,42,11,'#fff9e5',5)+rect(229,132,41,22,C.navy,3)+label(249,147,'MENU',C.gold,8),
      {hair:'bun',shirt:'#65534b',acc:['tag']}),
    sightseeing: av => counterScene('sightseeing',av,
      panel('#dde4d4')+`<path d="M10 54 90 12 170 54Z" fill="#b59160" stroke="#8d7759"/>`+rect(20,54,140,7,'#e4d0a4')+[32,66,100,134].map(x=>rect(x,61,12,77,'#f0dfbd',2)).join('')+rect(17,138,146,7,'#b49c77')+sign(195,20,142,'MUSEUM TICKETS'),
      desk(15,147,177,'#6b7967')+prop('ticket',rect(124,133,57,23,'#f6e6c4',3)+line('M165 136v16','#8a7057',1)+label(146,147,'ADMIT',C.navy,8))+rect(207,163,24,17,'#293948',4)+`<circle cx="219" cy="172" r="5" fill="#b0c4ce"/>`,
      {shirt:'#647b69',hair:'short'}),
    shopping: av => counterScene('shopping',av,
      panel('#ecddba','#bc9d78')+rect(0,0,360,13,'#bc6750')+[0,60,120,180,240,300].map((x,i)=>rect(x,13,60,22,i%2?'#f8edca':'#c45b45',3)).join('')+sign(194,54,113,'MARKET')+rect(12,79,83,58,'#a38c62',4)+rect(21,87,65,42,'#b8a374',2)+label(54,109,'LOCAL','#fff0ca',10),
      table(22,154,180)+prop('sway',`<g><path d="M130 128h42l6 39h-54Z" fill="#d6a76b" stroke="${C.ink}" stroke-width="1.4"/>${line('M140 130v-9q11-13 23 0v9',C.ink,2)}</g>`)+rect(38,134,50,18,'#b87d63',4)+rect(42,122,45,11,'#6c8e79',3),
      {hair:'long',shirt:'#967147',acc:[]}),
    activities: av => counterScene('activities',av,
      panel('#d8e5d9','#afbd9e')+`<circle cx="297" cy="36" r="18" fill="#eed29a"/><path d="M0 127 80 30 139 107 213 42 360 143V167H0Z" fill="#8ca899"/><path d="M60 54 80 30l28 36-28-9Z" fill="#f5ebd6"/><path d="M135 210q90-53 82-97" stroke="#efdbb9" stroke-width="24" fill="none"/>`+sign(11,15,117,'DAY TOURS'),
      prop('unfold',mapSheet(162,141))+rect(30,165,42,24,'#9d7853',4)+line('M40 165v-12h20v12','#72563a',3),
      {hair:'short',shirt:'#547d5d',acc:['cap','tag']}),
    carrental: av => counterScene('carrental',av,
      panel('#dfded2','#b6b5ad')+sign(12,15,132,'CAR RENTAL')+rect(199,19,145,89,'#a8c5c9',4)+`<path d="M207 89v-17l22-23h66l28 23h15v17Z" fill="#758998" stroke="${C.ink}" stroke-width="2"/><circle cx="232" cy="91" r="9" fill="${C.ink}"/><circle cx="313" cy="91" r="9" fill="${C.ink}"/>`,
      desk(19,146,184,'#526579')+prop('key',`<g><circle cx="148" cy="139" r="9" fill="none" stroke="#d8b46a" stroke-width="3"/>${rect(153,132,26,14,C.navy,5)}${line('M142 145l-16 12h-7v-5l17-13','#a88650',4)}</g>`),
      {shirt:'#40566b',hair:'short'}),
    smalltalk: av => counterScene('smalltalk',av,
      panel('#e8dfc8','#c3a987')+windowView(18,17,132,77)+rect(203,17,121,76,'#b1a086',4)+sign(213,28,102,'HOSTEL')+rect(222,59,84,23,'#f2ead6',2)+label(264,74,'WELCOME',C.navy,10),
      table(36,155,288,'#a47e59')+prop('serve',cup(168,132))+book(214,131),
      {hair:'long',shirt:'#806b9a',acc:[]}),
    departure: av => counterScene('departure',av,
      panel('#dfd7c3','#bfaa8e')+sign(14,15,143,'CHECK-OUT')+windowView(196,13,133,77)+rect(20,53,126,34,'#d3b687',3)+label(83,74,'THANK YOU',C.navy,11),
      desk(17,145,180,'#6e5548')+prop('ticket',rect(125,128,50,32,'#fff3d7',2)+line('M132 135h32m-32 7h25m-25 7h20','#8c8069',1))+suitcase(311,145,'#54778a'),
      {hair:'bun',shirt:'#725344',acc:['tag']}),
    emergency: av => counterScene('emergency',av,
      panel('#dce6dc','#bbc7bc')+sign(15,16,142,'PHARMACY')+rect(194,15,138,88,'#fbf7e8',3)+rect(246,27,29,62,'#4f896c',3)+rect(229,44,63,28,'#4f896c',3)+rect(15,53,119,43,'#f5f1e1',3)+rect(23,61,15,25,'#93aa8f',2)+rect(43,61,22,25,'#b4c6a8',2)+rect(74,61,22,25,'#d6ba82',2),
      desk(18,148,173,'#547e6e')+prop('lift',rect(136,131,36,24,'#faf6e5',3)+rect(143,131,6,24,'#a0b998')+label(159,146,'+',C.red,13)),
      {hair:'short',shirt:'#f7f3e8',acc:['tag']})
  };
  Object.assign(SCENES, STAGES);

  // A short, semantic prop movement. Never loop the set decoration.
  const propFrames = {
    scan:[{transform:'translateY(0)'},{transform:'translateY(17px)'},{transform:'translateY(0)'}],
    slide:[{transform:'translateX(-8px)'},{transform:'translateX(0)'}],
    drift:[{transform:'translateX(-8px)'},{transform:'translateX(0)'}],
    roll:[{transform:'translateX(-10px)'},{transform:'translateX(0)'}],
    key:[{transform:'translateY(-6px) rotate(-8deg)'},{transform:'none'}],
    lift:[{transform:'translateY(5px)'},{transform:'none'}],
    cash:[{transform:'translateX(-6px) rotate(-3deg)'},{transform:'none'}],
    unfold:[{transform:'scaleX(.84)',opacity:.7},{transform:'scaleX(1)',opacity:1}],
    serve:[{transform:'translateX(-8px) translateY(-4px)'},{transform:'none'}],
    ticket:[{transform:'translateY(6px)',opacity:.75},{transform:'none',opacity:1}],
    sway:[{transform:'rotate(-7deg)'},{transform:'rotate(3deg)'},{transform:'none'}]
  };
  function cue(svg) {
    if (!svg || typeof matchMedia !== 'function' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (const element of svg.querySelectorAll('[data-prop]')) {
      const frames = propFrames[element.dataset.prop]; if (!frames || !element.animate) continue;
      element.getAnimations().forEach(a=>a.cancel());
      element.animate(frames,{duration:element.dataset.prop==='scan'?380:260,easing:'cubic-bezier(.23,1,.32,1)'});
    }
  }

  const state = {};
  function charSvg(spec, mood) {
    const [, params, wrap] = spec;
    const inner = person(Object.assign({}, params, { mood }));
    return wrap ? wrap(inner) : inner;
  }
  function scene(id, av, mood = {}) {
    const f = SCENES[id]; if (!f) return '';
    const sc = f(av); state[id] = { sc, av };
    return `<svg viewBox="0 0 360 210" style="direction:ltr" role="img" aria-label="${id}" data-scene="${id}">${sc.bg}${sc.chars.map(c => `<g data-who="${c[0]}">${charSvg(c, mood[c[0]] || 'neutral')}</g>`).join('')}${sc.fg}</svg>`;
  }
  // מעדכן רק את הדמות, כך שההנפשות של הרקע ממשיכות בלי קפיצה
  function setMood(svg, id, who, mood) {
    const st = state[id]; if (!svg || !st) return;
    const c = st.sc.chars.find(x => x[0] === who); const g = svg.querySelector(`[data-who="${who}"]`);
    if (c && g) g.innerHTML = charSvg(c, mood);
  }
  const bubblePos = id => (state[id] && state[id].sc.bubbles) || { them: [4, 4], you: [55, 4] };

  function head(kind, id, av, mood) {
    const p = kind === 'you' ? Object.assign({}, TRAVELER[av] || TRAVELER.m) : Object.assign({}, SCENES[id]?.(av).chars.find(c => c[0] === 'them')?.[1] || LOCALS[id]);
    p.x = 0; p.y = 0; p.s = 1; p.mood = mood;
    return `<svg viewBox="-30 -30 60 60" style="direction:ltr" aria-hidden="true">${person(p)}</svg>`;
  }

  window.ILLU = { has: id => !!SCENES[id], scene, setMood, bubblePos, head, cue };
})();
