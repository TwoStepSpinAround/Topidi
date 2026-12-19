// Spil 1: "Skrevet i sten"
// Spillet viser en besked fra gruppechatten, og alle gætter hvem der skrev den.
// Point: rigtigt svar giver 100 (let), 125 (mellem) eller 150 (svær) + op til 50 for at være hurtig.
//
// Hosten styrer spillet (timer, afsløring, næste runde). De andre skriver kun deres eget svar.
// Tilstand i room.game: phase ("setup" | "question" | "reveal" | "final"), settings, queue,
// round, roundId, answers {uid:{pick,ms}}, points {uid:n}, gained {uid:n}, nextAt.
import DATA from "./hvem-skrev-det-data.js";

const SECONDS = 20;          // tid til at svare
const REVEAL_SECONDS = 7;    // tid facit vises før næste runde
const BASE = { Let: 100, Mellem: 125, Svær: 150, Mønster: 125 };
const SPEED_BONUS = 50;
const USED_KEY = "topidi-hsd-used";

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const avatar = (p, cls = "sm") => `<span class="avatar ${cls}" style="background:${esc(p?.color || "#888")}">${esc(p?.avatar || "?")}</span>`;
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// "m12" = besked nr. 12, "p3" = mønster-spørgsmål M3
export function getQuestion(ref) {
  const n = +ref.slice(1);
  if (ref[0] === "p") {
    const p = DATA.pattern.find(x => x.n === n);
    return { ref, kind: "pattern", level: "Mønster", text: [p.q], authors: p.authors, label: `M${n}` };
  }
  const m = DATA.messages.find(x => x.n === n);
  return { ref, kind: "message", level: m.level, text: m.text, authors: [m.author], date: m.date, note: m.note, label: `#${n}` };
}

export function scoreFor(q, answer) {
  if (!answer || !q.authors.includes(answer.pick)) return 0;
  const speed = Math.max(0, 1 - (answer.ms || 0) / (SECONDS * 1000));
  return BASE[q.level] + Math.round(SPEED_BONUS * speed);
}

export function buildQueue({ rounds, level, pattern }, used = []) {
  const ok = { blandet: ["Let", "Mellem", "Svær"], nem: ["Let", "Mellem"], svaer: ["Svær"] }[level] || ["Let", "Mellem", "Svær"];
  const pool = DATA.messages.filter(m => ok.includes(m.level));
  const usedSet = new Set(used);
  // Beskeder I ikke har set før kommer først
  const fresh = shuffle(pool.filter(m => !usedSet.has(m.n))), old = shuffle(pool.filter(m => usedSet.has(m.n)));
  const picks = [...fresh, ...old].slice(0, rounds).map(m => "m" + m.n);
  if (pattern) picks.push(...shuffle(DATA.pattern).slice(0, 4).map(p => "p" + p.n));
  return picks;
}

const CSS = `
.hsd{text-align:center}
.hsd h2{margin:4px 0 2px}
.hsd .sub{opacity:.75;margin:0 0 14px}
.hsd .opts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0 14px}
.hsd .opts button{background:rgba(255,255,255,.15);color:#fff;border:2px solid transparent}
.hsd .opts button.on{background:#fff;color:#2b1055}
.hsd .bubble{background:#fff;color:#1b1b1b;border-radius:18px 18px 18px 4px;padding:14px 16px;margin:14px auto;max-width:440px;text-align:left;font-size:1.15rem;line-height:1.4;box-shadow:0 6px 0 rgba(0,0,0,.2)}
.hsd .bubble p{margin:0 0 8px}.hsd .bubble p:last-child{margin:0}
.hsd .bubble.pattern{border-radius:18px;text-align:center;font-weight:600;background:#ffe14d}
.hsd .meta{display:flex;justify-content:space-between;font-size:.9rem;opacity:.8}
.hsd .lvl{padding:2px 8px;border-radius:8px;background:rgba(255,255,255,.18)}
.hsd .bar{height:8px;border-radius:4px;background:rgba(255,255,255,.2);overflow:hidden;margin:6px 0}
.hsd .bar i{display:block;height:100%;background:#ffe14d;transition:width .25s linear}
.hsd .guess{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:10px;margin:14px 0}
.hsd .guess button{font-size:1.2rem;padding:16px 8px}
.hsd .guess button.mine{outline:4px solid #ffe14d}
.hsd .guess button.right{background:#4cd97b;color:#0b3a1c}
.hsd .guess button.wrong{background:#ff5d5d;color:#fff}
.hsd .guess button:disabled{cursor:default}
.hsd .who{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0}
.hsd .who .p{display:flex;flex-direction:column;align-items:center;font-size:.85rem;min-width:64px;opacity:.5}
.hsd .who .p.done{opacity:1}
.hsd .who .p b{font-size:1rem}
.hsd .note{font-size:.95rem;opacity:.85;margin:4px 0}
.hsd .table{list-style:none;padding:0;margin:10px auto;max-width:380px}
.hsd .table li{display:flex;align-items:center;gap:10px;padding:8px 10px;background:rgba(255,255,255,.08);border-radius:12px;margin-bottom:6px}
.hsd .table li span.n{flex:1;text-align:left}
.hsd .table li .plus{color:#4cd97b;font-weight:700}
.hsd .table li.first{background:rgba(255,225,77,.25)}
`;

