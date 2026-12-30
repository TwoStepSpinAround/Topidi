// "Filmaften": én vælger en film blandt tre og beskriver den med højst 3 emojis.
// De andre skal skrive hele filmens titel. Som tegn og gæt, bare med emojis.
import { makeGame, ph, shuffle, esc, clip, addSc, chip, norm, isNum, pool } from "./faset.js";
import { FILM } from "./indhold.js";
import { EMOJI } from "./emoji-data.js";

const TONES = ["", "\u{1F3FB}", "\u{1F3FC}", "\u{1F3FD}", "\u{1F3FE}", "\u{1F3FF}"];   // hudfarver, den første er gul

const seg = typeof Intl !== "undefined" && Intl.Segmenter ? new Intl.Segmenter("da", { granularity: "grapheme" }) : null;
// Returnerer emojierne (højst 3) eller null hvis der er andet end emojis.
export function emojis(s) {
  const parts = (seg ? [...seg.segment(String(s || ""))].map(x => x.segment) : [...String(s || "")]).filter(x => x.trim());
  if (!parts.length || parts.length > 3) return null;
  return parts.every(x => /\p{Extended_Pictographic}|\p{RI}|\u20E3/u.test(x)) ? parts : null;
}
// Emoji-vælgeren: faner med kategorier, søgning, hudfarve og de senest brugte. onPick returnerer false, hvis der ikke er plads.
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* uden lager huskes valget bare ikke */ } };
const RECENT = "topidi-emoji-seneste", TONE = "topidi-emoji-hudfarve";
export function findEmoji(q) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean), all = EMOJI.flatMap(g => g.list);
  const hits = all.filter(x => words.every(w => x.find.includes(w)));
  // Hele ord kommer først, så ord der starter med det søgte, og til sidst ord der bare indeholder det.
  const rank = x => words.every(w => (x.find + " ").includes(" " + w + " ")) ? 0 : words.every(w => x.find.includes(" " + w)) ? 1 : 2;
  return hits.map(x => [rank(x), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x);
}
function bindPicker(el, onPick) {
  const pal = el.querySelector(".ef-pal"), tabs = el.querySelector(".ef-tabs"), cat = el.querySelector(".ef-cat"),
        search = el.querySelector(".ef-search"), toneBtn = el.querySelector(".ef-tone");
  let recent = load(RECENT, []), tone = load(TONE, 0), tab = 0;
  if (!Array.isArray(recent)) recent = [];
  if (!TONES[tone]) tone = 0;
  const btn = (e, name) => `<button type="button" data-e="${esc(e)}" title="${esc(name)}">${esc(e)}</button>`;
  const draw = () => {
    const q = search.value.trim();
    const list = q ? findEmoji(q) : tab < 0 ? null : EMOJI[tab].list;
    tabs.innerHTML = [[-1, "🕒", "Senest brugte"], ...EMOJI.map((g, i) => [i, g.icon, g.name])].map(([i, icon, name]) =>
      `<button type="button" data-tab="${i}" class="${!q && i === tab ? "on" : ""}" title="${esc(name)}" aria-label="${esc(name)}">${icon}</button>`).join("");
    cat.textContent = q ? `Søgning (${list.length})` : tab < 0 ? "Senest brugte" : EMOJI[tab].name;
    toneBtn.textContent = "✋" + TONES[tone];
    pal.innerHTML = (list ? list.map(x => btn(x.tone && tone ? x.tone.replaceAll("~", TONES[tone]) : x.e, x.text.split(",")[0])) : recent.map(e => btn(e, ""))).join("")
      || `<p class="muted small">${q ? "Ingen emojis passer. Prøv et andet ord." : "Du har ikke brugt nogen endnu."}</p>`;
    pal.scrollTop = 0;
  };
  tabs.onclick = ev => { const b = ev.target.closest("[data-tab]"); if (b) { tab = +b.dataset.tab; search.value = ""; draw(); } };
  search.oninput = draw;
  toneBtn.onclick = () => { tone = (tone + 1) % TONES.length; save(TONE, tone); draw(); };
  pal.onclick = ev => {
    const b = ev.target.closest("[data-e]");
    if (!b || !onPick(b.dataset.e)) return;
    recent = [b.dataset.e, ...recent.filter(e => e !== b.dataset.e)].slice(0, 32);
    save(RECENT, recent);
  };
  draw();
}
const titles = t => String(t).split("|").map(x => x.trim()).filter(Boolean);
const main = t => titles(t)[0] || "";

