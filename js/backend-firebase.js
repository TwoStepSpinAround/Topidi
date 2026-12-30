// Rigtig online-backend: Firebase Auth (Google + gæst) og Firestore.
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
  const userRef = uid => F.doc(db, "users", uid);

  return {
    mode: "online",
    onUser(cb) {
      return A.onAuthStateChanged(auth, u => cb(u && {
        uid: u.uid, displayName: u.displayName || "", guest: u.isAnonymous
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
      const s = await F.getDoc(userRef(uid));
      return s.exists() ? s.data() : null;
    },
    saveProfile: (uid, profile) => F.setDoc(userRef(uid), { ...profile, updatedAt: Date.now() }, { merge: true }),
    addPoints: (uid, n) => F.setDoc(userRef(uid), { points: F.increment(n) }, { merge: true }),
    // Læser og ændrer point i ét hug, så intet går tabt, hvis noget fejler undervejs. fn(profil) returnerer felterne (eller null).
    async changePoints(uid, fn) {
      return F.runTransaction(db, async tx => {
        const s = await tx.get(userRef(uid));
        const patch = s.exists() ? fn(s.data()) : null;
        if (patch) tx.update(userRef(uid), patch);
        return patch;
      });
    },

    // Opretter rummet hvis koden er ledig. Returnerer false hvis den er taget.
    async createRoom(code, room) {
      return F.runTransaction(db, async tx => {
        const s = await tx.get(roomRef(code));
        if (s.exists()) return false;
        tx.set(roomRef(code), room);
        return true;
      });
    },
    async getRoom(code) {
      const s = await F.getDoc(roomRef(code));
      return s.exists() ? s.data() : null;
    },
    // Ændrer felter. Nøgler med punktum (fx "players.abc") ændrer kun det ene underfelt.
    setFields: (code, fields) => F.updateDoc(roomRef(code), fields),
    // fn(room) returnerer de felter der skal ændres (eller null).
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
    // Bror-bogen: jeres egne steder, ord og spørgsmål.
    watchBook(cb) {
      return F.onSnapshot(F.collection(db, "book"), snap => cb(snap.docs.map(d => ({ ...d.data(), id: d.id }))), () => cb(null));
    },
    addBook: item => F.addDoc(F.collection(db, "book"), item),
    deleteBook: id => F.deleteDoc(F.doc(db, "book", id)),
    watchOpenRooms(cb) {
      const q = F.query(F.collection(db, "rooms"), F.where("status", "in", ["lobby", "playing"]), F.limit(30));
      return F.onSnapshot(q, snap => cb(snap.docs.map(d => d.data())), () => cb([]));
    }
  };
}