export default {
  id: "hvem-skrev-det",
  name: "Skrevet i sten",
  icon: "💬",
  description: "Gæt hvem i gruppechatten der skrev beskeden.",
  help: {
    how: [
      "Hosten vælger, hvor mange beskeder I skal have, og hvor svære de skal være.",
      `I ser en rigtig besked fra gruppechatten. Gæt, hvem der skrev den. I har ${SECONDS} sekunder.`,
      "Du kan kun gætte én gang per besked, så tænk dig om.",
      "Til sidst kan der komme en mønster-runde med spørgsmål om, hvem der skriver hvad."
    ],
    points: `Et rigtigt svar giver ${BASE.Let}, ${BASE.Mellem} eller ${BASE.Svær}, alt efter hvor svær beskeden er. Du får op til ${SPEED_BONUS} ekstra for at være hurtig.`
  },
  minPlayers: 1,

  setup(container, ctx) {
    if (!document.getElementById("hsd-css")) {
      const s = document.createElement("style"); s.id = "hsd-css"; s.textContent = CSS; document.head.appendChild(s);
    }
    const root = document.createElement("div");
    root.className = "hsd";
    container.appendChild(root);

    let game = null;
    let seenRound = null, roundStartLocal = 0;   // lokal tid hvor vi så runden første gang
    let draft = { rounds: 10, level: "blandet", pattern: true };
    let busy = false;

    const players = () => ctx.players() || {};
    const q = () => game?.queue ? getQuestion(game.queue[game.round]) : null;

    // ---------- Hostens motor ----------
    let hostTimer = null;
    if (ctx.isHost) {
      hostTimer = setInterval(() => { if (game && !busy) hostTick().catch(console.error); }, 500);
    }
    async function hostTick() {
      const now = Date.now();
      if (!game.phase) { busy = true; try { await ctx.update({ phase: "setup" }); } finally { busy = false; } return; }
      if (game.phase === "question") {
        const uids = Object.keys(players());
        const answers = game.answers || {};
        const allIn = uids.length > 0 && uids.every(u => answers[u]?.r === game.roundId);
        if (allIn || now >= game.deadline) await reveal();
      } else if (game.phase === "reveal" && now >= game.nextAt) {
        await next();
      }
    }
    async function reveal() {
      busy = true;
      try {
        await ctx.transact(g => {
          if (g.phase !== "question") return null;
          const question = getQuestion(g.queue[g.round]);
          const points = { ...(g.points || {}) }, gained = {};
          for (const uid of Object.keys(players())) {
            const a = (g.answers || {})[uid];
            gained[uid] = a?.r === g.roundId ? scoreFor(question, a) : 0;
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
          return newRound(g.round + 1);
        });
      } finally { busy = false; }
    }
    function newRound(round) {
      return { phase: "question", round, roundId: Math.random().toString(36).slice(2, 9), answers: {}, gained: {}, deadline: Date.now() + (SECONDS + 1) * 1000 };
    }
    async function startGame() {
      let used = [];
      try { used = JSON.parse(localStorage.getItem(USED_KEY) || "[]"); } catch {}
      const queue = buildQueue(draft, used);
      const all = [...new Set([...used, ...queue.filter(r => r[0] === "m").map(r => +r.slice(1))])];
      localStorage.setItem(USED_KEY, JSON.stringify(all.length >= DATA.messages.length ? [] : all));
      busy = true;
      try { await ctx.update({ settings: { ...draft }, queue, points: {}, ...newRound(0) }); }
      finally { busy = false; }
    }

    // ---------- Visning ----------
    function render(room) {
      game = room?.game || null;
      if (!game) { root.innerHTML = ""; return; }
      if (game.roundId && game.roundId !== seenRound) { seenRound = game.roundId; roundStartLocal = Date.now(); }
      const ph = game.phase || "setup";
      if (ph === "setup") root.innerHTML = ctx.isHost ? setupHTML() : `<h2>💬 Skrevet i sten</h2><p class="sub">Venter på at hosten vælger indstillinger…</p>`;
      else if (ph === "question" || ph === "reveal") root.innerHTML = roundHTML(ph === "reveal");
      else if (ph === "final") root.innerHTML = finalHTML();
      tickBar();
    }

    function setupHTML() {
      const opt = (key, val, label) => `<button data-set="${key}" data-val="${val}" class="${String(draft[key]) === String(val) ? "on" : ""}">${label}</button>`;
      return `<h2>💬 Skrevet i sten</h2>
        <p class="sub">Beskeder fra gruppechatten. Gæt hvem der skrev dem: ${DATA.people.map(esc).join(", ")}.</p>
        <p class="label">Antal beskeder</p>
        <div class="opts">${opt("rounds", 5, "5")}${opt("rounds", 10, "10")}${opt("rounds", 20, "20")}${opt("rounds", 30, "30")}</div>
        <p class="label">Sværhed</p>
        <div class="opts">${opt("level", "blandet", "Blandet")}${opt("level", "nem", "Let og mellem")}${opt("level", "svaer", "Kun svære")}</div>
        <p class="label">Mønster-runde til sidst (fx "Hvem skriver tbh?")</p>
        <div class="opts">${opt("pattern", true, "Ja")}${opt("pattern", false, "Nej")}</div>
        <button class="big" data-act="start">▶️ Start spillet</button>`;
    }

    function roundHTML(revealed) {
      const question = q(), ps = players(), answers = game.answers || {}, myAnswer = answers[ctx.me];
      const total = game.queue.length;
      const bubble = question.kind === "pattern"
        ? `<div class="bubble pattern">${esc(question.text[0])}</div>`
        : `<div class="bubble">${question.text.map(t => `<p>${esc(t)}</p>`).join("")}</div>`;
      const btns = DATA.people.map(name => {
        let cls = myAnswer?.pick === name ? "mine" : "";
        if (revealed) cls += question.authors.includes(name) ? " right" : (myAnswer?.pick === name ? " wrong" : "");
        return `<button class="${cls}" data-pick="${esc(name)}" ${revealed || myAnswer ? "disabled" : ""}>${esc(name)}</button>`;
      }).join("");
      const who = Object.entries(ps).map(([uid, p]) => {
        const a = answers[uid];
        const extra = revealed ? `<b>${a ? esc(a.pick) : "–"}</b><span>${game.gained?.[uid] ? "+" + game.gained[uid] : "0"}</span>` : (a ? "✓" : "…");
        return `<div class="p ${a || revealed ? "done" : ""}">${avatar(p)}<span>${esc(p.name)}</span>${extra}</div>`;
      }).join("");
      let status;
      if (revealed) {
        const names = question.authors.join(" og ");
        const mine = game.gained?.[ctx.me];
        status = `<h2>Det var ${esc(names)}!</h2>` +
          (question.date ? `<p class="note">${esc(question.date)}${question.note ? " · " + esc(question.note) : ""}</p>` : "") +
          (ctx.me in ps ? `<p class="note">${mine ? `🎉 Rigtigt! +${mine} point` : (myAnswer ? "❌ Forkert" : "⏰ Du nåede ikke at svare")}</p>` : "");
      } else {
        status = myAnswer ? `<p class="note">Du gættede ${esc(myAnswer.pick)}. Venter på de andre…</p>` : `<p class="note">Hvem skrev det?</p>`;
      }
      return `<div class="meta"><span>${question.kind === "pattern" ? "Mønster-runde" : `Besked ${game.round + 1} af ${total}`}</span><span class="lvl">${esc(question.level)}</span></div>
        <div class="bar"><i id="hsd-bar" style="width:${revealed ? 0 : 100}%"></i></div>
        ${bubble}${status}
        <div class="guess">${btns}</div>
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

    // Tidslinjen opdateres lokalt uden at tegne alt om
    const barTimer = setInterval(tickBar, 250);
    function tickBar() {
      const bar = root.querySelector("#hsd-bar");
      if (!bar || game?.phase !== "question") return;
      const left = Math.max(0, 1 - (Date.now() - roundStartLocal) / (SECONDS * 1000));
      bar.style.width = (left * 100).toFixed(1) + "%";
    }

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
      } else if (b.dataset.pick && game?.phase === "question" && !(game.answers || {})[ctx.me]) {
        root.querySelectorAll("[data-pick]").forEach(x => x.disabled = true);
        b.classList.add("mine");
        const ms = Date.now() - roundStartLocal;
        await ctx.update({ ["answers." + ctx.me]: { pick: b.dataset.pick, ms, r: game.roundId } }).catch(console.error);
      }
    });

    return {
      render,
      destroy() { clearInterval(hostTimer); clearInterval(barTimer); root.remove(); }
    };
  }
};
