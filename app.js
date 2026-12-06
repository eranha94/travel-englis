{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const view = $('#view');
const SC = window.SCENARIOS, PT = window.PLACEMENT, CFG = window.APP_CONFIG || {};
const LEVELS = ['טרם נקבעה', 'מתחיל', 'בינוני', 'מתקדם'];
const CEFR = ['', 'beginner (A1-A2): very short, simple sentences and common words', 'intermediate (B1): natural everyday sentences', 'upper-intermediate (B2+): natural, idiomatic speech at normal pace'];

/* ---------- אייקונים ---------- */
const P = {
  plane: '<path d="M10.5 4.5c0-1 .7-1.8 1.5-1.8s1.5.8 1.5 1.8V10l7.5 4.5v2L13.5 14v4.5l2.5 1.8V22L12 21l-4 1v-1.7l2.5-1.8V14L3 16.5v-2L10.5 10z"/>',
  bed: '<path d="M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11.5" r="1.8"/>',
  fork: '<path d="M7 3v18M4.5 3v5a2.5 2.5 0 0 0 5 0V3M17 21V3c-2.2 1.6-3 4.6-3 8h3"/>',
  car: '<path d="M4 17h16v-5l-2.2-5H6.2L4 12zM4 12h16M7 17v2.5M17 17v2.5"/><circle cx="8" cy="14.5" r=".6"/><circle cx="16" cy="14.5" r=".6"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  bag: '<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2"/>',
  cross: '<path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5z"/>',
  chat: '<path d="M4 5h16v11H10l-6 4z"/>',
  speaker: '<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4zM15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  slow: '<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M15 12h6M18 9l3 3-3 3"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  send: '<path d="M20 4 3 11l7 2 2 7z"/>',
  back: '<path d="m9 6 6 6-6 6"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l2 2M15 8l2 2"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/>',
  suitcase: '<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V4h6v3M4 12h16"/>',
  shield: '<path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z"/><path d="m9 12 2 2 4-4"/>',
  seat: '<rect x="6.5" y="3" width="11" height="18" rx="5.5"/><path d="M9.5 8.5h5"/>',
  belt: '<path d="M3 18h18M4.5 18l1.5-5h12l1.5 5"/><rect x="8" y="6" width="6" height="6" rx="1"/>',
  home: '<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-5h4v5"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  book: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>'
};
const ic = (n, st = '') => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"${st ? ` style="${st}"` : ''}>${P[n]}</svg>`;

/* ---------- שמירת התקדמות: בדפדפן, ולמשתמש מחובר גם בענן ---------- */
const KEY = 'travel-english-v1';
const fresh = p => Object.assign({ level: 0, cards: {}, days: [], xp: 0, today: { d: '', n: 0 }, hideEn: false,
  goalMin: 10, trip: null, free: false, dlg: {}, stamps: {}, vdone: {}, lessons: 0, lastLesson: '', badges: {}, bestStreak: 0, aiChats: 0, goalDays: 0, remindAt: '20:00' }, p || {});
const readLocal = key => { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } };
const writeLocal = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; } };
const removeLocal = key => { try { localStorage.removeItem(key); } catch (e) {} };
const owner = () => readLocal(KEY + '-owner');
const guest = () => fresh(owner() ? readLocal(KEY + ':guest') : readLocal(KEY));
let S = guest();
const HOSTED = !window.claude && location.protocol.startsWith('http') && !/^(localhost|127\.)/.test(location.hostname);
const authMode = () => !!(window.Cloud && Cloud.available);
let cloudT, cloudUid = null, syncState = null, authGeneration = 0;
const progressKey = uid => KEY + ':user:' + uid;
let syncStatus = 'local';
function showSync(status = syncStatus) {
  syncStatus = status;
  const el = $('#sync-status');
  if (!el) return;
  if (status === 'local' && !navigator.onLine) status = 'offline';
  const labels = {
    local: 'נשמר במכשיר', saving: 'מסנכרן…', synced: 'מסונכרן', offline: 'אופליין · נשמר במכשיר',
    error: 'נשמר במכשיר · ינסה שוב', storage: 'לא ניתן לשמור במכשיר'
  };
  if (el.textContent !== labels[status]) el.textContent = labels[status] || '';
  el.dataset.state = status;
  el.hidden = !HOSTED || (authMode() && !Cloud.user);
}
function persist(state, progress = S) {
  const saved = writeLocal(progressKey(state.uid), { base: state.base, progress });
  if (!saved) showSync('storage');
  return saved;
}
function scheduleSync(delay = 1200) {
  clearTimeout(cloudT);
  if (!syncState || !authMode() || Cloud.user?.uid !== syncState.uid || !navigator.onLine) return;
  cloudT = setTimeout(() => { flushSync(); }, delay);
}
async function flushSync() {
  const state = syncState;
  if (!state || state.busy || !authMode() || Cloud.user?.uid !== state.uid || !navigator.onLine) return;
  state.busy = true;
  const sent = ProgressSync.copy(S);
  showSync('saving');
  try {
    const merged = fresh(await Cloud.sync(state.uid, state.base, sent));
    if (syncState !== state || Cloud.user?.uid !== state.uid) return;
    S = fresh(ProgressSync.merge(sent, S, merged));
    state.base = ProgressSync.copy(merged);
    const saved = persist(state);
    showSync(saved ? 'synced' : 'storage');
    if (!ProgressSync.equal(state.base, S)) scheduleSync();
  } catch (e) {
    if (syncState === state) {
      if (persist(state)) showSync(navigator.onLine ? 'error' : 'offline');
      scheduleSync(15000);
    }
  } finally {
    state.busy = false;
  }
}
const save = () => {
  if (syncState && cloudUid === syncState.uid && authMode() && Cloud.user?.uid === syncState.uid) {
    if (persist(syncState)) showSync(navigator.onLine ? 'saving' : 'offline');
    scheduleSync();
  } else {
    const key = owner() ? KEY + ':guest' : KEY;
    showSync(writeLocal(key, S) ? (navigator.onLine ? 'local' : 'offline') : 'storage');
  }
};
addEventListener('online', () => { showSync(syncState ? 'saving' : 'local'); scheduleSync(0); });
addEventListener('offline', () => showSync('offline'));
addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && syncState) scheduleSync(0);
});
/* ---------- לשון פנייה לפי מגדר ---------- */
const heb = t => (S.gender === 'f' && window.FEM && window.FEM[t]) || t;
const G = (m, f) => S.gender === 'f' ? f : m;
// הטקסטים באפליקציה כתובים ברבים ("אתם"). כשנבחר מגדר, ממירים אותם ליחיד/ה, חוץ מתוכן לימודי (אנגלית, ביטויים ודיאלוגים).
const G_MAP = {
  'אתם': ['אתה', 'את'], 'לכם': ['לך', 'לך'], 'שלכם': ['שלך', 'שלך'], 'אתכם': ['אותך', 'אותך'], 'בשבילכם': ['בשבילך', 'בשבילך'],
  'אמרו': ['אמור', 'אמרי'], 'אמרתם': ['אמרת', 'אמרת'], 'בדקו': ['בדוק', 'בדקי'], 'דברו': ['דבר', 'דברי'], 'האזינו': ['האזן', 'האזיני'],
  'הגעתם': ['הגעת', 'הגעת'], 'היכנסו': ['היכנס', 'היכנסי'], 'הפעילו': ['הפעל', 'הפעילי'], 'הקלידו': ['הקלד', 'הקלידי'], 'השלמתם': ['השלמת', 'השלמת'],
  'התחברו': ['התחבר', 'התחברי'], 'התחלתם': ['התחלת', 'התחלת'], 'זוכרים': ['זוכר', 'זוכרת'], 'חושבים': ['חושב', 'חושבת'], 'חזרו': ['חזור', 'חזרי'],
  'חזרתם': ['חזרת', 'חזרת'], 'חכו': ['חכה', 'חכי'], 'יודעים': ['יודע', 'יודעת'], 'לחצו': ['לחץ', 'לחצי'], 'למדתם': ['למדת', 'למדת'],
  'מאזינים': ['מאזין', 'מאזינה'], 'מסתדרים': ['מסתדר', 'מסתדרת'], 'נסו': ['נסה', 'נסי'], 'ספרו': ['ספר', 'ספרי'], 'עמדתם': ['עמדת', 'עמדת'],
  'עניתם': ['ענית', 'ענית'], 'פתחו': ['פתח', 'פתחי'], 'צברתם': ['צברת', 'צברת'], 'קבלו': ['קבל', 'קבלי'], 'קראו': ['קרא', 'קראי'], 'רוצים': ['רוצה', 'רוצה'],
  'סיימתם': ['סיימת', 'סיימת'], 'שחקו': ['שחק', 'שחקי'], 'שימו': ['שים', 'שימי'], 'עצרתם': ['עצרת', 'עצרת'], 'תגידו': ['תגיד', 'תגידי'],
  'תכננתם': ['תכננת', 'תכננת'], 'תקבלו': ['תקבל', 'תקבלי'], 'תרגלו': ['תרגל', 'תרגלי'], 'תרגלתם': ['תרגלת', 'תרגלת'], 'תסיימו': ['תסיים', 'תסיימי'],
  'קיבלתם': ['קיבלת', 'קיבלת'], 'תוכלו': ['תוכל', 'תוכלי'], 'מוכנים': ['מוכן', 'מוכנה'], 'תראו': ['תראה', 'תראי'], 'חזרתם': ['חזרת', 'חזרת'],
  'מרגישים': ['מרגיש', 'מרגישה'], 'בטוחים': ['בטוח', 'בטוחה'], 'נתקעים': ['נתקע', 'נתקעת'], 'רשומים': ['רשום', 'רשומה']
};
const G_PHRASE = [['ברוכים השבים', ['ברוך השב', 'ברוכה השבה']], ['המטייל/ת שלנו', ['המטייל שלנו', 'המטיילת שלנו']], ['מטייל/ת', ['מטייל', 'מטיילת']]];
const G_SKIP = '.en,.he,.thought,.sbub,.speech,[data-raw],script,style,textarea';
function gText(t) {
  const gi = S.gender === 'f' ? 1 : 0;
  for (const [a, b] of G_PHRASE) if (t.includes(a)) t = t.split(a).join(b[gi]);
  return t.replace(/[\u05D0-\u05EA]+/g, w => {
    if (G_MAP[w]) return G_MAP[w][gi];
    for (const pre of ['וכש', 'כש', 'ו', 'ש']) if (w.startsWith(pre) && G_MAP[w.slice(pre.length)]) return pre + G_MAP[w.slice(pre.length)][gi];
    return w;
  });
}
function gFix(root) {
  if (!S.gender || !root) return;
  if (root.nodeType === 3) { const el = root.parentElement; if (el && !el.closest(G_SKIP)) { const v = gText(root.nodeValue); if (v !== root.nodeValue) root.nodeValue = v; } return; }
  if (root.nodeType !== 1 || root.closest(G_SKIP)) return;
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); const list = []; let n;
  while ((n = tw.nextNode())) list.push(n);
  for (const t of list) { const el = t.parentElement; if (!el || el.closest(G_SKIP)) continue; const v = gText(t.nodeValue); if (v !== t.nodeValue) t.nodeValue = v; }
  root.querySelectorAll('[placeholder],[aria-label]').forEach(e => { for (const a of ['placeholder', 'aria-label']) { const v = e.getAttribute(a); if (v) { const w = gText(v); if (w !== v) e.setAttribute(a, w); } } });
}
new MutationObserver(ms => { if (!S.gender) return; for (const m of ms) m.addedNodes.forEach(gFix); }).observe(document.body, { childList: true, subtree: true });
function setGender(g) { S.gender = g; S.avatar = g; save(); gFix(document.body); }

const dstr = d => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
function activity(n = 1) {
  const t = dstr(new Date());
  if (!S.days.includes(t)) { S.days.push(t); if (S.days.length > 90) S.days.shift(); }
  if (S.today.d !== t) S.today = { d: t, n: 0 };
  const before = S.today.n;
  S.today.n += n; S.xp += n * 10;
  if (before < goalN() && S.today.n >= goalN()) { S.goalDays = (S.goalDays || 0) + 1; setTimeout(() => flash('כל הכבוד! השלמתם את היעד היומי'), 300); }
  S.bestStreak = Math.max(S.bestStreak || 0, streak());
  checkBadges(); save();
}
const GOALS = { 5: 10, 10: 20, 20: 40 }; // דקות ← מספר תרגולים
const goalN = () => GOALS[S.goalMin] || 20;
const todayN = () => S.today.d === dstr(new Date()) ? S.today.n : 0;
const cardsN = () => Object.keys(S.cards).length;

/* ---------- מסלול המסע ---------- */
const JR = window.JOURNEY || [{ ch: '', ids: SC.map(x => x.id) }];
const STATIONS = JR.flatMap(c => c.ids.map(id => SC.find(x => x.id === id)).filter(Boolean));
const SIDE = window.SIDE_STATIONS || [];
const STORY = window.STORIES || {};
const chapterOf = id => (JR.find(c => c.ids.includes(id)) || {}).ch || 'תחנה צדדית';
// כל רמה היא מסע שלם: בכל תחנה לומדים את הביטויים של הרמה הנוכחית בלבד
const JN = () => Math.min(3, Math.max(1, S.level || 1));
const skey = (sc, L = JN()) => L === 1 ? sc.id : L + ':' + sc.id;
function stState(sc, L = JN()) {
  const idx = sc.phrases.map((_, i) => i).filter(i => sc.phrases[i][0] === L);
  const learned = idx.filter(i => S.cards[sc.id + '.' + i]).length;
  const dlg = !!(S.dlg && S.dlg[skey(sc, L)]);
  return { total: idx.length, learned, dlg, complete: learned >= idx.length && dlg };
}
const stamped = (sc, L = JN()) => !!(S.stamps && S.stamps[skey(sc, L)]);
const journeyDone = (L = JN()) => STATIONS.every(sc => stamped(sc, L));
const VOC = window.VOCAB || {};
const vocabSetDone = (L, c) => !!(S.vdone && S.vdone[L + '.' + c]);
const vocabDone = (L = JN()) => (VOC[L] || []).every((_, c) => vocabSetDone(L, c));
function isOpen(sc) {
  if (S.free || SIDE.includes(sc.id)) return true;
  const i = STATIONS.indexOf(sc); if (i <= 0) return true;
  const prev = STATIONS[i - 1];
  return stamped(prev) || stState(prev).complete;
}
const nextStation = () => STATIONS.find(sc => !stamped(sc) && !stState(sc).complete && isOpen(sc)) || null;
const INKS = ['var(--tag)', 'var(--blue)', 'var(--ok)', 'var(--plum)'];

/* ---------- הישגים ---------- */
const BADGES = [
  ['first', 'צעד ראשון', 'התרגול הראשון שלכם', () => S.xp > 0],
  ['test', 'יוצאים לדרך', 'התחלתם את המסע הראשון', () => S.level > 0],
  ['lesson1', 'שיעור ראשון', 'השלמתם שיעור יומי', () => S.lessons >= 1],
  ['lesson10', 'מתמידים', '10 שיעורים יומיים', () => S.lessons >= 10],
  ['goal7', 'עומדים ביעד', 'עמדתם ביעד היומי 7 פעמים', () => S.goalDays >= 7],
  ['streak3', '3 ימים ברצף', 'תרגלתם 3 ימים רצופים', () => S.bestStreak >= 3],
  ['streak7', 'שבוע שלם', 'תרגלתם 7 ימים רצופים', () => S.bestStreak >= 7],
  ['streak30', 'חודש של התמדה', 'תרגלתם 30 ימים רצופים', () => S.bestStreak >= 30],
  ['cards25', '25 ביטויים', '25 ביטויים במערכת החזרה', () => cardsN() >= 25],
  ['cards60', '60 ביטויים', '60 ביטויים במערכת החזרה', () => cardsN() >= 60],
  ['journey', 'מסע ראשון הושלם', 'חותמת בכל תחנות מסע 1', () => journeyDone(1)],
  ['level2', 'עלייה לרמה בינונית', 'סיימתם מסע 1 ואת אוצר המילים שלו', () => (S.level || 1) >= 2 && vocabDone(1)],
  ['level3', 'עלייה לרמה מתקדמת', 'סיימתם מסע 2 ואת אוצר המילים שלו', () => (S.level || 1) >= 3 && vocabDone(2)],
  ['graduate', 'בוגרי המסע', 'סיימתם את שלושת המסעות ואת כל אוצר המילים', () => journeyDone(3) && vocabDone(3)],
  ['cards130', 'כל הביטויים', 'כל הביטויים במערכת החזרה', () => cardsN() >= SC.reduce((a, x) => a + x.phrases.length, 0)],
  ['ai1', 'שוברים את הקרח', 'השיחה הראשונה עם דמות AI', () => S.aiChats >= 1],
  ['ai10', 'מדברים חופשי', '10 שיחות עם דמויות AI', () => S.aiChats >= 10],
  ['explorer', 'מטיילים בכל העולם', 'התחלתם ללמוד בכל התרחישים', () => SC.every(x => x.phrases.some((_, i) => S.cards[x.id + '.' + i]))],
  ['call1', 'שיחת טלפון ראשונה', 'שיחה קולית מלאה עם דמות AI', () => (S.calls || 0) >= 1],
  ['call10', 'מדברים בלי לחשוב', '10 שיחות קוליות', () => (S.calls || 0) >= 10],
  ['xp1000', '1,000 נקודות', 'צברתם 1,000 נקודות', () => S.xp >= 1000]
];
function checkBadges() {
  S.badges = S.badges || {}; S.stamps = S.stamps || {};
  for (const sc of STATIONS) if (!stamped(sc) && stState(sc).complete) {
    S.stamps[skey(sc)] = Date.now();
    const nx = STATIONS[STATIONS.indexOf(sc) + 1];
    setTimeout(() => flash('חותמת חדשה בדרכון: ' + sc.he + (nx ? ' · נפתחה התחנה הבאה' : '')), 600);
  }
  for (const [id, name, , ok] of BADGES) if (!S.badges[id] && ok()) { S.badges[id] = Date.now(); setTimeout(() => flash('הישג חדש: ' + name), 900); }
}
function streak() {
  const d = new Date(); let c = 0;
  if (!S.days.includes(dstr(d))) d.setDate(d.getDate() - 1);
  while (S.days.includes(dstr(d))) { c++; d.setDate(d.getDate() - 1); }
  return c;
}
const dueCards = () => Object.entries(S.cards).filter(([, c]) => c.due <= Date.now()).map(([id]) => id);
const phraseById = id => {
  if (id[0] === 'v') { const [L, c, w] = id.slice(1).split('.').map(Number); const x = VOC[L] && VOC[L][c] && VOC[L][c][w]; return x ? { sc: { id: 'vocab', he: 'אוצר מילים · ' + (JR[c] ? JR[c].ch : ''), phrases: VOC[L][c].map(v => [L, v[0], v[1]]) }, p: [L, x[0], x[1]] } : null; }
  const [s, i] = id.split('.'); const sc = SC.find(x => x.id === s); return sc && sc.phrases[+i] ? { sc, p: sc.phrases[+i] } : null;
};
function addCard(id) { if (!S.cards[id]) { S.cards[id] = { ease: 2.5, iv: 0, reps: 0, due: Date.now() }; checkBadges(); save(); return true; } return false; }

