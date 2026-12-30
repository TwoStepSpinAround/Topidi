import { firebaseConfig } from "./config.js";
import { createDemoBackend } from "./backend-demo.js";
import { GAMES } from "./games/index.js";
import { createNet } from "./net.js";
import { createRoom3D } from "./rum3d.js";

const AVATARS = ["🦊","🐻","🐼","🦁","🐯","🐸","🐵","🦄","🐲","🦖","🐙","🦈","🐺","🐧","🦅","🤖","👽","👻","🥷","🧙‍♂️","🤠","😎","🧛‍♂️","💀"];
const COLORS = ["#ff5d5d","#ffb83d","#ffe14d","#4cd97b","#3db8ff","#8a6bff","#ff6bd5","#f2f2f2"];

const $ = id => document.getElementById(id);
const screens = ["login", "profile", "lobby", "room", "book"];
function show(name) { screens.forEach(s => $("screen-" + s).hidden = s !== name); }
function esc(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function avatarHTML(p, extra = "") {
  return `<span class="avatar ${extra}" style="background:${esc(p?.color || "#888")}">${esc(p?.avatar || "?")}</span>`;
}

let api, user = null, profile = null, roomCode = null, room = null, unsubRoom = null, unsubOpen = null;

// ---------- Opstart ----------
async function start() {
  if (firebaseConfig.apiKey) {
    try {
      const { createFirebaseBackend } = await import("./backend-firebase.js");
      api = await createFirebaseBackend(firebaseConfig);
    } catch (e) {
      console.error(e);
      $("login-error").textContent = "Kunne ikke forbinde til Firebase. Tjek js/config.js.";
      show("login"); return;
    }
  } else {
    api = createDemoBackend();
    $("demo-banner").hidden = false;
  }
  api.onUser(onUser);
}

async function onUser(u) {
  user = u;
  if (!u) { leaveRoomView(); show("login"); return; }
  profile = await api.loadProfile(u.uid);
  if (!profile) { openProfile(true); return; }
  afterProfile();
}

function afterProfile() {
  watchBook();
  const code = new URLSearchParams(location.hash.slice(1)).get("rum");
  if (code) joinRoom(code.toUpperCase()); else openLobby();
}

// ---------- Login ----------
$("btn-login").onclick = async () => {
  $("login-error").textContent = "";
  try { await api.signIn(); }
  catch (e) { console.error(e); $("login-error").textContent = "Login mislykkedes: " + (e.code || e.message); }
};
$("btn-guest").onclick = async () => {
  $("login-error").textContent = "";
  try { await api.signInGuest(); }
  catch (e) { console.error(e); $("login-error").textContent = "Gæste-login mislykkedes: " + (e.code || e.message); }
};
$("btn-logout").onclick = () => api.signOut();

// ---------- Profil / avatar ----------
let draft = {};
function openProfile(isNew) {
  draft = { name: profile?.name || (user.displayName || "").split(" ")[0], avatar: profile?.avatar || AVATARS[0], color: profile?.color || COLORS[0] };
  $("profile-title").textContent = isNew ? "Lav din spiller" : "Ret din spiller";
  $("input-name").value = draft.name;
  $("avatar-grid").innerHTML = AVATARS.map(a => `<button class="pick" data-a="${a}">${a}</button>`).join("");
  $("color-grid").innerHTML = COLORS.map(c => `<button class="pick swatch" data-c="${c}" style="background:${c}"></button>`).join("");
  renderPreview();
  show("profile");
}
function renderPreview() {
  $("preview-avatar").textContent = draft.avatar;
  $("preview-avatar").style.background = draft.color;
  $("preview-name").textContent = draft.name || "…";
  document.querySelectorAll("[data-a]").forEach(b => b.classList.toggle("on", b.dataset.a === draft.avatar));
  document.querySelectorAll("[data-c]").forEach(b => b.classList.toggle("on", b.dataset.c === draft.color));
}
$("avatar-grid").onclick = e => { const b = e.target.closest("[data-a]"); if (b) { draft.avatar = b.dataset.a; renderPreview(); } };
$("color-grid").onclick = e => { const b = e.target.closest("[data-c]"); if (b) { draft.color = b.dataset.c; renderPreview(); } };
$("input-name").oninput = e => { draft.name = e.target.value; renderPreview(); };
$("btn-save-profile").onclick = async () => {
  const name = draft.name.trim();
  if (!name) { $("profile-error").textContent = "Skriv et navn først."; return; }
  $("profile-error").textContent = "";
  const changes = { name, avatar: draft.avatar, color: draft.color, createdAt: profile?.createdAt || Date.now() };
  try { await api.saveProfile(user.uid, changes); profile = { ...profile, ...changes }; }
  catch (e) { console.error(e); $("profile-error").textContent = "Kunne ikke gemme: " + (e.code || e.message); return; }
  afterProfile();
};
$("btn-edit-profile").onclick = () => openProfile(false);

// Henter dine gemte point fra databasen, så tallet passer på tværs af enheder.
async function refreshProfile() {
  if (!user || user.guest) return;
  try { const p = await api.loadProfile(user.uid); if (p) profile = { ...profile, ...p }; }
  catch (e) { console.error(e); }
}

// ---------- Lobby ----------
// Knapperne ved siden af dine point, både i lobbyen og i rummet.
function resetButtons(shown) {
  if (user.guest) return "";
  const saved = profile.pointsBackup || 0, off = resetBusy ? " disabled" : "";
  return (shown > 0 ? `<button class="mini" data-reset="ask"${off}>Nulstil</button>` : "")
    + (saved ? `<button class="mini" data-reset="undo" title="Få ${saved} point tilbage"${off}>↩ Få ${saved} tilbage</button>` : "");
}
function showPoints() {
  if (!user || !profile) return;
  const n = profile.points || 0;
  $("lobby-points").innerHTML = user.guest ? "Gæst: dine point gemmes ikke." : `<span class="pts">⭐ ${n} point i alt ${resetButtons(n)}</span>`;
}
// Nulstilling sletter ikke pointene. De flyttes til pointsBackup, så de altid kan hentes tilbage,
// også fra en anden enhed. Nulstiller man flere gange, lægges de sammen, så ingen point går tabt.
let resetBusy = false;
const resetPoints = p => p.points ? { points: 0, pointsBackup: (p.pointsBackup || 0) + p.points } : null;
const restorePoints = p => p.pointsBackup ? { points: (p.points || 0) + p.pointsBackup, pointsBackup: 0 } : null;
const redrawPoints = () => { showPoints(); if (room) renderRoom(); };
function placeResetBox(after) { after.after($("reset-box")); $("reset-confirm").hidden = true; $("reset-msg").textContent = ""; }
async function changePoints(fn, okText) {
  if (!user || user.guest || resetBusy) return;
  const uid = user.uid, code = roomCode, msg = $("reset-msg");
  resetBusy = true;
  $("reset-confirm").hidden = true;
  msg.textContent = "Gemmer…";
  redrawPoints();
  let saved = false;
  try {
    const patch = await api.changePoints(uid, fn);
    saved = true;
    if (user?.uid !== uid) return;
    if (patch) profile = { ...profile, ...patch }; else await refreshProfile();
    // Rummet viser gemte point + rummets egne. Begge dele sættes, så tallet passer med det samme.
    if (code) await api.setFields(code, { ["players." + uid + ".points"]: profile.points || 0, ["totals." + uid]: 0 });
    msg.textContent = okText;
  } catch (e) {
    console.error(e);
    msg.textContent = (saved ? okText + " Men tallet i rummet blev ikke opdateret." : "Det gik ikke igennem, og dine point er ikke ændret. Prøv igen.") + " (" + (e.code || e.message) + ")";
  } finally {
    resetBusy = false;
    if (user) redrawPoints();
  }
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-reset]");
  if (!b) return;
  if (b.dataset.reset === "undo") { changePoints(restorePoints, "Dine point er tilbage."); return; }
  $("reset-text").textContent = "Vil du nulstille dine point? Du kan altid få dem tilbage igen.";
  $("reset-msg").textContent = "";
  $("reset-confirm").hidden = false;
});
$("btn-reset-no").onclick = () => { $("reset-confirm").hidden = true; };
$("btn-reset-yes").onclick = () => changePoints(resetPoints, "Dine point er nulstillet.");
function openLobby() {
  leaveRoomView();
  $("lobby-avatar").innerHTML = avatarHTML(profile);
  $("lobby-name").textContent = profile.name + (user.guest ? " (gæst)" : "");
  placeResetBox(document.querySelector("#screen-lobby .me"));
  showPoints();
  refreshProfile().then(showPoints);
  $("lobby-error").textContent = "";
  show("lobby");
  unsubOpen?.();
  unsubOpen = api.watchOpenRooms(rooms => {
    const list = rooms.filter(r => Date.now() - (r.createdAt || 0) < 6 * 3600e3)
                      .sort((a, b) => b.createdAt - a.createdAt);
    $("open-rooms").innerHTML = list.length ? list.map(r => {
      const host = r.players[r.hostUid];
      const n = Object.values(r.players).filter(p => !p.left && Date.now() - (p.seen || 0) < GONE_MS).length;
      return `<li>${avatarHTML(host, "sm")} <span>${esc(host?.name)}s rum · ${n} ${n === 1 ? "spiller" : "spillere"}${r.status === "playing" ? " · i gang" : ""}</span>
        <button data-join="${esc(r.code)}">${r.hostUid === user.uid ? "Åbn" : "Deltag"}</button></li>`;
    }).join("") : `<li class="muted">Ingen åbne rum lige nu.</li>`;
  });
}
$("open-rooms").onclick = e => { const b = e.target.closest("[data-join]"); if (b) joinRoom(b.dataset.join); };
$("btn-join").onclick = () => {
  const code = $("input-code").value.trim().toUpperCase();
  if (code.length !== 4) { $("lobby-error").textContent = "Koden har 4 tegn."; return; }
  joinRoom(code);
};
$("input-code").onkeydown = e => { if (e.key === "Enter") $("btn-join").click(); };

