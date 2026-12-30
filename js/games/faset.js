// Fælles motor til spil i runder og faser. Hosten styrer tempoet:
// når tiden løber ud, eller alle har svaret, kalder hosten spillets advance().
//
// Et spil laves med makeGame({ id, name, icon, description, minPlayers,
//   start(g, c)      -> felter til første fase (kun host)
//   advance(g, c)    -> felter til næste fase, eller "END" (kun host)
//   who(g, c)        -> hvem der skal svare i denne fase (standard: alle)
//   allIn(g, c)      -> om fasen er færdig før tid (standard: alle i who() har svaret)
//   view(g, c)       -> HTML for fasen
//   bind(el, g, c)   -> knapper osv. (valgfri)
//   patch(el, g, c)  -> små opdateringer uden at tegne alt om (valgfri)
//   tick(el, g, c)   -> kaldes 5 gange i sekundet (valgfri)
//   label(g)         -> tekst øverst (valgfri)
//   auto(el, g, c)   -> sender det halvfærdige, når tiden er gået (valgfri, se nedenfor)
// })
// Svar gemmes som game.sub[uid] = { s: step, v: værdi }, så gamle svar ignoreres.
//
// Når tiden er gået, sendes det, man har nået: formularen i fasen sendes, og en knap med data-auto trykkes.
// Hosten venter GRACE_MS, før han går videre, så svarene kan nå frem.
const GRACE_MS = 2000;
const autoSend = el => { el.querySelector("form")?.requestSubmit(); el.querySelector("[data-auto]")?.click(); };

export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const clip = (t, n) => String(t ?? "").slice(0, n);
export const isNum = x => typeof x === "number" && isFinite(x);
export const norm = s => String(s).toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^\p{L}\p{N}]/gu, "");

// Ny fase. extra kan overskrive alt, fx endsAt med lidt ekstra tid.
export function ph(g, phase, secs, extra = {}) {
  return { phase, dur: secs || 0, endsAt: secs ? Date.now() + secs * 1000 : 0, step: (g.step || 0) + 1, sub: {}, ...extra };
}
// Lægger point til i en kopi af g.sc.
export function addSc(sc, uid, n) { sc[uid] = (sc[uid] || 0) + n; return sc; }
// Jeres egne ting fra Bror-bogen (to gange, så de kommer oftere) + de indbyggede, uden dubletter.
export function pool(book, k, defs) {
  const mine = (book || []).filter(b => b.k === k && typeof b.t === "string" && b.t.trim()).map(b => b.t.trim());
  const seen = new Set();
  return shuffle([...mine, ...mine, ...defs]).filter(x => { const n = norm(x); if (seen.has(n)) return false; seen.add(n); return true; });
}
export function chip(p, extra = "") {
  return `<span class="fg-chip"><span class="avatar sm" style="background:${esc(p?.color || "#888")}">${esc(p?.avatar || "?")}</span>${esc(p?.name || "?")}${extra}</span>`;
}