// חזרה מרווחת (גרסה מפושטת של SM-2)
function grade(id, g) {
  const c = S.cards[id], DAY = 864e5;
  if (g === 0) { c.reps = 0; c.iv = 0; c.ease = Math.max(1.3, c.ease - .2); c.due = Date.now() + 10 * 60e3; }
  else {
    if (g === 1) { c.iv = Math.max(1, Math.round(c.iv * 1.2)); c.ease = Math.max(1.3, c.ease - .15); }
    if (g === 2) c.iv = c.reps === 0 ? 1 : c.reps === 1 ? 3 : Math.round(c.iv * c.ease);
    if (g === 3) { c.iv = c.reps === 0 ? 3 : Math.round(Math.max(1, c.iv) * c.ease * 1.3); c.ease += .15; }
    c.reps++; c.due = Date.now() + c.iv * DAY;
  }
  c.reviewedAt = Date.now();
  activity(); save();
}

/* ---------- יכולות: הקראה, דיבור, AI ---------- */
const cap = { tts: null, dict: null, sample: null };
let dictCur = null, dictAcc = '';
if (window.claude && typeof window.claude.use === 'function') {
  claude.use('tts').then(t => { cap.tts = t }).catch(() => {});
  claude.use('sample').then(s => { cap.sample = s; if (cur.rerender) cur.rerender(); }).catch(() => {});
  claude.use('dictation').then(d => {
    if (!d) return;
    cap.dict = d;
    d.onPartial(({ text }) => dictCur && dictCur.onPartial((dictAcc + ' ' + text).trim()));
    d.onFinal(({ text }) => { dictAcc = (dictAcc + ' ' + text).trim(); dictCur && dictCur.onPartial(dictAcc); });
    d.onState(({ state }) => { if (state === 'idle' && dictCur) { const c = dictCur; dictCur = null; c.onEnd(dictAcc); } });
  }).catch(() => {});
}
const NativeSR = window.SpeechRecognition || window.webkitSpeechRecognition;
let nativeBlocked = false;
const canListen = () => !!(cap.dict || (NativeSR && !nativeBlocked));

function pickVoice() {
  const vs = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang));
  return vs.find(v => /Google US|Samantha|Natural|Aria|Jenny/i.test(v.name)) || vs.find(v => /US/i.test(v.lang)) || vs[0];
}
function nativeSpeak(text, slow) {
  return new Promise(res => {
    if (!('speechSynthesis' in window)) return res();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US'; u.rate = slow ? .7 : .95;
    const v = pickVoice(); if (v) u.voice = v;
    u.onend = u.onerror = () => res();
    speechSynthesis.speak(u);
  });
}
function speak(text, slow) {
  if (cap.tts) return cap.tts.speak(text, { language: 'en', rate: slow ? .75 : 1 })
    .catch(e => { if (e && e.code === 'not_granted') cap.tts = null; if (e && e.code === 'viewer_stopped') return; return nativeSpeak(text, slow); });
  return nativeSpeak(text, slow);
}
function stopSpeak() { try { cap.tts && cap.tts.stop() } catch (e) {} try { speechSynthesis.cancel() } catch (e) {} }

// מאזין לדיבור — חייב להיקרא ישירות מלחיצה
function listen(h) {
  if (cap.dict) {
    dictAcc = ''; dictCur = h;
    cap.dict.start().catch(e => { if (e && e.code === 'not_granted') cap.dict = null; const c = dictCur; dictCur = null; c && c.onEnd('', true); });
    return { stop: () => cap.dict && cap.dict.stop().catch(() => {}) };
  }
  // הדפדפן עוצר הקלטה אחרי שקט קצר. לכן מפעילים אותו מחדש אוטומטית,
  // ומסיימים רק כשהמשתמש לוחץ שוב, אחרי 3.5 שניות של שקט מאז המילה האחרונה, או אחרי 30 שניות.
  const committed = []; let sessionText = '', stopped = false, ended = false, r = null, silenceT, hardT;
  const full = () => (committed.join(' ') + ' ' + sessionText).replace(/\s+/g, ' ').trim();
  const stop = () => { if (stopped) return; stopped = true; clearTimeout(silenceT); clearTimeout(hardT); try { r && r.stop() } catch (e) { finish(); } };
  const confs = [];
  const finish = () => { if (ended) return; ended = true; clearTimeout(silenceT); clearTimeout(hardT); h.onEnd(full(), false, confs.length ? confs.reduce((a, b) => a + b, 0) / confs.length : null); };
  const arm = ms => { clearTimeout(silenceT); silenceT = setTimeout(stop, ms); };
  function startOne() {
    r = new NativeSR();
    r.lang = 'en-US'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
    let seen = 0;
    r.onresult = e => { let t = ''; for (let k = 0; k < e.results.length; k++) { const x = e.results[k]; t += x[0].transcript; if (x.isFinal && k >= seen) { seen = k + 1; if (x[0].confidence > 0) confs.push(x[0].confidence); } } sessionText = t; h.onPartial(full()); arm(3500); };
    r.onerror = e => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { nativeBlocked = true; stopped = true; flash('אין גישה למיקרופון. אפשר להקליד במקום.'); } };
    r.onend = () => {
      if (sessionText) { committed.push(sessionText); sessionText = ''; }
      if (stopped) return finish();
      try { startOne() } catch (e) { finish(); }
    };
    r.start();
  }
  try { startOne() } catch (e) { ended = true; h.onEnd('', true); return { stop() {} }; }
  arm(8000);                      // אם לא נאמרה מילה תוך 8 שניות
  hardT = setTimeout(stop, 30000); // תקרה למשפט אחד
  return { stop };
}

/* כפתור מיקרופון + שדה הקלדה, מחזיר טקסט שנאמר */
function sayBox(el, onResult, placeholder = 'אמרו או הקלידו באנגלית…') {
  el.innerHTML = `<div class="say">${canListen() ? `<button class="ib" data-mic aria-label="דברו">${ic('mic')}</button>` : ''}<input type="text" lang="en" autocomplete="off" placeholder="${esc(placeholder)}" aria-label="תשובה באנגלית"><button class="ib" data-go aria-label="בדיקה">${ic('send')}</button></div>`;
  const inp = el.querySelector('input'), mic = el.querySelector('[data-mic]');
  let sess = null;
  const done = t => { t = (t || '').trim(); if (t && el.isConnected) onResult(t); };
  if (mic) mic.onclick = () => {
    if (sess) { sess.stop(); return; }
    mic.classList.add('live'); inp.value = '';
    const ph = inp.placeholder; inp.placeholder = 'מקשיב… אפשר לעצור לחשוב. לחצו שוב על המיקרופון לסיום';
    mic.setAttribute('aria-label', 'סיום הקלטה');
    sess = listen({
      onPartial: t => { inp.value = t },
      onEnd: (t, failed) => { sess = null; mic.classList.remove('live'); inp.placeholder = ph; mic.setAttribute('aria-label', 'דברו'); if (failed && !canListen()) mic.remove(); done(t || inp.value); }
    });
  };
  el.querySelector('[data-go]').onclick = () => done(inp.value);
  inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); done(inp.value); } };
  return inp;
}

/* השוואה בין מה שנאמר למשפט המטרה */
const norm1 = w => w.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9']/g, '');
function score(target, said) {
  const tw = target.split(/\s+/).filter(w => norm1(w)), a = tw.map(norm1), b = said.split(/\s+/).map(norm1).filter(Boolean);
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--)
    dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const ok = new Array(a.length).fill(false); let i = 0, j = 0;
  while (i < a.length && j < b.length) { if (a[i] === b[j]) { ok[i] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++; }
  const extra = Math.max(0, b.length - dp[0][0]);
  const pct = a.length ? Math.max(0, Math.round((dp[0][0] - extra * .25) / a.length * 100)) : 0;
  return { pct, html: tw.map((w, k) => `<span class="w ${ok[k] ? 'ok' : 'no'}">${esc(w)}</span>`).join(' ') };
}
function resultHtml(target, said) {
  const r = score(target, said);
  const msg = r.pct >= 90 ? 'מצוין! בדיוק ככה.' : r.pct >= 70 ? 'כמעט מושלם. שימו לב למילים המסומנות.' : r.pct >= 40 ? 'בכיוון. האזינו שוב ונסו עוד פעם.' : 'בואו ננסה שוב — האזינו לאט וחזרו אחרי.';
  return { pct: r.pct, html: `<div class="res"><span class="pct">${r.pct}%</span> · ${msg}<div class="en" style="margin-top:6px;text-align:left">${r.html}</div><div class="muted small" style="margin-top:4px">שמענו: <span class="en">${esc(said)}</span></div></div>` };
}

const aiAvailable = () => !!(cap.sample || (navigator.onLine && authMode() && Cloud.user && CFG.aiEndpoint && !window.claude));
async function askAI(prompt) {
  if (S.gender) prompt += `\n\nThe learner is ${S.gender === 'f' ? 'a woman' : 'a man'}: whenever you write Hebrew to or about the learner, use ${S.gender === 'f' ? 'feminine' : 'masculine'} singular forms.`;
  if (cap.sample) { const r = await cap.sample(prompt, { cache: false, modelTier: 'quick' }); return r.text; }
  const headers = { 'Content-Type': 'application/json' };
  if (authMode() && Cloud.user) headers.Authorization = 'Bearer ' + await Cloud.token();
  if (!navigator.onLine) throw new Error('offline');
  const res = await fetch(CFG.aiEndpoint, { method: 'POST', headers, body: JSON.stringify({ prompt }), ...(typeof AbortSignal.timeout === 'function' ? { signal: AbortSignal.timeout(40000) } : {}) });
  if (res.status === 429) {
    const j = await res.json().catch(() => ({}));
    throw { code: 'rate_limited', limit: j.limit };
  }
  if (!res.ok) throw new Error('ai ' + res.status);
  return (await res.json()).text;
}
const recentTranscript = log => {
  const lines = [];
  let remaining = 4800;
  for (let i = log.length - 1; i >= 0 && remaining > 0; i--) {
    const line = (log[i].who === 'ai' ? 'CHARACTER: ' : 'LEARNER: ') + String(log[i].text).slice(0, 1200);
    if (line.length > remaining && lines.length) break;
    lines.unshift(line.slice(0, remaining));
    remaining -= line.length + 1;
  }
  return lines.join('\n');
};
const parseJSON = t => { const m = String(t).match(/\{[\s\S]*\}/); return m ? JSON.parse(m[0]) : null; };

let flashT;
function flash(t) { const f = $('#flash'); f.textContent = t; f.classList.add('on'); clearTimeout(flashT); flashT = setTimeout(() => f.classList.remove('on'), 2600); }

/* ---------- מסכים ---------- */
let cur = {};
function route() {
  stopSpeak(); if (cur.cleanup) try { cur.cleanup() } catch (e) {} cur = {};
  const hh = location.hash.slice(1) || 'home';
  document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === hh || (a.dataset.nav === 'map' && (hh.startsWith('s-') || hh.startsWith('go-') || hh.startsWith('mission-')))));
  drawWho(); showSync();
  document.body.classList.remove('in-flow');
  if (HOSTED && !(window.Cloud && Cloud.ready)) { view.innerHTML = '<p class="muted">טוען…</p>'; return; }
  if (authMode() && !Cloud.user) return renderAuth();
  if (authMode() && cloudUid !== Cloud.user.uid) { view.innerHTML = '<p class="muted">טוען את ההתקדמות שלך…</p>'; return; }
  const h = location.hash.slice(1) || 'home';
  if (h === 'account' && authMode() && Cloud.user) return renderAccount();
  if (h === 'lesson') return renderLesson();
  if (h === 'map') return renderMap();
  if (h === 'mission-airport' && window.AirportMission) return renderMission();
  if (h.startsWith('vocab-')) return renderVocab(+h.slice(6));
  if (h.startsWith('go-')) { const g = SC.find(x => x.id === h.slice(3)); if (g) return renderGo(g); }
  if (h === 'badges') return renderBadges();
  if (h === 'trip') return renderTrip();
  if (h === 'sos') return renderSOS();
  if (h === 'test') return renderTest();
  if (h === 'review') return renderReview();
  if (h === 'method') return renderMethod();
  if (h.startsWith('s-')) { const sc = SC.find(x => x.id === h.slice(2)); if (sc) return renderScenario(sc); }
  renderHome();
}
addEventListener('hashchange', () => { route(); scrollTo(0, 0); });

/* ---------- חשבון: כניסה, הרשמה וסנכרון ---------- */
function drawWho() {
  const w = $('#who'); if (!w) return;
  if (authMode() && Cloud.user) { w.hidden = false; w.textContent = Cloud.user.displayName || 'החשבון שלי'; }
  else w.hidden = true;
}
addEventListener('cloud-auth', async () => {
  const generation = ++authGeneration;
  clearTimeout(cloudT);
  if (authMode() && Cloud.user) {
    const uid = Cloud.user.uid;
    if (cloudUid === uid && syncState) { scheduleSync(0); return; }
    cloudUid = null; syncState = null;
    route();
    const record = readLocal(progressKey(uid));
    const legacy = owner() === uid ? readLocal(KEY) : (!owner() ? readLocal(KEY) : null);
    let remote = null, loaded = false;
    let timeout;
    try {
      if (!navigator.onLine) throw new Error('offline');
      remote = await Promise.race([
        Cloud.load(uid), new Promise((_, reject) => { timeout = setTimeout(() => reject(new Error('load timeout')), 3500); })
      ]);
      loaded = true;
    } catch (e) { console.warn('cloud load', e); }
    finally { clearTimeout(timeout); }
    if (generation !== authGeneration || !Cloud.user || Cloud.user.uid !== uid) return;
    const base = fresh(record?.base);
    const local = fresh(record?.progress || legacy);
    const remoteState = fresh(remote);
    S = record || legacy
      ? (loaded && remote ? fresh(ProgressSync.merge(base, local, remoteState)) : local)
      : remoteState;
    // A legacy snapshot has no acknowledged baseline: never demote a learner
    // when both old local data and established cloud progress exist.
    if (!record && legacy && remote) S.level = Math.max(local.level || 0, remoteState.level || 0);
    if (pendingGender && !S.gender) { S.gender = pendingGender; S.avatar = pendingGender; }
    syncState = { uid, base: ProgressSync.copy(loaded ? remoteState : base), busy: false };
    cloudUid = uid;
    if (persist(syncState)) {
      if (writeLocal(KEY + '-owner', uid)) removeLocal(KEY);
      showSync(loaded && ProgressSync.equal(syncState.base, S) ? 'synced' : navigator.onLine ? 'saving' : 'offline');
    }
    if (!loaded || !ProgressSync.equal(syncState.base, S)) scheduleSync(0);
  } else {
    cloudUid = null; syncState = null; S = guest();
    showSync(navigator.onLine ? 'local' : 'offline');
  }
  route();
});

const AUTH_ERR = {
  'auth/invalid-credential': 'המייל או הסיסמה שגויים.', 'auth/wrong-password': 'המייל או הסיסמה שגויים.', 'auth/user-not-found': 'המייל או הסיסמה שגויים.',
  'auth/email-already-in-use': 'כבר יש חשבון עם המייל הזה. נסו להתחבר.', 'auth/weak-password': 'הסיסמה צריכה להכיל לפחות 6 תווים.',
  'auth/invalid-email': 'כתובת המייל לא תקינה.', 'auth/missing-password': 'צריך להזין סיסמה.', 'auth/missing-email': 'צריך להזין מייל.',
  'auth/too-many-requests': 'יותר מדי ניסיונות. נסו שוב בעוד כמה דקות.', 'auth/network-request-failed': 'אין חיבור לאינטרנט.'
};
let pendingGender = null;
function renderAuth() {
  let mode = 'in';
  const draw = (msg = '', ok = false) => {
    view.innerHTML = `<section class="pass auth" aria-label="כניסה לחשבון">
      <div class="main">
        <span class="muted small">צ׳ק-אין · Check-in</span>
        <h1 style="font-size:clamp(28px,5vw,40px);margin:6px 0 4px">${mode === 'up' ? 'פותחים חשבון' : mode === 'reset' ? 'איפוס סיסמה' : 'ברוכים השבים'}</h1>
        <p class="muted" style="margin:0 0 16px">${mode === 'up' ? 'אנגלית לטיולים, צעד אחר צעד.' : mode === 'reset' ? 'נשלח קישור לסיסמה חדשה.' : 'ממשיכים מאיפה שעצרתם.'}</p>
        <form id="af" novalidate>
          ${mode === 'up' ? `<label>שם<input name="name" autocomplete="name" maxlength="40"></label>
            <div><b style="font-size:15px">איך לפנות אליך?</b><div class="row" style="margin-top:6px"><button type="button" class="chip ${pendingGender === 'm' ? 'on' : ''}" data-g="m">מטייל (לשון זכר)</button><button type="button" class="chip ${pendingGender === 'f' ? 'on' : ''}" data-g="f">מטיילת (לשון נקבה)</button></div></div>` : ''}
          <label>מייל<input name="email" type="email" inputmode="email" autocomplete="email" dir="ltr" required></label>
          ${mode !== 'reset' ? `<label>סיסמה<input name="pass" type="password" autocomplete="${mode === 'up' ? 'new-password' : 'current-password'}" dir="ltr" minlength="6" required></label>` : ''}
          <p class="amsg ${ok ? 'ok' : ''}" role="alert">${esc(msg)}</p>
          <button class="btn pri" style="width:100%">${mode === 'up' ? 'הרשמה' : mode === 'reset' ? 'שליחת קישור' : 'כניסה'}</button>
        </form>
        <div class="row" style="justify-content:space-between;margin-top:12px">
          ${mode === 'in' ? '<button class="linkb" data-m="up">אין לכם חשבון? הרשמה</button><button class="linkb" data-m="reset">שכחתי סיסמה</button>' : '<button class="linkb" data-m="in">כבר יש לי חשבון — כניסה</button>'}
        </div>
      </div>
    </section>`;
    view.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mode = b.dataset.m; draw(); });
    view.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { pendingGender = b.dataset.g; view.querySelectorAll('[data-g]').forEach(x => x.classList.toggle('on', x === b)); });
    const f = $('#af');
    f.onsubmit = async e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(f)), btn = f.querySelector('button');
      btn.disabled = true;
      try {
        if (mode === 'reset') { await Cloud.reset((d.email || '').trim()); draw('שלחנו קישור לאיפוס. בדקו גם בתיקיית הספאם.', true); mode = 'in'; return; }
        if (mode === 'up' && !pendingGender) { btn.disabled = false; f.querySelector('.amsg').textContent = 'בחרו איך לפנות אליכם.'; return; }
        if (mode === 'up') await Cloud.signUp((d.name || '').trim(), (d.email || '').trim(), d.pass || '');
        else await Cloud.signIn((d.email || '').trim(), d.pass || '');
      } catch (err) {
        draw(AUTH_ERR[err && err.code] || 'משהו השתבש. נסו שוב.');
        const em = $('#af [name=email]'); if (em) em.value = d.email || '';
      }
    };
  };
  draw();
}
function renderAccount() {
  const u = Cloud.user;
  view.innerHTML = `<a class="back" href="#home">${ic('back')} חזרה</a>
    <div class="qcard" style="margin-top:6px"><span class="muted small">החשבון שלי</span><h2>${esc(u.displayName || 'מטייל/ת')}</h2>
      <p style="margin:0" dir="ltr" class="en">${esc(u.email)}</p>
      <p class="muted small">${u.emailVerified ? 'המייל אומת.' : 'שלחנו לכם מייל לאימות הכתובת (לא חובה).'}</p>
      <p>רמה: <b>${LEVELS[S.level]}</b> · ביטויים בחזרה: <b>${Object.keys(S.cards).length}</b> · נקודות: <b>${S.xp}</b></p>
      <p class="muted small">ההתקדמות נשמרת אוטומטית בחשבון ומסתנכרנת בין מכשירים.</p>
      <button class="btn" id="out">התנתקות</button></div>`;
  $('#out').onclick = async () => {
    const button = $('#out'); button.disabled = true;
    clearTimeout(cloudT);
    try {
      if (syncState) {
        if (!persist(syncState)) { flash('לא ניתן לשמור התקדמות במכשיר. נסו שוב לפני ההתנתקות.'); button.disabled = false; return; }
        if (navigator.onLine) await Promise.race([flushSync(), new Promise(r => setTimeout(r, 1500))]);
      }
      await Cloud.signOut();
      location.hash = '#home';
    } catch (e) { button.disabled = false; flash('לא ניתן להתנתק כרגע. נסו שוב.'); }
  };
}

