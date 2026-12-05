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
  const ref = () => F.doc(db, 'users', auth.currentUser.uid);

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
    async load() { const s = await F.getDoc(ref()); return s.exists() ? s.data().progress || null : null; },
    save: progress => F.setDoc(ref(), { progress, email: auth.currentUser.email, name: auth.currentUser.displayName || '', updatedAt: F.serverTimestamp() }, { merge: true }),
    token: () => auth.currentUser.getIdToken()
  };
  A.onAuthStateChanged(auth, u => { Cloud.user = u; Cloud.ready = true; dispatchEvent(new Event('cloud-auth')); });
} catch (e) {
  console.warn('Cloud unavailable', e);
  fail();
}
