// Authenticated proxy for Claude. Never expose the API key or upstream errors.
const { onRequest } = require('firebase-functions/v2/https');
const { defineSecret } = require('firebase-functions/params');
const admin = require('firebase-admin');

admin.initializeApp();
const KEY = defineSecret('ANTHROPIC_API_KEY');
const MODEL = 'claude-haiku-5-5';
const DAILY_LIMIT = 300;
const MINUTE_LIMIT = 12;
const MAX_PROMPT = 8000;
const MAX_BODY_BYTES = 48000;

exports.ai = onRequest({ region: 'europe-west1', secrets: [KEY], cors: false, maxInstances: 5, timeoutSeconds: 60 }, async (req, res) => {
  res.set('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.set('Allow', 'POST');
    return res.status(405).json({ error: 'POST only' });
  }

  const m = (req.get('Authorization') || '').match(/^Bearer (.+)$/);
  if (!m) return res.status(401).json({ error: 'login required' });
  let uid;
  try { uid = (await admin.auth().verifyIdToken(m[1])).uid; }
  catch (e) { return res.status(401).json({ error: 'invalid token' }); }

  if (!req.is('application/json')) return res.status(415).json({ error: 'JSON required' });
  if (req.rawBody && req.rawBody.length > MAX_BODY_BYTES) return res.status(413).json({ error: 'request too large' });
  const prompt = req.body && req.body.prompt;
  if (typeof prompt !== 'string' || !prompt.trim() || prompt.length > MAX_PROMPT)
    return res.status(400).json({ error: 'bad prompt' });

  try {
    // Both limits are enforced atomically, including across function instances.
    const now = new Date();
    const day = now.toISOString().slice(0, 10);
    const minute = Math.floor(now.getTime() / 60000);
    const ref = admin.firestore().doc(`usage/${uid}_${day}`);
    const limit = await admin.firestore().runTransaction(async t => {
      const d = await t.get(ref);
      const data = d.exists ? d.data() : {};
      const count = Number.isFinite(data.count) ? data.count : 0;
      const minuteCount = data.minute === minute && Number.isFinite(data.minuteCount) ? data.minuteCount : 0;
      if (count >= DAILY_LIMIT) return 'daily';
      if (minuteCount >= MINUTE_LIMIT) return 'minute';
      t.set(ref, { uid, day, count: count + 1, minute, minuteCount: minuteCount + 1 }, { merge: true });
      return null;
    });
    if (limit) {
      const retry = limit === 'minute'
        ? Math.ceil((60000 - now.getTime() % 60000) / 1000)
        : Math.ceil((86400000 - now.getTime() % 86400000) / 1000);
      res.set('Retry-After', String(retry));
      return res.status(429).json({ error: 'rate limited', limit });
    }

    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': KEY.value(), 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: MODEL, max_tokens: 500, messages: [{ role: 'user', content: prompt }] }),
      signal: AbortSignal.timeout(35000)
    });
    if (!r.ok) {
      console.warn('AI provider request failed', r.status);
      return res.status(502).json({ error: 'AI temporarily unavailable' });
    }
    const j = await r.json();
    const reply = (Array.isArray(j.content) ? j.content : []).filter(c => c && c.type === 'text').map(c => c.text || '').join('');
    if (!reply.trim()) return res.status(502).json({ error: 'empty AI response' });
    return res.json({ text: reply });
  } catch (e) {
    console.warn('AI request failed', e?.name || 'Error');
    return res.status(e?.name === 'TimeoutError' ? 504 : 500).json({ error: 'AI temporarily unavailable' });
  }
});
