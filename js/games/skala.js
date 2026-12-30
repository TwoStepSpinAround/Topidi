// "Bølgelængde": én bror ser en hemmelig plads på en skala og giver et ledeord.
// De andre sætter en markør. Jo tættere, jo flere point.
import { makeGame, ph, shuffle, esc, clip, addSc, chip, isNum } from "./faset.js";
import { SKALAER } from "./indhold.js";

// [afstand, point, farvezone] (skalaen går fra 0 til 100)
const ZONES = [[4, 200, 4], [10, 150, 3], [18, 100, 2], [28, 50, 1]];
const pts = d => (ZONES.find(([w]) => d <= w) || [0, 0])[1];

function round(g, r) {
  const cg = g.order[(r - 1) % g.order.length];
  const { a, b } = g.decks[(r - 1) % g.decks.length], sk = [a, b];
  return ph(g, "clue", 45, { round: r, cg, sk, target: 6 + Math.floor(Math.random() * 89), clue: "", res: null });
}

// selve skalaen. zone = vis pointzonerne omkring et mål. marks = markører
function scale(sk, { zone = null, marks = "" } = {}) {
  const bands = zone == null ? "" : `<span class="sk-clip">${[...ZONES].reverse().map(([w, p, z]) =>
    `<i class="sk-zone z${z}" style="left:${Math.max(0, zone - w)}%;width:${Math.min(100, zone + w) - Math.max(0, zone - w)}%"><b>${p}</b></i>`).join("")}</span>`
    + `<i class="sk-target" style="left:${zone}%"></i>`;
  return `<div class="sk"><div class="sk-ends"><span>⬅ ${esc(sk[0])}</span><span>${esc(sk[1])} ➡</span></div>
    <div class="sk-bar">${bands}${marks}</div></div>`;
}
const mark = (p, v, cls = "") => `<span class="sk-mark ${cls}" style="left:${v}%;--c:${esc(p.color)}" title="${esc(p.name)}">${esc(p.avatar)}</span>`;

