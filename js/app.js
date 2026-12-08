import { firebaseConfig } from "./config.js";
import { createDemoBackend } from "./backend-demo.js";
import { GAMES } from "./games/index.js";

const AVATARS = ["🦊","🐻","🐼","🦁","🐯","🐸","🐵","🦄","🐲","🦖","🐙","🦈","🐺","🐧","🦅","🤖","👽","👻","🥷","🧙‍♂️","🤠","😎","🧛‍♂️","💀"];
const COLORS = ["#ff5d5d","#ffb83d","#ffe14d","#4cd97b","#3db8ff","#8a6bff","#ff6bd5","#f2f2f2"];

const $ = id => document.getElementById(id);
const screens = ["login", "profile", "lobby", "room"];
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
  profile = { name, avatar: draft.avatar, color: draft.color };
  try { await api.saveProfile(user.uid, { ...profile, createdAt: profile.createdAt || Date.now() }); }
  catch (e) { console.error(e); $("profile-error").textContent = "Kunne ikke gemme: " + (e.code || e.message); return; }
  afterProfile();
};
$("btn-edit-profile").onclick = () => openProfile(false);

// ---------- Lobby ----------
function openLobby() {
  leaveRoomView();
  $("lobby-avatar").innerHTML = avatarHTML(profile);
  $("lobby-name").textContent = profile.name + (user.guest ? " (gæst)" : "");
  $("lobby-points").textContent = user.guest ? "Gæst: dine point gemmes ikke." : `⭐ ${profile.points || 0} point i alt`;
  $("lobby-error").textContent = "";
  show("lobby");
  unsubOpen?.();
  unsubOpen = api.watchOpenRooms(rooms => {
    const list = rooms.filter(r => Date.now() - (r.createdAt || 0) < 6 * 3600e3)
                      .sort((a, b) => b.createdAt - a.createdAt);
    $("open-rooms").innerHTML = list.length ? list.map(r => {
      const host = r.players[r.hostUid];
      const n = Object.values(r.players).filter(p => !p.left).length;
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

function me() { return { name: profile.name, avatar: profile.avatar, color: profile.color, guest: !!user.guest, left: false }; }

$("btn-host").onclick = async () => {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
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
};

async function joinRoom(code) {
  try {
    const r = await api.getRoom(code);
    if (!r || r.status === "closed") throw new Error("Rummet findes ikke eller er lukket.");
    await api.setFields(code, { ["players." + user.uid]: me() });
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
  show("room");
  unsubRoom?.();
  unsubRoom = api.watchRoom(code, r => { room = r; renderRoom(); });
}
function stopGame() { try { active?.instance?.destroy?.(); } catch (e) { console.error(e); } active = null; }
function leaveRoomView() {
  stopGame();
  unsubRoom?.(); unsubRoom = null; room = null; roomCode = null;
  if (location.hash) history.replaceState(null, "", location.pathname);
}
const isHost = () => room?.hostUid === user.uid;
function activePlayers() {
  return Object.fromEntries(Object.entries(room?.players || {}).filter(([, p]) => !p.left));
}
// Gør felter relative til room.game ("x.y" -> "game.x.y").
const inGame = fields => Object.fromEntries(Object.entries(fields).map(([k, v]) => ["game." + k, v]));

function renderRoom() {
  if (!room || room.status === "closed") {
    stopGame();
    $("room-players").innerHTML = "";
    $("room-main").innerHTML = `<p class="status">Rummet er lukket${room?.closedBy ? ` (${esc(room.closedBy)} gik)` : ""}.</p>
      <button class="big" id="btn-back">Tilbage til lobbyen</button>`;
    $("btn-back").onclick = openLobby;
    return;
  }
  const players = activePlayers();
  if (!players[user.uid]) { openLobby(); $("lobby-error").textContent = "Du er ikke længere i rummet."; return; }
  $("room-players").innerHTML = Object.entries(players)
    .map(([uid, p]) => `<li>${avatarHTML(p)}<span>${esc(p.name)}${uid === user.uid ? " (dig)" : ""}</span>
      <b>${room.totals?.[uid] || 0}</b>${uid === room.hostUid ? `<span class="host">👑 host</span>` : ""}</li>`).join("");

  const g = room.game;
  if (room.status === "playing" && g && g.phase !== "done") {
    if (active?.gameId !== g.id) {
      stopGame();
      const def = GAMES.find(x => x.id === g.type);
      if (!def) { $("room-main").innerHTML = `<p class="error">Ukendt spil: ${esc(g.type)}</p>`; return; }
      $("room-main").innerHTML = "";
      const box = document.createElement("div");
      $("room-main").append(box);
      const gameId = g.id;
      const ctx = {
        code: roomCode, me: user.uid, isHost: isHost(),
        players: activePlayers,
        update: fields => api.setFields(roomCode, inGame(fields)).catch(console.error),
        transact: fn => api.transactRoom(roomCode, r => {
          if (r.game?.id !== gameId) return null;
          const patch = fn(structuredClone(r.game));
          return patch ? inGame(patch) : null;
        }).catch(console.error),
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
    html += `<h3>${esc(def?.icon || "")} ${esc(def?.name || "Spillet")} er slut!</h3><ol class="ranking">` +
      rows.map(([uid, n], i) => `<li>${["🥇","🥈","🥉"][i] || (i + 1) + "."} ${avatarHTML(room.players[uid], "sm")}
        <span class="n">${esc(room.players[uid].name)}</span><b>${n} point</b></li>`).join("") + `</ol>`;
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

$("room-main").addEventListener("click", e => {
  const b = e.target.closest("[data-game]");
  if (!b || !isHost()) return;
  const def = GAMES.find(x => x.id === b.dataset.game);
  if (Object.keys(activePlayers()).length < (def.minPlayers || 1)) {
    b.querySelector("small").textContent = `Kræver mindst ${def.minPlayers} spillere.`; return;
  }
  api.setFields(roomCode, {
    status: "playing",
    game: { type: def.id, id: Math.random().toString(36).slice(2, 10), startedAt: Date.now() }
  }).catch(console.error);
});

async function finishGame(gameId, scores) {
  if (!isHost()) return;
  await api.transactRoom(roomCode, r => {
    if (r.game?.id !== gameId || r.game.phase === "done") return null;
    const clean = {};
    for (const [uid, n] of Object.entries(scores || {})) clean[uid] = Math.max(0, Math.round(+n || 0));
    const patch = { status: "lobby", "game.phase": "done", "game.scores": clean };
    for (const [uid, n] of Object.entries(clean)) patch["totals." + uid] = (r.totals?.[uid] || 0) + n;
    return patch;
  }).catch(console.error);
}

// Gemmer mine point fra et færdigt spil på min bruger (kun én gang, og ikke for gæster).
async function countMyPoints(g) {
  const key = `topidi-counted-${user.uid}-${roomCode}-${g.id}`;
  const n = g.scores?.[user.uid] || 0;
  if (user.guest || !n || localStorage.getItem(key)) return;
  localStorage.setItem(key, "1");
  try { await api.addPoints(user.uid, n); profile.points = (profile.points || 0) + n; }
  catch (e) { console.error(e); localStorage.removeItem(key); }
}

$("btn-leave").onclick = async () => {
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
