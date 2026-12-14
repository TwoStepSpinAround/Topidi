// Spil 2: "Hvornår blev det skrevet?"
// Spillet viser en besked fra gruppechatten, og alle vælger mellem fire datoer (mindst 4 måneder fra hinanden).
// Point: rigtig dato 200, plus op til 30 for at være hurtig. Forkert giver 0.
//
// Hosten styrer spillet (timer, afsløring, næste runde). De andre skriver kun deres eget gæt.
// Tilstand i room.game: phase ("setup" | "question" | "reveal" | "final"), settings, queue,
// round, roundId, answers {uid:{month,ms,r}}, points {uid:n}, gained {uid:n}, nextAt.
import DATA from "./hvem-skrev-det-data.js";

const SECONDS = 25;
const REVEAL_SECONDS = 8;
const SPEED_BONUS = 30;
const MONTHS = ["jan.", "feb.", "mar.", "apr.", "maj", "jun.", "jul.", "aug.", "sep.", "okt.", "nov.", "dec."];
const MONTH_NAMES = ["januar", "februar", "marts", "april", "maj", "juni", "juli", "august", "september", "oktober", "november", "december"];
const USED_KEY = "topidi-hvornaar-used";

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const avatar = (p, cls = "sm") => `<span class="avatar ${cls}" style="background:${esc(p?.color || "#888")}">${esc(p?.avatar || "?")}</span>`;
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// "5. dec. 2026" -> antal måneder siden år 0 (år*12 + måned)
export function monthIndex(date) {
  const m = date.match(/(\d+)\.\s+(\S+)\s+(\d{4})/);
  return +m[3] * 12 + MONTHS.indexOf(m[2]);
}
const ALL = DATA.messages.map(m => monthIndex(m.date));
const FIRST = Math.min(...ALL), LAST = Math.max(...ALL);
export const RANGE = { first: FIRST, last: LAST };
export const monthLabel = (i, long = false) => `${(long ? MONTH_NAMES : MONTHS)[i % 12]} ${Math.floor(i / 12)}`;

export function scoreFor(msg, answer) {
  if (!answer || answer.month !== monthIndex(msg.date)) return 0;
  const speed = Math.max(0, 1 - (answer.ms || 0) / (SECONDS * 1000));
  return 200 + Math.round(SPEED_BONUS * speed);
}

// Fire svarmuligheder: den rigtige måned og tre forkerte, mindst 4 måneder fra hinanden, sorteret efter tid.
export function optionsFor(right) {
  const opts = [right];
  for (let tries = 0; opts.length < 4 && tries < 500; tries++) {
    const m = FIRST + Math.floor(Math.random() * (LAST - FIRST + 1));
    if (opts.every(o => Math.abs(o - m) >= 4)) opts.push(m);
  }
  for (let k = 1; opts.length < 4; k++) { const m = right + k * 5; if (!opts.includes(m)) opts.push(m); }
  return opts.sort((a, b) => a - b);
}

const CSS = `
.hvn{text-align:center}
.hvn h2{margin:4px 0 2px}
.hvn .sub{opacity:.75;margin:0 0 14px}
.hvn .opts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0 14px}
.hvn .opts button{background:rgba(255,255,255,.15);color:#fff;border:2px solid transparent}
.hvn .opts button.on{background:#fff;color:#2b1055}
.hvn .bubble{background:#fff;color:#1b1b1b;border-radius:18px 18px 18px 4px;padding:14px 16px;margin:14px auto;max-width:440px;text-align:left;font-size:1.15rem;line-height:1.4;box-shadow:0 6px 0 rgba(0,0,0,.2)}
.hvn .bubble p{margin:0 0 8px}.hvn .bubble p:last-child{margin:0}
.hvn .bubble .from{display:block;font-size:.85rem;font-weight:700;color:#7a4dd6;margin-bottom:4px}
.hvn .meta{display:flex;justify-content:space-between;font-size:.9rem;opacity:.8}
.hvn .bar{height:8px;border-radius:4px;background:rgba(255,255,255,.2);overflow:hidden;margin:6px 0}
.hvn .bar i{display:block;height:100%;background:#ffe14d;transition:width .25s linear}
.hvn .hvn-pick{margin:14px 0}
.hvn .hvn-opts{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.hvn .hvn-opts button{font-size:1.1rem;padding:16px 10px;text-transform:capitalize}
.hvn .hvn-pick .val{font-size:1.6rem;font-weight:900;margin-bottom:6px;text-transform:capitalize}
.hvn input[type=range]{width:100%;padding:0;accent-color:#ffe14d;height:34px;background:none}
.hvn .ends{display:flex;justify-content:space-between;font-size:.8rem;opacity:.7}
.hvn .line{position:relative;height:74px;margin:18px 6px 8px;border-bottom:3px solid rgba(255,255,255,.5)}
.hvn .line .tick{position:absolute;bottom:-18px;transform:translateX(-50%);font-size:.7rem;opacity:.7}
.hvn .line .mk{position:absolute;bottom:4px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center}
.hvn .line .mk.right{bottom:-2px;z-index:2}
.hvn .line .mk.right b{background:#4cd97b;color:#0b3a1c;border-radius:8px;padding:2px 8px;font-size:.85rem;white-space:nowrap}
.hvn .line .mk.right i{width:3px;height:22px;background:#4cd97b}
.hvn .note{font-size:.95rem;opacity:.85;margin:4px 0}
.hvn .who{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0}
.hvn .who .p{display:flex;flex-direction:column;align-items:center;font-size:.85rem;min-width:64px;opacity:.5}
.hvn .who .p.done{opacity:1}
.hvn .table{list-style:none;padding:0;margin:10px auto;max-width:380px}
.hvn .table li{display:flex;align-items:center;gap:10px;padding:8px 10px;background:rgba(255,255,255,.08);border-radius:12px;margin-bottom:6px}
.hvn .table li span.n{flex:1;text-align:left}
.hvn .table li .plus{color:#4cd97b;font-weight:700}
.hvn .table li.first{background:rgba(255,225,77,.25)}
`;