function renderHome() {
  const name = authMode() && Cloud.user ? (Cloud.user.displayName || '') : '';
  const today = dstr(new Date());
  // 1. איך לפנות
  if (!S.gender) {
    view.innerHTML = `<div class="solo journal-entry"><span class="entry-label" lang="en" dir="ltr">TRAVEL ENGLISH · DEPARTURE</span><span class="stampc">${ic('plane')}</span><h1>איך לפנות אליך?</h1><p>ככה נתאים את כל הניסוחים.</p>
      <div class="solo-actions"><button class="btn pri big" data-sg="m">מטייל (לשון זכר)</button><button class="btn pri big" data-sg="f">מטיילת (לשון נקבה)</button></div></div>`;
    view.querySelectorAll('[data-sg]').forEach(b => b.onclick = () => { setGender(b.dataset.sg); renderHome(); });
    return;
  }
  // 2. ברוכים הבאים: כולם מתחילים במסע 1
  if (!S.level) {
    view.innerHTML = `<div class="solo journal-entry"><span class="entry-label" lang="en" dir="ltr">TRAVEL ENGLISH · DEPARTURE</span><span class="stampc">${ic('suitcase')}</span><h1>${G('ברוך הבא', 'ברוכה הבאה')}${name ? ', ' + esc(name) : ''}!</h1><p>${G('מתחילים מהבסיס. מי שכבר יודע, יתקדם מהר.', 'מתחילות מהבסיס. מי שכבר יודעת, תתקדם מהר.')}</p>
      <div class="solo-actions"><button class="btn pri big" id="start">יוצאים למסע</button></div></div>`;
    $('#start').onclick = () => { S.level = 1; checkBadges(); save(); location.hash = '#go-' + STATIONS[0].id; };
    return;
  }
  // 3. סוף מסע: אוצר מילים ואז עלייה ברמה
  if (journeyDone()) {
    const L = JN(), sets = VOC[L] || [];
    const c = sets.findIndex((_, k) => !vocabSetDone(L, k));
    if (c >= 0) {
      view.innerHTML = `<div class="solo"><span class="stampc" style="--ink:var(--plum)">${ic('book')}</span><span class="solo-kicker">אוצר מילים · מסע ${L} · ${c + 1}/${sets.length}</span><h1>${esc(JR[c] ? JR[c].ch : '')}</h1><p>6 מילים חדשות מהמסע שעבר.</p>
        <div class="solo-actions"><a class="btn pri big" href="#vocab-${c}">ללמוד את המילים</a></div></div>`;
      return;
    }
    if (L < 3) {
      view.innerHTML = `<div class="solo"><div class="bigstamp" style="--x:1"><span>${ic('plane')}</span><b>מסע ${L} הושלם</b><small>${new Date().toLocaleDateString('he-IL')}</small></div><h1>${G('עלית', 'עלית')} רמה!</h1><p>מסע ${L + 1}: ${LEVELS[L + 1]}. אותן תחנות, משפטים חדשים.</p>
        <div class="solo-actions"><button class="btn pri big" id="up">יוצאים למסע ${L + 1}</button></div></div>`;
      $('#up').onclick = () => { S.level = L + 1; checkBadges(); save(); location.hash = '#go-' + STATIONS[0].id; };
      return;
    }
  }
  // 4. הצעד הבא בלבד
  const due = dueCards().length, ns = nextStation();
  const done = Math.min(todayN(), goalN());
  const meta = `<section class="daily-panel" aria-label="התקדמות יומית">
    <div class="daily-heading"><span>יעד היום · ${S.goalMin} דקות</span><b>${done}/${goalN()}</b></div>
    <progress value="${done}" max="${goalN()}" aria-label="התקדמות ביעד היומי"></progress>
    <div class="daily-heading muted small"><span>${streak()} ימים ברצף</span><span>${due} ביטויים לחזרה</span></div>
    <div class="quick-links"><a href="#lesson">${ic('book')} שיעור יומי</a><a href="#trip">${ic('plane')} הטיסה שלי</a><a href="#sos">${ic('cross')} שלף חירום</a></div>
    </section>${missionLink()}`;
  if (due >= 5 && S.lastReview !== today) {
    view.innerHTML = `<div class="solo"><span class="stampc" style="--ink:var(--blue)">${ic('book')}</span><h1>חזרה קצרה</h1><p>${due} ביטויים מחכים לרענון.</p>
      <div class="solo-actions"><a class="btn pri big" href="#review">להתחיל</a>${ns ? `<a class="linkb" href="#go-${ns.id}">לדלג להמשך המסע</a>` : ''}</div>${meta}</div>`;
    return;
  }
  if (!ns) {
    view.innerHTML = `<div class="solo"><span class="stampc">${ic('check')}</span><h1>סיימת את כל המסעות!</h1><p>ממשיכים בחזרה ובשיחות כדי לשמור על הכול טרי.</p><div class="solo-actions"><a class="btn pri big" href="#review">לחזרה</a></div>${meta}</div>`;
    return;
  }
  const st = stState(ns), comicNs = !!(window.ILLU && ILLU.has(ns.id));
  const pos = STATIONS.indexOf(ns) + 1, total = STATIONS.length, stamps = STATIONS.filter(sc => stamped(sc)).length;
  const code = 'J' + JN() + '–' + String(pos).padStart(2, '0');
  view.innerHTML = `<div class="journal-home">
    <header class="journal-heading"><div><div class="journal-eyebrow"><span lang="en" dir="ltr">TRAVEL ENGLISH / FIELD NOTES</span></div><h1>המסע שלך</h1><p>אנגלית שלומדים בדרך, תחנה אחר תחנה.</p></div><div class="journal-edition"><span>מסע</span><b>${String(JN()).padStart(2,'0')}</b><small>${LEVELS[JN()]}</small></div></header>
    <div class="journal-spread">
      <article class="journey-ticket" aria-label="התחנה הבאה">
        <div class="ticket-top"><span>התחנה הבאה · ${esc(chapterOf(ns.id))}</span><b dir="ltr">${code}</b></div>
        <div class="ticket-art">${comicNs ? `<figure class="scene">${ILLU.scene(ns.id, S.avatar || S.gender || 'm', {})}</figure>` : `<div class="ticket-compass"><svg viewBox="0 0 360 170" aria-hidden="true"><g fill="none" stroke="currentColor"><circle cx="180" cy="85" r="68"/><circle cx="180" cy="85" r="54" stroke-dasharray="2 6"/><path d="M180 7v18m0 120v18M102 85h18m120 0h18M126 31l12 12m84 84 12 12m0-108-12 12m-84 84-12 12"/><path d="M12 135Q88 158 110 104T180 85T250 61T348 35" stroke-dasharray="5 7" stroke-width="2"/><circle cx="12" cy="135" r="4"/><circle cx="348" cy="35" r="4"/></g></svg><span>${ic(ns.icon)}</span></div>`}<div class="ticket-postmark" aria-hidden="true"><span>TRAVEL</span><b>${String(pos).padStart(2,'0')}</b><span>ENGLISH</span></div></div>
        <div class="ticket-copy"><span class="ticket-en" lang="en" dir="ltr">${esc(ns.en)}</span><h2>${esc(ns.he)}</h2><p>${esc(STORY[ns.id] || '')}</p><a class="btn ticket-action" href="#go-${ns.id}">${st.learned || st.dlg ? 'להמשיך במסע' : 'יוצאים לדרך'}<span aria-hidden="true">←</span></a></div>
        <footer class="ticket-stub"><div><span>תחנה</span><b dir="ltr">${String(pos).padStart(2,'0')} / ${total}</b></div><div><span>ביטויים</span><b dir="ltr">${st.learned} / ${st.total}</b></div><div class="ticket-barcode" aria-hidden="true"></div></footer>
      </article>
      <aside class="journal-rail">
        <section class="journal-ledger" aria-label="התקדמות במסע"><div class="ledger-head"><span>יומן המסע</span><span dir="ltr">LOG / ${JN()}</span></div><div class="ledger-big"><b>${stamps}<small>/${total}</small></b><span>חותמות<br>בדרכון</span></div><div class="ledger-route" aria-hidden="true">${STATIONS.map(sc => `<i class="${stamped(sc) ? 'filled' : sc === ns ? 'here' : ''}"></i>`).join('')}</div><a class="ledger-link" href="#map">למסלול המלא <span aria-hidden="true">←</span></a></section>
        ${meta}
      </aside>
    </div>
  </div>`;
}
function renderMap() {
  const L = JN();
  view.innerHTML = `<div class="journal-map"><header class="journal-heading"><div><div class="journal-eyebrow" lang="en" dir="ltr">TRAVEL ENGLISH / ITINERARY</div><h1>מסע ${L} · ${LEVELS[L]}</h1><p>כל תחנה פותחת את הבאה. בסוף המסע מחכה אוצר מילים חדש.</p></div><div class="journal-edition"><span>חותמות</span><b>${STATIONS.filter(sc => stamped(sc)).length}</b><small>מתוך ${STATIONS.length}</small></div></header>
    <div class="row" style="margin-bottom:12px">${[1, 2, 3].map(n => `<span class="pill ${n < L || (n === L && journeyDone(n) && vocabDone(n)) ? 'ok' : ''}" style="${n === L ? 'border-color:var(--tag);color:var(--tag)' : ''}">${n < L ? ic('check') : ''}מסע ${n}</span>`).join('')}</div>
    ${tripCard()}<div style="height:10px"></div>${missionLink()}<div style="height:10px"></div>${journeyMap()}
    <a class="dest sosl" href="#s-emergency"><span class="ico">${ic('cross')}</span><span style="flex:1"><b>בעיות ומצבי חירום</b><span class="muted small">פתוח תמיד</span></span></a>
    <p class="foot muted small"><a href="#sos">שלף חירום</a> · <a href="#method">איך השיטה עובדת</a></p></div>`;
  view.querySelectorAll('.jn').forEach(a => { if (!a.classList.contains('lock')) a.href = '#go-' + a.dataset.id; });
  view.querySelectorAll('.jn.lock').forEach(a => a.onclick = e => { e.preventDefault(); const k = STATIONS.findIndex(x => x.id === a.dataset.id); flash('נפתח אחרי "' + STATIONS[k - 1].he + '"'); });
}

/* ---------- משימת שטח: שדה התעופה ---------- */
const missionKey = suffix => KEY + ':airport-mission-v1:' + (cloudUid || 'guest') + ':' + suffix;
function missionRecord() {
  const r = readLocal(missionKey('result'));
  return r && r.total === 8 && Number.isInteger(r.independent) && r.independent >= 0 && r.independent <= 8 ? r : null;
}
function missionLink() {
  const last = missionRecord();
  return `<a class="mission-invite" href="#mission-airport"><span class="mission-invite-icon">${ic('plane')}</span><span><small lang="en" dir="ltr">FIELD MISSION / 01</small><b>משימת שטח: שדה התעופה</b><span>${last ? 'הניסיון האחרון: '+last.independent+' מתוך 8 עצמאית' : '4 עמדות · 8 מצבים · מדברים באנגלית'}</span></span><span aria-hidden="true" class="mission-arrow">←</span></a>`;
}
function renderMission() {
  const M = window.AirportMission;
  const roles = ['צוות הצ׳ק־אין','צוות הביטחון','פקיד ביקורת הדרכונים','צוות העלייה למטוס'];
  const prior = readLocal(missionKey('session'));
  let state = prior && M.FLIGHTS.some(f=>f.flight===prior.flight?.flight && f.gate===prior.flight?.gate) && Number.isInteger(prior.index) && prior.index>=0 && prior.index<8 && Array.isArray(prior.results) && prior.context ? prior : null;
  let lastText = '', meaningOpen = false, hintOpen = false, started = false;
  const saveSession = () => { if (state && !M.finished(state)) writeLocal(missionKey('session'),state); };
  const start = () => {
    const previousFlight = state?.flight?.flight || missionRecord()?.flight;
    const candidates = M.FLIGHTS.map((f,i)=>({f,i})).filter(x=>x.f.flight!==previousFlight);
    const seed = candidates[Math.floor(Math.random()*candidates.length)].i;
    state = M.start(seed); lastText = ''; meaningOpen = hintOpen = false; started = true; saveSession(); draw(true,true);
  };
  const steps = (index, end=false) => `<ol class="mission-checkpoints" aria-label="עמדות בשדה">${M.STAGES.map((stage,i)=>{
    const done=end||i<index, active=!end&&i===index;
    return `<li class="${done?'passed':active?'current':''}" ${active?'aria-current="step"':''}><span class="m-checkpoint-icon">${done?ic('check'):ic(stage.icon)}</span><span class="m-checkpoint-name">${esc(stage.name)}</span><small dir="ltr">${String(i+1).padStart(2,'0')}</small></li>`;
  }).join('')}</ol>`;
  const boardingPass = (s, final=false) => {
    const seat = s.context.seat === 'aisle' ? s.flight.seat.slice(0,-1)+(s.flight.seat.endsWith('F')?'D':'C') : s.context.seat ? s.flight.seat : '—';
    return `<div class="mission-pass" aria-label="כרטיס עלייה למטוס לתרגול"><div class="m-pass-head"><span lang="en" dir="ltr">TRAVEL ENGLISH</span><span lang="en" dir="ltr">TRAINING PASS</span></div><div class="m-pass-route"><span>TERMINAL</span>${ic('plane')}<span>TAKE OFF</span></div><div class="m-pass-fields"><div><span>FLIGHT</span><b>${esc(s.flight.flight)}</b></div><div><span>SEAT</span><b>${esc(seat)}</b></div><div><span>GATE</span><b class="${s.index>=6?'gate-changed':''}">${esc(s.index>=6?s.flight.gate:'B12')}</b></div></div><div class="m-pass-stub"><i aria-hidden="true"></i><span>${final?'MISSION COMPLETE':'SIMULATION ONLY'}</span></div></div>`;
  };
  const speakAt = (root, text, slow=false, finalMood='neutral') => {
    if (!root?.isConnected) return;
    const svg = root.querySelector('svg[data-scene]');
    const id = svg?.dataset.scene;
    const spoken = Symbol(); root._spoken=spoken;
    if(svg) ILLU.setMood(svg,id,'them','talk');
    Promise.resolve(speak(text,slow)).catch(()=>{}).finally(()=>{
      if(root.isConnected&&root._spoken===spoken&&svg) ILLU.setMood(svg,id,'them',finalMood);
    });
  };
  function intro() {
    const last = missionRecord();
    view.innerHTML = `<div class="mission-page"><a class="back" href="#map">${ic('back')} למסע</a><header class="mission-title"><span class="mission-eyebrow">FIELD MISSION 01 · AIRPORT</span><h1>מוכנים להמריא?</h1><p>כאן לא בוחרים תשובה מרשימה. מדברים באנגלית, מתמודדים עם שאלות אמיתיות ומתקדמים משלב לשלב.</p></header>
      <div class="mission-intro-grid"><article class="mission-intro-art"><div class="mission-film-label"><span>THE TERMINAL</span><span>01 / 04</span></div><figure class="scene">${ILLU.scene('airport',S.avatar||S.gender||'m',{})}</figure><div class="mission-intro-caption"><span>הטיסה שלכם מחכה</span><small>CHECK-IN → BOARDING</small></div></article><div class="mission-info"><h2>כרטיס למשימה</h2><div class="mission-info-facts"><div><b>04</b><span>עמדות</span></div><div><b>08</b><span>שאלות</span></div><div><b>5–8</b><span>דקות משוערות</span></div></div><p>אפשר להקליד או להשתמש במיקרופון אם הדפדפן תומך. נסו לענות בלי רמזים — אפשר לתרגל שוב, בלי הגבלה.</p><button class="btn mission-primary" id="m-start">${prior&&state?'המשך משימה':'מתחילים במשימה'} <span aria-hidden="true">←</span></button>${state?'<button class="linkb" id="m-reset">משימה חדשה במקום הקודמת</button>':''}${last?`<p class="mission-last">ניסיון אחרון: ${last.independent}/8 תשובות עצמאיות</p>`:''}</div></div>
      <section class="mission-route-card"><h2>מסלול המשימה</h2>${steps(-1)}<p>הדיאלוג מגיב לבחירות שלכם. השער וכרטיס הטיסה הם חלק מתרגול דמיוני בלבד.</p></section><p class="mission-footnote">בדיקת התשובות מזהה ניסוחים וכוונות נפוצים, ולא בודקת הגייה או נותנת ציון רשמי באנגלית.</p></div>`;
    $('#m-start').onclick=()=>{if(state){started=true;draw(true,true);}else start();};
    const reset=$('#m-reset');if(reset)reset.onclick=start;
  }
  function draw(animateStage=false,autoplay=false) {
    if(!started||!state) return intro();
    if(M.finished(state))return finish();
    document.body.classList.add('in-flow');
    const q=M.current(state), stage=M.STAGES[q.stage], f=state.feedback, done=M.resolved(state);
    const av=S.avatar||S.gender||'m';
    view.innerHTML=`<div class="mission-page mission-running"><div class="mission-run-top"><a class="mission-exit" href="#home" aria-label="יציאה מהמשימה">✕</a><div class="mission-run-progress"><span>משימה 01 · שדה התעופה</span><progress value="${state.index+(done?1:0)}" max="8" aria-label="התקדמות במשימה"></progress></div><b dir="ltr">${state.index+1}/8</b></div>
      ${steps(q.stage)}
      <div class="mission-deck"><section class="mission-screen"><div class="mission-film-label"><span lang="en" dir="ltr">${stage.en}</span><span dir="ltr">0${q.stage+1} / 04</span></div><figure class="scene" id="mission-scene">${ILLU.scene(stage.scene,av,{them:done&&f.kind==='accepted'?'happy':f?.kind==='retry'?'confused':'neutral'})}</figure><div class="mission-scene-text"><b>${esc(stage.name)}</b><span>${esc(stage.desc)}</span></div>${boardingPass(state)}</section>
        <section class="mission-dialog" aria-label="שיחה עם הדמות"><div class="mission-actor"><span class="mission-live-dot"></span><span>${esc(roles[q.stage])}</span><small>ENGLISH</small></div><div class="mission-question" lang="en" dir="ltr">${esc(q.ask)}</div><div class="mission-audio"><button class="ib" id="m-play" aria-label="השמעת השאלה">${ic('speaker')}</button><button class="ib" id="m-slow" aria-label="השמעה איטית">${ic('slow')}</button><button class="linkb" id="m-meaning">${meaningOpen?'הסתרת תרגום':'מה שאלו?'}</button></div>
        ${meaningOpen?`<div class="mission-meaning">${esc(q.meaning)}</div>`:''}
        ${f?`<div class="mission-feedback ${f.kind}" role="status"><b>${f.kind==='accepted'?'התקבל!':f.kind==='retry'?'הפקיד צריך הבהרה':'משפט לדוגמה'}</b><p>${esc(f.note)}</p>${lastText?`<div class="mission-your-answer"><small>התשובה שלך</small><span lang="en" dir="auto">${esc(lastText)}</span></div>`:''}${f.reply?`<div class="mission-response" lang="en" dir="ltr">${esc(f.reply)}</div>`:''}</div>`:''}
        ${!done?`<div class="mission-answer"><label>התור שלכם · ענו באנגלית</label><div id="m-say"></div><div class="mission-help"><button class="linkb" id="m-hint">${hintOpen?'הסתרת רמז':'רמז קטן'}</button><button class="linkb" id="m-reveal">משפט לדוגמה</button></div>${hintOpen?`<div class="mission-hint">${esc(q.hint)}</div>`:''}<p class="mission-footnote">אפשר לענות ביותר מניסוח אחד.</p></div>`:`<button class="btn mission-primary" id="m-next">${state.index===7?'לסיכום המשימה':state.index%2===1?'לעמדה הבאה':'המשך השיחה'} <span aria-hidden="true">←</span></button>`}</section></div></div>`;
    const panel=$('#mission-scene'), svg=panel.querySelector('svg');
    const gateSign=svg.querySelector('[data-mission-gate]');if(gateSign)gateSign.textContent=state.flight.gate;
    if(animateStage||(done&&f.kind==='accepted')) ILLU.cue(svg);
    $('#m-play').onclick=()=>speakAt(panel,q.ask);
    $('#m-slow').onclick=()=>speakAt(panel,q.ask,true);
    $('#m-meaning').onclick=()=>{meaningOpen=!meaningOpen; if(meaningOpen)state=M.hint(state);saveSession();draw();$('#m-meaning').focus();};
    if(!done){
      const input=sayBox($('#m-say'),said=>{
        if(M.resolved(state))return;
        stopSpeak();lastText=said.slice(0,500);state=M.answer(state,lastText);saveSession();draw();
        if(M.resolved(state)){$('#m-next').focus();speakAt($('#mission-scene'),state.feedback.reply,false,'happy');}else $('#m-say input').focus();
      },'הקלידו או דברו באנגלית…');
      input.maxLength=500;
      $('#m-hint').onclick=()=>{hintOpen=!hintOpen;state=M.hint(state);saveSession();draw();$('#m-hint').focus();};
      $('#m-reveal').onclick=()=>{stopSpeak();state=M.reveal(state);lastText='';saveSession();draw();$('#m-next').focus();speakAt($('#mission-scene'),state.feedback.reply);};
      if(autoplay)speakAt(panel,q.ask);
    }else $('#m-next').onclick=()=>{stopSpeak();const previous=q.stage;state=M.next(state);lastText='';meaningOpen=hintOpen=false;saveSession();draw(!M.finished(state)&&M.current(state).stage!==previous,true);scrollTo(0,0);};
  }
  function finish() {
    document.body.classList.add('in-flow');stopSpeak();
    const result=M.summary(state);
    const saved = writeLocal(missionKey('result'),{...result,flight:state.flight.flight,at:Date.now()});
    removeLocal(missionKey('session'));
    view.innerHTML=`<div class="mission-page mission-finish"><div class="mission-result-header"><span class="mission-eyebrow" lang="en" dir="ltr">MISSION COMPLETE / 01</span><div class="mission-result-seal" aria-hidden="true">${ic('plane')}<span>COMPLETED</span></div><h1>הגעתם למטוס!</h1><p>כל ניסיון בשיחה הוא צעד לאנגלית שימושית יותר.</p></div>${steps(4,true)}<div class="mission-result-grid"><section class="mission-result-score"><h2>איך התמודדתם?</h2><div class="mission-scorebig"><b>${result.independent}<small>/8</small></b><span>תשובות עצמאיות<br>בניסיון ראשון</span></div><div class="mission-result-meters"><span><i class="independent"></i>${result.independent} עצמאיות</span><span><i class="guided"></i>${result.guided} אחרי תיקון או רמז</span><span><i class="revealed"></i>${result.revealed} משפט לדוגמה</span></div><div class="mission-score-track" aria-hidden="true">${state.results.map(r=>`<i class="${r.outcome}"></i>`).join('')}</div></section><section class="mission-stage-report"><h2>איפה כדאי לחזק?</h2>${result.stages.map((r,i)=>`<div class="mission-report-row"><span>${ic(M.STAGES[i].icon)}<b>${esc(M.STAGES[i].name)}</b></span><span class="${r.independent===2?'strong':'practice'}">${r.independent===2?'מצוין · 2/2':r.independent+'/2 · מומלץ לתרגל'}</span><a href="#s-${M.STAGES[i].practice||M.STAGES[i].scene}">לתרגול ←</a></div>`).join('')}</section></div><div class="mission-result-actions"><button class="btn mission-primary" id="m-again">עוד ניסיון <span aria-hidden="true">↻</span></button><a class="btn" href="#badges">לדרכון שלי</a><a class="linkb" href="#home">חזרה למסע</a></div><p class="mission-footnote">${saved?'התוצאה האחרונה נשמרה במכשיר הזה בלבד.':'הדפדפן לא אפשר לשמור את התוצאה.'} מדד העצמאות משקף את המשימה הזו, לא רמת אנגלית כוללת או הגייה.</p></div>`;
    $('#m-again').onclick=start;scrollTo(0,0);
  }
  intro();
}

