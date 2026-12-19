// "Minder": alle beskriver det samme på kort tid. Bagefter gætter I, hvem der skrev hvad.
import { makeGame, ph, shuffle, esc, clip, pool, addSc, chip } from "./faset.js";
import { EMNER } from "./indhold.js";

const SEK = 30;   // tid til at skrive
// Point per runde, delt ud på svarene, så det giver det samme uanset hvor mange I er:
// alle gæt rigtige = 140, snyd alle de andre = 60.
const rigtigPoint = (ans, u) => Math.round(140 / Math.max(1, ans.filter(a => a.au !== u).length));
const snydPoint = guessers => Math.round(60 / Math.max(1, guessers));
const write = (g, extra) => ph(g, "write", SEK, { endsAt: Date.now() + SEK * 1000 + 1500, ...extra });

export default makeGame({
  id: "ti-sekunder",
  name: "Minder",
  icon: "🏠",
  description: `Beskriv fx "Mor og Papas hus" på ${SEK} sekunder. Gæt så, hvem der skrev hvad.`,
  help: {
    how: [
      "Alle får det samme emne, fx \"Mor og Papas hus\".",
      `Beskriv det på ${SEK} sekunder. Det, du har nået at skrive, bliver sendt automatisk.`,
      "Bagefter ser I alle svarene uden navne. Gæt, hvem der skrev hvad."
    ],
    points: "Er alle dine gæt rigtige, får du 140. Du får også op til 60 for at snyde de andre, så de gætter forkert på dit svar."
  },
  minPlayers: 2,

  start(g, c) {
    const qs = pool(c.book, "prompt", EMNER).slice(0, 5);
    return write(g, { round: 1, rounds: qs.length, qs, q: qs[0], ans: null });
  },

  advance(g, c) {
    if (g.phase === "write") {
      const l = shuffle(Object.entries(c.subs()).filter(([, t]) => typeof t === "string" && t.trim()));
      const ans = l.map(([au, t], k) => ({ k, t: clip(t, 180), au }));
      if (ans.length < 2) return ph(g, "reveal", 10, { ans });
      return ph(g, "guess", 45, { ans });
    }
    if (g.phase === "guess") {
      const sc = { ...(g.sc || {}) }, gs = c.subs(), snyd = snydPoint(c.ids.length - 1);
      const ans = g.ans.map(a => {
        const out = { ...a, gs: {} };
        for (const [u, m] of Object.entries(gs)) {
          if (u === a.au || !m || typeof m[a.k] !== "string") continue;
          out.gs[u] = m[a.k];
          if (m[a.k] === a.au) addSc(sc, u, rigtigPoint(g.ans, u)); else addSc(sc, a.au, snyd);
        }
        return out;
      });
      return ph(g, "reveal", 14, { ans, sc, snyd });
    }
    if (g.round >= g.rounds) return "END";
    return write(g, { round: g.round + 1, q: g.qs[g.round], ans: null });
  },

  view(g, c) {
    const ui = c.ui;
    if (g.phase === "write") {
      if (c.done(c.me)) return `<p class="kick">“${esc(g.q)}”</p><h2 class="big">Låst! Venter på de andre…</h2>`;
      return `<p class="kick">Du har ${SEK} sekunder.${/\?\s*$|^\s*beskriv/i.test(g.q) ? "" : " Beskriv:"}</p><h2 class="big">${esc(g.q)}</h2>
        <form class="fg-write"><textarea maxlength="180" rows="3" placeholder="Skriv hurtigt. Vær konkret. Vær mærkelig."></textarea><button class="big">Send</button></form>`;
    }
    if (g.phase === "guess") {
      if (c.done(c.me)) return `<p class="kick">“${esc(g.q)}”</p><h2 class="big">Gæt låst. Venter på de andre…</h2>`;
      ui.g = ui.g || {};
      const others = c.ids.filter(u => u !== c.me);
      return `<p class="kick">Hvem skrev hvad? “${esc(g.q)}”</p><div class="fg-cards">${g.ans.map(a => `<div class="fg-ans"><p>${esc(a.t)}</p>${a.au === c.me ? `<span class="muted small">Den her er din</span>` :
        `<div class="fg-picks">${others.map(u => `<button class="fg-pick" data-k="${a.k}" data-u="${esc(u)}" style="--c:${esc(c.p(u).color)}">${esc(c.p(u).avatar)} ${esc(c.name(u))}</button>`).join("")}</div>`}</div>`).join("")}</div>
        <button class="big fg-lock" disabled>Lås mine gæt</button>`;
    }
    if (!g.ans?.length) return `<h2 class="big">Ingen nåede at skrive noget. Hurtigere næste gang!</h2>`;
    return `<p class="kick">“${esc(g.q)}”</p><div class="fg-cards">${g.ans.map(a => `<div class="fg-ans"><p>${esc(a.t)}</p>
      <div class="small">Skrevet af ${chip(c.p(a.au))}</div>
      ${a.gs ? `<div class="small">${Object.entries(a.gs).map(([u, gu]) => `${esc(c.name(u))} gættede ${esc(c.name(gu))} ${gu === a.au ? `<b class="ok">✓ +${rigtigPoint(g.ans, u)}</b>` : `<b class="no">✗</b>`}`).join(" · ") || `<span class="muted">Ingen gæt</span>`}</div>` : ""}</div>`).join("")}</div>
      ${g.ans.some(a => a.gs) ? `<p class="muted small">Alle gæt rigtige giver 140 i alt. Hver bror du snyder: +${g.snyd}.</p>` : ""}`;
  },

  bind(el, g, c) {
    const f = el.querySelector(".fg-write");
    if (f) {
      const tx = f.querySelector("textarea");
      tx.focus();
      f.onsubmit = e => { e.preventDefault(); c.ui.sent = true; c.submit(clip(tx.value, 180)); };
    }
    const lock = el.querySelector(".fg-lock");
    const need = (g.ans || []).filter(a => a.au !== c.me).length;
    el.querySelectorAll(".fg-pick").forEach(b => b.onclick = () => {
      c.ui.g[b.dataset.k] = b.dataset.u;
      el.querySelectorAll(`.fg-pick[data-k="${b.dataset.k}"]`).forEach(x => x.classList.toggle("on", x === b));
      if (lock) lock.disabled = Object.keys(c.ui.g).length < need;
    });
    if (lock) lock.onclick = () => c.submit(c.ui.g);
  },

  patch(el, g, c) {
    if (g.phase === "write" && c.done(c.me) && el.querySelector(".fg-write")) c.redraw();
    if (g.phase === "guess" && c.done(c.me) && el.querySelector(".fg-lock")) c.redraw();
  },

  // Sender automatisk det du har skrevet, når tiden løber ud.
  tick(el, g, c) {
    if (g.phase !== "write" || c.ui.sent || c.done(c.me)) return;
    if (Date.now() >= g.endsAt - 1500) {
      const tx = el.querySelector(".fg-write textarea");
      c.ui.sent = true;
      c.submit(clip(tx?.value || "", 180));
    }
  }
});