export default {
  id: "hvornaar",
  name: "Hvornår blev det skrevet?",
  icon: "📅",
  description: "Hvornår blev beskeden skrevet i gruppechatten? Vælg mellem fire datoer.",
  minPlayers: 1,

  setup(container, ctx) {
    if (!document.getElementById("hvn-css")) {
      const s = document.createElement("style"); s.id = "hvn-css"; s.textContent = CSS; document.head.appendChild(s);
    }
    const root = document.createElement("div");
    root.className = "hvn";
    container.appendChild(root);

    let game = null, seenRound = null, roundStartLocal = 0, busy = false;
    let draft = { rounds: 10, showAuthor: true };
    let slider = Math.round((FIRST + LAST) / 2);   // mit gæt før jeg låser det

    const players = () => ctx.players() || {};
    const msg = () => game?.queue ? DATA.messages.find(m => m.n === game.queue[game.round]) : null;

    // ---------- Hostens motor ----------
    let hostTimer = null;
    if (ctx.isHost) hostTimer = setInterval(() => { if (game && !busy) hostTick().catch(console.error); }, 500);
    async function hostTick() {
      const now = Date.now();
      if (!game.phase) { busy = true; try { await ctx.update({ phase: "setup" }); } finally { busy = false; } return; }
      if (game.phase === "question") {
        const uids = Object.keys(players()), answers = game.answers || {};
        const allIn = uids.length > 0 && uids.every(u => answers[u]?.r === game.roundId);
        if (allIn || now >= game.deadline) await reveal();
      } else if (game.phase === "reveal" && now >= game.nextAt) await next();
    }
    async function reveal() {
      busy = true;
      try {
        await ctx.transact(g => {
          if (g.phase !== "question") return null;
          const m = DATA.messages.find(x => x.n === g.queue[g.round]);
          const points = { ...(g.points || {}) }, gained = {};
          for (const uid of Object.keys(players())) {
            const a = (g.answers || {})[uid];
            gained[uid] = a?.r === g.roundId ? scoreFor(m, a) : 0;
            points[uid] = (points[uid] || 0) + gained[uid];
          }
          return { phase: "reveal", points, gained, nextAt: Date.now() + REVEAL_SECONDS * 1000 };
        });
      } finally { busy = false; }
    }
    async function next() {
      busy = true;
      try {
        await ctx.transact(g => {
          if (g.phase !== "reveal") return null;
          if (g.round + 1 >= g.queue.length) return { phase: "final" };
          return newRound(g.round + 1, g.queue);
        });
      } finally { busy = false; }
    }
    function newRound(round, queue) {
      const m = DATA.messages.find(x => x.n === queue[round]);
      return { phase: "question", round, opts: optionsFor(monthIndex(m.date)), roundId: Math.random().toString(36).slice(2, 9), answers: {}, gained: {}, deadline: Date.now() + (SECONDS + 1) * 1000 };
    }
    async function startGame() {
      let used = [];
      try { used = JSON.parse(localStorage.getItem(USED_KEY) || "[]"); } catch {}
      const usedSet = new Set(used);
      const fresh = shuffle(DATA.messages.filter(m => !usedSet.has(m.n))), old = shuffle(DATA.messages.filter(m => usedSet.has(m.n)));
      const queue = [...fresh, ...old].slice(0, draft.rounds).map(m => m.n);
      const all = [...new Set([...used, ...queue])];
      localStorage.setItem(USED_KEY, JSON.stringify(all.length >= DATA.messages.length ? [] : all));
      busy = true;
      try { await ctx.update({ settings: { ...draft }, queue, points: {}, ...newRound(0, queue) }); }
      finally { busy = false; }
    }

    // ---------- Visning ----------
    function render(room) {
      game = room?.game || null;
      if (!game) { root.innerHTML = ""; return; }
      if (game.roundId && game.roundId !== seenRound) {
        seenRound = game.roundId; roundStartLocal = Date.now(); slider = Math.round((FIRST + LAST) / 2);
      }
      const ph = game.phase || "setup";
      if (ph === "setup") root.innerHTML = ctx.isHost ? setupHTML() : `<h2>📅 Hvornår blev det skrevet?</h2><p class="sub">Venter på at hosten vælger indstillinger…</p>`;
      else if (ph === "question" || ph === "reveal") {
        // Mens jeg trækker i tidslinjen, opdateres kun listen over spillere, så slideren ikke hopper
        const html = roundHTML(ph === "reveal");
        if (ph === "question" && root.querySelector("#hvn-range") && html.includes('id="hvn-range"')) {
          const tmp = document.createElement("div"); tmp.innerHTML = html;
          root.querySelector(".who").replaceWith(tmp.querySelector(".who"));
        } else root.innerHTML = html;
      }
      else if (ph === "final") root.innerHTML = finalHTML();
      tickBar();
    }

    function setupHTML() {
      const opt = (key, val, label) => `<button data-set="${key}" data-val="${val}" class="${String(draft[key]) === String(val) ? "on" : ""}">${label}</button>`;
      return `<h2>📅 Hvornår blev det skrevet?</h2>
        <p class="sub">Beskeder fra gruppechatten mellem ${monthLabel(FIRST, true)} og ${monthLabel(LAST, true)}. Vælg den rigtige af fire datoer. Jo hurtigere, jo flere point.</p>
        <p class="label">Antal beskeder</p>
        <div class="opts">${opt("rounds", 5, "5")}${opt("rounds", 10, "10")}${opt("rounds", 20, "20")}${opt("rounds", 30, "30")}</div>
        <p class="label">Vis hvem der skrev beskeden</p>
        <div class="opts">${opt("showAuthor", true, "Ja (lettere)")}${opt("showAuthor", false, "Nej")}</div>
        <button class="big" data-act="start">▶️ Start spillet</button>`;
    }

    const pos = i => ((i - FIRST) / (LAST - FIRST) * 100).toFixed(2) + "%";

    function timeline(m) {
      const ps = players(), answers = game.answers || {}, right = monthIndex(m.date);
      let ticks = "";
      for (let i = FIRST; i <= LAST; i++) if (i % 12 === 0 || i === FIRST || i === LAST) ticks += `<span class="tick" style="left:${pos(i)}">${monthLabel(i)}</span>`;
      // Spillere der gættede samme måned stables
      const stack = {};
      const marks = Object.entries(ps).map(([uid, p]) => {
        const a = answers[uid];
        if (a?.r !== game.roundId) return "";
        const k = stack[a.month] = (stack[a.month] || 0) + 1;
        return `<span class="mk" style="left:${pos(a.month)};bottom:${4 + (k - 1) * 24}px">${avatar(p, "sm")}</span>`;
      }).join("");
      return `<div class="line">${ticks}${marks}<span class="mk right" style="left:${pos(right)}"><b>${esc(monthLabel(right))}</b><i></i></span></div>`;
    }

    function roundHTML(revealed) {
      const m = msg(), ps = players(), answers = game.answers || {};
      const mine = answers[ctx.me]?.r === game.roundId ? answers[ctx.me] : null;
      const showAuthor = game.settings?.showAuthor !== false;
      const bubble = `<div class="bubble">${showAuthor || revealed ? `<span class="from">${esc(m.author)}</span>` : ""}${m.text.map(t => `<p>${esc(t)}</p>`).join("")}</div>`;
      const who = Object.entries(ps).map(([uid, p]) => {
        const a = answers[uid]?.r === game.roundId ? answers[uid] : null;
        const extra = revealed ? `<b>${a ? esc(monthLabel(a.month)) : "–"}</b><span>${game.gained?.[uid] ? "+" + game.gained[uid] : "0"}</span>` : (a ? "✓" : "…");
        return `<div class="p ${a || revealed ? "done" : ""}">${avatar(p)}<span>${esc(p.name)}</span>${extra}</div>`;
      }).join("");
      let middle;
      if (revealed) {
        const got = game.gained?.[ctx.me];
        middle = `<h2>${esc(m.date)}</h2>${m.note ? `<p class="note">${esc(m.note)}</p>` : ""}
          ${ctx.me in ps ? `<p class="note">${got ? `🎉 +${got} point` : (mine ? "❌ Forkert" : "⏰ Du nåede ikke at gætte")}</p>` : ""}
          ${timeline(m)}<div style="height:16px"></div>`;
      } else if (mine) {
        middle = `<p class="note">Du gættede ${esc(monthLabel(mine.month, true))}. Venter på de andre…</p>`;
      } else {
        middle = `<div class="hvn-pick"><p class="note">Hvornår blev det skrevet?</p><div class="opts hvn-opts">${(game.opts || []).map(o =>
          `<button data-act="pick" data-m="${o}">${esc(monthLabel(o, true))}</button>`).join("")}</div></div>`;
      }
      return `<div class="meta"><span>Besked ${game.round + 1} af ${game.queue.length}</span><span>Hvornår?</span></div>
        <div class="bar"><i id="hvn-bar" style="width:${revealed ? 0 : 100}%"></i></div>
        ${bubble}${middle}
        <div class="who">${who}</div>
        ${revealed ? scoreTable(false) : ""}
        ${revealed && ctx.isHost ? `<button data-act="next">Næste ➜</button>` : ""}`;
    }

    function scoreTable(final) {
      const ps = players(), pts = game.points || {};
      const rows = Object.entries(ps).sort((a, b) => (pts[b[0]] || 0) - (pts[a[0]] || 0));
      const medal = ["🥇", "🥈", "🥉"];
      return `<ul class="table">${rows.map(([uid, p], i) => `<li class="${final && i === 0 ? "first" : ""}">
        ${final ? (medal[i] || "") : ""}${avatar(p)}<span class="n">${esc(p.name)}${uid === ctx.me ? " (dig)" : ""}</span>
        ${!final && game.gained?.[uid] ? `<span class="plus">+${game.gained[uid]}</span>` : ""}<b>${pts[uid] || 0}</b></li>`).join("")}</ul>`;
    }

    function finalHTML() {
      return `<h2>🏁 Slut!</h2><p class="sub">Sådan endte det:</p>${scoreTable(true)}
        ${ctx.isHost ? `<button class="big" data-act="finish">Gem point og vælg nyt spil</button>` : `<p class="note">Venter på hosten…</p>`}`;
    }

    const barTimer = setInterval(tickBar, 250);
    function tickBar() {
      const bar = root.querySelector("#hvn-bar");
      if (!bar || game?.phase !== "question") return;
      const left = Math.max(0, 1 - (Date.now() - roundStartLocal) / (SECONDS * 1000));
      bar.style.width = (left * 100).toFixed(1) + "%";
    }

    root.addEventListener("input", e => {
      if (e.target.id !== "hvn-range") return;
      slider = +e.target.value;
      root.querySelector("#hvn-val").textContent = monthLabel(slider, true);
    });

    root.addEventListener("click", async e => {
      const b = e.target.closest("button");
      if (!b || b.disabled) return;
      if (b.dataset.set) {
        const v = b.dataset.val;
        draft[b.dataset.set] = v === "true" ? true : v === "false" ? false : isNaN(v) ? v : +v;
        root.innerHTML = setupHTML();
      } else if (b.dataset.act === "start" && ctx.isHost) {
        b.disabled = true; await startGame().catch(console.error);
      } else if (b.dataset.act === "next" && ctx.isHost) {
        b.disabled = true; await next().catch(console.error);
      } else if (b.dataset.act === "finish" && ctx.isHost) {
        b.disabled = true; ctx.finish({ ...(game.points || {}) });
      } else if (b.dataset.act === "pick" && game?.phase === "question") {
        root.querySelectorAll("[data-act=pick]").forEach(x => x.disabled = true);
        b.classList.add("on");
        const ms = Date.now() - roundStartLocal;
        await ctx.update({ ["answers." + ctx.me]: { month: +b.dataset.m, ms, r: game.roundId } }).catch(console.error);
      }
    });

    return {
      render,
      destroy() { clearInterval(hostTimer); clearInterval(barTimer); root.remove(); }
    };
  }
};
