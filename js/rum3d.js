// 3D-festø i rummet: alle spillere går rundt som figurer med deres emoji som hoved.
// Gå ind i en portal for at starte et spil (det er kun hosten der kan starte).
const THREE_URL = "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
let T = null;

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const lerpA = (a, b, k) => { let d = b - a; d = Math.atan2(Math.sin(d), Math.cos(d)); return a + d * k; };
const PORTAL_COLORS = ["#ff6a2b", "#2b8cff", "#16c79a", "#ff4b3e", "#b8359b", "#ffc400", "#ff3d8b", "#7d5cff", "#00b3c7"];

function label(text, bg, fg = "#15133a", emoji = false) {
  const c = document.createElement("canvas"); c.width = 512; c.height = 128;
  const x = c.getContext("2d");
  x.font = "bold 58px system-ui, sans-serif";
  const w = Math.min(500, x.measureText(text).width + 64);
  x.fillStyle = bg; x.beginPath();
  if (x.roundRect) x.roundRect((512 - w) / 2, 14, w, 100, 50); else x.rect((512 - w) / 2, 14, w, 100);
  x.fill();
  x.fillStyle = fg; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, 256, 68, w - 44);
  const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace;
  const s = new T.Sprite(new T.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
  s.renderOrder = 10; return s;
}
function emojiHead(emoji, color) {
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const x = c.getContext("2d");
  x.fillStyle = color; x.beginPath(); x.arc(128, 128, 120, 0, Math.PI * 2); x.fill();
  x.fillStyle = "rgba(0,0,0,.18)"; x.beginPath(); x.arc(128, 140, 112, 0, Math.PI); x.fill();
  x.font = "150px 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif";
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(emoji, 128, 140);
  const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace;
  return new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true }));
}
function makeFigure(p) {
  const M = col => new T.MeshStandardMaterial({ color: col, roughness: .7 });
  const g = new T.Group(), rig = new T.Group(); g.add(rig);
  const color = p.color || "#8a90ff";
  const legs = [-.2, .2].map(x => { const q = new T.Group(); q.position.set(x, .72, 0); const l = new T.Mesh(new T.CylinderGeometry(.14, .14, .72, 10), M("#15133a")); l.position.y = -.36; q.add(l); rig.add(q); return q; });
  const body = new T.Mesh(new T.CylinderGeometry(.42, .52, 1.05, 16), M(color)); body.position.y = 1.2; rig.add(body);
  const arms = [-1, 1].map(s => { const q = new T.Group(); q.position.set(.56 * s, 1.62, 0); const a = new T.Mesh(new T.CylinderGeometry(.11, .11, .72, 8), M(color)); a.position.y = -.36; q.add(a); const h = new T.Mesh(new T.SphereGeometry(.13, 10, 8), M("#f1c39c")); h.position.y = -.76; q.add(h); q.rotation.z = .12 * s; rig.add(q); return q; });
  const head = emojiHead(p.avatar || "🙂", color); head.scale.set(1.55, 1.55, 1); head.position.y = 2.4; rig.add(head);
  const sh = new T.Mesh(new T.CircleGeometry(.62, 20), new T.MeshBasicMaterial({ color: "#000", transparent: true, opacity: .25 })); sh.rotation.x = -Math.PI / 2; sh.position.y = .02; g.add(sh);
  const ring = new T.Mesh(new T.RingGeometry(.7, .88, 28), new T.MeshBasicMaterial({ color: "#3dff8f", transparent: true, opacity: .8 })); ring.rotation.x = -Math.PI / 2; ring.position.y = .04; ring.visible = false; g.add(ring);
  const lab = label(p.name || "?", color, "#15133a"); lab.scale.set(2.8, .7, 1); lab.position.y = 3.55; g.add(lab);
  g.userData = { rig, legs, arms, ring, sig: `${p.name}|${p.avatar}|${p.color}` };
  return g;
}
function animate(g, t, mv, dn, talk) {
  const u = g.userData, rig = u.rig;
  if (dn) { rig.position.y = Math.abs(Math.sin(t * 6)) * .35; rig.rotation.y = Math.sin(t * 3) * .8; u.arms.forEach((a, i) => a.rotation.set(0, 0, (i ? 1 : -1) * (2.5 + Math.sin(t * 12 + i) * .35))); u.legs.forEach((l, i) => l.rotation.x = (i ? -1 : 1) * Math.sin(t * 12) * .4); }
  else if (mv) { const s = Math.sin(t * 11); rig.position.y = Math.abs(s) * .08; rig.rotation.y *= .8; u.arms.forEach((a, i) => a.rotation.set((i ? 1 : -1) * s * .7, 0, (i ? 1 : -1) * .12)); u.legs.forEach((l, i) => l.rotation.x = (i ? -1 : 1) * s * .6); }
  else { rig.position.y = Math.sin(t * 2) * .02; rig.rotation.y *= .9; u.arms.forEach((a, i) => a.rotation.set(0, 0, (i ? 1 : -1) * (.12 + Math.sin(t * 2) * .03))); u.legs.forEach(l => l.rotation.x *= .8); }
  u.ring.visible = !!talk; if (talk) u.ring.material.opacity = .55 + Math.sin(t * 14) * .3;
}