// points er dine gemte point fra før dette rum. Rummets egne point lægges oven i, når listen vises.
function me(roomTotal = 0) {
  const points = user.guest ? 0 : Math.max(0, (profile.points || 0) - roomTotal);
  return { name: profile.name, avatar: profile.avatar, color: profile.color, guest: !!user.guest, left: false, points, seen: Date.now() };
}

$("btn-host").onclick = async () => {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  $("btn-host").disabled = true;   // et dobbeltklik må ikke lave to rum
  try {
    for (let i = 0; i < 10; i++) {
      const code = Array.from({ length: 4 }, () => letters[Math.floor(Math.random() * letters.length)]).join("");
      const ok = await api.createRoom(code, {
        code, hostUid: user.uid, createdAt: Date.now(), status: "lobby",
        players: { [user.uid]: me() }, totals: {}, game: null
      });
      if (ok) return enterRoom(code);
    }
    throw new Error("Prøv igen.");
  } catch (e) { console.error(e); $("lobby-error").textContent = "Kunne ikke lave rum: " + (e.code || e.message); }
  finally { $("btn-host").disabled = false; }
};
// Åbnes en invitation i en fane, hvor siden allerede kører, genindlæses siden ikke. Så skifter vi rum her.
window.addEventListener("hashchange", () => {
  const code = new URLSearchParams(location.hash.slice(1)).get("rum")?.toUpperCase();
  if (code && user && profile && code !== roomCode) joinRoom(code);
});