/* ---------- נגן צעד-אחר-צעד ---------- */
function flow(steps, exit) {
  let k = 0;
  document.body.classList.add('in-flow');
  const draw = () => {
    stopSpeak();
    view.innerHTML = `<div class="flow"><div class="fl-top"><a class="fl-x" href="${exit}" aria-label="יציאה">✕</a><div class="bar flow-progress" role="progressbar" aria-label="התקדמות בתחנה" aria-valuemin="0" aria-valuemax="${steps.length}" aria-valuenow="${k+1}"><i style="--from:${k / steps.length};--to:${(k+1) / steps.length}"></i></div><span class="flow-count" dir="ltr">${k+1}/${steps.length}</span></div><div class="fl-body"></div></div>`;
    const body = view.querySelector('.fl-body'), step = k;
    steps[k](body, () => { if (body.isConnected && k === step) next(); });
    scrollTo(0, 0);
  };
  const next = () => { k++; if (k < steps.length) draw(); };
  draw();
}
// אחרי תשובה: משמיעים את התשובה הנכונה עד הסוף, ורק אז ממשיכים.
// תשובה נכונה ממשיכה לבד אחרי ההשמעה; בטעות מחכים ללחיצה, כדי שיהיה זמן לראות ולשמוע את הנכון.
function answerThen(el, ok, text, next) {
  let gone = false;
  const go = () => { if (!gone) { gone = true; next(); } };
  const btn = document.createElement('button');
  btn.className = 'btn pri big'; btn.textContent = 'המשך'; btn.onclick = go;
  const wrap = document.createElement('div'); wrap.className = 'solo-actions'; wrap.appendChild(btn);
  el.appendChild(wrap);
  let spoken = false;
  const after = () => { if (spoken) return; spoken = true; if (ok) setTimeout(go, 600); };
  speak(text).then(after, after);
  setTimeout(after, 12000);
}
// In-scene dialogue uses a comic speech strip rather than covering the artwork.
function paintSceneBubble(fig, say) {
  if (!fig) return;
  fig.querySelectorAll('.sbub').forEach(b => b.remove());
  if (!say) return;
  const b = document.createElement('div');
  b.className = 'sbub scene-strip ' + (say.think ? 'sb-think ' : 'sb-talk ') + say.who;
  const actor = document.createElement('span');
  actor.className = 'scene-actor';
  actor.textContent = say.who === 'you' ? (say.think ? 'המחשבה שלך' : 'התור שלך') : 'הדמות';
  const words = document.createElement('span');
  words.className = 'scene-words'; words.textContent = say.text;
  words.dir = say.think ? 'rtl' : 'ltr';
  words.lang = say.think ? 'he' : 'en';
  b.append(actor, words);
  fig.appendChild(b);
}
const goScene = (sc, m, say) => {
  const fig = $('#scene'); if (!fig) return;
  const svg = fig.querySelector('svg');
  if (svg?.dataset.scene !== sc.id) return;
  if (m) for (const w of ['you', 'them']) if (m[w]) ILLU.setMood(svg, sc.id, w, m[w]);
  if (m?.them === 'happy' || m?.you === 'happy') ILLU.cue(svg);
  if (say !== undefined) paintSceneBubble(fig, say);
};
/* מבחן קפיצה: מי שיודע את כל ביטויי התחנה מקבל חותמת מיד */
function testOut(sc, items, DL) {
  const qs = items.slice().sort(() => Math.random() - .5);
  const youLine = DL.lines.find(l => l[0] === 'you');
  let wrong = 0;
  const steps = qs.map(x => (el, next) => {
    const others = sc.phrases.filter(q => q !== x.p).sort(() => Math.random() - .5).slice(0, 2);
    const opts = [x.p, ...others].sort(() => Math.random() - .5);
    el.innerHTML = `<span class="solo-kicker">מבחן קפיצה</span><div class="thought big" data-raw>${esc(heb(x.p[2]))}</div>
      <div class="opts">${opts.map((o, i) => `<button class="btn" data-i="${i}"><span class="en">${esc(o[1])}</span></button>`).join('')}</div>`;
    el.querySelectorAll('.opts .btn').forEach(b => b.onclick = () => {
      const ok = opts[+b.dataset.i] === x.p;
      el.querySelectorAll('.opts .btn').forEach(q => q.disabled = true);
      b.classList.add(ok ? 'ok' : 'no'); el.querySelector(`[data-i="${opts.indexOf(x.p)}"]`).classList.add('ok');
      if (!ok) wrong++;
      answerThen(el, ok, x.p[1], next);
    });
  });
  if (youLine) steps.push((el, next) => {
    el.innerHTML = `<span class="solo-kicker">מבחן קפיצה · משפט מהשיחה</span><div class="thought big" data-raw>${esc(heb(youLine[2]))}</div><span class="muted small">אמרו או הקלידו באנגלית</span><div id="sb"></div><div id="rs"></div>`;
    sayBox($('#sb'), said => { const r = resultHtml(youLine[1], said); $('#rs').innerHTML = r.html; if (r.pct < 70) wrong++; setTimeout(next, 1400); });
  });
  steps.push(el => {
    if (!wrong) {
      items.forEach(x => { addCard(x.id); const c = S.cards[x.id]; c.reps = 2; c.iv = 7; c.due = Date.now() + 7 * 864e5; });
      S.dlg = S.dlg || {}; S.dlg[skey(sc)] = 1; activity(3); checkBadges(); save();
      setTimeout(() => $('#flash').classList.remove('on'), 700);
      const nx = STATIONS[STATIONS.indexOf(sc) + 1];
      el.innerHTML = `<div class="bigstamp stamp-fresh"><span>${ic(sc.icon)}</span><b></b><small>${new Date().toLocaleDateString('he-IL')}</small></div><h1>קפיצה מוצלחת!</h1><p>${G('ידעת', 'ידעת')} הכול. החותמת שלך.</p>
        <div class="solo-actions">${nx ? `<a class="btn pri big" href="#go-${nx.id}">לתחנה הבאה</a>` : `<a class="btn pri big" href="#home">לאוצר המילים של המסע</a>`}</div>`;
      el.querySelector('.bigstamp b').textContent = sc.he;
    } else {
      el.innerHTML = `<span class="stampc" style="--ink:var(--blue)">${ic('book')}</span><h1>כמעט!</h1><p>${wrong === 1 ? 'טעות אחת' : wrong + ' טעויות'}. נעבור על התחנה צעד אחר צעד.</p>
        <div class="solo-actions"><button class="btn pri big" id="again">להתחיל את התחנה</button></div>`;
      $('#again').onclick = () => { route(); };
    }
  });
  flow(steps, '#go-' + sc.id);
}

/* חבילת אוצר מילים אחרי מסע: מילה בכל מסך, ואז בדיקה קצרה */
function renderVocab(c) {
  const L = JN(), set = (VOC[L] || [])[c];
  if (!set || !journeyDone(L)) { location.hash = '#home'; return; }
  const steps = [];
  steps.push((el, next) => {
    el.innerHTML = `<span class="stampc" style="--ink:var(--plum)">${ic('book')}</span><span class="solo-kicker">אוצר מילים · מסע ${L}</span><h1>${esc(JR[c] ? JR[c].ch : '')}</h1><p>6 מילים שכדאי להכיר במצבים האלה.</p><div class="solo-actions"><button class="btn pri big" id="n">מתחילים</button></div>`;
    $('#n').onclick = next;
  });
  set.forEach((w, k) => steps.push((el, next) => {
    el.innerHTML = `<span class="solo-kicker">מילה ${k + 1} מתוך ${set.length}</span><div class="vword en" lang="en">${esc(w[0])}</div><div class="thought big" data-raw>${esc(w[1])}</div>
      <div class="speech"><span class="en" lang="en">${esc(w[2])}</span></div>
      <div class="row" style="justify-content:center"><button class="ib" id="pl" aria-label="השמעה">${ic('speaker')}</button><button class="ib" id="pls" aria-label="השמעה איטית">${ic('slow')}</button></div>
      <div class="solo-actions"><button class="btn pri big" id="n">הבא</button></div>`;
    $('#pl').onclick = () => speak(w[0] + '. ' + w[2]); $('#pls').onclick = () => speak(w[0], true);
    $('#n').onclick = () => { const id = `v${L}.${c}.${k}`; if (addCard(id)) grade(id, 2); next(); };
    speak(w[0] + '. ' + w[2]);
  }));
  set.slice().sort(() => Math.random() - .5).slice(0, 4).forEach(w => steps.push((el, next) => {
    const opts = [w, ...set.filter(o => o !== w).sort(() => Math.random() - .5).slice(0, 2)].sort(() => Math.random() - .5);
    el.innerHTML = `<span class="solo-kicker">איך אומרים?</span><div class="thought big" data-raw>${esc(w[1])}</div>
      <div class="opts">${opts.map((o, i) => `<button class="btn" data-i="${i}"><span class="en">${esc(o[0])}</span></button>`).join('')}</div>`;
    el.querySelectorAll('.opts .btn').forEach(b => b.onclick = () => {
      const ok = opts[+b.dataset.i] === w;
      el.querySelectorAll('.opts .btn').forEach(q => q.disabled = true);
      b.classList.add(ok ? 'ok' : 'no'); el.querySelector(`[data-i="${opts.indexOf(w)}"]`).classList.add('ok');
      if (ok) activity(); answerThen(el, ok, w[0], next);
    });
  }));
  steps.push(el => {
    S.vdone = S.vdone || {}; S.vdone[L + '.' + c] = Date.now(); activity(2); checkBadges(); save();
    const left = (VOC[L] || []).filter((_, k) => !vocabSetDone(L, k)).length;
    el.innerHTML = `<span class="stampc" style="--ink:var(--plum)">${ic('check')}</span><h1>6 מילים חדשות!</h1><p>${left ? `נשארו ${left} חבילות עד סוף המסע.` : 'סיימתם את אוצר המילים של המסע.'}</p>
      <div class="solo-actions"><a class="btn pri big" href="#home">${left ? 'לחבילה הבאה' : 'להמשך'}</a></div>`;
  });
  flow(steps, '#home');
}

