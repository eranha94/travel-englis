// חיבור ל-Firebase: התחברות עם מייל וסיסמה ושמירת התקדמות אישית ב-Firestore.
// ההגדרות נטענות אוטומטית מ-Firebase Hosting (‎/__/firebase/init.json‎), כך שאין צורך להדביק אותן בקוד.
const V = '11.0.2';
const fail = () => { window.Cloud = { available: false, ready: true }; dispatchEvent(new Event('cloud-auth')); };

try {
  const res = await fetch('/__/firebase/init.json');
  if (!res.ok) throw new Error('no firebase config');
  const cfg = await res.json();
  const { initializeApp } = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
  const A = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`);
  const F = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);

  const app = initializeApp(cfg);
  const auth = A.getAuth(app);
  auth.languageCode = 'he';
  const db = F.getFirestore(app);
  const ref = uid => F.doc(db, 'users', uid);
  const current = uid => {
    if (!auth.currentUser || auth.currentUser.uid !== uid) throw new Error('account changed');
    return auth.currentUser;
  };

  window.Cloud = {
    available: true, ready: false, user: null,
    signIn: (email, pass) => A.signInWithEmailAndPassword(auth, email, pass),
    async signUp(name, email, pass) {
      const c = await A.createUserWithEmailAndPassword(auth, email, pass);
      if (name) await A.updateProfile(c.user, { displayName: name });
      A.sendEmailVerification(c.user).catch(() => {});
      return c;
    },
    reset: email => A.sendPasswordResetEmail(auth, email),
    signOut: () => A.signOut(auth),
    async load(uid) {
      current(uid);
      const s = await F.getDocFromServer(ref(uid));
      current(uid);
      return s.exists() ? s.data().progress || null : null;
    },
    async sync(uid, base, progress) {
      return F.runTransaction(db, async tx => {
        const user = current(uid), doc = ref(uid), snap = await tx.get(doc);
        current(uid);
        const remote = snap.exists() ? snap.data().progress || {} : {};
        const merged = window.ProgressSync.merge(base, progress, remote);
        if (!snap.exists() || !window.ProgressSync.equal(remote, merged)) {
          // Replace this top-level field: merge:true would retain deleted card IDs.
          tx.set(doc, { progress: merged, email: user.email, name: user.displayName || '', updatedAt: F.serverTimestamp() },
            { mergeFields: ['progress', 'email', 'name', 'updatedAt'] });
        }
        return merged;
      }, { maxAttempts: 3 });
    },
    token: () => auth.currentUser.getIdToken()
  };
  A.onAuthStateChanged(auth, u => { Cloud.user = u; Cloud.ready = true; dispatchEvent(new Event('cloud-auth')); });
} catch (e) {
  console.warn('Cloud unavailable', e);
  fail();
}
