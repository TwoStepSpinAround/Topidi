// "Imposter": alle får det samme spørgsmål, undtagen én, der får et andet.
// Alle svarer med et tal. Så snakker I sammen i stemmechatten og stemmer imposteren ud.
import { makeGame, ph, shuffle, esc, addSc, chip, isNum } from "./faset.js";
import { MULDVARP } from "./indhold.js";

const FANGET = 100, SLAP_VÆK = 200;   // point for at fange imposteren / for at slippe væk

function round(g, c, r) {
  const { q, mq } = g.deck[(r - 1) % g.deck.length];
  const mole = c.ids[Math.floor(Math.random() * c.ids.length)];
  return ph(g, "write", 35, { round: r, q, mq, mole, ans: null, votes: null, caught: null });
}

export default makeGame({
  id: "muldvarp",
  name: "Imposter",
  icon: "🕵️",
  description: "Alle får det samme spørgsmål, undtagen imposteren. Alle svarer med et tal. Snak sammen og stem imposteren ud.",
  help: {
    how: [
      "Alle får det samme spørgsmål, undtagen én. Det er imposteren, og han ved det ikke selv endnu.",
      "Svar på dit spørgsmål med et tal. Du har 35 sekunder.",
      "Bagefter ser I alles svar og det rigtige spørgsmål. Var dit spørgsmål et andet, er du imposteren. Så skal du bluffe!",
      "Snak sammen, og stem på den, I tror er imposteren."
    ],
    points: `Får imposteren flest stemmer, får alle, der stemte på ham, ${FANGET}. Slipper han væk, får han ${SLAP_VÆK}.`
  },
  minPlayers: 3,

  start(g, c) {
    // Objekter, ikke par i lister: Firebase kan ikke gemme lister inde i lister.
    const deck = shuffle(MULDVARP).map(([a, b]) => Math.random() < .5 ? { q: a, mq: b } : { q: b, mq: a });
    return { deck: deck.slice(0, 8), rounds: 5, ...round({ ...g, deck }, c, 1) };
  },

  who(g, c) { return g.phase === "reveal" ? [] : c.ids; },

  advance(g, c) {
    if (g.phase === "write") {
      const ans = {};
      for (const u of c.ids) { const v = c.val(u); ans[u] = isNum(v) ? v : null; }
      return ph(g, "vote", 150, { ans });
    }
    if (g.phase === "vote") {
      const votes = Object.fromEntries(Object.entries(c.subs()).filter(([u, x]) => typeof x === "string" && x !== u && c.P[x]));
      const t = {}; Object.values(votes).forEach(x => t[x] = (t[x] || 0) + 1);
      const max = Math.max(0, ...Object.values(t));
      const top = Object.keys(t).filter(k => t[k] === max && max > 0);
      const caught = top.length === 1 && top[0] === g.mole;
      const sc = { ...(g.sc || {}) };
      if (caught) Object.entries(votes).forEach(([u, x]) => { if (x === g.mole) addSc(sc, u, FANGET); });
      else addSc(sc, g.mole, SLAP_VÆK);
      return ph(g, "reveal", 14, { votes, top, caught, sc });
    }
    if (g.round >= g.rounds) return "END";
    return round(g, c, g.round + 1);
  },

  view(g, c) {
    const iMole = g.mole === c.me;
    if (g.phase === "write") {
      const myQ = iMole ? g.mq : g.q;
      const card = `<div class="qcard"><p class="kick">Dit spørgsmål (de andre kan ikke se det)</p><h2>${esc(myQ)}</h2></div>`;
      if (c.done(c.me)) return card + `<h2 class="big">Låst: ${esc(String(c.val(c.me)).replace(".", ","))}. Venter på de andre…</h2>`;
      return card + `<form class="fg-write"><input inputmode="decimal" maxlength="12" autocomplete="off" placeholder="Skriv et tal" aria-label="Dit tal"><button class="big">Lås mit tal</button></form>
        <p class="muted small">Du ved ikke, om du selv er imposteren. Det finder du ud af, når spørgsmålet bliver afsløret.</p>`;
    }
    const answers = `<div class="fg-cards">${c.ids.map(u => `<div class="fg-ans"><p class="mv-num">${g.ans?.[u] == null ? "?" : esc(String(g.ans[u]).replace(".", ","))}</p>${chip(c.p(u))}</div>`).join("")}</div>`;
    if (g.phase === "vote") {
      const mine = c.val(c.me);
      return `<div class="qcard"><p class="kick">Det rigtige spørgsmål var</p><h2>${esc(g.q)}</h2></div>${answers}
        ${iMole ? `<p class="kick mv-you">🤫 Du er imposteren! Du fik et andet spørgsmål. Bland dig.</p>` : `<p class="kick">Hvis dit spørgsmål var et andet, er du imposteren. Bland dig!</p>`}
        <p class="muted">Snak sammen i stemmechatten. Stem når I har snakket færdig. Du kan skifte stemme.</p>
        <div class="fg-picks big-picks">${c.ids.filter(u => u !== c.me).map(u => `<button class="fg-pick ${mine === u ? "on" : ""}" data-v="${esc(u)}" style="--c:${esc(c.p(u).color)}">${esc(c.p(u).avatar)} ${esc(c.name(u))}</button>`).join("")}</div>`;
    }
    const mn = esc(c.name(g.mole));
    const verdict = g.caught ? `🎯 I fangede ${mn}!` : (g.top?.length ? `😈 ${mn} slap væk!` : `😈 Ingen stemte. ${mn} slap væk!`);
    const tally = c.ids.map(u => {
      const who = Object.entries(g.votes || {}).filter(([, x]) => x === u).map(([v]) => c.name(v));
      return `<div class="fg-ans"><p>${chip(c.p(u))}${u === g.mole ? " 🕵️" : ""}</p><span class="muted small">${who.length ? "Stemmer fra " + who.map(esc).join(", ") : "Ingen stemmer"}</span></div>`;
    }).join("");
    return `<h2 class="big">${verdict}</h2><div class="qcard"><p class="kick">${mn}s spørgsmål var</p><h2>${esc(g.mq)}</h2></div>${answers}
      <div class="fg-cards">${tally}</div><p class="kick">${g.caught ? `Alle der stemte på imposteren får +${FANGET}` : `${mn} får +${SLAP_VÆK}`}</p>`;
  },

  bind(el, g, c) {
    const f = el.querySelector(".fg-write");
    if (f) {
      const i = f.querySelector("input"); i.focus();
      f.onsubmit = e => { e.preventDefault(); const v = Number(String(i.value).trim().replace(",", "."));
        if (i.value.trim() && isFinite(v)) c.submit(Math.round(v * 100) / 100);
        else { i.value = ""; i.placeholder = "Kun tal, fx 4 eller 3,5"; }
      };
    }
    el.querySelectorAll("[data-v]").forEach(b => b.onclick = () => {
      c.submit(b.dataset.v);
      el.querySelectorAll("[data-v]").forEach(x => x.classList.toggle("on", x === b));
    });
  },

  patch(el, g, c) { if (g.phase === "write" && c.done(c.me) && el.querySelector(".fg-write")) c.redraw(); }
});
