// Rigtig online-backend: Firebase Auth (Google) + Firestore.
const V = "13.4.0";
const base = `https://www.gstatic.com/firebasejs/${V}`;

export async function createFirebaseBackend(config) {
  const { initializeApp } = await import(`${base}/firebase-app.js`);
  const A = await import(`${base}/firebase-auth.js`);
  const F = await import(`${base}/firebase-firestore.js`);

  const app = initializeApp(config);
  const auth = A.getAuth(app);
  const db = F.getFirestore(app);
  const roomRef = code => F.doc(db, "rooms", code);

  return {
    mode: "online",
    onUser(cb) {
      return A.onAuthStateChanged(auth, u => cb(u && {
        uid: u.uid, displayName: u.displayName || "", photoURL: u.photoURL || "", guest: u.isAnonymous
      }));
    },
    async signIn() {
      const provider = new A.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      await A.signInWithPopup(auth, provider);
    },
    signInGuest: () => A.signInAnonymously(auth),
    signOut: () => A.signOut(auth),

    async loadProfile(uid) {
      const s = await F.getDoc(F.doc(db, "users", uid));
      return s.exists() ? s.data() : null;
    },
    saveProfile: (uid, profile) =>
      F.setDoc(F.doc(db, "users", uid), { ...profile, updatedAt: Date.now() }, { merge: true }),

    // Opretter rummet hvis koden er ledig. Returnerer false hvis den er taget.
    async createRoom(code, room) {
      return F.runTransaction(db, async tx => {
        const s = await tx.get(roomRef(code));
        if (s.exists()) return false;
        tx.set(roomRef(code), room);
        return true;
      });
    },
    // fn(room) returnerer de felter der skal ændres (eller kaster en fejl).
    async transactRoom(code, fn) {
      return F.runTransaction(db, async tx => {
        const s = await tx.get(roomRef(code));
        if (!s.exists()) throw new Error("Rummet findes ikke.");
        const patch = fn(s.data());
        if (patch) tx.update(roomRef(code), patch);
      });
    },
    watchRoom(code, cb) {
      return F.onSnapshot(roomRef(code), s => cb(s.exists() ? s.data() : null));
    },
    watchOpenRooms(cb) {
      const q = F.query(F.collection(db, "rooms"), F.where("status", "==", "waiting"), F.limit(20));
      return F.onSnapshot(q, snap => cb(snap.docs.map(d => d.data())), () => cb([]));
    }
  };
}