function lev(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}
// Rigtigt hvis det er titlen (eller en anden titel for filmen), med plads til en lille stavefejl.
export function rightTitle(guess, film) {
  const gN = norm(guess);
  if (!gN) return false;
  return titles(film).some(t => {
    const n = norm(t);
    const slack = n.length >= 9 ? 2 : n.length >= 5 ? 1 : 0;
    return gN === n || lev(gN, n) <= slack;
  });
}
// "_ _ _ _   _ _" ud fra titlen
const skeleton = t => main(t).split(" ").map(w => [...w].map(ch => /[\p{L}\p{N}]/u.test(ch) ? "_" : ch).join(" ")).join("   ");

// Point: den første der gætter filmen får 200, de andre 150.
// Den der valgte filmen får 100 + op til 50, alt efter hvor mange der gættede den.
const gætPoint = i => i === 0 ? 200 : 150;

function round(g, r) {
  const ch = g.order[(r - 1) % g.order.length];
  const opts = g.films.slice((r - 1) * 3, (r - 1) * 3 + 3);
  return ph(g, "make", 50, { round: r, ch, opts, film: "", emo: null, log: {}, got: null });
}

export default makeGame({
  id: "emoji-film",
  name: "Filmaften",
  icon: "🎬",
  description: "Én vælger en film og beskriver den med 3 emojis. De andre skal skrive filmens titel.",
  help: {
    how: [
      "I skiftes til at vælge. Den, der har tur, vælger én af tre film og beskriver den med højst 3 emojis. Du har 50 sekunder.",
      "De andre har 75 sekunder til at skrive filmens titel. I må gætte lige så mange gange, I vil.",
      "Små stavefejl er okay. Når halvdelen af tiden er gået, kommer der et hint."
    ],
    points: "Den første, der gætter filmen, får 200. De andre, der gætter den, får 150. Den, der valgte filmen, får op til 150, når nogen gætter den."
  },
  minPlayers: 2,

  label(g, c) { return `Runde ${g.round} af ${g.rounds} · ${c.name(g.ch)} vælger film`; },

  start(g, c) {
    const order = shuffle(c.ids);
    const rounds = Math.min(order.length * 2, 6);
    const films = pool(c.book, "film", FILM).slice(0, rounds * 3);
    return { order, films, rounds, ...round({ ...g, order, films }, 1) };
  },

  who(g, c) { return g.phase === "make" ? [g.ch] : g.phase === "guess" ? c.ids.filter(u => u !== g.ch) : []; },

  advance(g, c) {
    if (g.phase === "make") {
      const v = c.val(g.ch);
      const e = v && emojis(v.e);
      if (!e || !g.opts[v.i]) return ph(g, "reveal", 8, { film: "", emo: null, got: [] });
      return ph(g, "guess", 75, { film: g.opts[v.i], emo: e.join("") });
    }
    if (g.phase === "guess") {
      const got = Object.entries(c.subs()).filter(([u, v]) => u !== g.ch && isNum(v)).sort((a, b) => a[1] - b[1]).map(([u]) => u);
      const sc = { ...(g.sc || {}) };
      got.forEach((u, i) => addSc(sc, u, gætPoint(i)));
      const guessers = Math.max(1, got.length, c.ids.filter(u => u !== g.ch).length);
      const giver = got.length ? 100 + Math.round(50 * got.length / guessers) : 0;
      addSc(sc, g.ch, giver);
      return ph(g, "reveal", 10, { got, giver, sc });
    }
    if (g.round >= g.rounds) return "END";
    return round(g, g.round + 1);
  },

  view(g, c) {
    const iCh = g.ch === c.me, cn = esc(c.name(g.ch));
    if (g.phase === "make") {
      if (!iCh) return `<div class="qcard"><p class="kick">${cn} vælger en film</p><h2>…og finder 3 emojis 🍿</h2></div>`;
      if (c.done(c.me)) return `<h2 class="big">Sendt! De andre gætter nu.</h2>`;
      return `<p class="kick">1. Vælg en film</p>
        <div class="fg-picks ef-films">${g.opts.map((t, i) => `<button class="fg-pick" data-film="${i}">${esc(main(t))}</button>`).join("")}</div>
        <p class="kick">2. Beskriv den med højst 3 emojis</p>
        <div class="ef-show" aria-live="polite"></div>
        <div class="ef-picker">
          <div class="ef-find"><input class="ef-search" type="search" placeholder="Søg på dansk eller engelsk, fx haj eller shark" autocomplete="off" aria-label="Søg efter emoji"><button type="button" class="ef-tone" title="Skift hudfarve" aria-label="Skift hudfarve"></button></div>
          <div class="ef-tabs"></div>
          <p class="ef-cat"></p>
          <div class="ef-pal"></div>
        </div>
        <div class="row"><input class="ef-type" placeholder="…eller skriv/indsæt emojis her" maxlength="40" aria-label="Emojis"><button type="button" class="link ef-clear">Ryd</button></div>
        <p class="ef-msg muted small"></p>
        <button class="big ef-send" data-auto disabled>Send</button>`;
    }
    const emo = `<div class="ef-big">${esc(g.emo || "🤷")}</div>`;
    if (g.phase === "guess") {
      const wrong = Object.entries(g.log || {}).map(([u, t]) => `<div class="fg-ans"><p>${esc(t)}</p>${chip(c.p(u))}</div>`).join("");
      if (iCh) return `<p class="kick">Du valgte <b>${esc(main(g.film))}</b></p>${emo}<p class="kick">De andre gætter…</p><div class="fg-cards ef-log">${wrong}</div>`;
      const top = `<p class="kick">${cn}s film</p>${emo}<p class="ef-hint muted"></p>`;
      if (c.done(c.me)) return top + `<h2 class="big ok">✓ Rigtigt: ${esc(main(g.film))}!</h2><div class="fg-cards ef-log">${wrong}</div>`;
      return top + `<form class="fg-write"><input maxlength="80" placeholder="Skriv hele filmens titel" autocomplete="off"><button class="big">Gæt</button></form>
        <p class="ef-msg muted small"></p><div class="fg-cards ef-log">${wrong}</div>`;
    }
    if (!g.film) return `<h2 class="big">${cn} nåede ikke at vælge en film. Ingen point.</h2>`;
    const got = g.got || [];
    return `${emo}<div class="qcard"><p class="kick">Filmen var</p><h2>${esc(main(g.film))}</h2></div>
      <div class="fg-cards">${got.map((u, i) => `<div class="fg-ans"><p>${chip(c.p(u))}</p><b class="ok">+${gætPoint(i)}</b></div>`).join("") || `<p class="muted">Ingen gættede den.</p>`}</div>
      <p class="kick">${cn} får +${g.giver || 0}</p>`;
  },

  bind(el, g, c) {
    // vælg film og emojis
    if (g.phase === "make" && g.ch === c.me && el.querySelector(".ef-show")) {
      const show = el.querySelector(".ef-show"), type = el.querySelector(".ef-type"), msg = el.querySelector(".ef-msg"), send = el.querySelector(".ef-send");
      c.ui.film = -1; c.ui.e = [];
      const upd = () => {
        show.textContent = c.ui.e.join(" ") || "…";
        send.disabled = c.ui.film < 0 || !c.ui.e.length;
        msg.textContent = c.ui.film < 0 ? "Vælg en film først." : !c.ui.e.length ? "Vælg 1–3 emojis." : "";
      };
      el.querySelectorAll("[data-film]").forEach(b => b.onclick = () => {
        c.ui.film = +b.dataset.film; el.querySelectorAll("[data-film]").forEach(x => x.classList.toggle("on", x === b)); upd();
      });
      bindPicker(el, e => { if (c.ui.e.length >= 3) return false; c.ui.e.push(e); type.value = ""; upd(); return true; });
      type.oninput = () => {
        const e = emojis(type.value);
        if (type.value.trim() && !e) { msg.textContent = "Kun emojis, og højst 3."; return; }
        c.ui.e = e || []; upd();
      };
      el.querySelector(".ef-clear").onclick = () => { c.ui.e = []; type.value = ""; upd(); };
      send.onclick = () => { if (c.ui.film < 0 || !c.ui.e.length) return; send.disabled = true; c.submit({ i: c.ui.film, e: c.ui.e.join("") }); };
      upd();
    }
    // gæt
    const f = el.querySelector(".fg-write");
    if (f && g.phase === "guess") {
      const i = f.querySelector("input"), msg = el.querySelector(".ef-msg"); i.focus();
      f.onsubmit = e => {
        e.preventDefault();
        const t = clip(i.value.trim(), 80); if (!t) return;
        if (rightTitle(t, g.film)) { c.submit(Date.now() - (g.endsAt - g.dur * 1000)); return; }
        msg.textContent = `“${t}” er forkert. Prøv igen.`; i.value = "";
        c.update({ ["log." + c.me]: t });
      };
    }
  },

  // små opdateringer: forkerte gæt og et hint når halvdelen af tiden er gået
  patch(el, g, c) {
    if (g.phase === "make" && g.ch === c.me && c.done(c.me) && el.querySelector(".ef-send")) return c.redraw();
    if (g.phase !== "guess") return;
    if (c.done(c.me) && el.querySelector(".fg-write")) return c.redraw();
    const log = el.querySelector(".ef-log");
    if (log) log.innerHTML = Object.entries(g.log || {}).map(([u, t]) => `<div class="fg-ans"><p>${esc(t)}</p>${chip(c.p(u))}</div>`).join("");
  },
  tick(el, g, c) {
    const h = el.querySelector(".ef-hint");
    if (h && g.phase === "guess") h.textContent = c.left() < g.dur * 500 ? "Hint: " + skeleton(g.film) : "";
  }
});
