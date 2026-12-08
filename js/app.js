import { firebaseConfig } from "./config.js";
import { createDemoBackend } from "./backend-demo.js";
import { COLS, ROWS, emptyBoard, dropRow, checkResult } from "./game.js";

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
  $("lobby-error").textContent = "";
  show("lobby");
  unsubOpen?.();
  unsubOpen = api.watchOpenRooms(rooms => {
    const list = rooms.filter(r => Date.now() - (r.createdAt || 0) < 6 * 3600e3)
                      .sort((a, b) => b.createdAt - a.createdAt);
    $("open-rooms").innerHTML = list.length ? list.map(r => {
      const host = r.players[r.hostUid];
      return `<li>${avatarHTML(host, "sm")} <span>${esc(host?.name)}s rum</span>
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

function me() { return { name: profile.name, avatar: profile.avatar, color: profile.color }; }

$("btn-host").onclick = async () => {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  try {
    for (let i = 0; i < 10; i++) {
      const code = Array.from({ length: 4 }, () => letters[Math.floor(Math.random() * letters.length)]).join("");
      const ok = await api.createRoom(code, {
        code, hostUid: user.uid, createdAt: Date.now(), status: "waiting",
        order: [user.uid], players: { [user.uid]: me() }, scores: { [user.uid]: 0 },
        board: emptyBoard(), turn: 0, starter: 0, result: null, winCells: [], lastMove: -1, closedBy: null
      });
      if (ok) return enterRoom(code);
    }
    throw new Error("Prøv igen.");
  } catch (e) { console.error(e); $("lobby-error").textContent = "Kunne ikke lave rum: " + (e.code || e.message); }
};

async function joinRoom(code) {
  try {
    await api.transactRoom(code, r => {
      if (r.order.includes(user.uid)) return { players: { ...r.players, [user.uid]: me() } };
      if (r.status !== "waiting" || r.order.length >= 2) throw new Error("Rummet er fuldt eller lukket.");
      return {
        order: [...r.order, user.uid], players: { ...r.players, [user.uid]: me() },
        scores: { ...r.scores, [user.uid]: 0 }, status: "playing",
        board: emptyBoard(), turn: r.starter, result: null, winCells: [], lastMove: -1
      };
    });
    enterRoom(code);
  } catch (e) {
    console.error(e);
    history.replaceState(null, "", location.pathname);
    openLobby();
    $("lobby-error").textContent = e.message.includes("permission") ? "Rummet er fuldt eller lukket." : e.message;
  }
}

// ---------- Rum ----------
function enterRoom(code) {
  unsubOpen?.(); unsubOpen = null;
  roomCode = code;
  history.replaceState(null, "", "#rum=" + code);
  $("room-code").textContent = code;
  show("room");
  unsubRoom?.();
  unsubRoom = api.watchRoom(code, r => { room = r; renderRoom(); });
}
function leaveRoomView() {
  unsubRoom?.(); unsubRoom = null; room = null; roomCode = null;
  if (location.hash) history.replaceState(null, "", location.pathname);
}

function renderRoom() {
  if (!room) { $("room-status").textContent = "Rummet findes ikke længere."; $("board").innerHTML = ""; return; }
  const [a, b] = room.order;
  const myIdx = room.order.indexOf(user.uid);
  const pBox = (uid, i) => {
    const p = room.players[uid];
    const active = room.status === "playing" && room.turn === i;
    $("p" + i).className = "player" + (active ? " active" : "");
    $("p" + i).innerHTML = p
      ? `${avatarHTML(p, "big-avatar")}<div class="pname">${esc(p.name)}${uid === user.uid ? " (dig)" : ""}</div><div class="score">${room.scores[uid] || 0}</div>`
      : `<span class="avatar big-avatar empty">?</span><div class="pname muted">Venter…</div>`;
  };
  pBox(a, 0); pBox(b, 1);

  let status = "";
  if (room.status === "waiting") status = `Venter på en modspiller… Send koden <b>${esc(room.code)}</b> eller invitationen.`;
  else if (room.status === "playing") status = room.turn === myIdx ? "Din tur! Vælg en kolonne." : `${esc(room.players[room.order[room.turn]]?.name)}s tur…`;
  else if (room.status === "done") {
    if (room.result === "draw") status = "Uafgjort!";
    else { const w = room.order[room.result - 1]; status = w === user.uid ? "🎉 Du vandt!" : `${esc(room.players[w]?.name)} vandt!`; }
  } else if (room.status === "closed") status = `Rummet er lukket${room.closedBy ? ` (${esc(room.closedBy)} gik)` : ""}.`;
  $("room-status").innerHTML = status;
  $("btn-rematch").hidden = !(room.status === "done" && myIdx >= 0);

  // Brættet
  const canMove = room.status === "playing" && room.turn === myIdx;
  const board = room.board || emptyBoard();
  const win = new Set(room.winCells || []);
  let html = "";
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const i = r * COLS + c, v = board[i];
    const p = v ? room.players[room.order[v - 1]] : null;
    html += `<div class="cell${canMove ? " can" : ""}${win.has(i) ? " win" : ""}${room.lastMove === i ? " drop" : ""}" data-col="${c}">` +
      (p ? avatarHTML(p, "piece") : "") + `</div>`;
  }
  $("board").innerHTML = html;
  $("board").hidden = room.status === "waiting" || room.status === "closed";
}

$("board").onclick = async e => {
  const cell = e.target.closest("[data-col]");
  if (!cell || !room) return;
  const col = +cell.dataset.col;
  try {
    await api.transactRoom(roomCode, r => {
      const idx = r.order.indexOf(user.uid);
      if (r.status !== "playing" || r.turn !== idx) return null;
      const row = dropRow(r.board, col);
      if (row < 0) return null;
      const board = [...r.board];
      const at = row * COLS + col;
      board[at] = idx + 1;
      const res = checkResult(board);
      if (!res) return { board, turn: 1 - idx, lastMove: at };
      const scores = { ...r.scores };
      if (res.winner !== "draw") scores[r.order[res.winner - 1]] = (scores[r.order[res.winner - 1]] || 0) + 1;
      return { board, lastMove: at, status: "done", result: res.winner, winCells: res.cells, scores };
    });
  } catch (err) { console.error(err); }
};

$("btn-rematch").onclick = () => api.transactRoom(roomCode, r => {
  if (r.status !== "done") return null;
  const starter = 1 - r.starter;
  return { status: "playing", board: emptyBoard(), starter, turn: starter, result: null, winCells: [], lastMove: -1 };
}).catch(console.error);

$("btn-leave").onclick = async () => {
  const code = roomCode;
  if (room && room.status !== "closed" && room.order.includes(user.uid)) {
    await api.transactRoom(code, () => ({ status: "closed", closedBy: profile.name })).catch(console.error);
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