function renderGo(sc) {
  if (!isOpen(sc)) {
    const k = STATIONS.indexOf(sc);
    view.innerHTML = `<div class="solo"><span class="stampc" style="--ink:var(--mute)">${ic('lock')}</span><h1>${esc(sc.he)}</h1><p>נפתח אחרי "${esc(STATIONS[k - 1].he)}".</p><div class="solo-actions"><a class="btn pri big" href="#go-${STATIONS[k - 1].id}">לתחנה הקודמת</a></div></div>`;
    return;
  }
  const av = S.avatar || S.gender || 'm', comic = !!(window.ILLU && ILLU.has(sc.id));
  const L = JN();
  const items = sc.phrases.map((p, i) => ({ p, id: sc.id + '.' + i })).filter(x => x.p[0] === L);
  const fresh = items.filter(x => !S.cards[x.id]);
  const learn = fresh.length ? fresh : items;
  // מסע 1: הדיאלוג הראשון; מסע 2: השני; מסע 3: הראשון, בלי בועת מחשבה בעברית (רק רמז לפי בקשה)
  const DL = sc.dialogues[L === 2 && sc.dialogues[1] ? 1 : 0], hard = L === 3;
  const pic = () => comic ? `<figure class="scene" id="scene">${ILLU.scene(sc.id, av, {})}</figure>` : `<span class="stampc">${ic(sc.icon)}</span>`;
  const steps = [];
  // פתיחה
  steps.push((el, next) => {
    el.innerHTML = `${pic()}<span class="solo-kicker">${esc(chapterOf(sc.id))}</span><h1>${esc(sc.he)}</h1><p>${esc(STORY[sc.id] || '')}</p>
      <div class="solo-actions"><button class="btn pri big" id="n">מתחילים</button>${!stamped(sc) ? `<button class="btn big" id="jump">${G('כבר יודע? מבחן קפיצה', 'כבר יודעת? מבחן קפיצה')}</button>` : ''}<a class="linkb" href="#s-${sc.id}">כל הביטויים של התחנה</a></div>`;
    $('#n').onclick = next;
    if (comic) ILLU.cue(el.querySelector('.scene svg'));
    const j = $('#jump'); if (j) j.onclick = () => testOut(sc, items, DL);
  });
  // ביטוי בכל מסך
  learn.forEach((x, n) => steps.push((el, next) => {
    el.innerHTML = `<span class="solo-kicker">ביטוי ${n + 1} מתוך ${learn.length}</span>
      <div class="thought big" data-raw>${esc(heb(x.p[2]))}</div>
      <div class="fl-en en" lang="en">${esc(x.p[1])}</div>
      <div class="row" style="justify-content:center"><button class="ib" id="pl" aria-label="השמעה">${ic('speaker')}</button><button class="ib" id="pls" aria-label="השמעה איטית">${ic('slow')}</button></div>
      <div id="sb"></div><div id="rs"></div>
      <div class="solo-actions"><button class="btn pri big" id="n">הבא</button></div>`;
    $('#pl').onclick = () => speak(x.p[1]); $('#pls').onclick = () => speak(x.p[1], true);
    sayBox($('#sb'), said => { $('#rs').innerHTML = resultHtml(x.p[1], said).html; activity(); }, 'אמרו את זה בקול…');
    $('#n').onclick = () => { if (addCard(x.id) || S.cards[x.id].reps === 0) grade(x.id, 2); next(); };
    speak(x.p[1]);
  }));
  // בדיקה קצרה
  if (learn.length >= 2) learn.slice(0, 3).forEach(x => steps.push((el, next) => {
    const others = sc.phrases.filter(q => q !== x.p).sort(() => Math.random() - .5).slice(0, 2);
    const opts = [x.p, ...others].sort(() => Math.random() - .5);
    el.innerHTML = `<span class="solo-kicker">איך אומרים?</span><div class="thought big" data-raw>${esc(heb(x.p[2]))}</div>
      <div class="opts">${opts.map((o, i) => `<button class="btn" data-i="${i}"><span class="en">${esc(o[1])}</span></button>`).join('')}</div>`;
    el.querySelectorAll('.opts .btn').forEach(b => b.onclick = () => {
      const ok = opts[+b.dataset.i] === x.p;
      el.querySelectorAll('.opts .btn').forEach(q => q.disabled = true);
      b.classList.add(ok ? 'ok' : 'no'); el.querySelector(`[data-i="${opts.indexOf(x.p)}"]`).classList.add('ok');
      if (ok) activity(); else if (S.cards[x.id]) S.cards[x.id].due = Date.now() + 10 * 60e3;
      answerThen(el, ok, x.p[1], next);
    });
  }));
  // הדיאלוג
  steps.push((el, next) => {
    el.innerHTML = `${pic()}<span class="solo-kicker">שיחה</span><h1>${esc(DL.title)}</h1><p>עכשיו התור שלכם לדבר.</p><div class="solo-actions"><button class="btn pri big" id="n">מתחילים</button></div>`;
    $('#n').onclick = next;
  });
  DL.lines.forEach((l, n) => steps.push((el, next) => {
    if (l[0] === 'them') {
      el.innerHTML = `${pic()}${comic ? '' : `<div class="speech"><span class="en" lang="en">${esc(l[1])}</span></div>`}
        <button class="linkb" id="tr">מה אמרו?</button><p class="muted" id="he" hidden data-raw>${esc(heb(l[2]))}</p>
        <div class="row" style="justify-content:center"><button class="ib" id="pl" aria-label="השמעה">${ic('speaker')}</button></div>
        <div class="solo-actions"><button class="btn pri big" id="n">המשך</button></div>`;
      $('#tr').onclick = () => { $('#he').hidden = false; $('#tr').hidden = true; };
      const readLine = () => { if (!el.isConnected) return; if (comic) goScene(sc, { them: 'talk' }); speak(l[1]).then(() => { if (comic && el.isConnected) goScene(sc, { them: 'neutral' }); }); };
      if (comic) goScene(sc, { them: 'neutral' }, { who: 'them', text: l[1] });
      const autoRead = setTimeout(readLine, 300);
      $('#pl').onclick = () => { clearTimeout(autoRead); readLine(); };
      $('#n').onclick = next;
    } else {
      el.innerHTML = hard
        ? `${pic()}<div class="thought big" data-raw id="th">?</div><span class="muted small">מה הייתם עונים? אמרו את זה באנגלית.</span><button class="linkb" id="hint">רמז בעברית</button>`
        : `${pic()}<div class="thought big" data-raw>${esc(heb(l[2]))}</div><span class="muted small">איך אומרים את זה באנגלית?</span>`;
      el.innerHTML += `
        <div id="sb"></div><div id="rs"></div>
        <div class="solo-actions"><button class="btn big" id="sh">הצג תשובה</button><button class="btn pri big" id="n" hidden>המשך</button></div>`;
      const hb = $('#hint'); if (hb) hb.onclick = () => { $('#th').textContent = heb(l[2]); hb.remove(); };
      if (comic) goScene(sc, { you: 'think' }, { who: 'you', text: hard ? '…?' : heb(l[2]), think: true });
      const done = pct => {
        $('#sh').hidden = true; const nb = $('#n'); nb.hidden = false; nb.focus();
        if (comic) { goScene(sc, { you: 'talk' }, { who: 'you', text: l[1] }); setTimeout(() => el.isConnected && goScene(sc, { them: pct >= 70 ? 'happy' : pct == null ? 'neutral' : 'confused', you: pct >= 70 ? 'happy' : 'neutral' }), 900); }
      };
      sayBox($('#sb'), said => { const r = resultHtml(l[1], said); $('#rs').innerHTML = r.html; activity(); done(r.pct); }, 'אמרו את זה בקול…');
      $('#sh').onclick = () => { $('#rs').innerHTML = `<div class="fl-en en" lang="en">${esc(l[1])}</div>`; speak(l[1]); done(null); };
      $('#n').onclick = next;
    }
  }));
  // חותמת
  steps.push(el => {
    const was = stamped(sc); S.dlg = S.dlg || {}; S.dlg[skey(sc)] = 1; activity(2);
    checkBadges(); save(); setTimeout(() => $('#flash').classList.remove('on'), 700);
    const nx = STATIONS[STATIONS.indexOf(sc) + 1], got = stamped(sc);
    el.innerHTML = got ? `<div class="bigstamp ${was ? '' : 'stamp-fresh'}"><span>${ic(sc.icon)}</span><b></b><small>${new Date().toLocaleDateString('he-IL')}</small></div>
        <h1>${was ? 'עוד סיבוב הושלם!' : 'חותמת חדשה בדרכון!'}</h1><p>${nx ? 'התחנה הבאה: ' + esc(nx.he) + '.' : 'סיימתם את מסע ' + JN() + '!'}</p>
        <div class="solo-actions">${nx ? `<a class="btn pri big" href="#go-${nx.id}">לתחנה הבאה</a>` : `<a class="btn pri big" href="#home">לאוצר המילים של המסע</a>`}<a class="linkb" href="#s-${sc.id}">שיחה חופשית עם הדמות</a></div>`
      : `<span class="stampc">${ic('check')}</span><h1>כל הכבוד!</h1><p>נשארו עוד ביטויים בתחנה לפני החותמת.</p><div class="solo-actions"><a class="btn pri big" href="#go-${sc.id}">להמשיך</a></div>`;
    const bb = el.querySelector('.bigstamp b'); if (bb) bb.textContent = sc.he;
  });
  flow(steps, '#home');
}

function stepPill(label, val, ok) { return `<span class="pill ${ok ? 'ok' : ''}">${ok ? ic('check') : ''}${label}${val && !ok ? ' ' + val : ''}</span>`; }
function nextCard(sc) {
  const st = stState(sc), i = STATIONS.indexOf(sc);
  return `<section class="next" aria-label="התחנה הבאה">
    <div class="next-ill"><span class="stampc">${ic(sc.icon)}</span><span class="next-no">תחנה ${i + 1} מתוך ${STATIONS.length}</span></div>
    <div class="next-body"><span class="small">התחנה הבאה · ${esc(chapterOf(sc.id))}</span><h2>${esc(sc.he)}</h2><p>${esc(STORY[sc.id] || '')}</p>
      <div class="steps">${stepPill('ביטויים', st.learned + '/' + st.total, st.learned >= st.total)}${stepPill('דיאלוג', '', st.dlg)}${stepPill('חותמת', '', st.complete)}</div>
      <a class="btn go" href="#s-${sc.id}">${st.learned || st.dlg ? 'ממשיכים בתחנה' : 'יוצאים לדרך'}</a></div>
  </section>`;
}
function journeyMap() {
  const ns = nextStation(); let n = 0;
  return `<div class="jmap">${JR.map(c => `<div class="jch"><span class="jch-t"><span aria-hidden="true">${String(JR.indexOf(c)+1).padStart(2,'0')}</span>${esc(c.ch)}</span>${c.ids.map(id => {
    const sc = SC.find(x => x.id === id); if (!sc) return '';
    const k = n++, st = stState(sc), open = isOpen(sc);
    const cls = stamped(sc) ? 'done' : sc === ns ? 'cur' : open ? 'open' : 'lock';
    const sub = cls === 'done' ? 'חותמת בדרכון' : cls === 'cur' ? 'אתם כאן' : cls === 'lock' ? 'נפתח בהמשך' : st.learned + '/' + st.total + ' ביטויים';
    return `<a class="jn ${cls}" href="#s-${id}" data-id="${id}" ${cls === 'cur' ? 'aria-current="step"' : ''} style="--ink:${INKS[k % 4]}"><span class="jdot">${cls === 'lock' ? ic('lock') : ic(sc.icon)}</span><span class="jl"><b>${esc(sc.he)}</b><small>${sub}</small></span><span class="jn-index" dir="ltr">${String(k+1).padStart(2,'0')}</span>${cls === 'done' ? '<span class="jstamp">✓</span>' : ''}</a>`;
  }).join('')}</div>`).join('')}</div>`;
}

/* --- מבחן מיון --- */
function renderTest() {
  let q = 0, right = 0;
  document.body.classList.add('in-flow');
  const draw = () => {
    if (q >= PT.length) {
      const lv = right <= 5 ? 1 : right <= 9 ? 2 : 3;
      S.level = lv; activity(3); checkBadges(); save();
      const tip = ['', 'נתחיל ממשפטי הישרדות קצרים.', 'נעבוד על שיחה שוטפת בלי לתרגם בראש.', 'נתמקד בניואנסים, נימוס ומיקוח.'][lv];
      view.innerHTML = `<div class="solo"><span class="stampc">${ic('check')}</span><span class="solo-kicker">${right} מתוך ${PT.length} תשובות נכונות</span><h1>הרמה שלכם: ${LEVELS[lv]}</h1><p>${tip}</p><div class="solo-actions"><a class="btn pri big" href="#go-${(nextStation() || STATIONS[0]).id}">יוצאים למסע</a></div></div>`;
      return;
    }
    const [text, opts, ans] = PT[q];
    const isHe = /[֐-׿]/.test(text);
    view.innerHTML = `<div class="qcard"><div class="row" style="justify-content:space-between"><span class="muted">שאלה ${q + 1} מתוך ${PT.length}</span><a class="back" href="#home">יציאה</a></div><div class="bar"><i style="width:${q / PT.length * 100}%"></i></div>
      <h2 ${isHe ? '' : 'class="en" style="text-align:left"'}>${esc(text)}</h2>
      <div class="opts">${opts.map((o, i) => `<button class="btn" data-i="${i}"><span ${/[֐-׿]/.test(o) ? '' : 'class="en"'}>${esc(heb(o))}</span></button>`).join('')}</div></div>`;
    view.querySelectorAll('.opts .btn').forEach(b => b.onclick = () => {
      const i = +b.dataset.i;
      view.querySelectorAll('.opts .btn').forEach(x => x.disabled = true);
      b.classList.add(i === ans ? 'ok' : 'no'); view.querySelector(`[data-i="${ans}"]`).classList.add('ok');
      if (i === ans) right++;
      setTimeout(() => { q++; draw(); }, 750);
    });
  };
  draw();
}