export function makeGame(def) {
  return {
    id: def.id, name: def.name, icon: def.icon, description: def.description, help: def.help, minPlayers: def.minPlayers || 1,
    setup(el, ctx) {
      let g = null, key = "", ui = {}, busy = false, busyStep = -1, autoStep = -1, skew = null;
      // Ure kan gå forskelligt. skew er, hvor meget mit ur er foran hostens, målt når en ny fase dukker op.
      const endsAt = () => g.endsAt + (ctx.isHost ? 0 : skew || 0);
      el.innerHTML = `<div class="fg"><div class="fg-top"><span class="fg-round"></span><div class="fg-timer"><b></b><span><i></i></span></div></div>
        <div class="fg-body"></div><div class="fg-scores"></div>${ctx.isHost ? `<div class="row small"><button class="link fg-skip">Spring videre</button></div>` : ""}</div>`;
      const body = el.querySelector(".fg-body"), round = el.querySelector(".fg-round"), scores = el.querySelector(".fg-scores"),
            timer = el.querySelector(".fg-timer"), tnum = timer.querySelector("b"), tbar = timer.querySelector("i");

      const C = gg => {
        const P = ctx.players();
        const c = {
          me: ctx.me, isHost: ctx.isHost, P, ids: Object.keys(P), ui,
          book: ctx.book ? ctx.book() : [],
          p: uid => P[uid] || { name: "?", avatar: "?", color: "#888" },
          name: uid => P[uid]?.name || "?",
          done: uid => gg?.sub?.[uid]?.s === gg?.step,
          val: uid => gg?.sub?.[uid]?.s === gg?.step ? gg.sub[uid].v : undefined,
          subs: () => Object.fromEntries(Object.entries(gg?.sub || {}).filter(([, x]) => x?.s === gg.step).map(([u, x]) => [u, x.v])),
          submit: v => ctx.update({ ["sub." + ctx.me]: { s: gg.step, v } }),
          update: ctx.update,
          left: () => gg?.endsAt ? Math.max(0, gg.endsAt + (ctx.isHost ? 0 : skew || 0) - Date.now()) : 0,
          redraw: () => { key = ""; if (g) render(g); }
        };
        return c;
      };

      function advance(force) {
        if (!ctx.isHost || !g?.phase || busy) return;
        const step = g.step;
        busy = true; busyStep = step;
        let end = null;
        ctx.transact(fresh => {
          if (fresh.step !== step) return null;
          const p = def.advance(fresh, C(fresh));
          if (p === "END") { end = fresh.sc || {}; return null; }
          return p;
        }).then(() => { if (end) ctx.finish(end); })
          .finally(() => setTimeout(() => { if (busyStep === step) busy = false; }, 1500));
      }

      // Starter spillet. Prøves igen, til det lykkes: hosten ser spillet, før databasen har gemt det,
      // så første forsøg kan komme for tidligt.
      let starting = false;
      function begin() {
        if (!ctx.isHost || starting) return;
        starting = true;
        ctx.transact(fresh => fresh.phase ? null : { sc: {}, ...def.start(fresh, C(fresh)) })
          .finally(() => setTimeout(() => { starting = false; }, 800));
      }

      if (ctx.isHost) {
        begin();
        el.querySelector(".fg-skip").onclick = () => advance(true);
      }

      const loop = setInterval(() => {
        if (!g) return;
        if (!g.phase) { begin(); return; }
        const c = C(g);
        const on = g.dur > 0;
        timer.classList.toggle("hide", !on);
        if (on) {
          const rem = Math.max(0, endsAt() - Date.now());
          tnum.textContent = Math.ceil(rem / 1000);
          tbar.style.width = Math.min(100, rem / (g.dur * 1000) * 100) + "%";
        }
        try { def.tick?.(body, g, c); } catch (e) { console.error(e); }
        if (g.endsAt && Date.now() >= endsAt() && autoStep !== g.step) {
          autoStep = g.step;
          if (!c.done(c.me)) try { (def.auto || autoSend)(body, g, c); } catch (e) { console.error(e); }
        }
        if (!ctx.isHost || busy) return;
        const timeUp = g.endsAt && Date.now() >= g.endsAt + (g.phase === "reveal" ? 0 : GRACE_MS);
        const who = def.who ? def.who(g, c) : c.ids;
        const all = def.allIn ? def.allIn(g, c) : who.length > 0 && who.every(u => c.done(u));
        if (timeUp || all) advance();
      }, 200);

      function render(gg) {
        if (g?.step && gg.step === g.step + 1 && gg.dur && gg.endsAt) {
          const d = Date.now() - (gg.endsAt - gg.dur * 1000);
          skew = skew === null ? d : Math.min(skew, d);   // den mindste måling har mindst forsinkelse med
        }
        g = gg;
        if (busyStep !== g.step) busy = false;
        const c = C(g);
        round.textContent = !g.phase ? "" : def.label ? def.label(g, c) : `Runde ${g.round || 1} af ${g.rounds || 1}`;
        const ids = c.ids.sort((a, b) => (g.sc?.[b] || 0) - (g.sc?.[a] || 0));
        scores.innerHTML = ids.map(u => `<span class="fg-sc ${c.done(u) ? "in" : ""}">${chip(c.p(u))}<b>${g.sc?.[u] || 0}</b></span>`).join("");
        if (!g.phase) { body.innerHTML = `<p class="status">Gør jer klar…</p>`; return; }
        const k = g.step + "|" + ctx.me;
        if (k !== key) {
          key = k;
          for (const x of Object.keys(ui)) delete ui[x];
          body.innerHTML = def.view(g, c);
          def.bind?.(body, g, c);
        }
        def.patch?.(body, g, c);
      }

      return {
        render(room) { try { render(room.game); } catch (e) { console.error(e); } },
        destroy() { clearInterval(loop); def.destroy?.(); }
      };
    }
  };
}
