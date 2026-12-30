// Direkte forbindelse mellem spillerne i et rum, via PeerJS (gratis, ingen opsætning).
// Bruges til 3D-figurernes positioner og til stemmechatten. Spillene selv kører stadig via backenden.
//
// Én af jer er "hub" (den første der får navnet topidi-v1-KODE-hub). Hubben holder listen over
// hvem der er her, og sender beskeder videre. Stemmerne går direkte mellem jer.
// Forsvinder hubben, tager en af de andre over.
const PEERJS = "https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js";
const OPTS = { debug: 0, config: { iceServers: [{ urls: ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302"] }] } };
let peerJsP = null;
function loadPeerJs() {
  peerJsP ??= new Promise((ok, no) => {
    if (window.Peer) return ok(window.Peer);
    const s = document.createElement("script");
    s.src = PEERJS; s.onload = () => ok(window.Peer); s.onerror = () => { peerJsP = null; no(new Error("PeerJS kunne ikke hentes")); };
    document.head.appendChild(s);
  });
  return peerJsP;
}

export function createNet(code, info) {
  const pre = `topidi-v1-${code}-`.toLowerCase();
  const myId = pre + String(info.uid).replace(/[^A-Za-z0-9]/g, "").slice(0, 20).toLowerCase() + "-" + Math.random().toString(36).slice(2, 6);
  const listeners = {};
  const emit = (t, d) => (listeners[t] || []).forEach(f => { try { f(d); } catch (e) { console.error(e); } });
  let Peer = null, peer = null, hub = null, conn = null, dead = false, roster = [], lastHub = 0, lastUp = 0, retryT = null;
  const me = { uid: info.uid, name: info.name, avatar: info.avatar, color: info.color, voice: false, muted: false };
  const hubConns = new Map();   // kun hvis jeg er hub: pid -> { c, info, seen }

  // ---------- hub ----------
  function hubRoster() {
    const list = [...hubConns].map(([pid, x]) => ({ pid, info: x.info }));
    for (const x of hubConns.values()) if (x.c.open) x.c.send({ t: "roster", list });
  }
  function claimHub() {
    return new Promise(res => {
      if (dead || hub) return res();
      const h = new Peer(pre + "hub", OPTS);
      let done = false;
      const fin = () => { if (!done) { done = true; res(); } };
      h.on("open", () => { if (dead) h.destroy(); else hub = h; fin(); });
      h.on("error", e => { if (e.type === "unavailable-id") { h.destroy(); } fin(); });
      h.on("disconnected", () => { if (hub === h && !dead) h.reconnect(); });
      h.on("close", () => { if (hub === h) { hub = null; hubConns.clear(); } });
      h.on("connection", c => {
        c.on("data", d => {
          if (!d || typeof d !== "object") return;
          const x = hubConns.get(c.peer);
          if (d.t === "hello" || d.t === "info") { hubConns.set(c.peer, { c, info: d.info || {}, seen: Date.now() }); hubRoster(); return; }
          if (x) x.seen = Date.now();
          if (d.t === "ping") return;
          const out = { ...d, from: c.peer };
          for (const [pid, y] of hubConns) if (pid !== c.peer && y.c.open) y.c.send(out);
        });
        c.on("close", () => { hubConns.delete(c.peer); hubRoster(); });
      });
      setTimeout(fin, 6000);
    });
  }
  setInterval(() => {   // hubben smider stille forbindelser ud
    if (!hub) return;
    let ch = false;
    for (const [pid, x] of hubConns) if (Date.now() - x.seen > 15000) { hubConns.delete(pid); try { x.c.close(); } catch {} ch = true; }
    if (ch) hubRoster();
  }, 5000);

  // ---------- klient ----------
  function connectHub() {
    if (dead || !peer || peer.disconnected) return;
    const c = peer.connect(pre + "hub", { reliable: true, serialization: "json" });
    conn = c;
    // Svarer hubben aldrig (fx en telefon, der er gået i dvale), så prøv igen i stedet for at vente for evigt.
    setTimeout(() => { if (conn === c && !c.open) { conn = null; try { c.close(); } catch {} retry(); } }, 12000);
    c.on("open", () => { lastHub = Date.now(); c.send({ t: "hello", info: me }); emit("status", "live"); });
    c.on("data", d => {
      lastHub = lastUp = Date.now();
      if (!d || typeof d !== "object") return;
      if (d.t === "roster") { roster = Array.isArray(d.list) ? d.list.filter(r => r && typeof r.pid === "string") : []; emit("roster", roster); syncCalls(); }
      else if (typeof d.from === "string") emit("msg", d);
    });
    c.on("close", () => { if (conn === c) { conn = null; retry(); } });
    c.on("error", () => { if (conn === c) { conn = null; retry(); } });
  }
  function retry() {
    if (dead || retryT) return;
    emit("status", "connecting");
    retryT = setTimeout(async () => { retryT = null; await claimHub(); connectHub(); }, 800 + Math.random() * 1500);
  }
  setInterval(() => {   // hold forbindelsen i live, og opdag en død hub
    if (dead || !peer) return;
    if (conn?.open) { conn.send({ t: "ping" }); if (Date.now() - lastHub > 14000) { try { conn.close(); } catch {} conn = null; retry(); } }
    else if (!conn) retry();
  }, 4000);

  async function startNet() {
    try { Peer = await loadPeerJs(); } catch (e) { emit("status", "off"); return; }
    if (dead) return;
    peer = new Peer(myId, OPTS);
    peer.on("open", async () => { await claimHub(); connectHub(); });
    peer.on("error", e => { if (e.type === "peer-unavailable") { conn = null; retry(); } else if (e.type === "network" || e.type === "server-error") emit("status", "connecting"); });
    peer.on("disconnected", () => { if (!dead) setTimeout(() => peer && !peer.destroyed && peer.reconnect(), 1500); });
    peer.on("call", call => {
      if (!stream) { call.close(); return; }
      call.answer(stream); setupCall(call);
    });
  }

  function send(msg) { if (conn?.open) conn.send(msg); }
  function sendInfo() { send({ t: "info", info: me }); }

  // ---------- stemmechat ----------
  let stream = null, ctx = null;
  const calls = new Map(), audios = new Map(), analysers = new Map(), levels = {};
  function watchLevel(pid, s) {
    try {
      if (!ctx) return;
      const src = ctx.createMediaStreamSource(s), a = ctx.createAnalyser();
      a.fftSize = 512; src.connect(a);
      analysers.set(pid, { a, buf: new Uint8Array(a.fftSize) });
    } catch (e) {}
  }
  setInterval(() => {
    if (!stream) return;
    let ch = false;
    for (const [pid, x] of analysers) {
      x.a.getByteTimeDomainData(x.buf);
      let s = 0; for (const v of x.buf) { const q = (v - 128) / 128; s += q * q; }
      const info = pid === myId ? me : roster.find(r => r.pid === pid)?.info;
      const talk = Math.sqrt(s / x.buf.length) > .035 && !info?.muted;
      if (!!levels[pid] !== talk) { levels[pid] = talk; ch = true; }
    }
    if (ch) emit("levels", levels);
  }, 120);
  function setupCall(call) {
    const pid = call.peer;
    calls.get(pid)?.close();
    calls.set(pid, call);
    call.on("stream", s => {
      let a = audios.get(pid);
      if (!a) { a = document.createElement("audio"); a.autoplay = true; a.hidden = true; document.body.appendChild(a); audios.set(pid, a); }
      a.srcObject = s;
      a.play().catch(() => emit("needtap"));
      watchLevel(pid, s);
      emit("voice");
    });
    const end = () => { if (calls.get(pid) === call) { calls.delete(pid); audios.get(pid)?.remove(); audios.delete(pid); analysers.delete(pid); delete levels[pid]; emit("voice"); } };
    call.on("close", end); call.on("error", end);
    call.peerConnection?.addEventListener?.("connectionstatechange", () => emit("voice"));
  }
  function syncCalls() {
    const here = new Set(roster.filter(r => r.info?.voice).map(r => r.pid));
    for (const [pid, call] of calls) if (!here.has(pid)) { call.close(); }
    if (!stream || !peer) return;
    for (const pid of here) if (pid !== myId && !calls.has(pid) && myId < pid) setupCall(peer.call(pid, stream));
    emit("voice");
  }
  async function joinVoice() {
    if (stream) return { ok: true };
    if (!navigator.mediaDevices?.getUserMedia) return { ok: false, why: "Din browser kan ikke bruge mikrofonen her." };
    try { ctx ??= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume().catch(() => {}); } catch {}
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
    catch (e) { return { ok: false, why: e?.name === "NotAllowedError" ? "Mikrofonen blev blokeret. Tillad den i browseren (hængelåsen ved adressen) og prøv igen." : "Der blev ikke fundet nogen mikrofon." }; }
    me.voice = true; me.muted = false; watchLevel(myId, stream); sendInfo(); syncCalls();
    return { ok: true };
  }
  function leaveVoice() {
    for (const call of calls.values()) call.close();
    stream?.getTracks().forEach(t => t.stop()); stream = null;
    analysers.clear(); for (const k of Object.keys(levels)) delete levels[k];
    me.voice = false; me.muted = false; sendInfo(); emit("voice"); emit("levels", levels);
  }
  function toggleMute() {
    if (!stream) return;
    me.muted = !me.muted;
    stream.getAudioTracks().forEach(t => t.enabled = !me.muted);
    sendInfo(); emit("voice");
  }

  startNet();
  window.addEventListener("pagehide", () => destroy());
  function destroy() {
    if (dead) return; dead = true;
    leaveVoice();
    try { conn?.close(); } catch {}
    try { hub?.destroy(); } catch {}
    try { peer?.destroy(); } catch {}
    clearTimeout(retryT);
  }

  return {
    id: myId, me,
    on(t, f) { (listeners[t] ||= []).push(f); },
    send: d => send(d),
    roster: () => roster,
    live: () => !!conn?.open || Date.now() - lastUp < 8000,   // et kort udfald tæller ikke
    levels,
    callState: pid => { const pc = calls.get(pid)?.peerConnection; return !calls.has(pid) ? "" : pc?.connectionState || "new"; },
    inVoice: () => !!stream,
    joinVoice, leaveVoice, toggleMute,
    playAll: () => audios.forEach(a => a.play().catch(() => {})),
    destroy
  };
}
