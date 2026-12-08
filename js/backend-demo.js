// Demo-backend: ingen server. Alt gemmes i browserens localStorage,
// og faner i samme browser holdes synkroniseret. Hver fane er sin egen "bruger".
const ROOMS = "topidi-demo-rooms", PROFILES = "topidi-demo-profiles", ME = "topidi-demo-user";
const listeners = new Set();
const read = k => JSON.parse(localStorage.getItem(k) || "{}");
const write = (k, v) => { localStorage.setItem(k, JSON.stringify(v)); listeners.forEach(f => f()); };
window.addEventListener("storage", e => { if (e.key === ROOMS) listeners.forEach(f => f()); });

export function createDemoBackend() {
  let userCb = () => {};
  const current = () => JSON.parse(sessionStorage.getItem(ME) || "null");
  return {
    mode: "demo",
    onUser(cb) { userCb = cb; setTimeout(() => cb(current()), 0); return () => {}; },
    async signInGuest() { return this.signIn(true); },
    async signIn(guest = false) {
      const n = Math.random().toString(36).slice(2, 7);
      const u = { uid: "demo-" + n, displayName: "Testspiller " + n.toUpperCase(), photoURL: "", guest };
      sessionStorage.setItem(ME, JSON.stringify(u));
      userCb(u);
    },
    async signOut() { sessionStorage.removeItem(ME); userCb(null); },
    async loadProfile(uid) { return read(PROFILES)[uid] || null; },
    async saveProfile(uid, p) { const all = read(PROFILES); all[uid] = { ...all[uid], ...p }; write(PROFILES, all); },
    async createRoom(code, room) {
      const all = read(ROOMS);
      if (all[code]) return false;
      all[code] = room; write(ROOMS, all); return true;
    },
    async transactRoom(code, fn) {
      const all = read(ROOMS);
      if (!all[code]) throw new Error("Rummet findes ikke.");
      const patch = fn(structuredClone(all[code]));
      if (patch) { all[code] = { ...all[code], ...patch }; write(ROOMS, all); }
    },
    watchRoom(code, cb) {
      const f = () => cb(read(ROOMS)[code] || null);
      listeners.add(f); f(); return () => listeners.delete(f);
    },
    watchOpenRooms(cb) {
      const f = () => cb(Object.values(read(ROOMS)).filter(r => r.status === "waiting"));
      listeners.add(f); f(); return () => listeners.delete(f);
    }
  };
}