async function joinRoom(code) {
  try {
    const r = await api.getRoom(code);
    if (!r || r.status === "closed") throw new Error("Rummet findes ikke eller er lukket.");
    await refreshProfile();
    await api.setFields(code, { ["players." + user.uid]: me(r.totals?.[user.uid] || 0) });
    enterRoom(code);
  } catch (e) {
    console.error(e);
    history.replaceState(null, "", location.pathname);
    openLobby();
    $("lobby-error").textContent = e.message;
  }
}

// ---------- Rum ----------
let active = null; // { gameId, instance }
function enterRoom(code) {
  unsubOpen?.(); unsubOpen = null;
  roomCode = code;
  history.replaceState(null, "", "#rum=" + code);
  $("room-code").textContent = code;
  $("room-main").innerHTML = "";
  placeResetBox($("room-players"));
  show("room");
  unsubRoom?.();
  startPresence();
  let last = "";
  unsubRoom = api.watchRoom(code, r => {
    room = r;
    noteSeen();
    // Tegn ikke alt om, bare fordi nogen har meldt sig. Ellers kan et tryk på en knap gå tabt.
    const key = JSON.stringify(r, (k, v) => k === "seen" || k === "isl" ? undefined : v) + presentKey();
    if (key !== last) { last = key; renderRoom(); }
  });
  startLive(code);
}
function stopGame() { try { active?.instance?.destroy?.(); } catch (e) { console.error(e); } active = null; }
function leaveRoomView() {
  stopGame();
  stopLive();
  const wasInRoom = !!roomCode;
  stopPresence();
  unsubRoom?.(); unsubRoom = null; room = null; roomCode = null;
  // Ryd kun adressen hvis vi faktisk var i et rum, så en invitation overlever login.
  if (wasInRoom && location.hash) history.replaceState(null, "", location.pathname);
}
const isHost = () => room?.hostUid === user.uid;
function activePlayers() {
  return Object.fromEntries(Object.entries(room?.players || {}).filter(([uid, p]) => !p.left && isPresent(uid)));
}

