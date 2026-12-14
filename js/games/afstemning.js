// To spil der begge handler om at stemme:
// "Toches Parlament" (mest tilbøjelig til / hellere) og "Pibes Arena" (udfordringer i stemmechatten).
import { makeGame, ph, shuffle, esc, clip, pool, addSc, chip } from "./faset.js";
import { TILBØJELIG, HELLERE, UDFORDRINGER } from "./indhold.js";

function next(g, r) {
  const card = g.cards[(r - 1) % g.cards.length];
  return card.ty === "duel" ? ph(g, "perform", card.s || 25, { round: r, card, top: null, votes: null })
                            : ph(g, "vote", 25, { round: r, card, top: null, votes: null });
}

function voteGame(arena) {
  return makeGame({
    id: arena ? "arena" : "parlament",
    name: arena ? "Pibes Arena" : "Toches Parlament",
    icon: arena ? "🏆" : "🏛️",
    description: arena ? "Udfordringer i stemmechatten: rap, valgtaler, armbøjninger. Vinderen af afstemningen får 3 point."
                       : "Hvem er mest tilbøjelig til… og hvad vil I hellere? Brødrene stemmer, Parlamentet bestemmer.",
    minPlayers: 2,

    start(g, c) {
      let cards;
      if (arena) {
        const mine = c.book.filter(b => b.k === "duel" && typeof b.t === "string").map(b => ({ ty: "duel", t: clip(b.t, 200), s: 25 }));
        cards = shuffle([...mine, ...mine, ...UDFORDRINGER.map(d => ({ ty: "duel", ...d }))]).slice(0, 6);
      } else {
        const mlt = pool(c.book, "mlt", TILBØJELIG).map(t => ({ ty: "mlt", t: clip(t.replace(/^\s*hvem\s+er\s+mest\s+tilbøjelig\s+til\s+(at\s+)?/i, "").replace(/\?\s*$/, ""), 160) }));
        cards = shuffle([...mlt.slice(0, 6), ...shuffle(HELLERE).slice(0, 3).map(([a, b]) => ({ ty: "wyr", a, b }))]).slice(0, 8);
      }
      const base = { ...g, cards };
      return { cards, rounds: cards.length, ...next(base, 1) };
    },

    who(g, c) { return g.phase === "vote" ? c.ids : []; },

    advance(g, c) {
      if (g.phase === "perform") return ph(g, "vote", 25);
      if (g.phase === "vote") {
        const v = Object.fromEntries(Object.entries(c.subs()).filter(([u, x]) => typeof x === "string" && !(g.card.ty === "duel" && x === u)));
        const t = {}; Object.values(v).forEach(x => t[x] = (t[x] || 0) + 1);
        const max = Math.max(0, ...Object.values(t));
        const top = Object.keys(t).filter(k => t[k] === max && max > 0);
        const sc = { ...(g.sc || {}) };
        if (g.card.ty === "duel") top.forEach(u => addSc(sc, u, 3));
        if (g.card.ty === "mlt") top.forEach(u => addSc(sc, u, 1));
        if (g.card.ty === "wyr" && top.length === 1) Object.entries(v).forEach(([u, x]) => { if (x === top[0]) addSc(sc, u, 1); });
        return ph(g, "reveal", 11, { votes: v, top, sc });
      }
      if (g.round >= g.rounds) return "END";
      return next(g, g.round + 1);
    },

    view(g, c) {
      const k = g.card;
      const head = k.ty === "mlt" ? `<p class="kick">Parlamentet spørger</p><h2>Hvem er mest tilbøjelig til at ${esc(k.t)}?</h2>`
        : k.ty === "wyr" ? `<p class="kick">Vil du hellere…</p><h2>${esc(k.a)} <span class="muted">eller</span> ${esc(k.b)}</h2>`
        : `<p class="kick">Arena-udfordring</p><h2>${esc(k.t)}</h2>`;
      const card = `<div class="qcard">${head}</div>`;
      if (g.phase === "perform") return card + `<h2 class="big">Alle på én gang i stemmechatten. Nu!</h2><p class="muted">Når tiden er gået, stemmer I på vinderen. Du kan ikke stemme på dig selv.</p>`;
      if (g.phase === "vote") {
        const mine = c.val(c.me);
        if (k.ty === "wyr") return card + `<div class="fg-picks big-picks">${["a", "b"].map(x => `<button class="fg-pick ${mine === x ? "on" : ""}" data-v="${x}">${esc(k[x])}</button>`).join("")}</div>`;
        const opts = c.ids.filter(u => k.ty !== "duel" || u !== c.me);
        return card + `<p class="kick">${k.ty === "duel" ? "Hvem vandt?" : "Stem på en bror"}</p><div class="fg-picks big-picks">${opts.map(u => `<button class="fg-pick ${mine === u ? "on" : ""}" data-v="${esc(u)}" style="--c:${esc(c.p(u).color)}">${esc(c.p(u).avatar)} ${esc(c.name(u))}</button>`).join("")}</div>`;
      }
      const v = g.votes || {}, n = Object.keys(v).length || 1, top = g.top || [];
      const keys = k.ty === "wyr" ? ["a", "b"] : c.ids;
      const lab = x => k.ty === "wyr" ? esc(k[x]) : chip(c.p(x));
      const names = l => l.map(u => esc(c.name(u))).join(" og ");
      const verdict = !top.length ? "Ingen stemmer. Demokratiet er dødt."
        : k.ty === "wyr" ? (top.length > 1 ? "Helt delt." : `Brødrene valgte: ${esc(k[top[0]])}`)
        : k.ty === "duel" ? `${names(top)} ${top.length > 1 ? "deler sejren" : "vinder"}. +3`
        : `Parlamentet har talt: ${names(top)}.`;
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
}

export const parlament = voteGame(false);
export const arena = voteGame(true);
