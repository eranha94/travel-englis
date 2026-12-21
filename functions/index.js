// פונקציית שרת לשיחה עם AI.
// - מפתח ה-API נשמר כ-secret ולא מגיע לדפדפן.
// - רק משתמשים מחוברים יכולים להשתמש בה (בדיקת Firebase ID token).
// - לכל משתמש יש מכסה יומית של בקשות, כדי להגביל עלויות.
const { onRequest } = require('firebase-functions/v2/https');
const { defineSecret } = require('firebase-functions/params');
const admin = require('firebase-admin');

admin.initializeApp();
const KEY = defineSecret('ANTHROPIC_API_KEY');
const MODEL = 'claude-haiku-5-5';
const DAILY_LIMIT = 300;

exports.ai = onRequest({ region: 'europe-west1', secrets: [KEY], cors: false, maxInstances: 5 }, async (req, res) => {
  if (req.method !== 'POST') return res.status(405).send('POST only');

  const m = (req.get('Authorization') || '').match(/^Bearer (.+)$/);
  if (!m) return res.status(401).json({ error: 'login required' });
  let uid;
  try { uid = (await admin.auth().verifyIdToken(m[1])).uid; } catch (e) { return res.status(401).json({ error: 'invalid token' }); }

  const prompt = req.body && req.body.prompt;
  if (typeof prompt !== 'string' || !prompt || prompt.length > 12000) return res.status(400).json({ error: 'bad prompt' });

  const day = new Date().toISOString().slice(0, 10);
  const ref = admin.firestore().doc(`usage/${uid}_${day}`);
  const count = await admin.firestore().runTransaction(async t => {
    const d = await t.get(ref);
    const c = (d.exists ? d.data().count : 0) + 1;
    t.set(ref, { uid, day, count: c }, { merge: true });
    return c;
  });
  if (count > DAILY_LIMIT) return res.status(429).json({ error: 'daily limit reached' });

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': KEY.value(), 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: MODEL, max_tokens: Math.min(3000, Math.max(200, parseInt(req.body.max, 10) || 500)), messages: [{ role: 'user', content: prompt }] })
    });
    const j = await r.json();
    if (!r.ok) return res.status(502).json({ error: (j.error && j.error.message) || 'upstream error' });
    res.json({ text: (j.content || []).map(c => c.text || '').join('') });
  } catch (e) {
    res.status(500).json({ error: 'server error' });
  }
});