// ---------- Hvem er her stadig? ----------
// Hver spiller skriver players.<uid>.seen jævnligt. Hører vi intet i GONE_MS, er siden lukket, og spilleren vises ikke.
// Kommer spilleren tilbage, dukker de op igen af sig selv, og pointene i rummet er der stadig.
// Browsere kan nøjes med at køre skjulte faner én gang i minuttet, så GONE_MS skal være over 60 sekunder.
const BEAT_MS = 25000, GONE_MS = 90000;
let alive = {}, beatTimer = null, checkTimer = null, shownKey = "";
// Ure kan gå forskelligt, så efter første gang tæller kun, hvornår vi selv så værdien ændre sig.
function noteSeen() {
  for (const [uid, p] of Object.entries(room?.players || {})) {
    const a = alive[uid], seen = p.seen || 0;
    if (!a) alive[uid] = { seen, at: Math.min(seen, Date.now()) };
    else if (a.seen !== seen) alive[uid] = { seen, at: Date.now() };
  }
}
const isPresent = uid => uid === user?.uid || Date.now() - (alive[uid]?.at || 0) < GONE_MS;
const presentKey = () => Object.keys(activePlayers()).sort().join();
function beat() {
  if (!roomCode || !user || !room || room.status === "closed") return;
  api.setFields(roomCode, { ["players." + user.uid + ".seen"]: Date.now() }).catch(console.error);
}
function startPresence() {
  stopPresence();
  beatTimer = setInterval(beat, BEAT_MS);
  checkTimer = setInterval(() => { if (room && presentKey() !== shownKey) renderRoom(); }, 5000);
}
function stopPresence() { clearInterval(beatTimer); clearInterval(checkTimer); alive = {}; shownKey = ""; }
document.addEventListener("visibilitychange", () => { if (!document.hidden) beat(); });
window.addEventListener("pageshow", e => { if (e.persisted) beat(); });

// Gør felter relative til room.game ("x.y" -> "game.x.y").
const inGame = fields => Object.fromEntries(Object.entries(fields).map(([k, v]) => ["game." + k, v]));

function renderRoom() {
  if (!room || room.status === "closed") {
    stopGame();
    $("room-3d").hidden = true;
    $("game-bar").hidden = true;
    $("room-players").innerHTML = "";
    $("room-main").innerHTML = `<p class="status">Rummet er lukket${room?.closedBy ? ` (${esc(room.closedBy)} gik)` : ""}.</p>
      <button class="big" id="btn-back">Tilbage til lobbyen</button>`;
    $("btn-back").onclick = openLobby;
    return;
  }
  const players = activePlayers();
  shownKey = presentKey();
  if (!players[user.uid]) { openLobby(); $("lobby-error").textContent = "Du er ikke længere i rummet."; return; }
  $("room-players").innerHTML = Object.entries(players)
    .map(([uid, p]) => `<li>${avatarHTML(p)}<span>${esc(p.name)}${uid === user.uid ? " (dig)" : ""}</span>
      <span class="pts"><b title="Point i alt">⭐ ${(p.points || 0) + (room.totals?.[uid] || 0)}</b>${uid === user.uid ? resetButtons((p.points || 0) + (room.totals?.[uid] || 0)) : ""}</span>${uid === room.hostUid ? `<span class="host">👑 host</span>` : ""}</li>`).join("");

  const g = room.game;
  const playing = room.status === "playing" && g && g.phase !== "done";
  $("room-3d").hidden = !!playing;
  $("game-bar").hidden = !playing || !isHost();   // kun hosten kan stoppe et spil
  if (playing && g.intro) { renderIntro(g, players); return; }
  introKey = "";
  if (playing) {
    if (active?.gameId !== g.id) {
      stopGame();
      const def = GAMES.find(x => x.id === g.type);
      if (!def) { $("room-main").innerHTML = `<p class="error">Ukendt spil: ${esc(g.type)}</p>`; return; }
      $("room-main").innerHTML = "";
      const box = document.createElement("div"), errBox = document.createElement("p");
      errBox.className = "error small";
      $("room-main").append(box, errBox);
      // Vis fejl på skærmen, så et spil ikke bare hænger uden forklaring.
      const gameError = e => { console.error(e); errBox.textContent = "Noget gik galt i spillet: " + (e.code || e.message); };
      const gameId = g.id;
      const ctx = {
        code: roomCode, me: user.uid, isHost: isHost(),
        players: activePlayers,
        book: () => book,
        update: fields => api.setFields(roomCode, inGame(fields)).catch(gameError),
        transact: fn => api.transactRoom(roomCode, r => {
          if (r.game?.id !== gameId) return null;
          const patch = fn(structuredClone(r.game));
          return patch ? inGame(patch) : null;
        }).catch(gameError),
        finish: scores => finishGame(gameId, scores)
      };
      active = { gameId, instance: null };
      active.instance = def.setup(box, ctx);
    }
    try { active.instance?.render?.(room); } catch (e) { console.error(e); }
    return;
  }

  // Ikke noget spil i gang: vis evt. resultat + spilvalg.
  stopGame();
  let html = "";
  if (g?.phase === "done") {
    countMyPoints(g);
    const def = GAMES.find(x => x.id === g.type);
    const rows = Object.entries(g.scores || {}).filter(([uid]) => room.players[uid])
      .sort((a, b) => b[1] - a[1]);
    if (g.stoppedBy) html += `<p class="status">${esc(def?.icon || "")} Spillet blev stoppet af ${esc(g.stoppedBy)}.${rows.some(([, n]) => n > 0) ? "" : " Ingen nåede at få point."}</p>`;
    if (!g.stoppedBy || rows.some(([, n]) => n > 0)) html += `<h3>${esc(def?.icon || "")} ${esc(def?.name || "Spillet")} er slut!</h3><ol class="ranking">` +
      rows.map(([uid, n], i) => `<li>${["🥇","🥈","🥉"][i] || (i + 1) + "."} ${avatarHTML(room.players[uid], "sm")}
        <span class="n">${esc(room.players[uid].name)}</span><b>${n} point</b></li>`).join("") + `</ol>
      <p class="muted small">Pointene er lagt til jeres samlede stilling.</p>`;
  }
  if (isHost()) {
    html += `<h3>${g ? "Vælg næste spil" : "Vælg et spil"}</h3><div class="games">` +
      GAMES.map(x => `<button class="game-card" data-game="${esc(x.id)}"><span class="gi">${esc(x.icon)}</span>
        <span><b>${esc(x.name)}</b><small>${esc(x.description || "")}</small></span></button>`).join("") + `</div>`;
  } else {
    html += `<p class="status">Venter på at ${esc(room.players[room.hostUid]?.name || "hosten")} vælger et spil…</p>`;
  }
  if (Object.keys(players).length < 2) html += `<p class="muted small">Del koden <b>${esc(room.code)}</b> eller invitationen, så andre kan komme med.</p>`;
  $("room-main").innerHTML = html;
}

