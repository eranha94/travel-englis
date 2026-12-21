/* סצנות צילום: תמונה אמיתית לכל תחנה, עם תנועה קולנועית ובועות שיחה אמיתיות.
   שומר על אותו ממשק כמו האיורים הקודמים (window.ILLU) כדי שהאפליקציה לא תצטרך שינוי גדול.
   כל התמונות מ-Unsplash, ברישיון Unsplash (שימוש חופשי). */
(function () {
  const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=72`;
  // id: [תמונה, מיקוד אופקי%, מיקוד אנכי%, תפקיד הדמות, מקום באנגלית, צלם]
  const P = {
    packing:     ['1692291051778-014c9b193830', 50, 55, 'Hotel reception · call', 'Home', 'Sélina Farzaei'],
    airport:     ['1762818106013-74323d5fcc80', 50, 50, 'Passport officer', 'Terminal 1', 'Jonathan Phillips'],
    security:    ['1753938837788-a9c5f0aaf439', 50, 50, 'Security officer', 'Security check', 'Duc Van'],
    plane:       ['1483450388369-9ed95738483c', 50, 45, 'Flight attendant', 'Seat 14C', 'Unsplash'],
    arrival:     ['1775810776418-69c7f39c3f66', 50, 60, 'Baggage services', 'Arrivals', 'Alexander Schimmeck'],
    transport:   ['1767908810298-4ac90acc64cc', 50, 55, 'Taxi driver', 'Taxi rank', 'Ryan Fleischer'],
    hotel:       ['1758448500688-3ababa93fd67', 50, 50, 'Receptionist', 'Hotel lobby', 'Unsplash'],
    connect:     ['1761198793038-17576e4e3896', 50, 45, 'Phone shop', 'Mobile store', 'Airalo'],
    money:       ['1758551737979-561178bb5588', 50, 50, 'Exchange clerk', 'Currency exchange', 'Immo Wegmann'],
    directions:  ['1587813167683-a8717be30717', 50, 35, 'Local passer-by', 'Old town', 'Unsplash'],
    restaurant:  ['1778795165220-954068f205c6', 50, 45, 'Waiter', 'Restaurant', 'SpotOn'],
    sightseeing: ['1685042411618-b0893d710203', 50, 50, 'Ticket desk', 'Museum', 'Jean-Baptiste D.'],
    shopping:    ['1773252668203-d4ff23e182d9', 50, 50, 'Market vendor', 'Local market', 'Francesco Pinto'],
    activities:  ['1758560762498-69c11c815903', 50, 50, 'Tour guide', 'Day trip', 'Guillaume de Germain'],
    carrental:   ['1643792801605-1f8081811439', 50, 55, 'Rental agent', 'Car rental', 'Janne Aspegren'],
    smalltalk:   ['1653298638337-086fc60aa513', 50, 50, 'Fellow traveler', 'Hostel café', 'Oleksandr Chernobai'],
    departure:   ['1787839137485-da1cc270d970', 50, 45, 'Front desk', 'Check-out', 'Unsplash'],
    emergency:   ['1580281657529-557a6abb6387', 50, 40, 'Pharmacist', 'Pharmacy', 'National Cancer Institute'],
  };
  // כיוון תנועת מצלמה שונה לכל תחנה, כדי שכל מסך ירגיש אחר
  const DRIFT = [[-2.5, -1.5], [2.5, -1], [-1.5, 2], [2, 1.5], [0, -2.5], [-2.5, 1]];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const src = (id, w) => U(P[id][0]) + '&w=' + w;

  function scene(id, av, mood, o) {
    const p = P[id]; if (!p) return '';
    o = o || {};
    const k = Object.keys(P).indexOf(id), d = DRIFT[k % DRIFT.length];
    const place = o.dest ? `${p[4]} · ${o.dest}` : p[4];
    return `<div class="ph" data-id="${id}" style="--fx:${p[1]}%;--fy:${p[2]}%;--dx:${d[0]}%;--dy:${d[1]}%">
      <div class="ph-cam"><img class="ph-img" alt="" decoding="async" fetchpriority="high"
        src="${src(id, 900)}" srcset="${src(id, 600)} 600w, ${src(id, 900)} 900w, ${src(id, 1400)} 1400w" sizes="(max-width:700px) 100vw, 680px"
        onload="this.closest('.ph').classList.add('lit')" onerror="this.closest('.ph').classList.add('lit','noimg')"></div>
      <div class="ph-shade"></div><div class="ph-grain"></div><div class="ph-sweep"></div>
      <div class="ph-chip" lang="en" dir="ltr"><i></i>${esc(place)}</div>
      <div class="ph-who them" lang="en" dir="ltr"><span class="wv"><b></b><b></b><b></b><b></b></span>${esc(p[3])}</div>
      <div class="ph-who you" dir="rtl"><span class="wv"><b></b><b></b><b></b><b></b></span>${av === 'f' ? 'את' : 'אתה'}</div>
      <a class="ph-credit" href="https://unsplash.com" target="_blank" rel="noopener" lang="en" dir="ltr">Photo · ${p[5] === 'Unsplash' ? 'Unsplash' : esc(p[5]) + ' / Unsplash'}</a>
    </div>`;
  }
  // מצב הדמויות מוצג כאור ותנועה: מי מדבר, מי חושב, תגובה חיובית או מבולבלת
  function setMood(el, id, who, mood) {
    if (!el) return;
    el.classList.remove(who + '-talk', who + '-think', who + '-happy', who + '-confused');
    if (mood && mood !== 'neutral') el.classList.add(who + '-' + mood);
  }
  const bubblePos = () => ({ you: [0, 0], them: [0, 0] });
  // אווטאר עגול בשיחה: צד הדמות מקבל חיתוך מהתמונה של התחנה, הצד שלכם מקבל מונוגרמה
  function head(who, id, av, mood) {
    const m = mood && mood !== 'neutral' ? ' m-' + mood : '';
    if (who === 'them' && P[id]) return `<span class="av-ph${m}" style="background-image:url('${src(id, 200)}');background-position:${P[id][1]}% ${P[id][2]}%"></span>`;
    return `<span class="av-me${m}">${av === 'f' ? 'את' : 'אני'}</span>`;
  }
  // פרלקסה עדינה: התמונה זזה מעט עם הגלילה ועם תנועת העכבר
  let raf = 0;
  const tick = () => {
    raf = 0;
    document.querySelectorAll('.ph').forEach(ph => {
      const r = ph.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      const c = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      ph.style.setProperty('--py', (c * -18).toFixed(1) + 'px');
    });
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(tick); };
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    addEventListener('scroll', ask, { passive: true });
    addEventListener('pointermove', e => {
      const ph = e.target.closest && e.target.closest('.ph'); if (!ph) return;
      const r = ph.getBoundingClientRect();
      ph.style.setProperty('--mx', (((e.clientX - r.left) / r.width - .5) * -14).toFixed(1) + 'px');
      ph.style.setProperty('--my', (((e.clientY - r.top) / r.height - .5) * -10).toFixed(1) + 'px');
    }, { passive: true });
    new MutationObserver(ask).observe(document.documentElement, { childList: true, subtree: true });
  }
  window.ILLU = { has: id => !!P[id], scene, setMood, bubblePos, head, photo: id => P[id] ? src(id, 900) : '' };
})();
