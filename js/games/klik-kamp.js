// Lille test-spil: klik så mange gange som muligt på 10 sekunder.
const SECONDS = 10;

export default {
  id: "klik-kamp",
  name: "Klik-kamp",
  icon: "👆",
  description: "Hvem kan klikke flest gange på 10 sekunder?",
  minPlayers: 1,

  setup(el, ctx) {
    let myClicks = 0, flushTimer = null, hostTimer = null, game = null;
    el.innerHTML = `<div class="kk"><p class="kk-info"></p><button class="kk-btn">KLIK!</button><div class="kk-count"></div><ol class="kk-list"></ol></div>`;
    const info = el.querySelector(".kk-info"), btn = el.querySelector(".kk-btn"),
          count = el.querySelector(".kk-count"), list = el.querySelector(".kk-list");

    // Hosten starter nedtællingen, når spillet er nyt.
    if (ctx.isHost) {
      ctx.transact(g => g.endsAt ? null : { startsAt: Date.now() + 3000, endsAt: Date.now() + 3000 + SECONDS * 1000, clicks: {} });
      hostTimer = setInterval(() => {
        if (game?.endsAt && Date.now() > game.endsAt + 1200) {
          clearInterval(hostTimer);
          ctx.finish({ ...(game.clicks || {}) });
        }
      }, 300);
    }

    const flush = () => { flushTimer = null; ctx.update({ ["clicks." + ctx.me]: myClicks }); };
    btn.onclick = () => {
      const now = Date.now();
      if (!game?.startsAt || now < game.startsAt || now > game.endsAt) return;
      myClicks++;
      count.textContent = myClicks;
      flushTimer ??= setTimeout(flush, 250);
    };

    const ui = setInterval(() => {
      if (!game?.startsAt) { info.textContent = "Gør jer klar…"; return; }
      const now = Date.now();
      if (now < game.startsAt) info.textContent = `Starter om ${Math.ceil((game.startsAt - now) / 1000)}…`;
      else if (now <= game.endsAt) info.textContent = `${Math.ceil((game.endsAt - now) / 1000)} sekunder tilbage!`;
      else info.textContent = "Tiden er gået!";
      btn.disabled = now < game.startsAt || now > game.endsAt;
    }, 100);

    return {
      render(room) {
        game = room.game;
        const players = ctx.players();
        const rows = Object.entries(players)
          .map(([uid, p]) => [p, game.clicks?.[uid] || 0])
          .sort((a, b) => b[1] - a[1]);
        list.innerHTML = rows.map(([p, n]) => `<li>${p.avatar} ${p.name.replace(/</g, "&lt;")}: <b>${n}</b></li>`).join("");
      },
      destroy() { clearInterval(ui); clearInterval(hostTimer); if (flushTimer) { clearTimeout(flushTimer); flush(); } }
    };
  }
};