// Infoskærm før hvert spil. Spillet (og uret) starter først, når alle er klar, eller hosten starter det.
let introKey = "";
function renderIntro(g, players) {
  const def = GAMES.find(x => x.id === g.type), ids = Object.keys(players), ready = g.ready || {};
  if (isHost() && ids.every(u => ready[u])) { endIntro(); return; }
  const key = JSON.stringify([g.id, isHost(), ids.map(u => [u, players[u].name, !!ready[u]])]);
  if (key === introKey) return;
  introKey = key;
  stopGame();
  const mine = !!ready[user.uid], n = ids.filter(u => ready[u]).length;
  $("room-main").innerHTML = `<div class="intro">
    <div class="intro-icon">${esc(def?.icon || "🎮")}</div>
    <h2 class="big">${esc(def?.name || "Spillet")}</h2>
    <p>${esc(def?.description || "")}</p>
    ${def?.help?.how ? `<div class="qcard"><h3>Sådan spiller I</h3><ol>${def.help.how.map(t => `<li>${esc(t)}</li>`).join("")}</ol></div>` : ""}
    ${def?.help?.points ? `<div class="qcard"><h3>⭐ Point</h3><p>${esc(def.help.points)}</p></div>` : ""}
    <ul class="players">${ids.map(u => `<li>${avatarHTML(players[u])}<span>${esc(players[u].name)}</span><span class="${ready[u] ? "ok" : "muted"}">${ready[u] ? "✓ Klar" : "Læser…"}</span></li>`).join("")}</ul>
    ${mine ? `<p class="status">Venter på de andre (${n} af ${ids.length} er klar)…</p>` : `<button class="big" data-intro="ready">👍 Jeg er klar</button>`}
    ${isHost() && ids.length > 1 ? `<div><button class="link small" data-intro="start">Start uden at vente</button></div>` : ""}
    <p class="error small" id="intro-error"></p></div>`;
}
const introFields = fields => api.setFields(roomCode, inGame(fields)).catch(e => {
  console.error(e);
  const el = $("intro-error"); if (el) el.textContent = "Det gik ikke igennem. Prøv igen. (" + (e.code || e.message) + ")";
});
function endIntro() { return introFields({ intro: false }); }
$("room-main").addEventListener("click", e => {
  const b = e.target.closest("[data-intro]");
  if (!b || !room?.game?.intro) return;
  if (b.dataset.intro === "ready") introFields({ ["ready." + user.uid]: true });
  else if (isHost()) endIntro();
});