// opts: { net, me: () => {name,avatar,color}, games, isHost: () => bool, hostName: () => string, onStart(gameId) }
export function createRoom3D(opts) {
  const S = { el: null, on: false, vis: true, keys: {}, pos: null, rot: 0, target: null, dance: false, lastSend: 0, lastSig: "", near: -1, nearSig: "", others: {}, dead: false };
  let r, sc, cam, look, v1, v2, ray, plane, tiles, ball, rope, lights, portals, mark, meG, ui, card, ro;

  function build() {
    r = new T.WebGLRenderer({ antialias: true });
    r.setPixelRatio(Math.min(2, devicePixelRatio || 1));
    sc = new T.Scene(); sc.background = new T.Color("#120f3d"); sc.fog = new T.Fog("#120f3d", 34, 80);
    cam = new T.PerspectiveCamera(50, 1, .1, 200); cam.position.set(0, 10, 15);
    sc.add(new T.HemisphereLight("#d6d9ff", "#3a2160", 2.2));
    const sun = new T.DirectionalLight("#ffffff", 1.4); sun.position.set(8, 20, 6); sc.add(sun);
    const MS = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .8, ...o });
    const water = new T.Mesh(new T.CircleGeometry(90, 64), MS("#2b3cff", { roughness: .35, metalness: .2 })); water.rotation.x = -Math.PI / 2; water.position.y = -.8; sc.add(water);
    const sand = new T.Mesh(new T.CylinderGeometry(16.4, 14.5, 1.5, 56), MS("#ffe3a3")); sand.position.y = -.75; sc.add(sand);
    const grass = new T.Mesh(new T.CylinderGeometry(15.4, 15.4, .12, 56), MS("#16c79a")); sc.add(grass);
    const tc = ["#ff3d8b", "#ffc400", "#16c79a", "#ff6a2b", "#2b8cff", "#b8359b"], tg = new T.BoxGeometry(.96, .1, .96);
    tiles = [];
    for (let i = -4; i < 4; i++) for (let j = -4; j < 4; j++) {
      const x = i + .5, z = j + .5; if (Math.hypot(x, z) > 4.3) continue;
      const cc = tc[(i + j + 8) % 6];
      const m = new T.Mesh(tg, MS(cc, { emissive: cc, emissiveIntensity: .3, roughness: .3 })); m.position.set(x, .1, z); m.userData.k = i * 1.7 + j * 2.3; sc.add(m); tiles.push(m);
    }
    ball = new T.Mesh(new T.SphereGeometry(1.1, 18, 12), new T.MeshStandardMaterial({ color: "#dfe3ff", metalness: .9, roughness: .2, flatShading: true, emissive: "#3b3f8f", emissiveIntensity: .5 })); ball.position.y = 10.5; sc.add(ball);
    rope = new T.Mesh(new T.CylinderGeometry(.03, .03, 14, 6), MS("#ffffff")); rope.position.y = 18.5; sc.add(rope);
    lights = ["#ff3d8b", "#ffc400", "#16c79a"].map(c => { const l = new T.PointLight(c, 40, 16); sc.add(l); return l; });
    [-1, 1].forEach(s => { const sp = new T.Mesh(new T.BoxGeometry(1.1, 1.8, 1), MS("#15133a")); sp.position.set(5.6 * s, .96, -2.6); sp.lookAt(0, .96, 0); sc.add(sp); [.4, -.35].forEach((y, k) => { const cone = new T.Mesh(new T.CircleGeometry(k ? .36 : .22, 20), MS("#ff3d8b", { emissive: "#ff3d8b", emissiveIntensity: .5 })); cone.position.set(0, y, .51); sp.add(cone); }); });
    for (let i = 0; i < 9; i++) {
      const a = (i + .5) / 9 * Math.PI * 2 + .2, x = Math.cos(a) * 13.6, z = Math.sin(a) * 13.6;
      const tr = new T.Mesh(new T.CylinderGeometry(.14, .24, 3, 8), MS("#8b5a2b")); tr.position.set(x, 1.5, z); tr.rotation.z = Math.sin(i * 3) * .15; sc.add(tr);
      const lf = new T.Mesh(new T.IcosahedronGeometry(1.2, 0), MS(i % 2 ? "#0fa57d" : "#18b886", { flatShading: true })); lf.scale.set(1, .45, 1); lf.position.set(x, 3.1, z); sc.add(lf);
    }
    const sp = []; for (let i = 0; i < 500; i++) { const u = Math.random() * Math.PI * 2, v = Math.random() * .45 * Math.PI, R = 70; sp.push(Math.cos(u) * Math.cos(v) * R, Math.sin(v) * R + 4, Math.sin(u) * Math.cos(v) * R); }
    const sg = new T.BufferGeometry(); sg.setAttribute("position", new T.Float32BufferAttribute(sp, 3)); sc.add(new T.Points(sg, new T.PointsMaterial({ color: "#ffffff", size: .35 })));
    const G = opts.games;
    portals = G.map((game, i) => {
      const col = PORTAL_COLORS[i % PORTAL_COLORS.length];
      const a = i / G.length * Math.PI * 2 - Math.PI / 2, x = Math.cos(a) * 11.3, z = Math.sin(a) * 11.3, g = new T.Group();
      g.position.set(x, 0, z); g.lookAt(0, 0, 0);
      const ring = new T.Mesh(new T.TorusGeometry(1.5, .24, 12, 40), MS(col, { emissive: col, emissiveIntensity: .6, roughness: .4 })); ring.position.y = 1.8; g.add(ring);
      const film = new T.Mesh(new T.CircleGeometry(1.28, 32), new T.MeshBasicMaterial({ color: col, transparent: true, opacity: .35, side: T.DoubleSide })); film.position.y = 1.8; g.add(film);
      const icon = label(game.icon || "🎲", "rgba(0,0,0,0)", "#fff"); icon.scale.set(3.2, .8, 1); icon.position.set(0, 1.8, .05); g.add(icon);
      const base = new T.Mesh(new T.CylinderGeometry(1.9, 2.1, .16, 32), MS("#15133a")); base.position.y = .1; g.add(base);
      const glow = new T.Mesh(new T.RingGeometry(1.95, 2.3, 40), new T.MeshBasicMaterial({ color: col, transparent: true, opacity: .8 })); glow.rotation.x = -Math.PI / 2; glow.position.y = .2; g.add(glow);
      const lab = label(game.name, col, "#15133a"); lab.scale.set(3.4, .85, 1); lab.position.y = 3.9; g.add(lab);
      sc.add(g);
      return { game, col, x, z, film, glow };
    });
    mark = new T.Mesh(new T.RingGeometry(.3, .45, 24), new T.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: .8 })); mark.rotation.x = -Math.PI / 2; mark.position.y = .18; mark.visible = false; sc.add(mark);
    look = new T.Vector3(0, 1, 0); v1 = new T.Vector3(); v2 = new T.Vector3(); ray = new T.Raycaster(); plane = new T.Plane(new T.Vector3(0, 1, 0), -.06);

    ui = document.createElement("div"); ui.className = "hubui";
    ui.innerHTML = `<div class="hhint">Klik på øen og gå med WASD eller piletasterne. På mobilen: tryk hvor du vil hen. Gå ind i en portal for at starte et spil.</div>
      <button class="hdance" type="button">💃 Dans (mellemrum)</button><div class="hcard" hidden></div>`;
    card = ui.querySelector(".hcard");
    ui.querySelector(".hdance").onclick = () => { S.dance = !S.dance; S.target = null; };
    const cv = r.domElement; cv.tabIndex = 0;
    cv.setAttribute("aria-label", "3D-festø. Gå med WASD eller piletasterne, dans med mellemrum, start spillet ved en portal med E.");
    let pd = null;
    cv.addEventListener("pointerdown", e => { pd = { x: e.clientX, y: e.clientY }; cv.focus({ preventScroll: true }); });
    cv.addEventListener("pointerup", e => {
      if (!pd || Math.abs(e.clientX - pd.x) + Math.abs(e.clientY - pd.y) > 10) return; pd = null;
      const b = cv.getBoundingClientRect();
      v1.set((e.clientX - b.left) / b.width * 2 - 1, -(e.clientY - b.top) / b.height * 2 + 1, 0);
      ray.setFromCamera(v1, cam);
      const p = new T.Vector3();
      if (ray.ray.intersectPlane(plane, p)) { S.target = { x: p.x, z: p.z }; S.dance = false; }
    });
    const MOVE = ["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"];
    cv.addEventListener("keydown", e => {
      const k = e.key.toLowerCase();
      if (MOVE.includes(k)) { S.keys[k] = true; e.preventDefault(); }
      else if (k === " ") { e.preventDefault(); if (!e.repeat) { S.dance = !S.dance; S.target = null; } }
      else if (k === "e" || k === "enter") { e.preventDefault(); start(); }
    });
    cv.addEventListener("keyup", e => { delete S.keys[e.key.toLowerCase()]; });
    cv.addEventListener("blur", () => { S.keys = {}; });
    new IntersectionObserver(es => { S.vis = es[es.length - 1].isIntersecting; }).observe(cv);

    opts.net.on("msg", d => {
      if (d.t !== "pos" || typeof d.x !== "number" || typeof d.z !== "number") return;
      const cl = v => Math.max(-15, Math.min(15, v));
      const o = S.others[d.from] ||= { cx: cl(d.x), cz: cl(d.z), cr: 0 };
      o.x = cl(d.x); o.z = cl(d.z); o.r = typeof d.r === "number" ? d.r : 0; o.d = !!d.d;
    });
  }

  function start() { if (S.near < 0) return; if (!opts.isHost()) return; opts.onStart(portals[S.near].game.id); }

  function showCard(i, names) {
    if (i < 0) { card.hidden = true; card.innerHTML = ""; return; }
    const p = portals[i], game = p.game;
    card.hidden = false; card.style.setProperty("--wc", p.col);
    card.innerHTML = `<span class="hicon">${esc(game.icon)}</span><div class="htext"><b>${esc(game.name)}</b><span>${esc(game.description || "")}</span>
      ${names.length ? `<span><b>${names.map(esc).join(" og ")} ${names.length > 1 ? "står" : "står"} her også.</b></span>` : ""}</div>
      ${opts.isHost() ? `<button type="button" class="hgo">Start (E)</button>` : `<span class="hwait">Kun hosten (${esc(opts.hostName())}) kan starte. Råb på dem!</span>`}`;
    const b = card.querySelector(".hgo"); if (b) b.onclick = start;
  }

  function loop(now) {
    if (S.dead || !r.domElement.isConnected) { S.on = false; S.keys = {}; return; }
    requestAnimationFrame(loop);
    const dt = Math.min(.05, Math.max(0, (now - (S.t || now)) / 1000)); S.t = now; const t = now / 1000;
    const meP = opts.me();
    if (!meG || meG.userData.sig !== `${meP.name}|${meP.avatar}|${meP.color}`) { if (meG) sc.remove(meG); meG = makeFigure(meP); sc.add(meG); }
    if (!S.pos) { const a = Math.random() * Math.PI * 2; S.pos = { x: Math.cos(a) * 2.6, z: Math.sin(a) * 2.6 + 1 }; }
    const k = S.keys, p = S.pos;
    let dx = (k.d || k.arrowright ? 1 : 0) - (k.a || k.arrowleft ? 1 : 0), dz = (k.s || k.arrowdown ? 1 : 0) - (k.w || k.arrowup ? 1 : 0);
    if (dx || dz) S.target = null;
    else if (S.target) { const vx = S.target.x - p.x, vz = S.target.z - p.z; if (Math.hypot(vx, vz) < .12) S.target = null; else { dx = vx; dz = vz; } }
    const len = Math.hypot(dx, dz), mv = len > 0;
    if (mv) {
      S.dance = false; dx /= len; dz /= len; p.x += dx * 6 * dt; p.z += dz * 6 * dt;
      const rr = Math.hypot(p.x, p.z); if (rr > 14.2) { p.x *= 14.2 / rr; p.z *= 14.2 / rr; S.target = null; }
      S.rot = lerpA(S.rot, Math.atan2(dx, dz), Math.min(1, dt * 12));
    }
    meG.position.set(p.x, .06, p.z); meG.rotation.y = S.rot;
    animate(meG, t, mv, S.dance, opts.net.levels[opts.net.id]);
    mark.visible = !!S.target; if (S.target) { mark.position.x = S.target.x; mark.position.z = S.target.z; mark.material.opacity = .5 + Math.sin(t * 8) * .3; }

    // de andre (fra listen over hvem der er forbundet)
    const roster = opts.net.roster().filter(x => x.pid !== opts.net.id);
    const alive = new Set(roster.map(x => x.pid));
    for (const [pid, o] of Object.entries(S.others)) if (!alive.has(pid)) { if (o.g) sc.remove(o.g); delete S.others[pid]; }
    for (const { pid, info } of roster) {
      const o = S.others[pid] ||= { x: 0, z: -2, cx: 0, cz: -2, cr: 0, r: 0 };
      const sig = `${info?.name}|${info?.avatar}|${info?.color}`;
      if (!o.g || o.g.userData.sig !== sig) { if (o.g) sc.remove(o.g); o.g = makeFigure(info || {}); o.n = info?.name || "?"; sc.add(o.g); }
      const f = Math.min(1, dt * 10), ox = o.cx, oz = o.cz;
      o.cx += (o.x - o.cx) * f; o.cz += (o.z - o.cz) * f; o.cr = lerpA(o.cr, o.r || 0, f);
      o.g.position.set(o.cx, .06, o.cz); o.g.rotation.y = o.cr;
      animate(o.g, t + pid.length, Math.hypot(o.cx - ox, o.cz - oz) > dt * .6, o.d, opts.net.levels[pid]);
    }

    const nowMs = Date.now();
    const sig = `${p.x.toFixed(2)},${p.z.toFixed(2)},${S.rot.toFixed(2)},${S.dance ? 1 : 0}`;
    if ((sig !== S.lastSig && nowMs - S.lastSend > 100) || nowMs - S.lastSend > 2000) {
      S.lastSig = sig; S.lastSend = nowMs;
      opts.net.send({ t: "pos", x: +p.x.toFixed(2), z: +p.z.toFixed(2), r: +S.rot.toFixed(2), d: S.dance ? 1 : 0 });
    }

    let ni = -1, nd = 2.4;
    portals.forEach((q, i) => { const d = Math.hypot(q.x - p.x, q.z - p.z); if (d < nd) { nd = d; ni = i; } });
    portals.forEach((q, i) => { q.film.material.opacity = .28 + Math.sin(t * 3 + i) * .12 + (ni === i ? .25 : 0); q.glow.material.opacity = .5 + Math.sin(t * 4 + i) * .3; });
    const names = ni < 0 ? [] : Object.values(S.others).filter(o => o.g && Math.hypot(portals[ni].x - o.cx, portals[ni].z - o.cz) < 2.6).map(o => o.n);
    const nsig = ni + "|" + names.join(",") + "|" + opts.isHost();
    if (nsig !== S.nearSig) { S.nearSig = nsig; S.near = ni; showCard(ni, names); }

    if (!S.vis) return;
    tiles.forEach(m => m.material.emissiveIntensity = .08 + .7 * Math.max(0, Math.sin(t * 4 + m.userData.k)));
    ball.rotation.y = t * .6;
    lights.forEach((l, i) => l.position.set(Math.cos(t * .9 + i * 2.1) * 3.6, 3.2, Math.sin(t * .9 + i * 2.1) * 3.6));
    const far = S.aspect < 1 ? 1.5 : 1;
    v1.set(p.x, 9 * far, p.z + 12 * far); cam.position.lerp(v1, Math.min(1, dt * 4));
    v2.set(p.x, 1, p.z); look.lerp(v2, Math.min(1, dt * 6)); cam.lookAt(look);
    ball.visible = rope.visible = cam.position.distanceTo(ball.position) > 5;
    r.render(sc, cam);
  }

  function resize() { if (!S.el || !r) return; const w = S.el.clientWidth || 600, h = S.el.clientHeight || 400; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); S.aspect = w / h; }

  return {
    async mount(el) {
      S.el = el;
      if (!r) {
        el.innerHTML = `<div class="hmsg">Bygger festøen…</div>`;
        try { T ??= await import(THREE_URL); } catch (e) { el.innerHTML = `<div class="hmsg">3D kunne ikke hentes. Spillene virker stadig nedenfor.</div>`; return; }
        if (S.dead || !el.isConnected) return;
        try { build(); } catch (e) { console.error(e); el.innerHTML = `<div class="hmsg">Denne enhed kan ikke vise 3D. Spillene virker stadig nedenfor.</div>`; return; }
      }
      el.innerHTML = ""; el.appendChild(r.domElement); el.appendChild(ui);
      ro?.disconnect(); ro = new ResizeObserver(resize); ro.observe(el); resize();
      S.nearSig = "x";
      if (!S.on) { S.on = true; S.t = 0; requestAnimationFrame(loop); }
    },
    destroy() { S.dead = true; ro?.disconnect(); try { r?.dispose(); } catch {} r?.domElement.remove(); ui?.remove(); }
  };
}
