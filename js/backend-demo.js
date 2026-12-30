// Demo-backend: ingen server. Alt gemmes i browserens localStorage,
// og faner i samme browser holdes synkroniseret. Hver fane er sin egen "bruger".
const ROOMS = "topidi-demo-rooms", PROFILES = "topidi-demo-profiles", ME = "topidi-demo-user", BOOK = "topidi-demo-book";
const listeners = new Set();
const read = k => JSON.parse(localStorage.getItem(k) || "{}");
const write = (k, v) => { localStorage.setItem(k, JSON.stringify(v)); setTimeout(() => listeners.forEach(f => f()), 0); };
window.addEventListener("storage", e => { if (e.key === ROOMS || e.key === BOOK) listeners.forEach(f => f()); });

function setPath(obj, path, value) {
  const keys = path.split(".");
  let o = obj;
  for (const k of keys.slice(0, -1)) o = (o[k] ??= {});
  if (value === undefined) delete o[keys.at(-1)]; else o[keys.at(-1)] = value;
}

export function createDemoBackend() {
  let userCb = () => {};
  const current = () => JSON.parse(sessionStorage.getItem(ME) || "null");
  return {
    mode: "demo",
    onUser(cb) { userCb = cb; setTimeout(() => cb(current()), 0); return () => {}; },
    async signIn(guest = false) {
      const n = Math.random().toString(36).slice(2, 7);
      const u = { uid: "demo-" + n, displayName: guest ? "" : "Testspiller", guest };
      sessionStorage.setItem(ME, JSON.stringify(u));
      userCb(u);
    },
    async signInGuest() { return this.signIn(true); },
    async signOut() { sessionStorage.removeItem(ME); userCb(null); },
    async loadProfile(uid) { return read(PROFILES)[uid] || null; },
    async saveProfile(uid, p) { const all = read(PROFILES); all[uid] = { ...all[uid], ...p }; write(PROFILES, all); },
    async addPoints(uid, n) { const all = read(PROFILES); all[uid] = { ...all[uid], points: (all[uid]?.points || 0) + n }; write(PROFILES, all); },
    async changePoints(uid, fn) {
      const all = read(PROFILES), patch = all[uid] ? fn(all[uid]) : null;
      if (patch) { all[uid] = { ...all[uid], ...patch }; write(PROFILES, all); }
      return patch;
    },
    async createRoom(code, room) {
      const all = read(ROOMS);
      if (all[code]) return false;
      all[code] = room; write(ROOMS, all); return true;
    },
    async getRoom(code) { return read(ROOMS)[code] || null; },
    async setFields(code, fields) {
      const all = read(ROOMS);
      if (!all[code]) throw new Error("Rummet findes ikke.");
      for (const [k, v] of Object.entries(fields)) setPath(all[code], k, structuredClone(v));
      write(ROOMS, all);
    },
    async transactRoom(code, fn) {
      const all = read(ROOMS);
      if (!all[code]) throw new Error("Rummet findes ikke.");
      const patch = fn(structuredClone(all[code]));
      if (patch) return this.setFields(code, patch);
    },
    watchRoom(code, cb) {
      const f = () => cb(read(ROOMS)[code] || null);
      listeners.add(f); f(); return () => listeners.delete(f);
    },
    watchBook(cb) {
      const f = () => cb(Object.entries(read(BOOK)).map(([id, b]) => ({ ...b, id })));
      listeners.add(f); f(); return () => listeners.delete(f);
    },
    async addBook(item) { const all = read(BOOK); all["b" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5)] = item; write(BOOK, all); },
    async deleteBook(id) { const all = read(BOOK); delete all[id]; write(BOOK, all); },
    watchOpenRooms(cb) {
      const f = () => cb(Object.values(read(ROOMS)).filter(r => r.status === "lobby" || r.status === "playing"));
      listeners.add(f); f(); return () => listeners.delete(f);
    }
  };
}