// Starter et spil (kun host). Returnerer en fejltekst, hvis det ikke kan lade sig gøre.
function startGame(gameId) {
  if (!isHost() || !room || room.status === "playing") return "";
  const def = GAMES.find(x => x.id === gameId);
  if (!def) return "Ukendt spil.";
  if (Object.keys(activePlayers()).length < (def.minPlayers || 1)) return `Kræver mindst ${def.minPlayers} spillere.`;
  api.setFields(roomCode, {
    status: "playing",
    game: { type: def.id, id: Math.random().toString(36).slice(2, 10), startedAt: Date.now(), intro: true, ready: {} }
  }).catch(console.error);
  return "";
}
$("room-main").addEventListener("click", e => {
  const b = e.target.closest("[data-game]");
  if (!b || !isHost()) return;
  const err = startGame(b.dataset.game);
  if (err) b.querySelector("small").textContent = err;
});

// ---------- 3D-rum og stemmechat ----------
let net = null, room3d = null, voiceErr = "", needTap = false;
window.topidiDebug = { get net() { return net; }, get peers() { return islandPeers(); } };   // til fejlfinding i konsollen
// Nogle netværk tillader ikke direkte forbindelser. De spillere, vi ikke kan nå direkte, vises alligevel på øen,
// og så sendes positionen langsomt gennem databasen (players.<uid>.isl). Kan alle nå hinanden, skrives der intet.
const SLOW_MS = 2000, SLOW_WAIT = 6000;
let slowSig = "", slowAt = 0, missingSince = 0;
function islandPeers() {
  const direct = net?.live() ? net.roster() : [], uids = new Set(direct.map(r => r.info?.uid));
  const cl = v => Math.max(-15, Math.min(15, v));
  return [...direct, ...Object.entries(activePlayers()).filter(([uid]) => uid !== user?.uid && !uids.has(uid)).map(([uid, p]) => {
    const i = p.isl, ok = Number.isFinite(i?.x) && Number.isFinite(i?.z);
    return { pid: "rum:" + uid, info: p, slow: true, at: ok ? { x: cl(i.x), z: cl(i.z), r: Number.isFinite(i.r) ? i.r : 0, d: !!i.d } : null };
  })];
}
function sharePos(pos) {
  const now = Date.now();
  if (!roomCode || !room || room.status !== "lobby" || !islandPeers().some(r => r.slow)) { missingSince = 0; return; }
  missingSince ||= now;
  const sig = JSON.stringify(pos);
  if (now - missingSince < SLOW_WAIT || now - slowAt < SLOW_MS || sig === slowSig) return;
  slowSig = sig; slowAt = now;
  api.setFields(roomCode, { ["players." + user.uid + ".isl"]: pos }).catch(console.error);
}
function startLive(code) {
  stopLive();
  slowSig = ""; slowAt = 0; missingSince = 0;
  net = createNet(code, { uid: user.uid, name: profile.name, avatar: profile.avatar, color: profile.color });
  net.on("roster", renderVoice);
  net.on("voice", renderVoice);
  net.on("status", renderVoice);
  net.on("levels", renderLevels);
  net.on("needtap", () => { needTap = true; renderVoice(); });
  room3d = createRoom3D({
    net, games: GAMES, peers: islandPeers, onPos: sharePos,
    me: () => ({ name: profile.name, avatar: profile.avatar, color: profile.color }),
    isHost: () => isHost(),
    hostName: () => room?.players?.[room.hostUid]?.name || "hosten",
    onStart: id => { const err = startGame(id); if (err) alert(err); }
  });
  room3d.mount($("room-3d"));
  renderVoice();
}
function stopLive() {
  room3d?.destroy(); room3d = null;
  net?.destroy(); net = null;
  voiceErr = ""; needTap = false;
  $("room-3d").innerHTML = ""; $("voice-bar").innerHTML = "";
}
function vChip(pid, info, state) {
  return `<span class="vchip" data-pid="${esc(pid)}">${avatarHTML(info, "sm")}${esc(info?.name || "?")}${info?.muted ? " 🔇" : ""}${state ? ` <small>${esc(state)}</small>` : ""}</span>`;
}
function renderVoice() {
  const el = $("voice-bar");
  if (!net || !el) return;
  const inVoice = net.inVoice();
  const others = net.roster().filter(r => r.pid !== net.id && r.info?.voice);
  if (!inVoice) {
    el.innerHTML = `<button id="btn-voice" class="vjoin">🎙️ Gå med i stemmechat</button>
      <span class="small">${others.length ? others.map(r => esc(r.info.name)).join(", ") + (others.length > 1 ? " snakker" : " snakker") : "Snak sammen mens I spiller"}</span>
      ${voiceErr ? `<p class="error small">${esc(voiceErr)}</p>` : ""}`;
    $("btn-voice").onclick = async () => {
      $("btn-voice").disabled = true; $("btn-voice").textContent = "Spørger om mikrofon…";
      const r = await net.joinVoice();
      voiceErr = r.ok ? "" : r.why;
      renderVoice();
    };
    return;
  }
  const st = pid => { const s = net.callState(pid); return !s ? "forbinder…" : s === "connected" ? "" : s === "failed" ? "ingen forbindelse" : "forbinder…"; };
  el.innerHTML = `<div class="vchips">${vChip(net.id, net.me, "dig")}${others.map(r => vChip(r.pid, r.info, st(r.pid))).join("")}</div>
    <button id="btn-mute" class="${net.me.muted ? "muted-on" : ""}" aria-pressed="${net.me.muted}">${net.me.muted ? "🔇 Slå lyd til" : "🎙️ Slå lyd fra"}</button>
    <button id="btn-voice-leave" class="link">Forlad stemmechat</button><span class="small muted">Tryk M for at slå lyd fra</span>
    ${needTap ? `<button id="btn-tap">🔊 Tryk for at høre de andre</button>` : ""}`;
  $("btn-mute").onclick = () => net.toggleMute();
  $("btn-voice-leave").onclick = () => net.leaveVoice();
  const tap = $("btn-tap"); if (tap) tap.onclick = () => { needTap = false; net.playAll(); renderVoice(); };
  renderLevels();
}
function renderLevels() {
  if (!net) return;
  document.querySelectorAll(".vchip[data-pid]").forEach(e => e.classList.toggle("talk", !!net.levels[e.dataset.pid]));
}
document.addEventListener("keydown", e => {
  if (e.key.toLowerCase() !== "m" || e.ctrlKey || e.metaKey || e.altKey || !net?.inVoice()) return;
  const t = e.target;
  if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName))) return;
  net.toggleMute();
});