/* --- תרחיש --- */
function renderScenario(sc) {
  if (!isOpen(sc)) {
    const k = STATIONS.indexOf(sc);
    view.innerHTML = `<a class="back" href="#home">${ic('back')} למפת המסע</a><div class="qcard" style="margin-top:6px"><span class="stampc" style="--ink:var(--mute)">${ic('lock')}</span><h2 style="margin-top:12px">${esc(sc.he)}</h2><p>התחנה הזאת תיפתח אחרי שתקבלו חותמת ב"${esc(STATIONS[k - 1].he)}". ככה המסע מתקדם לפי סדר הטיול.</p><a class="btn pri" href="#s-${STATIONS[k - 1].id}">לתחנה הקודמת</a></div>`;
    return;
  }
  const st0 = stState(sc);
  let tab = st0.learned >= st0.total && !st0.dlg ? 'dialog' : 'phrases', filter = S.level || 0, di = 0;
  const pos = STATIONS.indexOf(sc);
  const comic = !!(window.ILLU && ILLU.has(sc.id));
  const mood = {};
  let sceneRoot;
  // A delayed callback may only update the comic that launched it.
  const setMood = (m, say) => {
    if (!sceneRoot?.isConnected) return;
    const svg = sceneRoot.querySelector('svg');
    if (!svg || svg.dataset.scene !== sc.id) return;
    for (const w of ['you', 'them']) if (m[w] && m[w] !== mood[w]) { mood[w] = m[w]; ILLU.setMood(svg, sc.id, w, m[w]); }
    if (m.them === 'happy' || m.you === 'happy') ILLU.cue(svg);
    if (say !== undefined) paintSceneBubble(sceneRoot, say);
  };
  const shell = () => {
    const st = stState(sc), nx = STATIONS[pos + 1];
    view.innerHTML = `<a class="back" href="#home">${ic('back')} למפת המסע</a>
      <div class="st-head"><span class="stampc">${ic(sc.icon)}</span><div><span class="small muted">${pos >= 0 ? 'תחנה ' + (pos + 1) + ' · ' : ''}${esc(chapterOf(sc.id))}</span><h1>${sc.he}</h1><span class="en muted">${sc.en}</span></div></div>
      ${comic ? `<figure class="scene" id="scene">${ILLU.scene(sc.id, S.avatar || S.gender || 'm', {})}${STORY[sc.id] ? `<figcaption class="caption">${esc(STORY[sc.id])}</figcaption>` : ''}</figure>
        ${S.avatar || S.gender ? '' : `<div class="note row" style="justify-content:space-between;margin-bottom:12px"><b>מי יוצא למסע?</b><span class="row"><button class="chip" data-av="m">מטייל</button><button class="chip" data-av="f">מטיילת</button></span></div>`}`
        : STORY[sc.id] ? `<p class="story">${esc(STORY[sc.id])}</p>` : ''}
      <div class="tabs" role="tablist">${[['phrases', '1 · ביטויים', st.learned >= st.total], ['dialog', '2 · דיאלוג', st.dlg], ['ai', '3 · שיחה עם הדמות', false]].map(([k, l, ok]) => `<button role="tab" aria-selected="${tab === k}" class="${tab === k ? 'on' : ''}" data-t="${k}">${l}${ok ? ' ✓' : ''}</button>`).join('')}</div>
      <div id="pane"></div>
      ${stamped(sc) && pos >= 0 ? `<div class="note sec row" style="justify-content:space-between"><span><b>יש לכם חותמת בתחנה הזאת.</b> ${nx ? 'התחנה הבאה: ' + esc(nx.he) : 'סיימתם את כל המסע!'}</span>${nx ? `<a class="btn pri" href="#s-${nx.id}">לתחנה הבאה</a>` : ''}</div>` : ''}`;
    view.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { stopSpeak(); tab = b.dataset.t; shell(); });
    view.querySelectorAll('[data-av]').forEach(b => b.onclick = () => { setGender(b.dataset.av); shell(); });
    sceneRoot = $('#scene'); delete mood.you; delete mood.them;
    if (comic && !shell.intro) { shell.intro = true; ILLU.cue(sceneRoot.querySelector('svg')); }
    ({ phrases, dialog, ai: aiPane })[tab]();
  };
  cur.rerender = () => { if (tab === 'ai') shell(); };

  function phrases() {
    const pane = $('#pane');
    const list = sc.phrases.map((p, i) => ({ p, i })).filter(x => !filter || x.p[0] <= filter);
    pane.innerHTML = `<div class="row" style="margin-bottom:12px">
        ${[0, 1, 2, 3].map(l => `<button class="chip ${filter === l ? 'on' : ''}" data-f="${l}">${l ? 'עד רמה ' + LEVELS[l] : 'הכול'}</button>`).join('')}
        <button class="chip ${S.hideEn ? 'on' : ''}" data-hide>מצב שליפה: הסתר אנגלית</button>
      </div>
      ${list.map(({ p, i }) => {
        const id = sc.id + '.' + i, has = !!S.cards[id];
        return `<div class="ph" data-id="${id}"><div class="row" style="justify-content:space-between"><span class="he">${esc(heb(p[2]))}</span><span class="lv">${LEVELS[p[0]]}</span></div>
          <span class="en ${S.hideEn ? 'hidden-en' : ''}" lang="en" title="${S.hideEn ? 'לחצו כדי לגלות' : ''}">${esc(p[1])}</span>
          <div class="tools"><button class="ib" data-play aria-label="השמעה">${ic('speaker')}</button><button class="ib" data-slow aria-label="השמעה איטית">${ic('slow')}</button>
          <button class="btn" data-try>${ic('mic')} תרגול הגייה</button>
          <button class="btn ${has ? '' : 'acc'}" data-add ${has ? 'disabled' : ''}>${ic(has ? 'check' : 'plus')} ${has ? 'בחזרה' : 'לחזרה'}</button></div>
          <div data-say></div><div data-res></div></div>`;
      }).join('')}
      <div class="row" style="margin-top:14px"><button class="btn pri" data-all>${ic('plus')} להוסיף את כל הביטויים שבמסך לחזרה</button></div>`;
    pane.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { filter = +b.dataset.f; phrases(); });
    pane.querySelector('[data-hide]').onclick = () => { S.hideEn = !S.hideEn; save(); phrases(); };
    pane.querySelector('[data-all]').onclick = () => { const was = stamped(sc); let n = 0; list.forEach(({ i }) => { if (addCard(sc.id + '.' + i)) n++; }); flash(n ? `נוספו ${n} ביטויים לחזרה` : 'כל הביטויים כבר בחזרה'); if (!afterProgress(sc, was)) shell(); };
    pane.querySelectorAll('.ph').forEach(el => {
      const { p } = phraseById(el.dataset.id), en = el.querySelector('.en');
      en.onclick = () => en.classList.remove('hidden-en');
      el.querySelector('[data-play]').onclick = () => speak(p[1]);
      el.querySelector('[data-slow]').onclick = () => speak(p[1], true);
      el.querySelector('[data-add]').onclick = () => { const was = stamped(sc); addCard(el.dataset.id); flash('נוסף לחזרה'); if (!afterProgress(sc, was)) shell(); };
      el.querySelector('[data-try]').onclick = () => {
        const box = el.querySelector('[data-say]');
        if (box.innerHTML) { box.innerHTML = ''; return; }
        sayBox(box, said => { const r = resultHtml(p[1], said); el.querySelector('[data-res]').innerHTML = r.html; en.classList.remove('hidden-en'); activity(); if (r.pct < 90) speak(p[1], true); }).focus();
      };
    });
  }

  function dialog() {
    const DL = sc.dialogues[di] || sc.dialogues[0], pane = $('#pane'), L = DL.lines;
    let mode = 'read', step = 0, playing = false, epoch = 0;
    const active = token => pane.isConnected && token === epoch;
    const draw = () => {
      const shown = mode === 'read' ? L : L.slice(0, step);
      pane.innerHTML = `${sc.dialogues.length > 1 ? `<div class="row" style="margin-bottom:10px">${sc.dialogues.map((d, n) => `<button class="chip ${n === di ? 'on' : ''}" data-di="${n}">${esc(d.title)}</button>`).join('')}</div>` : ''}<h3 style="margin-bottom:4px">${esc(DL.title)}</h3>
        <p class="muted" style="margin-top:0">${mode === 'read' ? 'שלב 1: האזינו וקראו (Shadowing — חזרו בקול אחרי כל שורה). שלב 2: שחקו את התפקיד שלכם.' : comic ? 'בבועת המחשבה מופיע מה שאתם רוצים להגיד. אמרו את זה באנגלית, ותראו איך הצד השני מגיב.' : 'אתם בכחול. קראו את ההנחיה בעברית ואמרו את המשפט באנגלית.'}</p>
        <div class="row" style="margin-bottom:14px">
          <button class="btn ${mode === 'read' ? 'pri' : ''}" data-m="read">קריאה והאזנה</button>
          <button class="btn ${mode === 'role' ? 'pri' : ''}" data-m="role">${ic('mic')} שחקו את התפקיד</button>
          ${mode === 'read' ? `<button class="btn" data-playall>${ic('speaker')} ${playing ? 'עצירה' : 'השמעת כל הדיאלוג'}</button>` : ''}
        </div>
        <div class="chat">${shown.map((l, k) => bubble(l, k)).join('')}</div>
        <div id="stage" style="margin-top:12px"></div>`;
      pane.querySelectorAll('[data-di]').forEach(b => b.onclick = () => { epoch++; stopSpeak(); playing = false; di = +b.dataset.di; dialog(); });
      pane.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { epoch++; stopSpeak(); playing = false; mode = b.dataset.m; step = 0; draw(); if (mode === 'role') advance(); });
      const pa = pane.querySelector('[data-playall]');
      if (pa) pa.onclick = async () => {
        if (playing) { epoch++; playing = false; stopSpeak(); if (comic) setMood({you:'neutral',them:'neutral'},null); draw(); return; }
        const token = ++epoch; playing = true; draw();
        for (let k = 0; k < L.length && playing && active(token); k++) { hi(k); if (comic) setMood(L[k][0] === 'you' ? { you: 'talk', them: 'neutral' } : { them: 'talk', you: 'neutral' }, { who: L[k][0], text: L[k][1] }); await speak(L[k][1]); if (!active(token)) return; if (comic) setMood({ you: 'neutral', them: 'neutral' }); await new Promise(r => setTimeout(r, L[k][0] === 'you' ? 1600 : 300)); }
        if (!active(token)) return; playing = false; hi(-1); if (comic) setMood({ you: 'neutral', them: 'neutral' }, null); draw();
      };
      const readOne = async (line, slow) => {
        if (mode === 'role') return speak(line[1], slow);
        const token = ++epoch; playing = false;
        if (comic) setMood({you:'neutral',them:'neutral',[line[0]]:'talk'}, {who:line[0],text:line[1]});
        await speak(line[1], slow);
        if (comic && active(token)) setMood({you:'neutral',them:'neutral'});
      };
      pane.querySelectorAll('[data-pl]').forEach(b => b.onclick = () => readOne(L[+b.dataset.pl],false));
      pane.querySelectorAll('[data-pls]').forEach(b => b.onclick = () => readOne(L[+b.dataset.pls],true));
    };
    const hi = k => pane.querySelectorAll('.chat > div').forEach((m, i) => m.classList.toggle('hl', i === k));
    const av = S.avatar || S.gender || 'm';
    const tools = k => `<div class="mt"><button class="ib" data-pl="${k}" aria-label="השמעה">${ic('speaker')}</button><button class="ib" data-pls="${k}" aria-label="השמעה איטית">${ic('slow')}</button></div>`;
    const cbubble = (l, k) => l[0] === 'you'
      ? `<div class="cl you"><span class="chead">${ILLU.head('you', sc.id, av, 'neutral')}</span><div class="cb"><div class="thought">${esc(heb(l[2]))}</div><div class="speech"><span class="en" lang="en">${esc(l[1])}</span></div>${tools(k)}</div></div>`
      : `<div class="cl them"><span class="chead">${ILLU.head('them', sc.id, av, 'neutral')}</span><div class="cb"><div class="speech"><span class="en" lang="en">${esc(l[1])}</span><span class="he">${esc(heb(l[2]))}</span></div>${tools(k)}</div></div>`;
    const bubble = (l, k) => comic ? cbubble(l, k) : `<div class="msg ${l[0]}"><span class="who">${l[0] === 'you' ? 'אתם' : 'הצד השני'}</span><span class="en" lang="en">${esc(l[1])}</span><span class="he">${esc(heb(l[2]))}</span><div class="mt"><button class="ib" data-pl="${k}" aria-label="השמעה">${ic('speaker')}</button><button class="ib" data-pls="${k}" aria-label="השמעה איטית">${ic('slow')}</button></div></div>`;
    async function advance() {
      const token = ++epoch;
      while (step < L.length && L[step][0] === 'them') { step++; draw(); if (comic) setMood({ them: 'talk', you: 'neutral' }, { who: 'them', text: L[step - 1][1] }); await speak(L[step - 1][1]); if (!active(token)) return; if (comic) setMood({ them: 'neutral' }); if (mode !== 'role') return; }
      if (comic && step < L.length) setMood({ you: 'think' }, { who: 'you', text: heb(L[step][2]), think: true });
      if (step >= L.length) { $('#stage').innerHTML = `<div class="prompt"><b>סיימתם את הדיאלוג!</b> נסו עכשיו את אותו מצב בשיחה חופשית עם AI.<div class="row" style="margin-top:10px"><button class="btn pri" data-again>שוב</button><button class="btn acc" data-goai>לשיחה עם הדמות</button></div></div>`; const was = stamped(sc); S.dlg = S.dlg || {}; S.dlg[skey(sc)] = 1; activity(2); afterProgress(sc, was);
        $('#stage [data-again]').onclick = () => { step = 0; draw(); advance(); };
        $('#stage [data-goai]').onclick = () => { tab = 'ai'; shell(); }; return; }
      const line = L[step];
      $('#stage').innerHTML = comic
        ? `<div class="prompt comic"><div class="cl you"><span class="chead">${ILLU.head('you', sc.id, av, 'neutral')}</span><div class="cb"><div class="thought big">${esc(heb(line[2]))}</div><div class="speech" data-sp hidden><span class="en" lang="en">${esc(line[1])}</span></div></div></div>
            <span class="muted small">אתם חושבים את זה בעברית. איך אומרים את זה באנגלית?</span><div data-say></div><div data-res></div>
            <div class="row" style="margin-top:10px"><span class="react" data-react></span><button class="btn" data-show>הצג תשובה</button><button class="btn pri" data-next hidden>המשך</button></div></div>`
        : `<div class="prompt"><span class="muted small">התור שלכם — איך אומרים:</span><div style="font-size:19px;font-weight:500" data-raw>${esc(heb(line[2]))}</div><div data-say></div><div data-res></div><div class="row" style="margin-top:10px"><button class="btn" data-show>הצג תשובה</button><button class="btn pri" data-next hidden>המשך</button></div></div>`;
      const st = $('#stage'), next = st.querySelector('[data-next]');
      const reveal = () => { next.hidden = false; next.focus(); const sp = st.querySelector('[data-sp]'); if (sp) sp.hidden = false; };
      const react = m => {
        if (!comic) return;
        setMood({ you: 'talk' }, { who: 'you', text: line[1] });
        const prompt = st.firstElementChild; setTimeout(() => { if (!prompt?.isConnected) return; setMood({ them: m, you: m === 'happy' ? 'happy' : 'neutral' }); const r = st.querySelector('[data-react]'); if (r) r.innerHTML = ILLU.head('them', sc.id, av, m); }, 900);
      };
      sayBox(st.querySelector('[data-say]'), said => { const r = resultHtml(line[1], said); st.querySelector('[data-res]').innerHTML = r.html; activity(); react(r.pct >= 70 ? 'happy' : 'confused'); reveal(); }).focus();
      st.querySelector('[data-show]').onclick = () => { st.querySelector('[data-res]').innerHTML = comic ? '' : `<div class="res en" style="text-align:left">${esc(line[1])}</div>`; speak(line[1]); react('neutral'); reveal(); };
      next.onclick = () => { step++; if (comic) setMood({ you: 'neutral', them: 'neutral' }, null); draw(); advance(); };
    }
    draw();
  }

  function aiPane() {
    const pane = $('#pane');
    if (!aiAvailable()) {
      pane.innerHTML = `<div class="note"><b>השיחה עם AI עוד לא מחוברת כאן.</b> בתצוגה בתוך Claude היא עובדת אוטומטית. באתר ב-Firebase היא עוברת דרך פונקציית השרת <span class="en">/api/ai</span> (ראו README).</div>`;
      return;
    }
    const log = [];
    const lv = S.level || 1;
    pane.innerHTML = `<p class="muted" style="margin-top:0">משחק תפקידים: ה-AI הוא <b>${esc(roleHe(sc))}</b>. דברו או הקלידו באנגלית. אחרי כל משפט שלכם תקבלו ניסוח טבעי יותר והסבר קצר בעברית. הרמה מותאמת ל: ${LEVELS[lv]}.</p>
      <div class="chat" id="log"></div>
      <div class="row" id="startRow"><button class="btn acc" id="start">${ic('chat')} שיחה בכתב ובדיבור</button>${canListen() ? `<button class="btn pri" id="call">${ic('phone')} שיחה קולית מלאה</button>` : ''}</div>
      ${canListen() ? '<p class="muted small" id="callNote">בשיחה קולית מדברים בלבד, כמו בטלפון. התיקונים והמשוב מגיעים בסוף, כדי לא לקטוע אתכם.</p>' : ''}
      <div class="sticky" id="composer" hidden><div id="sb"></div><div class="row" style="margin-top:8px"><button class="btn" id="hint">רמז: מה אפשר להגיד?</button><button class="btn" id="end">סיום ומשוב</button></div></div>`;
    const logEl = $('#log');
    const cb = $('#call'); if (cb) cb.onclick = () => callMode(sc);
    const add = html => { logEl.insertAdjacentHTML('beforeend', html); logEl.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return logEl.lastElementChild; };
    const transcript = () => recentTranscript(log);
    const base = `You are role-playing ${sc.role} in a short spoken English practice scene for a Hebrew-speaking traveler. Learner level: ${CEFR[lv]}. Stay in character, keep each reply to 1-3 short sentences, ask a question that moves the scene forward, and never switch to Hebrew in "reply".`;
    let busy = false;
    async function turn(extra) {
      if (busy) return; busy = true;
      const t = add(`<div class="typing">מקליד…</div>`);
      try {
        const prompt = `${base}\n\nConversation so far:\n${transcript() || '(none yet — open the scene with a natural greeting)'}\n\n${extra || ''}Return ONLY a JSON object: {"reply": "your next line in character", "reply_he": "Hebrew translation of reply", "better": "a more natural English version of the learner's LAST message, or empty string if it was already natural or there is no learner message", "note_he": "one short friendly sentence in Hebrew explaining the main mistake, or empty string"}`;
        const raw = await askAI(prompt);
        let j; try { j = parseJSON(raw) } catch (e) { j = null }
        if (!j || !j.reply) j = { reply: String(raw || '').trim(), reply_he: '', better: '', note_he: '' };
        t.remove();
        if (j.better && log.length && log[log.length - 1].who === 'me') {
          const f = add(`<div class="fix"><b>ניסוח טבעי יותר:</b> <span class="en"></span><span class="note-he" style="display:block"></span></div>`);
          f.querySelector('.en').textContent = j.better; f.querySelector('.note-he').textContent = j.note_he || '';
        }
        log.push({ who: 'ai', text: j.reply });
        const m = add(`<div class="msg them"><span class="who">${esc(roleHe(sc))}</span><span class="en" lang="en"></span><span class="he" hidden></span><div class="mt"><button class="ib" data-tr aria-label="תרגום">עב</button><button class="ib" data-pl aria-label="השמעה">${ic('speaker')}</button></div></div>`);
        m.querySelector('.en').textContent = j.reply; m.querySelector('.he').textContent = j.reply_he || '';
        m.querySelector('[data-tr]').onclick = () => { m.querySelector('.he').hidden = !m.querySelector('.he').hidden; };
        m.querySelector('[data-pl]').onclick = () => speak(j.reply);
        speak(j.reply);
      } catch (e) {
        t.remove();
        add(`<div class="fix">${e && e.code === 'rate_limited' ? (e.limit === 'daily' ? 'הגעתם למכסה היומית. נסו שוב מחר.' : 'יותר מדי בקשות ברצף. חכו רגע ונסו שוב.') : e && e.code === 'not_granted' ? 'השיחה עם AI לא אושרה בתצוגה הזו.' : 'משהו השתבש בחיבור ל-AI. נסו שוב.'}</div>`);
      }
      busy = false;
    }
    $('#start').onclick = async () => {
      $('#startRow').remove(); $('#composer').hidden = false;
      sayBox($('#sb'), said => {
        if (busy) return;
        if (!log.some(m => m.who === 'me')) { S.aiChats = (S.aiChats || 0) + 1; checkBadges(); save(); }
        log.push({ who: 'me', text: said });
        const m = add(`<div class="msg you"><span class="who">אתם</span><span class="en" lang="en"></span></div>`);
        m.querySelector('.en').textContent = said; activity();
        $('#sb input').value = ''; turn();
      });
      $('#hint').onclick = async () => {
        if (busy) return; busy = true;
        const h = add(`<div class="typing">חושב על רמז…</div>`);
        try {
          const raw = await askAI(`${base}\n\nConversation so far:\n${transcript()}\n\nSuggest two short, natural things the LEARNER could say next. Return ONLY JSON: {"options":[{"en":"...","he":"Hebrew translation"},{"en":"...","he":"..."}]}`);
          const j = parseJSON(raw); h.remove();
          const box = add(`<div class="fix"><b>אפשר להגיד:</b></div>`);
          (j && j.options || []).forEach(o => { const d = document.createElement('div'); d.innerHTML = `<span class="en"></span> — <span></span>`; d.children[0].textContent = o.en; d.children[1].textContent = o.he; box.appendChild(d); });
        } catch (e) { h.remove(); flash('לא הצלחנו להביא רמז'); }
        busy = false;
      };
      $('#end').onclick = async () => {
        if (busy || !log.some(m => m.who === 'me')) { flash('קודם תגידו משהו באנגלית'); return; }
        busy = true; const h = add(`<div class="typing">מכין משוב…</div>`);
        try {
          const raw = await askAI(`A Hebrew-speaking learner (${CEFR[lv]}) just practiced this travel role-play in English:\n${transcript()}\n\nWrite short, encouraging feedback IN HEBREW: 1) what they did well, 2) up to three mistakes with the corrected English, 3) two useful English phrases for this situation to learn next. Plain text, no markdown symbols, max 120 words.`);
          h.remove(); const f = add(`<div class="note" style="white-space:pre-wrap"></div>`); f.textContent = raw; activity(3);
        } catch (e) { h.remove(); flash('לא הצלחנו להכין משוב'); }
        busy = false;
      };
      await turn();
      const i = $('#sb input'); i && i.focus();
    };
  }
  shell();
}
/* ---------- שיחה קולית מלאה ---------- */
function callMode(sc) {
  const lv = S.level || 1, log = [], turns = [];
  let active = true, sess = null, state = 'thinking', showText = false, t0 = Date.now(), timer, usedTap = false;
  const base = `You are role-playing ${sc.role} in a spoken, phone-call-like English practice scene with a Hebrew-speaking traveler. Learner level: ${CEFR[lv]}. Stay in character. Speak naturally but keep each reply to 1-2 short sentences, and end with a question or prompt that keeps the scene going. No lists, emojis or stage directions.`;
  const transcript = () => recentTranscript(log);
  view.innerHTML = `<div class="call" data-state="thinking">
    <div class="call-top"><span class="muted small">שיחה קולית · ${esc(sc.he)}</span><span id="clock" class="small">0:00</span></div>
    <div class="avatar"><span class="ring"></span><span class="face">${ic(sc.icon)}</span></div>
    <h2 class="who">${esc(roleHe(sc))}</h2>
    <p class="status" id="st">מתחבר…</p>
    <div class="cap" id="cap" hidden></div>
    <div class="you" id="you"></div>
    <div class="call-ctl">
      <button class="ib big" id="txt" aria-label="הצגת טקסט">Aa</button>
      <button class="talk" id="talk" aria-label="דברו">${ic('mic')}</button>
      <button class="ib big" id="help" aria-label="רמז">?</button>
    </div>
    <button class="btn end" id="hang">סיום שיחה</button>
  </div>`;
  const el = view.querySelector('.call'), st = $('#st'), capEl = $('#cap'), youEl = $('#you'), talk = $('#talk');
  const set = (s, msg) => { state = s; el.dataset.state = s; st.textContent = msg; };
  timer = setInterval(() => { const sec = Math.floor((Date.now() - t0) / 1000); $('#clock').textContent = Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); }, 1000);
  cur.cleanup = () => { active = false; clearInterval(timer); try { sess && sess.stop() } catch (e) {} stopSpeak(); };

  async function aiTurn() {
    set('thinking', 'חושב…');
    const raw = await askAI(`${base}\n\nConversation so far:\n${transcript() || '(none yet — open the scene with a natural greeting)'}\n\nReturn ONLY a JSON object: {"reply": "your next spoken line in character", "reply_he": "Hebrew translation of reply", "better": "a more natural English version of the learner's LAST message, or empty string if it was natural or there is none", "note_he": "one short Hebrew sentence on the main mistake, or empty string"}`);
    let j; try { j = parseJSON(raw) } catch (e) { j = null }
    if (!j || !j.reply) j = { reply: String(raw || '').trim(), reply_he: '', better: '', note_he: '' };
    return j;
  }
  async function step() {
    if (!active) return;
    let j;
    try { j = await aiTurn(); } catch (e) {
      if (!active) return;
      set('idle', e && e.code === 'rate_limited' ? (e.limit === 'minute' ? 'יותר מדי בקשות ברצף. חכו רגע ונסו שוב.' : 'הגעתם למכסה היומית. נסו שוב מחר.') : 'בעיה בחיבור. לחצו על המיקרופון כדי לנסות שוב.');
      return;
    }
    if (!active) return;
    const last = turns[turns.length - 1];
    if (last && !last.better && (j.better || j.note_he)) { last.better = j.better || ''; last.note = j.note_he || ''; }
    log.push({ who: 'ai', text: j.reply });
    capEl.textContent = j.reply + (j.reply_he ? '\n' + j.reply_he : ''); capEl.hidden = !showText;
    youEl.textContent = '';
    set('speaking', 'מדבר…');
    await speak(j.reply);
    if (!active) return;
    startListening(true);
  }
  function startListening(auto) {
    if (!active) return;
    if (auto && (cap.dict || usedTap)) { set('tap', 'התור שלכם — לחצו על המיקרופון ודברו'); return; }
    set('listening', 'מקשיב… אפשר לעצור לחשוב');
    const heard = Date.now();
    try {
      sess = listen({
        onPartial: t => { youEl.textContent = t; },
        onEnd: (t, failed, conf) => {
          sess = null; if (!active) return;
          t = (t || '').trim();
          if (!t) { if (failed) usedTap = true; set('tap', failed ? 'לחצו על המיקרופון כדי לדבר' : 'לא שמענו. לחצו על המיקרופון ונסו שוב'); return; }
          youEl.textContent = t;
          if (!turns.length) { S.aiChats = (S.aiChats || 0) + 1; S.calls = (S.calls || 0) + 1; }
          turns.push({ text: t, conf, words: t.split(/\s+/).length, wait: Math.round((Date.now() - heard) / 1000), better: '', note: '' });
          log.push({ who: 'me', text: t }); activity();
          step();
        }
      });
    } catch (e) { usedTap = true; set('tap', 'לחצו על המיקרופון כדי לדבר'); }
  }
  talk.onclick = () => {
    if (state === 'idle') { step(); return; }
    if (state === 'listening' && sess) { sess.stop(); return; }
    if (state === 'speaking') { stopSpeak(); return; }
    if (state === 'tap') startListening(false);
  };
  $('#txt').onclick = () => { showText = !showText; capEl.hidden = !showText; $('#txt').classList.toggle('on', showText); };
  $('#help').onclick = async () => {
    if (state === 'thinking') return;
    const hb = $('#help'); hb.disabled = true;
    try {
      const raw = await askAI(`${base}\n\nConversation so far:\n${transcript()}\n\nSuggest one short, natural thing the LEARNER could say next. Return ONLY JSON: {"en":"...","he":"Hebrew translation"}`);
      const j = parseJSON(raw); if (j && j.en) { capEl.hidden = false; capEl.textContent = 'אפשר להגיד: ' + j.en + (j.he ? '\n' + j.he : ''); }
    } catch (e) { flash('לא הצלחנו להביא רמז'); }
    hb.disabled = false;
  };
  $('#hang').onclick = () => { const dur = Math.round((Date.now() - t0) / 1000); cur.cleanup(); cur.cleanup = null; callSummary(sc, lv, log, turns, dur); };
  step();
}
async function callSummary(sc, lv, log, turns, dur) {
  if (!turns.length) { location.hash = '#s-' + sc.id; route(); return; }
  const words = turns.reduce((a, t) => a + t.words, 0), confs = turns.map(t => t.conf).filter(c => c != null);
  const clarity = confs.length ? Math.round(confs.reduce((a, b) => a + b, 0) / confs.length * 100) : null;
  const avgWords = Math.round(words / turns.length * 10) / 10;
  const fixes = turns.filter(t => t.better);
  activity(3); checkBadges(); save();
  view.innerHTML = `<a class="back" href="#s-${sc.id}">${ic('back')} חזרה ל${esc(sc.he)}</a>
    <div class="qcard" style="margin-top:6px"><span class="muted small">סיכום שיחה קולית · ${esc(roleHe(sc))}</span><h2>כל הכבוד על השיחה!</h2>
      <div class="fields" style="border:0;padding:0">
        <div><span>משך</span><b>${Math.floor(dur / 60)}:${String(dur % 60).padStart(2, '0')}</b></div>
        <div><span>משפטים שלכם</span><b>${turns.length}</b></div>
        <div><span>מילים למשפט</span><b>${avgWords}</b></div>
        <div><span>בהירות דיבור</span><b>${clarity == null ? '—' : clarity + '%'}</b></div>
      </div>
      <p class="muted small">"בהירות דיבור" היא עד כמה זיהוי הדיבור היה בטוח במה שאמרתם. זה מדד גס להגייה, לא ציון מדויק.</p></div>
    ${fixes.length ? `<section class="sec"><h2>ניסוחים טבעיים יותר</h2><div class="chat" id="fx"></div></section>` : ''}
    <section class="sec note"><b>משוב מהמורה</b><div id="fb" style="white-space:pre-wrap;margin-top:6px" class="muted">מכין משוב…</div></section>
    <section class="sec row"><button class="btn pri" id="again">${ic('phone')} עוד שיחה</button><a class="btn" href="#s-${sc.id}">חזרה לתרחיש</a></section>`;
  const fx = $('#fx');
  if (fx) fixes.forEach(t => {
    const d = document.createElement('div'); d.className = 'note';
    d.innerHTML = `<div class="muted small">אמרתם:</div><div class="en" style="text-align:left"></div><div class="small" style="margin-top:6px">טבעי יותר:</div><div class="en" style="text-align:left;font-weight:500"></div><div class="small muted nt"></div><button class="ib" style="margin-top:6px" aria-label="השמעה">${ic('speaker')}</button>`;
    const e = d.querySelectorAll('.en'); e[0].textContent = t.text; e[1].textContent = t.better; d.querySelector('.nt').textContent = t.note || '';
    d.querySelector('button').onclick = () => speak(t.better); fx.appendChild(d);
  });
  $('#again').onclick = () => callMode(sc);
  try {
    const stats = `turns: ${turns.length}, avg words per turn: ${avgWords}, speech-recognition confidence: ${clarity == null ? 'unknown' : clarity + '%'}, seconds to answer per turn: ${turns.slice(-20).map(t => t.wait).join(', ')}`;
    const raw = await askAI(`A Hebrew-speaking learner (${CEFR[lv]}) just finished a SPOKEN role-play (${sc.en}). Their lines were captured by speech recognition, so ignore punctuation and capitalization.\nStats: ${stats}\nTranscript:\n${recentTranscript(log)}\n\nWrite short, encouraging spoken-skills feedback IN HEBREW: 1) fluency (sentence length, hesitation), 2) clarity, and if the recognized text suggests a mispronounced word (a wrong but similar-sounding word), mention it, 3) one concrete tip for next time. Plain text, no markdown symbols, max 110 words.`);
    const fb = $('#fb'); if (fb) { fb.classList.remove('muted'); fb.textContent = String(raw).trim(); }
  } catch (e) { const fb = $('#fb'); if (fb) fb.textContent = 'לא הצלחנו להכין משוב הפעם.'; }
}

