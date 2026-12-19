// "Scribble": én tegner, de andre gætter.
// Stregerne gemmes i game.strokes, så de virker både med Firebase og i demo-tilstand.
import { makeGame, ph, shuffle, esc, clip, norm, addSc, pool, chip } from "./faset.js";
import { ORD } from "./indhold.js";

const TID = 80;
const FARVER = ["#15133a", "#ff4b3e", "#ff6a2b", "#ffc400", "#16c79a", "#2b8cff", "#b8359b", "#8b5a2b", "#f1c39c", "#ffffff"];

function lev(a, b) { const m = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = m[0]; m[0] = i; for (let j = 1; j <= b.length; j++) { const t = m[j]; m[j] = Math.min(m[j] + 1, m[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return m[b.length]; }
const match = (g, w) => { const x = norm(g), y = norm(w); return !!x && (x === y || (y.length >= 5 && lev(x, y) <= 1)); };
// Hvilke bogstaver der vises som hjælp. Samme på alle skærme, uden at skulle gemmes.
function hint(w, n) {
  const idx = [...w].map((ch, i) => /[\p{L}\p{N}]/u.test(ch) ? i : -1).filter(i => i >= 0);
  let h = 0; for (const ch of w) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const show = new Set();
  for (let k = 0; k < n && idx.length > 1 + k; k++) { show.add(idx[(h + k * 7) % idx.length]); }
  return [...w].map((ch, i) => /[\p{L}\p{N}]/u.test(ch) && !show.has(i) ? "_" : ch).join("");
}
const nextDrawer = (g, round, extra = {}) => {
  const n = g.order.length, words = g.words, wi = g.wi || 0;
  const ch = [0, 1, 2].map(k => words[(wi + k) % words.length]);
  return ph(g, "pick", 15, { round, dr: g.order[(round - 1) % n], ch, wi: wi + 3, w: "", strokes: {}, got: {}, log: {}, ...extra });
};

let canvasCleanup = null;

export default makeGame({
  id: "tegn",
  name: "Scribble",
  icon: "🎨",
  description: "Én tegner, de andre gætter. Med jeres egne ord og inside jokes.",
  help: {
    how: [
      "I skiftes til at tegne. Den, der har tur, vælger ét af tre ord.",
      `Tegn ordet, så de andre kan gætte det. Du har ${TID} sekunder, og du må ikke skrive bogstaver.`,
      "De andre skriver deres gæt. I må gætte lige så mange gange, I vil, og der kommer bogstaver som hjælp undervejs."
    ],
    points: "Gætter du ordet, får du 100 plus op til 100 for at være hurtig. Tegneren får op til 150, når nogen gætter det."
  },
  minPlayers: 2,

  label(g, c) { return `Runde ${g.round} af ${g.rounds} · ${c.name(g.dr)} tegner`; },

  start(g, c) {
    const order = shuffle(c.ids);
    const base = { ...g, order, words: pool(c.book, "word", ORD).slice(0, 60), wi: 0 };
    return { order, words: base.words, rounds: order.length * (order.length < 3 ? 2 : 1), ...nextDrawer(base, 1) };
  },

  who(g, c) { return g.phase === "pick" ? [g.dr] : []; },
  allIn(g, c) {
    if (g.phase === "pick") return c.done(g.dr);
    if (g.phase === "draw") { const gs = c.ids.filter(u => u !== g.dr); return gs.length > 0 && gs.every(u => g.got?.[u]); }
    return false;
  },

  advance(g, c) {
    if (g.phase === "pick") {
      const i = c.val(g.dr);
      return ph(g, "draw", TID, { w: g.ch[(i | 0) % 3] || g.ch[0], strokes: {}, got: {}, log: {} });
    }
    if (g.phase === "draw") {
      const sc = { ...(g.sc || {}) };
      // Gættere får 100 + op til 100 for fart. Tegneren får 100 + op til 50, alt efter hvor mange der gættede det.
      let n = 0;
      for (const [u, t] of Object.entries(g.got || {})) {
        if (u === g.dr || !c.P[u]) continue;
        const left = Math.max(0, g.endsAt - t) / (g.dur * 1000);
        addSc(sc, u, 100 + Math.round(100 * Math.min(1, left)));
        n++;
      }
      if (n) addSc(sc, g.dr, 100 + Math.round(50 * n / c.ids.filter(u => u !== g.dr).length));
      return ph(g, "reveal", 7, { sc });
    }
    if (g.round >= g.rounds) return "END";
    return nextDrawer(g, g.round + 1);
  },

  view(g, c) {
    const iDr = g.dr === c.me;
    if (g.phase === "pick") {
      return iDr ? `<p class="kick">Din tur til at tegne. Vælg et ord:</p><div class="fg-picks big-picks">${g.ch.map((w, i) => `<button class="fg-pick" data-i="${i}">${esc(w)}</button>`).join("")}</div>`
        : `<h2 class="big">${esc(c.name(g.dr))} vælger et ord…</h2><p class="muted">Gør fingrene klar.</p>`;
    }
    const drawing = iDr && g.phase === "draw";
    const top = drawing ? `<div class="word">Tegn: <b>${esc(g.w)}</b></div>` : g.phase === "reveal" ? `<div class="word">Ordet var <b>${esc(g.w)}</b></div>` : `<div class="hint"></div>`;
    const tools = drawing ? `<div class="tools">${FARVER.map(f => `<button class="sw ${f === "#15133a" ? "on" : ""}" data-c="${f}" style="background:${f}" aria-label="Farve ${f}${f === "#ffffff" ? " (viskelæder)" : ""}"></button>`).join("")}
      ${[4, 10, 24].map(w => `<button class="sz ${w === 10 ? "on" : ""}" data-w="${w}" aria-label="Pensel ${w}"><i style="width:${w / 1.4 + 3}px;height:${w / 1.4 + 3}px"></i></button>`).join("")}
      <button class="link" data-undo>Fortryd</button><button class="link" data-clear>Ryd</button></div>` : "";
    return `<div class="dtop">${top}<div>${chip(c.p(g.dr))} tegner</div></div>
      <div class="dgrid"><div class="paper"><canvas></canvas>${tools}</div>
      <div><div class="log"></div>${!iDr && g.phase === "draw" ? `<form class="gform"><input maxlength="40" autocomplete="off" placeholder="Skriv dit gæt"><button>Gæt</button></form>` : ""}</div></div>`;
  },

  bind(el, g, c) {
    el.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { c.submit(+b.dataset.i); el.querySelectorAll("[data-i]").forEach(x => x.disabled = true); });
    canvasCleanup?.(); canvasCleanup = null;
    const cv = el.querySelector("canvas");
    if (!cv) return;
    const cx = cv.getContext("2d");
    const ui = c.ui;
    ui.local = {};              // tegnerens egne streger (vises med det samme)
    ui.remote = g.strokes || {};
    let raf = false;
    const draw = () => {
      raf = false;
      if (!cv.isConnected) return;
      const k = cv.width / 1000;
      cx.fillStyle = "#fff"; cx.fillRect(0, 0, cv.width, cv.height);
      cx.lineCap = "round"; cx.lineJoin = "round";
      const all = { ...ui.remote, ...ui.local };
      for (const id of Object.keys(all).sort()) {
        const s = all[id];
        if (!s || !Array.isArray(s.p) || s.p.length < 2) continue;
        cx.strokeStyle = s.c; cx.lineWidth = s.w * k; cx.beginPath(); cx.moveTo(s.p[0] * k, s.p[1] * k);
        if (s.p.length === 2) cx.lineTo(s.p[0] * k + .1, s.p[1] * k);
        for (let i = 2; i < s.p.length; i += 2) cx.lineTo(s.p[i] * k, s.p[i + 1] * k);
        cx.stroke();
      }
    };
    ui.sched = () => { if (!raf) { raf = true; requestAnimationFrame(draw); } };
    const size = () => { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(r.width * d); cv.height = Math.round(r.width * .75 * d); draw(); };
    const ro = new ResizeObserver(size); ro.observe(cv); size();
    canvasCleanup = () => ro.disconnect();

    if (g.dr === c.me && g.phase === "draw") {
      let tool = { c: "#15133a", w: 10 }, cur = null, timer = null, n = 0;
      const pt = e => { const r = cv.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * 1000), Math.round((e.clientY - r.top) / r.height * 750)]; };
      const send = () => { if (cur) c.update({ ["strokes." + cur]: ui.local[cur] }); };
      cv.onpointerdown = e => {
        e.preventDefault(); cv.setPointerCapture(e.pointerId);
        cur = "s" + String(Date.now()).slice(-9) + (n++ % 10);
        ui.local[cur] = { c: tool.c, w: tool.w, p: pt(e) };
        ui.sched(); timer = setInterval(send, 400);
      };
      cv.onpointermove = e => {
        if (!cur) return;
        const s = ui.local[cur], [x, y] = pt(e), lx = s.p[s.p.length - 2], ly = s.p[s.p.length - 1];
        if (Math.abs(x - lx) + Math.abs(y - ly) < 5) return;
        s.p.push(x, y); ui.sched();
      };
      const up = () => { if (!cur) return; clearInterval(timer); send(); cur = null; };
      cv.onpointerup = up; cv.onpointercancel = up;
      el.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { tool.c = b.dataset.c; el.querySelectorAll(".sw").forEach(x => x.classList.toggle("on", x === b)); });
      el.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { tool.w = +b.dataset.w; el.querySelectorAll(".sz").forEach(x => x.classList.toggle("on", x === b)); });
      el.querySelector("[data-undo]").onclick = () => {
        const last = Object.keys(ui.local).filter(k => ui.local[k]).sort().pop();
        if (!last) return;
        ui.local[last] = null; ui.sched(); c.update({ ["strokes." + last]: null });
      };
      el.querySelector("[data-clear]").onclick = () => {
        for (const k of Object.keys({ ...ui.local, ...ui.remote })) ui.local[k] = null;
        ui.sched(); c.update({ strokes: {} });
      };
    }
    const f = el.querySelector(".gform");
    if (f) {
      const inp = f.querySelector("input");
      inp.focus();
      f.onsubmit = e => {
        e.preventDefault();
        const t = clip(inp.value.trim(), 40); inp.value = "";
        if (!t || g.got?.[c.me] || c.ui.gotIt) return;
        const key = Date.now() + "_" + c.me;
        if (match(t, g.w)) { c.ui.gotIt = true; c.update({ ["got." + c.me]: Date.now(), ["log." + key]: { u: c.me, ok: 1 } }); }
        else c.update({ ["log." + key]: { u: c.me, t } });
      };
    }
  },

  patch(el, g, c) {
    if (c.ui.sched) { if (g.dr !== c.me) c.ui.remote = g.strokes || {}; c.ui.sched(); }
    const log = el.querySelector(".log");
    if (log) {
      const items = Object.entries(g.log || {}).sort((a, b) => a[0].localeCompare(b[0])).slice(-8);
      log.innerHTML = items.map(([, e]) => e.ok ? `<div><b class="ok">${esc(c.name(e.u))} gættede det!</b></div>` : `<div><b>${esc(c.name(e.u))}:</b> ${esc(e.t)}</div>`).join("") || `<span class="muted">Gæt dukker op her.</span>`;
    }
    const inp = el.querySelector(".gform input");
    if (inp && (g.got?.[c.me] || c.ui.gotIt) && !inp.disabled) { inp.disabled = true; inp.placeholder = "Du har det! Se de andre lide."; }
  },

  tick(el, g, c) {
    const h = el.querySelector(".hint");
    if (!h || g.phase !== "draw") return;
    const f = 1 - Math.max(0, g.endsAt - Date.now()) / (g.dur * 1000);
    const txt = hint(g.w, f > .75 ? 2 : f > .5 ? 1 : 0);
    if (h.textContent !== txt) h.textContent = txt;
  },

  destroy() { canvasCleanup?.(); canvasCleanup = null; }
});