// ---------- Bror-bogen ----------
const BOOKTYPES = [
  { k: "prompt", label: "Minder-emner", help: "Ting at beskrive i \"Minder\", fx \"Mormors køkken\" eller \"Dinkus første kortfilm\"." },
  { k: "word", label: "Tegneord", help: "Ord til Scribble. Kælenavne, inside jokes, personer og steder virker alle." },
  { k: "question", label: "Tankelæser-spørgsmål", help: "Skriv {n} hvor brorens navn skal stå, eller vælg hvem spørgsmålet handler om." },
  { k: "mlt", label: "Mest tilbøjelig til", help: "Afslut sætningen \"Hvem er mest tilbøjelig til at …\"." },
  { k: "film", label: "Film", help: "Film til Filmaften. Skriv andre titler efter en |, fx \"Find Nemo|Finding Nemo\"." }];
let book = [], unsubBook = null, bookTab = "prompt";
function watchBook() {
  if (unsubBook || !api.watchBook) return;
  unsubBook = api.watchBook(list => {
    if (!list) return;
    book = list.filter(b => b && typeof b.k === "string");
    if (!$("screen-book").hidden) renderBookList();
  });
}
function openBook() {
  show("book");
  $("book-tabs").innerHTML = BOOKTYPES.map(t => `<button data-bk="${t.k}" class="${t.k === bookTab ? "on" : ""}">${esc(t.label)}</button>`).join("");
  const ty = BOOKTYPES.find(t => t.k === bookTab);
  $("book-help").textContent = ty.help;
  $("book-msg").textContent = "";
  const ph = { prompt: "fx Papas have en søndag", word: "fx Toches valgkrus", question: "fx Hvad er {n}s værste vane?", mlt: "fx falde i søvn til efterfesten", film: "fx Druk|Another Round" }[bookTab];
  $("book-form").innerHTML = `<input id="bk-t" maxlength="200" placeholder="${esc(ph)}">${bookTab === "question" ? `<p class="small muted">Spørgsmålet kan bruges om alle brødre.</p>` : ""}
    <button class="big">Tilføj til bogen</button>`;
  renderBookList();
}
function renderBookList() {
  const items = book.filter(b => b.k === bookTab).sort((a, b) => (b.at || 0) - (a.at || 0));
  $("book-list").innerHTML = items.length ? items.map(b => `<li><div><b>${esc(b.t)}</b>
      <small>tilføjet af ${esc(b.byName || "?")}</small></div>
      <button class="link" data-del="${esc(b.id)}">Fjern</button></li>`).join("")
    : `<li class="muted">Ingen endnu. Spillene bruger de indbyggede, indtil I tilføjer jeres egne.</li>`;
}
$("book-tabs").onclick = e => { const b = e.target.closest("[data-bk]"); if (b) { bookTab = b.dataset.bk; openBook(); } };
$("book-list").onclick = async e => {
  const b = e.target.closest("[data-del]");
  if (!b) return;
  try { await api.deleteBook(b.dataset.del); } catch (err) { console.error(err); $("book-msg").textContent = "Kunne ikke fjerne: " + (err.code || err.message); }
};
$("book-form").onsubmit = async e => {
  e.preventDefault();
  const t = $("bk-t").value.trim();
  if (!t) { $("book-msg").textContent = "Skriv noget først."; return; }
  const item = { k: bookTab, t: t.slice(0, 200), by: user.uid, byName: profile.name, at: Date.now() };
  $("book-msg").textContent = "Gemmer…";
  try {
    await api.addBook(item);
    $("book-msg").textContent = "Tilføjet!";
    $("bk-t").value = "";
  } catch (err) {
    console.error(err);
    $("book-msg").textContent = "Kunne ikke gemme: " + (err.code || err.message) + (err.code === "permission-denied" ? " (husk at opdatere reglerne i Firebase)" : "");
  }
};
$("btn-book").onclick = openBook;
$("btn-book-back").onclick = openLobby;