function afterProgress(sc, was = stamped(sc)) {
  checkBadges(); save();
  if (!was && stamped(sc) && STATIONS.includes(sc)) { stampModal(sc); return true; }
  return false;
}
function stampModal(sc) {
  const nx = STATIONS[STATIONS.indexOf(sc) + 1];
  const d = document.createElement('div'); d.className = 'modal';
  d.innerHTML = `<div class="modal-box" role="dialog" aria-label="חותמת חדשה"><div class="bigstamp stamp-fresh"><span>${ic(sc.icon)}</span><b></b><small>${new Date().toLocaleDateString('he-IL')}</small></div>
    <h2>חותמת חדשה בדרכון!</h2><p>${nx ? 'נפתחה התחנה הבאה: <b></b>' : 'סיימתם את כל המסע. כל הכבוד!'}</p>
    <div class="row" style="justify-content:center">${nx ? `<a class="btn pri" href="#s-${nx.id}">לתחנה הבאה</a>` : ''}<button class="btn" data-x>${nx ? 'להישאר כאן' : 'סגירה'}</button></div></div>`;
  d.querySelector('.bigstamp b').textContent = sc.he;
  if (nx) d.querySelector('p b').textContent = nx.he;
  const close = () => d.remove();
  d.querySelector('[data-x]').onclick = () => { close(); route(); };
  d.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  document.body.appendChild(d);
  setTimeout(() => $('#flash').classList.remove('on'), 700);
}

function roleHe(sc) {
  return { airport: 'פקיד ביקורת גבולות / דלפק צ׳ק-אין', hotel: 'פקידת קבלה במלון', restaurant: 'מלצר', transport: 'נהג מונית / קופאי ברכבת', directions: 'מקומי ברחוב', shopping: 'מוכר בשוק', emergency: 'רוקחת / שוטר', smalltalk: 'מטייל אחר בהוסטל', carrental: 'נציג השכרת רכב', packing: 'נציגת הזמנות במלון', security: 'מאבטח בשדה התעופה', plane: 'דיילת', arrival: 'נציג שירותי מזוודות', departure: 'פקיד קבלה בצ׳ק-אאוט', sightseeing: 'קופאי במוזיאון / מדריך', money: 'פקיד בנק / חלפן', connect: 'מוכר בחנות סלולר', activities: 'נציג טיולים מאורגנים' }[sc.id] || 'דמות מקומית';
}

/* --- חזרה יומית --- */
function renderReview() {
  const queue = dueCards().sort(() => Math.random() - .5);
  const total = queue.length; let done = 0;
  const draw = () => {
    if (!queue.length) {
      if (total) { S.lastReview = dstr(new Date()); save(); }
      const all = Object.values(S.cards);
      const next = all.length ? Math.min(...all.map(c => c.due)) : 0;
      const when = next ? new Date(next).toLocaleString('he-IL', { weekday: 'long', hour: '2-digit', minute: '2-digit' }) : '';
      view.innerHTML = `<div class="qcard"><h2>${total ? `כל הכבוד! סיימתם ${total} כרטיסים.` : all.length ? 'אין כרטיסים לחזרה כרגע' : 'עוד אין כרטיסים בחזרה'}</h2>
        <p>${all.length ? `החזרה הבאה: ${esc(when)}.` : 'הביטויים שתלמדו במסע יחכו כאן לחזרה.'}</p>
        <a class="btn pri" href="#home">להמשך</a></div>`;
      return;
    }
    const id = queue[0], x = phraseById(id);
    if (!x) { delete S.cards[id]; save(); queue.shift(); return draw(); }
    const { sc, p } = x;
    view.innerHTML = `<div class="qcard"><div class="row" style="justify-content:space-between"><span class="muted">${done + 1} מתוך ${total} · ${sc.he}</span><a class="back" href="#home">יציאה</a></div>
      <div class="bar"><i style="width:${done / total * 100}%"></i></div>
      <span class="muted small" style="display:block;margin-top:16px">איך אומרים באנגלית?</span><h2 data-raw>${esc(heb(p[2]))}</h2>
      <div id="sb"></div><div id="rs"></div>
      <div class="row" style="margin-top:12px" id="showRow"><button class="btn pri" id="show">הצג תשובה</button></div>
      <div id="ans" hidden><div class="res"><span class="en" lang="en" style="font-size:20px;font-weight:500;display:block;text-align:left">${esc(p[1])}</span><div class="row" style="margin-top:6px"><button class="ib" id="pl" aria-label="השמעה">${ic('speaker')}</button><button class="ib" id="pls" aria-label="השמעה איטית">${ic('slow')}</button></div></div>
        <div class="grades"><button class="btn" data-g="0">שכחתי<small>עוד 10 דק׳</small></button><button class="btn" data-g="1">קשה<small>בקרוב</small></button><button class="btn" data-g="2">ידעתי<small>מרווח רגיל</small></button><button class="btn" data-g="3">קל<small>מרווח ארוך</small></button></div></div></div>`;
    const show = () => { $('#ans').hidden = false; $('#showRow').hidden = true; speak(p[1]); };
    sayBox($('#sb'), said => { $('#rs').innerHTML = resultHtml(p[1], said).html; show(); });
    $('#show').onclick = show;
    $('#pl').onclick = () => speak(p[1]); $('#pls').onclick = () => speak(p[1], true);
    view.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
      const g = +b.dataset.g; grade(id, g); queue.shift();
      if (g === 0) queue.push(id); else done++;
      draw();
    });
  };
  draw();
}

/* --- שיעור יומי --- */
function nextUnit() {
  const lvl = Math.max(1, S.level || 1), t = tripInfo();
  const tripActive = t && t.active && !t.onTrip;
  const order = tripActive ? t.focus.concat(STATIONS.filter(x => isOpen(x) && !t.focus.includes(x))) : STATIONS.filter(isOpen);
  const size = tripActive ? t.perDay : ({ 5: 2, 10: 3, 20: 6 }[S.goalMin] || 3);
  for (const sc of order) {
    const focus = tripActive && t.focus.includes(sc);
    const c = sc.phrases.map((p, i) => ({ sc, p, i, id: sc.id + '.' + i }))
      .filter(x => (focus ? x.p[0] <= lvl : x.p[0] === lvl) && !S.cards[x.id]);
    if (c.length) return { sc, fresh: c.slice(0, size) };
  }
  return { sc: null, fresh: [] };
}
function lessonCard() {
  const done = S.lastLesson === dstr(new Date()), u = nextUnit(), due = dueCards().length;
  return `<section class="lesson sec" style="margin-top:16px">
    <div><span class="small">${done ? 'השיעור של היום הושלם ✓' : 'השיעור היומי · כ-' + S.goalMin + ' דקות'}</span>
    <h2>${done ? 'כל הכבוד! רוצים עוד סיבוב?' : u.sc ? 'היום: ' + esc(u.sc.he) : 'חזרה על כל מה שלמדתם'}</h2>
    <p>${u.fresh.length ? u.fresh.length + ' ביטויים חדשים' : 'אין ביטויים חדשים'}${due ? ' · ' + Math.min(due, 6) + ' לחזרה' : ''} · חידון קצר</p></div>
    <a class="btn" href="#lesson">${done ? 'עוד שיעור' : 'להתחיל'}</a></section>`;
}
function renderLesson() {
  const u = nextUnit(), due = dueCards().slice(0, 6);
  const steps = [];
  u.fresh.forEach(x => steps.push({ t: 'learn', x }));
  due.forEach(id => { const r = phraseById(id); if (r) steps.push({ t: 'review', id, x: { sc: r.sc, p: r.p, id } }); });
  u.fresh.forEach(x => steps.push({ t: 'quiz', x }));
  if (!steps.length) {
    const ns = nextStation();
    view.innerHTML = ns ? `<div class="qcard"><h2>כל הביטויים של התחנה נלמדו</h2><p>כדי לקבל חותמת בדרכון ולפתוח את התחנה הבאה, תרגלו את הדיאלוג ב"${esc(ns.he)}".</p><a class="btn pri" href="#s-${ns.id}">לדיאלוג</a></div>`
      : `<div class="qcard"><h2>למדתם הכול ואין כרגע מה לחזור!</h2><p>נסו שיחה קולית עם אחת הדמויות.</p><a class="btn pri" href="#home">למפת המסע</a></div>`;
    return;
  }
  let k = 0, good = 0;
  const head = () => `<div class="row" style="justify-content:space-between"><span class="muted">שיעור יומי${u.sc ? ' · ' + esc(u.sc.he) : ''} · ${k + 1}/${steps.length}</span><a class="back" href="#home">יציאה</a></div><div class="bar"><i style="width:${k / steps.length * 100}%"></i></div>`;
  const next = () => { k++; draw(); };
  function draw() {
    stopSpeak();
    if (k >= steps.length) {
      const first = S.lastLesson !== dstr(new Date());
      S.lessons = (S.lessons || 0) + 1; S.lastLesson = dstr(new Date()); activity(3);
      view.innerHTML = `<div class="qcard"><span class="muted">השיעור הושלם</span><h2>${first ? 'מעולה! עוד יום ברצף' : 'סיבוב נוסף הושלם'}</h2>
        <p>למדתם ${u.fresh.length} ביטויים חדשים, חזרתם על ${due.length}, ועניתם נכון על ${good} מתוך ${u.fresh.length} שאלות בחידון.</p>
        <p>רצף: <b>${streak() === 1 ? 'יום אחד' : streak() + ' ימים'}</b> · יעד יומי: <b>${Math.min(todayN(), goalN())}/${goalN()}</b></p>
        <div class="row">${u.sc ? `<a class="btn acc" href="#s-${u.sc.id}">לתרגל דיאלוג ושיחה עם AI על ${esc(u.sc.he)}</a>` : ''}<a class="btn" href="#home">לדף הבית</a></div></div>`;
      return;
    }
    const st = steps[k], p = st.x.p;
    if (st.t === 'learn') {
      view.innerHTML = `<div class="qcard">${head()}<span class="lv" style="display:inline-block;margin-top:14px">ביטוי חדש</span>
        <h2 style="margin-top:8px" data-raw>${esc(heb(p[2]))}</h2><div class="res"><span class="en" lang="en" style="font-size:21px;font-weight:500;display:block;text-align:left">${esc(p[1])}</span>
        <div class="row" style="margin-top:6px"><button class="ib" id="pl" aria-label="השמעה">${ic('speaker')}</button><button class="ib" id="pls" aria-label="השמעה איטית">${ic('slow')}</button><span class="muted small">האזינו ואמרו בקול</span></div></div>
        <div id="sb"></div><div id="rs"></div><div class="row" style="margin-top:12px"><button class="btn pri" id="nx">הבא</button></div></div>`;
      $('#pl').onclick = () => speak(p[1]); $('#pls').onclick = () => speak(p[1], true);
      sayBox($('#sb'), said => { $('#rs').innerHTML = resultHtml(p[1], said).html; activity(); });
      $('#nx').onclick = () => { if (addCard(st.x.id) || S.cards[st.x.id].reps === 0) grade(st.x.id, 2); next(); };
      speak(p[1]);
    } else if (st.t === 'review') {
      view.innerHTML = `<div class="qcard">${head()}<span class="lv" style="display:inline-block;margin-top:14px">חזרה</span>
        <h2 style="margin-top:8px" data-raw>${esc(heb(p[2]))}</h2><div id="sb"></div><div id="rs"></div>
        <div class="row" style="margin-top:12px" id="showRow"><button class="btn pri" id="show">הצג תשובה</button></div>
        <div id="ans" hidden><div class="res"><span class="en" lang="en" style="font-size:20px;font-weight:500;display:block;text-align:left">${esc(p[1])}</span></div>
        <div class="grades"><button class="btn" data-g="0">שכחתי</button><button class="btn" data-g="1">קשה</button><button class="btn" data-g="2">ידעתי</button><button class="btn" data-g="3">קל</button></div></div></div>`;
      const show = () => { $('#ans').hidden = false; $('#showRow').hidden = true; speak(p[1]); };
      sayBox($('#sb'), said => { $('#rs').innerHTML = resultHtml(p[1], said).html; show(); });
      $('#show').onclick = show;
      view.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { grade(st.id, +b.dataset.g); next(); });
    } else {
      const others = st.x.sc.phrases.filter(q => q !== p).sort(() => Math.random() - .5).slice(0, 2);
      const opts = [p, ...others].sort(() => Math.random() - .5);
      view.innerHTML = `<div class="qcard">${head()}<span class="lv" style="display:inline-block;margin-top:14px">חידון</span>
        <h2 style="margin-top:8px" data-raw>${esc(heb(p[2]))}</h2><div class="opts">${opts.map((o, i) => `<button class="btn" data-i="${i}"><span class="en">${esc(o[1])}</span></button>`).join('')}</div></div>`;
      view.querySelectorAll('.opts .btn').forEach(b => b.onclick = () => {
        const ok = opts[+b.dataset.i] === p;
        view.querySelectorAll('.opts .btn').forEach(x => x.disabled = true);
        b.classList.add(ok ? 'ok' : 'no'); view.querySelector(`[data-i="${opts.indexOf(p)}"]`).classList.add('ok');
        if (ok) { good++; activity(); } else if (S.cards[st.x.id]) S.cards[st.x.id].due = Date.now() + 10 * 60e3;
        answerThen(view.querySelector('.qcard'), ok, p[1], next);
      });
    }
  }
  draw();
}

