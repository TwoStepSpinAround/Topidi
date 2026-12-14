// "Bror-atlasset": en ledetråd og et verdenskort. Sæt din nål. Tættest på vinder.
import { makeGame, ph, shuffle, esc, clip, isNum, addSc, chip } from "./faset.js";
import { STEDER } from "./indhold.js";
import { makeMap, hav, km } from "../kort.js";

export default makeGame({
  id: "atlas",
  name: "Bror-atlasset",
  icon: "🌍",
  description: "En ledetråd og et verdenskort. Sæt din nål. Den der er tættest på, vinder.",
  minPlayers: 1,

  start(g, c) {
    const mine = shuffle(c.book.filter(b => b.k === "place" && isNum(b.lat) && isNum(b.lng))).slice(0, 3)
      .map(b => ({ n: clip(b.n, 80), clue: clip(b.clue || b.n, 160), lat: b.lat, lng: b.lng, by: b.by || null }));
    const pl = shuffle([...mine, ...shuffle(STEDER).slice(0, 5 - mine.length)]);
    return ph(g, "pin", 40, { round: 1, rounds: pl.length, pl, res: null });
  },

  who(g, c) { const by = g.pl[g.round - 1]?.by; return c.ids.filter(u => u !== by); },

  advance(g, c) {
    if (g.phase === "pin") {
      const p = g.pl[g.round - 1], scale = p.by ? 250 : 1500, sc = { ...(g.sc || {}) }, pins = {};
      for (const [u, q] of Object.entries(c.subs())) {
        if (!q || !isNum(q.lat) || !isNum(q.lng) || u === p.by) continue;
        const d = hav(q.lat, q.lng, p.lat, p.lng), pts = Math.round(1000 * Math.exp(-d / scale));
        pins[u] = { lat: +q.lat.toFixed(4), lng: +q.lng.toFixed(4), d: Math.round(d * 10) / 10, pts };
        addSc(sc, u, pts);
      }
      return ph(g, "reveal", 16, { res: { pins }, sc });
    }
    if (g.round >= g.rounds) return "END";
    return ph(g, "pin", 40, { round: g.round + 1, res: null });
  },

  view(g, c) {
    const p = g.pl[g.round - 1];
    const from = p.by ? `Et af ${esc(c.name(p.by))}s steder` : "Fra verdenspakken";
    if (g.phase === "pin") {
      const mine = p.by === c.me;
      return `<p class="kick">${from}</p><h2 class="big">${esc(p.clue)}</h2><div class="map" id="atlas-map"></div>
        <div class="row">${mine ? `<b>Det er dit sted. Læn dig tilbage og nyd kaosset.</b>` :
          c.done(c.me) ? `<b>Nål sat. Venter på de andre…</b>` :
          `<button class="big fg-lock" disabled>Lås min nål</button><span class="muted small">Klik på kortet. Scroll eller knib for at zoome.</span>`}</div>`;
    }
    const rows = Object.entries(g.res?.pins || {}).sort((a, b) => b[1].pts - a[1].pts);
    return `<p class="kick">${esc(p.clue)}</p><h2 class="big">${esc(p.n)}</h2><div class="map" id="atlas-map"></div>
      <div class="fg-dist">${rows.map(([u, q]) => `<div>${chip(c.p(u))}<span>${km(q.d)} væk · <b>+${q.pts}</b></span></div>`).join("") || `<p class="muted">Ingen satte en nål.</p>`}</div>`;
  },

  async bind(el, g, c) {
    const box = el.querySelector("#atlas-map");
    const p = g.pl[g.round - 1], step = g.step;
    const canPick = g.phase === "pin" && p.by !== c.me && !c.done(c.me);
    const me = c.p(c.me);
    const m = await makeMap(box, canPick ? {
      onPick: q => {
        if (c.ui.locked) return;
        c.ui.pin = q;
        m?.set([{ ...q, c: me.color }]);
        const b = el.querySelector(".fg-lock"); if (b) b.disabled = false;
      }
    } : {});
    if (!m) return;
    if (g.phase === "reveal") {
      const ans = { lat: p.lat, lng: p.lng };
      const ps = Object.entries(g.res?.pins || {}).map(([u, q]) => ({ lat: q.lat, lng: q.lng, c: c.p(u).color, label: c.name(u) }));
      m.set([...ps, { ...ans, star: 1 }], ps.map(q => [q, ans]));
      m.fit([ans, ...ps]);
    }
    const b = el.querySelector(".fg-lock");
    if (b) b.onclick = () => { if (!c.ui.pin) return; c.ui.locked = true; b.disabled = true; b.textContent = "Nål sat"; c.submit(c.ui.pin); };
  }
});
