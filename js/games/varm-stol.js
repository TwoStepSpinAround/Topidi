// "Tankelæser": én bror svarer ærligt, de andre gætter hans svar. Han bestemmer, hvilke gæt der er tæt nok på.
import { makeGame, ph, shuffle, esc, clip, addSc, chip } from "./faset.js";
import { SPØRGSMÅL } from "./indhold.js";

const POINT = 150;   // for et godkendt gæt

function pick(g, c, hs) {
  const used = new Set(g.used || []);
  const mine = c.book.filter(b => b.k === "question" && typeof b.t === "string" && (!b.about || b.about === "any" || b.about === hs)).map(b => b.t);
  const q = [...shuffle(mine), ...shuffle(SPØRGSMÅL)].find(x => !used.has(x)) || SPØRGSMÅL[0];
  return { raw: q, q: clip(q.replaceAll("{n}", c.name(hs)), 200) };
}
function round(g, c, r) {
  const hs = g.order[(r - 1) % g.order.length], { raw, q } = pick(g, c, hs);
  return ph(g, "answer", 45, { round: r, hs, q, used: [...(g.used || []), raw].slice(-30), ga: null, real: null, ok: null });
}

export default makeGame({
  id: "varm-stol",
  name: "Tankelæser",
  icon: "🔥",
  description: "Én bror svarer ærligt. De andre gætter, hvad han svarede.",
  help: {
    how: [
      "I skiftes til at sidde i stolen. Alle får et spørgsmål om den, der sidder der.",
      "Sidder du i stolen, skal du svare ærligt. De andre skriver, hvad de tror, du svarer. I har 45 sekunder.",
      "Den i stolen ser gættene og vælger dem, der er tæt nok på."
    ],
    points: `Et godkendt gæt giver ${POINT}. Den, der sidder i stolen, får ingen point i den runde.`
  },
  minPlayers: 2,

  label(g, c) { return `Runde ${g.round} af ${g.rounds} · ${c.name(g.hs)} i stolen`; },

  start(g, c) {
    const order = shuffle(c.ids);
    return { order, rounds: Math.min(order.length * 2, 9), ...round({ ...g, order }, c, 1) };
  },

  who(g, c) { return g.phase === "judge" ? [g.hs] : c.ids; },

  advance(g, c) {
    if (g.phase === "answer") {
      const s = c.subs();
      const real = typeof s[g.hs] === "string" ? clip(s[g.hs], 140) : "";
      const ga = Object.entries(s).filter(([u, t]) => u !== g.hs && typeof t === "string" && t.trim()).map(([u, t]) => ({ u, t: clip(t, 140) }));
      if (!ga.length) return ph(g, "reveal", 10, { real, ga, ok: [] });
      return ph(g, "judge", 40, { real, ga });
    }
    if (g.phase === "judge") {
      const v = c.val(g.hs);
      const ok = [...new Set(Array.isArray(v) ? v : [])].filter(u => u !== g.hs && g.ga.some(x => x.u === u));
      const sc = { ...(g.sc || {}) };
      ok.forEach(u => addSc(sc, u, POINT));
      return ph(g, "reveal", 12, { ok, sc });
    }
    if (g.round >= g.rounds) return "END";
    return round(g, c, g.round + 1);
  },

  view(g, c) {
    const iHs = g.hs === c.me, hn = esc(c.name(g.hs));
    const card = `<div class="qcard"><p class="kick">${iHs ? "Du sidder i stolen" : `${hn} sidder i stolen`}</p><h2>${esc(g.q)}</h2></div>`;
    if (g.phase === "answer") {
      if (c.done(c.me)) return card + `<h2 class="big">Låst. Venter på de andre…</h2>`;
      return card + `<form class="fg-write"><label class="kick">${iHs ? "Svar ærligt. Ingen ser det før afsløringen." : `Hvad svarer ${hn}?`}</label>
        <textarea rows="2" maxlength="140"></textarea><button class="big">Send</button></form>`;
    }
    if (g.phase === "judge") {
      if (iHs) return card + `<p class="kick">Du svarede: <b>${esc(g.real)}</b>. Tryk på hvert gæt, der er tæt nok på.</p>
        <div class="fg-picks big-picks">${g.ga.map(x => `<button class="fg-pick" data-ok="${esc(x.u)}">${esc(c.name(x.u))}: ${esc(x.t)}</button>`).join("")}</div>
        <button class="big fg-judge" data-auto>Færdig med at dømme</button>`;
      return card + `<p class="kick">${hn} dømmer jeres gæt…</p><div class="fg-cards">${g.ga.map(x => `<div class="fg-ans"><p>${esc(x.t)}</p>${chip(c.p(x.u))}</div>`).join("")}</div>`;
    }
    return card + `<p class="kick">${hn} svarede faktisk</p><h2 class="big">${esc(g.real || "Ingenting. Mistænkeligt.")}</h2>
      <div class="fg-cards">${(g.ga || []).map(x => `<div class="fg-ans"><p>${esc(x.t)}</p><div>${chip(c.p(x.u))} ${(g.ok || []).includes(x.u) ? `<b class="ok">✓ +${POINT}</b>` : `<b class="no">✗</b>`}</div></div>`).join("")}</div>`;
  },

  bind(el, g, c) {
    const f = el.querySelector(".fg-write");
    if (f) { const tx = f.querySelector("textarea"); tx.focus(); f.onsubmit = e => { e.preventDefault(); c.submit(clip(tx.value, 140)); }; }
    c.ui.ok = [];
    el.querySelectorAll("[data-ok]").forEach(b => b.onclick = () => {
      const u = b.dataset.ok;
      c.ui.ok = c.ui.ok.includes(u) ? c.ui.ok.filter(x => x !== u) : [...c.ui.ok, u];
      b.classList.toggle("on");
    });
    const j = el.querySelector(".fg-judge");
    if (j) j.onclick = () => { j.disabled = true; c.submit(c.ui.ok); };
  },

  patch(el, g, c) { if (g.phase === "answer" && c.done(c.me) && el.querySelector(".fg-write")) c.redraw(); }
});