/* --- מצב לפני טיסה --- */
const TRIP_TYPES = {
  city: ['חופשה עירונית', ['sightseeing', 'shopping', 'directions', 'restaurant']],
  nature: ['טבע וטיולים', ['activities', 'carrental', 'directions']],
  family: ['משפחה עם ילדים', ['emergency', 'activities', 'restaurant', 'hotel']],
  business: ['נסיעת עסקים', ['smalltalk', 'transport', 'connect', 'hotel']],
  backpack: ['תרמילאות', ['smalltalk', 'transport', 'money', 'activities']]
};
const TRIP_BASE = ['packing', 'airport', 'security', 'plane', 'arrival', 'transport', 'hotel', 'restaurant', 'emergency', 'money', 'connect', 'departure'];
const SURVIVAL = [
  ["I don't understand.", 'אני לא מבין.'],
  ['Could you speak more slowly, please?', 'אפשר לדבר לאט יותר, בבקשה?'],
  ['Could you write it down, please?', 'אפשר לכתוב את זה, בבקשה?'],
  ["Sorry, my English isn't very good.", 'סליחה, האנגלית שלי לא כל כך טובה.'],
  ['Does anyone here speak Hebrew?', 'מישהו פה מדבר עברית?']
];
const SOS_IDS = ['emergency.0', 'emergency.1', 'emergency.3', 'emergency.2', 'emergency.4', 'emergency.6', 'money.9', 'directions.7', 'emergency.5', 'hotel.0', 'transport.1', 'connect.2'];
function parseDay(v) { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
function tripInfo() {
  const t = S.trip; if (!t || !t.date) return null;
  const d = parseDay(t.date); if (!d) return null;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const daysLeft = Math.round((d - today) / 864e5);
  const ids = []; (t.types || []).forEach(k => TRIP_TYPES[k] && TRIP_TYPES[k][1].forEach(x => ids.includes(x) || ids.push(x)));
  TRIP_BASE.forEach(x => ids.includes(x) || ids.push(x));
  const focus = ids.map(id => SC.find(x => x.id === id)).filter(Boolean).sort((a, b) => (STATIONS.indexOf(a) + 99) % 99 - (STATIONS.indexOf(b) + 99) % 99);
  const lvl = Math.max(1, S.level || 1);
  const all = []; focus.forEach(sc => sc.phrases.forEach((p, i) => { if (p[0] <= lvl) all.push(sc.id + '.' + i); }));
  const learned = all.filter(id => S.cards[id]).length, left = all.length - learned;
  const required = Math.ceil(left / Math.max(1, daysLeft));
  const perDay = Math.min(8, Math.max(3, required));
  return { t, daysLeft, focus, total: all.length, learned, left, perDay, required, active: daysLeft >= 0, onTrip: daysLeft <= 0 };
}
function tripCard() {
  const i = tripInfo();
  if (!i) return `<a class="dest" href="#trip" style="margin-top:16px;border-style:dashed"><span class="ico" style="background:var(--tag)">${ic('plane')}</span><span style="flex:1"><b>טסים בקרוב?</b><span class="muted small">ספרו לנו לאן ומתי, ונבנה לכם תוכנית תרגול עד הטיסה</span></span></a>`;
  const pct = i.total ? Math.round(i.learned / i.total * 100) : 0;
  return `<a class="dest" href="#trip" style="margin-top:16px;border-color:var(--tag)"><span class="ico" style="background:var(--tag)">${ic('plane')}</span><span style="flex:1"><b>${i.onTrip ? 'נסיעה טובה! אתם ב' + esc(i.t.dest) : 'עוד ' + (i.daysLeft === 1 ? 'יום אחד' : i.daysLeft + ' ימים') + ' ל' + esc(i.t.dest)}</b><span class="muted small">${i.onTrip ? 'שלף חירום ותרגול מהיר זמינים גם בלי אינטרנט' : 'מוכנות לטיסה: ' + pct + '% · ' + i.perDay + ' ביטויים חדשים ביום'}</span><div class="bar"><i style="width:${pct}%"></i></div></span></a>`;
}
function renderTrip() {
  const i = tripInfo();
  if (!i || cur.editTrip) return tripForm();
  const pct = i.total ? Math.round(i.learned / i.total * 100) : 0;
  view.innerHTML = `<a class="back" href="#home">${ic('back')} חזרה</a>
    <section class="pass" style="margin-top:6px"><div class="main"><span class="muted small">הטיסה שלי</span>
      <div class="route"><span><b>TLV</b><small>תל אביב</small></span><span class="line">${ic('plane')}</span><span><b style="font-size:clamp(26px,6vw,40px)">${esc(i.t.dest)}</b><small>${esc(i.t.date.split('-').reverse().join('.'))}</small></span></div>
      <div class="fields"><div><span>${i.onTrip ? 'סטטוס' : 'ימים לטיסה'}</span><b>${i.onTrip ? 'בטיול' : i.daysLeft}</b></div><div><span>מוכנות</span><b>${pct}%</b></div><div><span>נשארו ללמוד</span><b>${i.left}</b></div><div><span>ביום</span><b>${i.perDay}</b></div></div></div>
      <div class="stub"><div><span class="small">${i.onTrip ? 'במצב חירום' : 'השיעור של היום'}</span></div><a class="btn" style="background:#fff;color:#121a2b;border-color:#fff" href="${i.onTrip ? '#sos' : '#lesson'}">${i.onTrip ? 'שלף חירום' : 'להתחיל'}</a></div></section>
    <section class="sec"><h2>התוכנית שלכם</h2><p class="muted" style="margin-top:0">${i.onTrip ? 'הנה מה שתרגלתם. ממשיכים לחזור כל יום כדי לשמור על זה טרי.' : `השיעור היומי מתמקד עכשיו בתרחישים האלה לפי הסדר: ${i.required > 8 ? 'נשאר מעט זמן: נדרשים כ-' + i.required + ' ביטויים ביום לכיסוי מלא. מומלץ לתעדף את החשובים ביותר.' : i.left ? 'מומלץ לתרגל כ-' + i.perDay + ' ביטויים חדשים ביום.' : 'כל הביטויים בתוכנית נלמדו. עכשיו כדאי לחזור עליהם.'}`}</p>
      <div class="grid">${i.focus.map(sc => { const lvl = Math.max(1, S.level || 1), all = sc.phrases.filter(p => p[0] <= lvl).length, n = sc.phrases.filter((p, k) => p[0] <= lvl && S.cards[sc.id + '.' + k]).length;
        return `<a class="dest" href="#s-${sc.id}"><span class="ico">${n >= all ? ic('check') : ic(sc.icon)}</span><span style="flex:1"><b>${sc.he}</b><span class="muted small">${n}/${all} ביטויים</span><div class="bar"><i style="width:${all ? n / all * 100 : 0}%"></i></div></span></a>`; }).join('')}</div></section>
    <section class="sec qcard"><h2 style="margin:0 0 6px">טיפים ל${esc(i.t.dest)}</h2><div id="tips">${i.t.tips ? '' : `<p class="muted" style="margin-top:0">טיפים קצרים על שפה, נימוס, טיפים ומשפטים שימושיים ליעד שלכם.</p>`}</div>
      ${i.t.tips ? '' : `<button class="btn acc" id="getTips">${ic('chat')} קבלו טיפים מה-AI</button>`}</section>
    <section class="sec row"><a class="btn" href="#sos">שלף חירום</a><button class="btn" id="edit">עריכת הטיסה</button><button class="btn" id="end">${i.onTrip ? 'חזרתי מהטיול' : 'ביטול הטיסה'}</button></section>`;
  if (i.t.tips) { const box = $('#tips'); box.style.whiteSpace = 'pre-wrap'; box.textContent = i.t.tips; }
  const gt = $('#getTips');
  if (gt) { if (!aiAvailable()) gt.hidden = true; gt.onclick = async () => {
    gt.disabled = true; gt.textContent = 'מכין טיפים…';
    try {
      const raw = await askAI(`A Hebrew-speaking Israeli traveler is flying to ${i.t.dest} (${(i.t.types || []).map(k => TRIP_TYPES[k] && TRIP_TYPES[k][0]).join(', ') || 'vacation'}). Their English level: ${CEFR[Math.max(1, S.level || 1)]}. Write 5 short, practical tips IN HEBREW about using English there: which language locals speak and how widely English is understood, polite greetings, tipping norms, one or two local words worth knowing, and a useful English phrase for this destination. Number them 1-5, plain text, no markdown, max 130 words.`);
      S.trip.tips = String(raw).trim(); save(); renderTrip();
    } catch (e) { gt.disabled = false; gt.textContent = 'לא הצלחנו, נסו שוב'; }
  }; }
  $('#edit').onclick = () => { cur.editTrip = true; renderTrip(); };
  $('#end').onclick = () => { S.trip = null; save(); location.hash = '#home'; };
}
function tripForm() {
  const t = S.trip || {}, sel = new Set(t.types || []);
  const min = new Date(); const pad = x => String(x).padStart(2, '0');
  const minS = `${min.getFullYear()}-${pad(min.getMonth() + 1)}-${pad(min.getDate())}`;
  view.innerHTML = `<a class="back" href="#home">${ic('back')} חזרה</a>
    <div class="qcard auth" style="margin-top:6px"><span class="muted small">מצב לפני טיסה</span><h2 style="margin:6px 0 4px">לאן טסים?</h2>
      <p class="muted" style="margin-top:0">נבנה לכם תוכנית תרגול שמתאימה ליעד, לסוג הטיול ולזמן שנשאר עד הטיסה.</p>
      <form id="tf" novalidate>
        <label>יעד<input name="dest" maxlength="40" placeholder="למשל: רומא, ניו יורק, תאילנד" value="${esc(t.dest || '')}" required></label>
        <label>תאריך הטיסה<input name="date" type="date" min="${minS}" value="${esc(t.date || '')}" required></label>
        <div><b style="font-size:15px">סוג הטיול</b> <span class="muted small">(אפשר לבחור כמה)</span>
          <div class="row" style="margin-top:6px">${Object.entries(TRIP_TYPES).map(([k, v]) => `<button type="button" class="chip ${sel.has(k) ? 'on' : ''}" data-ty="${k}">${v[0]}</button>`).join('')}</div></div>
        <p class="amsg" role="alert"></p>
        <button class="btn pri" style="width:100%">בניית התוכנית</button>
      </form></div>`;
  view.querySelectorAll('[data-ty]').forEach(b => b.onclick = () => { const k = b.dataset.ty; sel.has(k) ? sel.delete(k) : sel.add(k); b.classList.toggle('on'); });
  $('#tf').onsubmit = e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target)), dest = (d.dest || '').trim();
    if (!dest || !parseDay(d.date)) { view.querySelector('.amsg').textContent = 'צריך למלא יעד ותאריך.'; return; }
    const same = S.trip && S.trip.dest === dest;
    S.trip = { dest, date: d.date, types: [...sel], tips: same ? S.trip.tips : '' };
    save(); cur.editTrip = false; renderTrip(); scrollTo(0, 0);
  };
}
function renderSOS() {
  const items = SOS_IDS.map(phraseById).filter(Boolean).map(r => [r.p[1], r.p[2]]).concat(SURVIVAL);
  view.innerHTML = `<a class="back" href="#home">${ic('back')} חזרה</a>
    <h1 style="font-size:clamp(28px,5vw,40px);margin:6px 0 4px">שלף חירום</h1>
    <p class="muted" style="margin-top:0">המשפטים הכי חשובים, בגדול. אפשר להשמיע אותם או פשוט להראות את המסך. עובד גם בלי אינטרנט.</p>
    <div class="note" style="border-color:var(--bad)"><b>מספרי חירום:</b> <span dir="ltr">112</span> באירופה ובמדינות רבות נוספות, <span dir="ltr">911</span> בארה״ב ובקנדה. כדאי לבדוק לפני הטיסה מה המספר ביעד שלכם.</div>
    <div class="sos">${items.map((x, k) => `<button class="sosb" data-k="${k}"><span class="en" lang="en">${esc(x[0])}</span><span class="he">${esc(heb(x[1]))}</span></button>`).join('')}</div>`;
  view.querySelectorAll('.sosb').forEach(b => b.onclick = () => speak(items[+b.dataset.k][0], true));
}

/* --- הישגים, יעד ותזכורת --- */
function badgeHtml([id, name, desc], k = 0) {
  const on = S.badges && S.badges[id];
  return `<div class="badge ${on ? 'on' : ''}" title="${esc(desc)}" style="--ink:${INKS[k % 4]};--rot:${(k % 5 - 2) * 4}deg"><span class="medal">${on ? ic('check') : ''}</span><b>${esc(name)}</b><small>${esc(desc)}</small></div>`;
}
function renderBadges() {
  const n = BADGES.filter(b => S.badges && S.badges[b[0]]).length;
  view.innerHTML = `<a class="back" href="#home">${ic('back')} חזרה</a>
    <header class="passport-cover"><div><span lang="en" dir="ltr">TRAVEL ENGLISH · PASSPORT</span><h1>הדרכון שלי</h1><p>כל חותמת היא עוד מקום שבו האנגלית שלך עובדת.</p></div><div class="passport-seal" aria-hidden="true">${ic('plane')}<span>מסע ${JN()}</span></div><div class="passport-stats"><div><b>${STATIONS.filter(sc => stamped(sc)).length}</b><span>חותמות מסע</span></div><div><b>${n}</b><span>הישגים</span></div><div><b>${S.bestStreak || 0}</b><span>שיא רצף</span></div><div><b>${S.lessons || 0}</b><span>שיעורים</span></div></div></header>
    ${missionLink()}
    <section class="pp-page"><h2>חותמות המסע</h2><div class="stamps">${STATIONS.map((sc, k) => `<a class="pstamp ${stamped(sc) ? 'on' : ''}" href="#s-${sc.id}" style="--ink:${INKS[k % 4]};--rot:${(k % 5 - 2) * 5}deg"><span>${ic(sc.icon)}</span><b>${esc(sc.he)}</b><small>${stamped(sc) ? new Date(S.stamps[skey(sc)]).toLocaleDateString('he-IL') : 'עוד לא'}</small></a>`).join('')}</div></section>
    <section class="pp-page"><h2>הישגים</h2><div class="badges">${BADGES.map((b, k) => badgeHtml(b, k)).join('')}</div></section>
    <section class="sec qcard"><h2 style="margin:0 0 6px">סדר התחנות</h2><p class="muted" style="margin-top:0">כברירת מחדל התחנות נפתחות לפי סדר הטיול. מי שכבר מרגיש בטוח יכול לפתוח את כולן.</p>
      <button class="chip ${S.free ? 'on' : ''}" id="free">${S.free ? '✓ ' : ''}מעבר חופשי בין כל התחנות</button>
      <h2 style="margin:20px 0 6px">לשון פנייה ודמות</h2><p class="muted" style="margin-top:0">קובע את הדמות באיורים ואת הניסוח בעברית בכל האפליקציה.</p><div class="row"><button class="chip ${S.gender === 'm' ? 'on' : ''}" data-av="m">מטייל (לשון זכר)</button><button class="chip ${S.gender === 'f' ? 'on' : ''}" data-av="f">מטיילת (לשון נקבה)</button></div></section>
    <section class="sec qcard"><h2 style="margin:0 0 6px">היעד היומי</h2><p class="muted" style="margin-top:0">כמה זמן ביום אתם רוצים להקדיש?</p>
      <div class="row">${[5, 10, 20].map(m => `<button class="chip ${S.goalMin === m ? 'on' : ''}" data-goal="${m}">${m} דקות</button>`).join('')}</div>
      <h2 style="margin:22px 0 6px">תזכורת יומית</h2><p class="muted" style="margin-top:0">מוסיפים ליומן בטלפון אירוע יומי חוזר עם התראה וקישור ישיר לשיעור.</p>
      <div class="row"><label class="row">שעה <input type="time" id="rt" value="${esc(S.remindAt || '20:00')}" style="min-height:44px;font-size:16px;border-radius:12px;border:1.5px solid var(--line);padding:6px 10px;background:var(--bg);color:var(--ink)"></label>
      <button class="btn pri" id="ics">${ic('plus')} הוספה ליומן</button></div>
      <p class="muted small" id="icsMsg"></p></section>`;
  view.querySelectorAll('[data-goal]').forEach(b => b.onclick = () => { S.goalMin = +b.dataset.goal; save(); renderBadges(); flash('היעד עודכן ל-' + S.goalMin + ' דקות ביום'); });
  view.querySelectorAll('[data-av]').forEach(b => b.onclick = () => { const was = S.gender; setGender(b.dataset.av); if (was && was !== S.gender) location.reload(); else renderBadges(); });
  $('#free').onclick = () => { S.free = !S.free; save(); renderBadges(); flash(S.free ? 'כל התחנות פתוחות' : 'התחנות נפתחות לפי הסדר'); };
  $('#ics').onclick = () => {
    const t = ($('#rt').value || '20:00').split(':'); S.remindAt = $('#rt').value; save();
    const d = new Date(); d.setHours(+t[0], +t[1], 0, 0); if (d < new Date()) d.setDate(d.getDate() + 1);
    const pad = x => String(x).padStart(2, '0');
    const dt = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
    const now = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
    const url = location.origin + location.pathname + '#lesson';
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//travel-english//HE', 'BEGIN:VEVENT', `UID:te-daily-${Date.now()}@travel-english`, `DTSTAMP:${now}`,
      `DTSTART:${dt}`, `DURATION:PT${S.goalMin}M`, 'RRULE:FREQ=DAILY', 'SUMMARY:אנגלית לדרך - השיעור היומי', `DESCRIPTION:${url}`, `URL:${url}`,
      'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', 'DESCRIPTION:זמן לשיעור היומי באנגלית', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    try {
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'english-reminder.ics';
      document.body.appendChild(a); a.click(); a.remove();
      $('#icsMsg').textContent = 'הקובץ ירד. פתחו אותו מההורדות, והיומן יציע להוסיף את האירוע.';
    } catch (e) { $('#icsMsg').textContent = 'לא הצלחנו ליצור את הקובץ בדפדפן הזה.'; }
  };
}

/* --- שיטת הלימוד --- */
function renderMethod() {
  const M = [
    ['ביטויים שלמים, לא מילים', 'המוח שולף משפט שלם מהר יותר מאשר מרכיב אותו ממילים. לכן כל יחידה כאן היא משפט שתגידו באמת בטיול.'],
    ['שליפה פעילה', 'רואים עברית, מנסים להגיד באנגלית — ורק אז מגלים. המאמץ לשלוף הוא מה שמקבע את הזיכרון. הפעילו "מצב שליפה" במסך הביטויים.'],
    ['Shadowing — הקשבה וחזרה בקול', 'מאזינים לשורה (גם באיטיות) וחוזרים מיד, באותה מנגינה. זה בונה הגייה ושטף, ומרגיל את האוזן למבטא.'],
    ['חזרה מרווחת', 'כל ביטוי חוזר בדיוק כשאתם עומדים לשכוח אותו: אחרי יום, שלושה ימים, שבוע ועוד. ככה לומדים פחות זמן וזוכרים לאורך זמן.'],
    ['משחק תפקידים', 'דיאלוג מוכן נותן ביטחון; שיחה חופשית עם AI מכינה להפתעות — כשהפקיד שואל משהו שלא תכננתם.'],
    ['טעויות זה חלק מהשיטה', 'ה-AI מציע ניסוח טבעי יותר אחרי כל משפט, בלי לעצור את השיחה. המטרה היא להבין ולהיות מובנים, לא שלמות.'],
    ['לפני טיסה', 'שבוע לפני: שדה תעופה, מלון ותחבורה. יום לפני: מצבי חירום. בטיסה עצמה: חזרה יומית על מה שנצבר.']
  ];
  view.innerHTML = `<a class="back" href="#home">${ic('back')} חזרה</a><h1 style="font-size:clamp(28px,5vw,40px);margin:6px 0 16px">איך לומדים כאן</h1>
    <div class="method">${M.map(([t, d]) => `<div class="note"><b>${t}</b>${d}</div>`).join('')}</div>
    <div class="row" style="margin-top:18px"><a class="btn pri" href="#review">לחזרה היומית</a></div>`;
}

if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => {};
if ('serviceWorker' in navigator && !window.claude) { try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {} }
// אם החיבור ל-Firebase לא נטען (למשל בלי אינטרנט), ממשיכים עם ההתקדמות שבמכשיר
if (HOSTED) setTimeout(() => { if (!window.Cloud) { window.Cloud = { available: false, ready: true }; showSync('offline'); flash('אין חיבור לחשבון. אפשר לתרגל במצב מקומי.'); route(); } }, 10000);
route();
}
