// "Who's most likely to…": hvem er mest tilbøjelig til… og hvad vil I hellere? Brødrene stemmer.
import { makeGame, ph, shuffle, esc, clip, pool, addSc, chip } from "./faset.js";
import { TILBØJELIG, HELLERE } from "./indhold.js";

const POINT = 100;   // til den, der får flest stemmer, eller til alle i flertallet

const next = (g, r) => ph(g, "vote", 25, { round: r, card: g.cards[(r - 1) % g.cards.length], top: null, votes: null });

export default makeGame({
  id: "parlament",
  name: "Who's most likely to…",
  icon: "🏛️",
  description: "Hvem er mest tilbøjelig til… og hvad vil I hellere? Brødrene stemmer, flertallet bestemmer.",
  help: {
    how: [
      "Der er to slags kort. På det ene stemmer I om, hvem der er mest tilbøjelig til noget. Du må gerne stemme på dig selv.",
      "På det andet vælger du, hvad du helst vil af to ting.",
      "I har 25 sekunder til at stemme. Bagefter ser I, hvem der stemte på hvad."
    ],
    points: `Den bror, der får flest stemmer, får ${POINT}. På "hvad vil du hellere" får alle i flertallet ${POINT}.`
  },
  minPlayers: 2,

  start(g, c) {
    const mlt = pool(c.book, "mlt", TILBØJELIG).map(t => ({ ty: "mlt", t: clip(t.replace(/^\s*hvem\s+er\s+mest\s+tilbøjelig\s+til\s+(at\s+)?/i, "").replace(/\?\s*$/, ""), 160) }));
    const cards = shuffle([...mlt.slice(0, 6), ...shuffle(HELLERE).slice(0, 3).map(([a, b]) => ({ ty: "wyr", a, b }))]).slice(0, 8);
    return { cards, rounds: cards.length, ...next({ ...g, cards }, 1) };
  },

  who(g, c) { return g.phase === "vote" ? c.ids : []; },

  advance(g, c) {
    if (g.phase === "vote") {
      const v = Object.fromEntries(Object.entries(c.subs()).filter(([, x]) => typeof x === "string"));
      const t = {}; Object.values(v).forEach(x => t[x] = (t[x] || 0) + 1);
      const max = Math.max(0, ...Object.values(t));
      const top = Object.keys(t).filter(k => t[k] === max && max > 0);
      const sc = { ...(g.sc || {}) };
      if (g.card.ty === "mlt") top.forEach(u => addSc(sc, u, POINT));
      if (g.card.ty === "wyr" && top.length === 1) Object.entries(v).forEach(([u, x]) => { if (x === top[0]) addSc(sc, u, POINT); });
      return ph(g, "reveal", 11, { votes: v, top, sc });
    }
    if (g.round >= g.rounds) return "END";
    return next(g, g.round + 1);
  },

  view(g, c) {
    const k = g.card;
    const head = k.ty === "mlt" ? `<p class="kick">Brødrene stemmer</p><h2>Hvem er mest tilbøjelig til at ${esc(k.t)}?</h2>`
      : `<p class="kick">Vil du hellere…</p><h2>${esc(k.a)} <span class="muted">eller</span> ${esc(k.b)}</h2>`;
    const card = `<div class="qcard">${head}</div>`;
    if (g.phase === "vote") {
      const mine = c.val(c.me);
      if (k.ty === "wyr") return card + `<div class="fg-picks big-picks">${["a", "b"].map(x => `<button class="fg-pick ${mine === x ? "on" : ""}" data-v="${x}">${esc(k[x])}</button>`).join("")}</div>`;
      return card + `<p class="kick">Stem på en bror</p><div class="fg-picks big-picks">${c.ids.map(u => `<button class="fg-pick ${mine === u ? "on" : ""}" data-v="${esc(u)}" style="--c:${esc(c.p(u).color)}">${esc(c.p(u).avatar)} ${esc(c.name(u))}</button>`).join("")}</div>`;
    }
    const v = g.votes || {}, n = Object.keys(v).length || 1, top = g.top || [];
    const keys = k.ty === "wyr" ? ["a", "b"] : c.ids;
    const lab = x => k.ty === "wyr" ? esc(k[x]) : chip(c.p(x));
    const verdict = !top.length ? "Ingen stemmer. Demokratiet er dødt."
      : k.ty === "wyr" ? (top.length > 1 ? "Helt delt." : `Brødrene valgte: ${esc(k[top[0]])}`)
      : `Brødrene har talt: ${top.map(u => esc(c.name(u))).join(" og ")}.`;
    return card + `<h2 class="big">${verdict}</h2><div class="bars">${keys.map(x => {
      const who = Object.entries(v).filter(([, y]) => y === x).map(([u]) => u);
      return `<div class="bar"><div class="lb">${lab(x)}<span class="muted small">${who.map(u => esc(c.name(u))).join(", ") || "ingen stemmer"}</span></div><div class="tr"><i style="width:${who.length / n * 100}%"></i></div></div>`;
    }).join("")}</div>`;
  },

  bind(el, g, c) {
    el.querySelectorAll("[data-v]").forEach(b => b.onclick = () => {
      c.submit(b.dataset.v);
      el.querySelectorAll("[data-v]").forEach(x => x.classList.toggle("on", x === b));
    });
  }
});