export default makeGame({
  id: "skala",
  name: "Bølgelængde",
  icon: "📏",
  description: "Én ser et hemmeligt punkt på en skala og giver et ledeord. De andre sætter en markør. Jo tættere, jo flere point.",
  help: {
    how: [
      "I skiftes til at give ledeordet. Den, der har tur, ser et hemmeligt grønt mål på en skala, fx fra \"Kold\" til \"Varm\".",
      "Giv et ledeord, der passer til målets plads på skalaen. Du har 45 sekunder.",
      "De andre har 35 sekunder til at sætte deres markør der, hvor de tror, målet er."
    ],
    points: "Jo tættere på målet, jo flere point. Du kan få 200, 150, 100 eller 50. Den, der gav ledeordet, får gennemsnittet af de andres point."
  },
  minPlayers: 2,

  label(g, c) { return `Runde ${g.round} af ${g.rounds} · ${c.name(g.cg)} giver ledeordet`; },

  start(g, c) {
    const order = shuffle(c.ids);
    // Objekter, ikke par i lister: Firebase kan ikke gemme lister inde i lister.
    const decks = shuffle(SKALAER).map(([a, b]) => ({ a, b }));
    return { order, decks: decks.slice(0, 12), rounds: Math.min(order.length * 2, 6), ...round({ ...g, order, decks }, 1) };
  },

  who(g, c) { return g.phase === "clue" ? [g.cg] : g.phase === "guess" ? c.ids.filter(u => u !== g.cg) : []; },

  advance(g, c) {
    if (g.phase === "clue") {
      const v = c.val(g.cg);
      const clue = typeof v === "string" ? clip(v.trim(), 60) : "";
      if (!clue) return ph(g, "reveal", 8, { clue: "", res: {} });
      return ph(g, "guess", 35, { clue });
    }
    if (g.phase === "guess") {
      const sc = { ...(g.sc || {}) }, res = {};
      let sum = 0, n = 0;
      for (const [u, v] of Object.entries(c.subs())) {
        if (u === g.cg || !isNum(v)) continue;
        const val = Math.max(0, Math.min(100, Math.round(v))), p = pts(Math.abs(val - g.target));
        res[u] = { v: val, p }; addSc(sc, u, p); sum += p; n++;
      }
      const giver = n ? Math.round(sum / n) : 0;
      addSc(sc, g.cg, giver);
      return ph(g, "reveal", 12, { res, giver, sc });
    }
    if (g.round >= g.rounds) return "END";
    return round(g, g.round + 1);
  },

  view(g, c) {
    const iCg = g.cg === c.me, cn = esc(c.name(g.cg));
    if (g.phase === "clue") {
      if (!iCg) return `<div class="qcard"><p class="kick">${cn} kigger på skalaen</p><h2>…og finder på et ledeord</h2></div>${scale(g.sk)}`;
      if (c.done(c.me)) return `<h2 class="big">Sendt. De andre gætter nu.</h2>${scale(g.sk, { zone: g.target })}`;
      return `<div class="qcard"><p class="kick">Kun du kan se det grønne mål</p><h2>Giv et ledeord, der rammer målet</h2></div>
        ${scale(g.sk, { zone: g.target })}
        <form class="fg-write"><input maxlength="60" placeholder="Fx et minde, en person, en sang…" autocomplete="off"><button class="big">Send ledeord</button></form>`;
    }
    const clueCard = `<div class="qcard"><p class="kick">${cn}s ledeord</p><h2>“${esc(g.clue || "…")}”</h2></div>`;
    if (g.phase === "guess") {
      if (iCg) return clueCard + `<p class="kick">De andre sætter deres markør…</p>${scale(g.sk, { zone: g.target })}`;
      if (c.done(c.me)) return clueCard + `<h2 class="big">Låst på ${c.val(c.me)}. Venter på de andre…</h2>${scale(g.sk, { marks: mark(c.p(c.me), c.val(c.me)) })}`;
      return clueCard + `<p class="kick">Hvor på skalaen ligger det?</p>
        <div class="sk-pick">${scale(g.sk, { marks: mark(c.p(c.me), 50, "mine") })}
        <input type="range" class="sk-range" min="0" max="100" value="50" aria-label="Din markør på skalaen"></div>
        <button class="big sk-lock">Lås min markør</button>`;
    }
    // reveal
    const res = g.res || {};
    if (!g.clue) return `<h2 class="big">${cn} gav intet ledeord. Ingen point.</h2>${scale(g.sk, { zone: g.target })}`;
    const marks = Object.entries(res).map(([u, x]) => mark(c.p(u), x.v)).join("");
    return clueCard + scale(g.sk, { zone: g.target, marks })
      + `<div class="fg-cards">${Object.entries(res).sort((a, b) => b[1].p - a[1].p).map(([u, x]) =>
          `<div class="fg-ans"><p>${chip(c.p(u))}</p><b class="${x.p ? "ok" : "no"}">${x.p ? "+" + x.p : "0"}</b></div>`).join("") || `<p class="muted">Ingen gættede.</p>`}</div>
        <p class="kick">${cn} får +${g.giver || 0} for ledeordet</p>`;
  },

  bind(el, g, c) {
    const f = el.querySelector(".fg-write");
    if (f) { const i = f.querySelector("input"); i.focus(); f.onsubmit = e => { e.preventDefault(); if (i.value.trim()) c.submit(clip(i.value.trim(), 60)); }; }
    const r = el.querySelector(".sk-range"), m = el.querySelector(".sk-mark.mine");
    if (r && m) {
      // Sendes selv, når tiden er gået, men kun hvis man har rørt markøren.
      r.oninput = () => { m.style.left = r.value + "%"; el.querySelector(".sk-lock").dataset.auto = ""; };
      // man kan også klikke direkte på skalaen
      const bar = el.querySelector(".sk-bar");
      bar.onclick = e => { const b = bar.getBoundingClientRect(); r.value = Math.round((e.clientX - b.left) / b.width * 100); r.oninput(); };
      el.querySelector(".sk-lock").onclick = e => { e.target.disabled = true; c.submit(+r.value); };
    }
  },

  patch(el, g, c) { if (c.done(c.me) && (el.querySelector(".fg-write") || el.querySelector(".sk-lock"))) c.redraw(); }
});