// Uden scores (når spillet stoppes) bruges de point, der er givet indtil nu.
// Spillene i faset.js gemmer dem i game.sc, og "Skrevet i sten" gemmer dem i game.points.
async function finishGame(gameId, scores, extra = {}) {
  if (!isHost()) return;
  await api.transactRoom(roomCode, r => {
    if (r.game?.id !== gameId || r.game.phase === "done") return null;
    // Pointene fra spillet tæller direkte med i stillingen.
    const clean = {};
    for (const [uid, n] of Object.entries(scores || r.game.sc || r.game.points || {})) clean[uid] = Math.max(0, Math.round(+n || 0));
    const patch = { status: "lobby", "game.phase": "done", "game.scores": clean, ...extra };
    for (const [uid, n] of Object.entries(clean)) patch["totals." + uid] = (r.totals?.[uid] || 0) + n;
    return patch;
  }).catch(console.error);
}

// Hosten kan stoppe et spil og gå tilbage til lobbyen. Det kræver to tryk, og alle beholder deres point.
let stopArmed = 0;
$("btn-stop-game").onclick = async () => {
  const b = $("btn-stop-game");
  if (Date.now() - stopArmed > 3000) {
    stopArmed = Date.now();
    b.textContent = "Tryk igen for at stoppe spillet for alle";
    b.classList.add("armed");
    setTimeout(() => { if (Date.now() - stopArmed >= 3000) { b.textContent = "← Tilbage til lobbyen"; b.classList.remove("armed"); } }, 3100);
    return;
  }
  stopArmed = 0;
  b.textContent = "← Tilbage til lobbyen"; b.classList.remove("armed");
  await finishGame(room?.game?.id, null, { "game.stoppedBy": profile.name });
};

// Gemmer mine point fra et færdigt spil på min bruger (kun én gang, og ikke for gæster).
async function countMyPoints(g) {
  const key = `topidi-counted-${user.uid}-${roomCode}-${g.id}`;
  const n = g.scores?.[user.uid] || 0;
  if (user.guest || !n || localStorage.getItem(key)) return;
  localStorage.setItem(key, "1");
  try { await api.addPoints(user.uid, n); profile.points = (profile.points || 0) + n; }
  catch (e) { console.error(e); localStorage.removeItem(key); }
}

// At forlade rummet kræver en bekræftelse, så man ikke ryger ud ved et uheld.
$("btn-leave").onclick = () => {
  $("leave-text").textContent = isHost()
    ? "Du er host. Hvis du går, lukker rummet for alle. Vil du det?"
    : "Vil du forlade rummet helt? Du kan komme ind igen med koden.";
  $("leave-confirm").hidden = false;
  $("btn-leave").hidden = true;
};
const hideLeave = () => { $("leave-confirm").hidden = true; $("btn-leave").hidden = false; };
$("btn-stay").onclick = hideLeave;
$("btn-leave-yes").onclick = async () => {
  hideLeave();
  if (room && room.status !== "closed") {
    const fields = isHost() ? { status: "closed", closedBy: profile.name } : { ["players." + user.uid + ".left"]: true };
    await api.setFields(roomCode, fields).catch(console.error);
  }
  openLobby();
};

$("btn-copy-link").onclick = async () => {
  const url = location.origin + location.pathname + "#rum=" + roomCode;
  try { await navigator.clipboard.writeText(url); $("btn-copy-link").textContent = "✅ Kopieret!"; }
  catch { prompt("Kopiér dette link:", url); }
  setTimeout(() => $("btn-copy-link").textContent = "🔗 Kopiér invitation", 2000);
};

start();
