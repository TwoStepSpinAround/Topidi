// 3D-festø i rummet: alle spillere går rundt som figurer med deres emoji som hoved.
// Gå ind i en portal for at starte et spil (det er kun hosten der kan starte).
//
// Grafik: rigtige teksturer (assets/tex, CC0), reflekterende hav, månelys med skygger,
// palmer med lyskæder, diskokugle med lysstråler, ildfluer og glød (bloom).
// three.js hentes via importmap'en i index.html.
import { createMusic } from "./musik.js";
let T = null, ADD = null;

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const lerpA = (a, b, k) => { let d = b - a; d = Math.atan2(Math.sin(d), Math.cos(d)); return a + d * k; };
const PORTAL_COLORS = ["#ff6a2b", "#2b8cff", "#16c79a", "#ff3d8b", "#b8359b", "#ffc400", "#7d5cff", "#00b3c7"];
const rand = (a, b) => a + Math.random() * (b - a);
const BEAT = Math.PI * 2 * 124 / 60;   // samme tempo som musikken

async function loadThree() {
  if (T) return;
  const [three, ec, rp, bp, op, water, room] = await Promise.all([
    import("three"),
    import("three/addons/postprocessing/EffectComposer.js"),
    import("three/addons/postprocessing/RenderPass.js"),
    import("three/addons/postprocessing/UnrealBloomPass.js"),
    import("three/addons/postprocessing/OutputPass.js"),
    import("three/addons/objects/Water.js"),
    import("three/addons/environments/RoomEnvironment.js")
  ]);
  T = three;
  ADD = { ...ec, ...rp, ...bp, ...op, ...water, ...room };
}

// ---------- små hjælpere ----------
function label(text, bg, fg = "#15133a") {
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
  const grad = x.createRadialGradient(100, 90, 20, 128, 128, 124);
  grad.addColorStop(0, "#ffffff55"); grad.addColorStop(.25, color); grad.addColorStop(1, color);
  x.fillStyle = grad; x.beginPath(); x.arc(128, 128, 120, 0, Math.PI * 2); x.fill();
  x.lineWidth = 8; x.strokeStyle = "rgba(0,0,0,.25)"; x.stroke();
  x.font = "150px 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif";
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(emoji, 128, 140);
  const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace;
  return new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true }));
}
function glowTexture(inner = "rgba(255,255,255,1)", outer = "rgba(255,255,255,0)") {
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, inner); g.addColorStop(.35, inner.replace(/[\d.]+\)$/, ".45)")); g.addColorStop(1, outer);
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
}
function loadTex(loader, name, repeat, srgb = true) {
  const t = loader.load(`assets/tex/${name}`);
  t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]);
  if (srgb) t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// ---------- figurer ----------
function makeFigure(p) {
  const M = (col, o = {}) => new T.MeshStandardMaterial({ color: col, roughness: .55, ...o });
  const g = new T.Group(), rig = new T.Group(); g.add(rig);
  const color = p.color || "#8a90ff";
  const shoe = M("#15133a", { roughness: .4 });
  const legs = [-.2, .2].map(x => {
    const q = new T.Group(); q.position.set(x, .72, 0);
    const l = new T.Mesh(new T.CapsuleGeometry(.14, .5, 4, 10), M("#22205a")); l.position.y = -.36; q.add(l);
    const s = new T.Mesh(new T.SphereGeometry(.17, 12, 8), shoe); s.scale.set(1, .6, 1.4); s.position.set(0, -.68, .06); q.add(s);
    rig.add(q); return q;
  });
  const body = new T.Mesh(new T.CapsuleGeometry(.44, .55, 6, 18), M(color)); body.position.y = 1.25; rig.add(body);
  const arms = [-1, 1].map(s => {
    const q = new T.Group(); q.position.set(.56 * s, 1.6, 0);
    const a = new T.Mesh(new T.CapsuleGeometry(.11, .5, 4, 8), M(color)); a.position.y = -.33; q.add(a);
    const h = new T.Mesh(new T.SphereGeometry(.13, 12, 8), M("#f1c39c")); h.position.y = -.7; q.add(h);
    q.rotation.z = .12 * s; rig.add(q); return q;
  });
  rig.traverse(o => { if (o.isMesh) o.castShadow = true; });
  const head = emojiHead(p.avatar || "🙂", color); head.scale.set(1.55, 1.55, 1); head.position.y = 2.4; rig.add(head);
  const ring = new T.Mesh(new T.RingGeometry(.7, .88, 32), new T.MeshBasicMaterial({ color: "#3dff8f", transparent: true, opacity: .8, toneMapped: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = .05; ring.visible = false; g.add(ring);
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

// ---------- verden ----------
function buildWorld(sc, r, low) {
  const loader = new T.TextureLoader();
  const W = { tick: [], palms: [], disco: 0 };   // ting der animeres hver frame: fn(t, dt)

  // himmel: farveforløb, stjerner og måne
  const sky = new T.Mesh(new T.SphereGeometry(160, 32, 16), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new T.Color("#04051a") }, mid: { value: new T.Color("#16104a") }, hor: { value: new T.Color("#5a2a7a") } },
    vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
    fragmentShader: "uniform vec3 top; uniform vec3 mid; uniform vec3 hor; varying vec3 vP; void main(){ float h = max(vP.y, 0.0); vec3 c = mix(hor, mid, smoothstep(0.0, 0.18, h)); c = mix(c, top, smoothstep(0.18, 0.75, h)); gl_FragColor = vec4(c, 1.0); }"
  }));
  sc.add(sky);
  const starGeo = new T.BufferGeometry(), sp = [], ss = [];
  for (let i = 0; i < 1400; i++) {
    const u = Math.random() * Math.PI * 2, v = Math.asin(Math.random() * .95 + .04), R = 150;
    sp.push(Math.cos(u) * Math.cos(v) * R, Math.sin(v) * R, Math.sin(u) * Math.cos(v) * R); ss.push(Math.random());
  }
  starGeo.setAttribute("position", new T.Float32BufferAttribute(sp, 3));
  starGeo.setAttribute("tw", new T.Float32BufferAttribute(ss, 1));
  const starMat = new T.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, uniforms: { t: { value: 0 } },
    vertexShader: "attribute float tw; uniform float t; varying float vA; void main(){ vA = .45 + .55 * sin(t * (1.0 + tw * 2.0) + tw * 40.0); gl_PointSize = 1.4 + tw * 2.2; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
    fragmentShader: "varying float vA; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(vec3(1.0, .97, .92), vA * (1.0 - d * 2.0)); }"
  });
  sc.add(new T.Points(starGeo, starMat));
  W.tick.push(t => starMat.uniforms.t.value = t);
  const moon = new T.Sprite(new T.SpriteMaterial({ map: glowTexture("rgba(255,250,235,1)"), fog: false, depthWrite: false }));
  moon.position.set(-55, 48, -95); moon.scale.set(34, 34, 1); sc.add(moon);
  const moonDisc = new T.Mesh(new T.CircleGeometry(4.2, 48), new T.MeshBasicMaterial({ color: "#fff6dc", fog: false, toneMapped: false }));
  moonDisc.position.copy(moon.position); moonDisc.lookAt(0, 0, 0); sc.add(moonDisc);

  // lys
  sc.add(new T.HemisphereLight("#8f9cff", "#2a1640", .9));
  const moonLight = new T.DirectionalLight("#c4ceff", 1.6);
  moonLight.position.set(-14, 22, -10);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(low ? 1024 : 2048, low ? 1024 : 2048);
  Object.assign(moonLight.shadow.camera, { left: -19, right: 19, top: 19, bottom: -19, near: 1, far: 60 });
  moonLight.shadow.bias = -.0006; moonLight.shadow.normalBias = .03;
  sc.add(moonLight);
  const party = ["#ff3d8b", "#ffc400", "#16c79a", "#2b8cff"].map(c => { const l = new T.PointLight(c, 30, 14, 1.6); sc.add(l); return l; });
  W.tick.push(t => party.forEach((l, i) => l.intensity = 30 * W.disco));
  W.tick.push(t => party.forEach((l, i) => l.position.set(Math.cos(t * .8 + i * 1.57) * 3.4, 2.6 + Math.sin(t * 2 + i) * .4, Math.sin(t * .8 + i * 1.57) * 3.4)));

  // hav
  const waterNormals = loader.load("assets/tex/waternormals.jpg", t => { t.wrapS = t.wrapT = T.RepeatWrapping; });
  waterNormals.wrapS = waterNormals.wrapT = T.RepeatWrapping;
  let water;
  if (!low && ADD.Water) {
    water = new ADD.Water(new T.CircleGeometry(150, 64), {
      textureWidth: 512, textureHeight: 512, waterNormals,
      sunDirection: new T.Vector3(-.5, .6, -.8).normalize(), sunColor: 0xcfd8ff,
      waterColor: 0x0b1550, distortionScale: 2.2, fog: true
    });
    W.tick.push((t, dt) => water.material.uniforms.time.value += dt * .6);
  } else {
    const nm = waterNormals.clone(); nm.repeat.set(30, 30);
    water = new T.Mesh(new T.CircleGeometry(150, 64), new T.MeshStandardMaterial({ color: "#13206e", roughness: .15, metalness: .4, normalMap: nm, normalScale: new T.Vector2(.6, .6) }));
    W.tick.push(t => { nm.offset.set(t * .01, t * .006); });
  }
  water.rotation.x = -Math.PI / 2; water.position.y = -.55; sc.add(water);

  // ø: sandstrand + græs
  const sandSide = new T.MeshStandardMaterial({ map: loadTex(loader, "sand_diff.jpg", [26, 1]), normalMap: loadTex(loader, "sand_nor.jpg", [26, 1], false), roughness: 1 });
  const sandTop = new T.MeshStandardMaterial({ map: loadTex(loader, "sand_diff.jpg", [9, 9]), normalMap: loadTex(loader, "sand_nor.jpg", [9, 9], false), roughness: 1 });
  const sand = new T.Mesh(new T.CylinderGeometry(16.2, 18.5, 1.4, 72), [sandSide, sandTop, sandTop]);
  sand.position.y = -.72; sand.receiveShadow = true; sc.add(sand);
  const grass = new T.Mesh(new T.CircleGeometry(14.3, 72), new T.MeshStandardMaterial({
    map: loadTex(loader, "grass_diff.jpg", [7, 7]), normalMap: loadTex(loader, "grass_nor.jpg", [7, 7], false), roughness: .95, color: "#b8ffcf"
  }));
  grass.rotation.x = -Math.PI / 2; grass.position.y = .005; grass.receiveShadow = true; sc.add(grass);

  // sten langs kysten
  const rockMat = new T.MeshStandardMaterial({ map: loadTex(loader, "rock_diff.jpg", [1, 1]), roughness: .9 });
  for (let i = 0; i < 34; i++) {
    const a = i / 34 * Math.PI * 2 + rand(-.05, .05), rr = rand(16.4, 17.6);
    const rock = new T.Mesh(new T.DodecahedronGeometry(rand(.35, .9), 0), rockMat);
    rock.position.set(Math.cos(a) * rr, rand(-.5, -.15), Math.sin(a) * rr);
    rock.rotation.set(rand(0, 3), rand(0, 3), rand(0, 3)); rock.scale.y = rand(.5, .9);
    rock.castShadow = rock.receiveShadow = true; sc.add(rock);
  }

  // træscene og dansegulv
  const deck = new T.Mesh(new T.CylinderGeometry(5.3, 5.5, .28, 56), [
    new T.MeshStandardMaterial({ map: loadTex(loader, "deck_diff.jpg", [10, 1]), roughness: .7 }),
    new T.MeshStandardMaterial({ map: loadTex(loader, "deck_diff.jpg", [3, 3]), normalMap: loadTex(loader, "deck_nor.jpg", [3, 3], false), roughness: .7 }),
    new T.MeshStandardMaterial({ color: "#3b2a1a" })]);
  deck.position.y = .14; deck.receiveShadow = true; deck.castShadow = true; sc.add(deck);
  const tc = ["#ff3d8b", "#ffc400", "#16c79a", "#ff6a2b", "#2b8cff", "#b8359b"], tg = new T.BoxGeometry(.9, .08, .9), tiles = [];
  for (let i = -4; i < 4; i++) for (let j = -4; j < 4; j++) {
    const x = i + .5, z = j + .5; if (Math.hypot(x, z) > 4.4) continue;
    const cc = tc[(i * 3 + j * 5 + 40) % 6];
    const m = new T.Mesh(tg, new T.MeshStandardMaterial({ color: "#111", emissive: cc, emissiveIntensity: 1, roughness: .15, metalness: .3 }));
    m.position.set(x, .32, z); m.receiveShadow = true; m.userData.k = Math.hypot(x, z) * 1.3 + Math.atan2(z, x); sc.add(m); tiles.push(m);
  }
  W.tick.push(t => tiles.forEach(m => m.material.emissiveIntensity = .05 + W.disco * 1.7 * Math.max(0, Math.sin(t * 4 - m.userData.k * 1.6))));

  // højttalere
  [-1, 1].forEach(s => {
    const sp = new T.Mesh(new T.BoxGeometry(1.1, 1.9, 1), new T.MeshStandardMaterial({ color: "#14122e", roughness: .5 }));
    sp.position.set(5.9 * s, .95, -2.8); sp.lookAt(0, .95, 0); sp.castShadow = true; sc.add(sp);
    [.45, -.35].forEach((y, k) => {
      const cone = new T.Mesh(new T.CircleGeometry(k ? .36 : .22, 24), new T.MeshStandardMaterial({ color: "#222", emissive: "#ff3d8b", emissiveIntensity: 1.2 }));
      cone.position.set(0, y, .51); sp.add(cone);
      W.tick.push(t => { const b = 1 + W.disco * Math.pow(Math.max(0, Math.cos(t * BEAT)), 6) * .12; cone.scale.set(b, b, 1); cone.material.emissiveIntensity = .15 + W.disco * 1.1; });
    });
  });

  // diskokugle med spejle og lysstråler
  const pmrem = new T.PMREMGenerator(r);
  const env = pmrem.fromScene(new ADD.RoomEnvironment(), .04).texture;
  const ball = new T.Mesh(new T.IcosahedronGeometry(1.1, 3), new T.MeshStandardMaterial({ color: "#ffffff", metalness: 1, roughness: .12, flatShading: true, envMap: env, envMapIntensity: 2.5 }));
  ball.position.y = 10.5; sc.add(ball);
  const rope = new T.Mesh(new T.CylinderGeometry(.03, .03, 14, 6), new T.MeshBasicMaterial({ color: "#888" }));
  rope.position.y = 18.5; sc.add(rope);
  const beams = new T.Group(); beams.position.copy(ball.position); sc.add(beams);
  ["#ff3d8b", "#16c79a", "#ffc400", "#2b8cff", "#ff6a2b", "#b8359b"].forEach((c, i) => {
    const geo = new T.ConeGeometry(.9, 11, 24, 1, true); geo.translate(0, -5.5, 0);
    const beam = new T.Mesh(geo, new T.MeshBasicMaterial({ color: c, transparent: true, opacity: .04, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, toneMapped: false }));
    beam.rotation.z = .5 + (i % 2) * .15; beam.rotation.y = i / 6 * Math.PI * 2;
    const holder = new T.Group(); holder.rotation.y = i / 6 * Math.PI * 2; holder.add(beam); beams.add(holder);
  });
  W.tick.push((t, dt) => { ball.rotation.y += dt * (.08 + .5 * W.disco); beams.rotation.y = ball.rotation.y; beams.visible = W.disco > .01; beams.children.forEach(h => h.children[0].material.opacity = .045 * W.disco); });
  W.ball = ball; W.rope = rope; W.beams = beams;

  // palmer med lyskæder
  const bark = new T.MeshStandardMaterial({ map: loadTex(loader, "bark_diff.jpg", [1, 4]), roughness: .9 });
  const leafMat = new T.MeshStandardMaterial({ color: "#2fae6c", roughness: .7, side: T.DoubleSide });
  const leafMat2 = new T.MeshStandardMaterial({ color: "#1f8f57", roughness: .7, side: T.DoubleSide });
  const nut = new T.MeshStandardMaterial({ color: "#5a3b1e", roughness: .8 });
  function leafGeo() {
    const g = new T.PlaneGeometry(1, 3.4, 4, 10), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i) + 1.7, f = y / 3.4;           // 0 ved stammen, 1 i spidsen
      p.setX(i, p.getX(i) * Math.sin(Math.PI * Math.min(1, f * 1.1 + .05)) * .9);
      p.setZ(i, -f * f * 1.6 + Math.abs(p.getX(i)) * .25);
      p.setY(i, y);
    }
    g.computeVertexNormals(); return g;
  }
  const lg = leafGeo();
  const tops = [];
  for (let i = 0; i < 9; i++) {
    const a = (i + .5) / 9 * Math.PI * 2 + .2, R = rand(12.8, 13.8), x = Math.cos(a) * R, z = Math.sin(a) * R;
    const h = rand(4.2, 5.4), lean = rand(.6, 1.3), dir = a + Math.PI + rand(-.6, .6);
    const dx = Math.cos(dir) * lean, dz = Math.sin(dir) * lean;
    const curve = new T.CatmullRomCurve3([new T.Vector3(x, 0, z), new T.Vector3(x + dx * .2, h * .35, z + dz * .2), new T.Vector3(x + dx * .6, h * .7, z + dz * .6), new T.Vector3(x + dx, h, z + dz)]);
    const palm = new T.Group(); sc.add(palm);
    const trunk = new T.Mesh(new T.TubeGeometry(curve, 16, .2, 8, false), bark); trunk.castShadow = true; palm.add(trunk);
    const top = new T.Vector3(x + dx, h, z + dz); tops.push(top);
    const crown = new T.Group(); crown.position.copy(top); palm.add(crown);
    palm.userData.top = top; W.palms.push(palm);
    for (let k = 0; k < 8; k++) {
      const leaf = new T.Mesh(lg, k % 2 ? leafMat : leafMat2);
      leaf.rotation.order = "YXZ"; leaf.rotation.y = k / 8 * Math.PI * 2 + rand(-.2, .2); leaf.rotation.x = -rand(1.0, 1.35);
      leaf.castShadow = true; crown.add(leaf);
    }
    for (let k = 0; k < 3; k++) { const c = new T.Mesh(new T.SphereGeometry(.17, 10, 8), nut); c.position.set(Math.cos(k * 2.1) * .22, -.2, Math.sin(k * 2.1) * .22); crown.add(c); }
    const ph = rand(0, 6);
    W.tick.push(t => { crown.rotation.z = Math.sin(t * .9 + ph) * .04; crown.rotation.x = Math.cos(t * .7 + ph) * .03; });
  }
  // lyskæder mellem palmerne (hængende buer med pærer)
  const bulbs = [], bulbColors = ["#ffd27a", "#ff7ab8", "#7ae0ff", "#9dff8a"];
  const wire = [];
  for (let i = 0; i < tops.length; i++) {
    const A = tops[i].clone().setY(tops[i].y - .5), B = tops[(i + 1) % tops.length].clone().setY(tops[(i + 1) % tops.length].y - .5);
    const n = 16;
    for (let k = 0; k <= n; k++) {
      const f = k / n, p = A.clone().lerp(B, f); p.y -= Math.sin(Math.PI * f) * 1.1;
      wire.push(p);
      if (k > 0 && k < n && k % 2 === 0) bulbs.push(p);
    }
  }
  sc.add(new T.Line(new T.BufferGeometry().setFromPoints(wire), new T.LineBasicMaterial({ color: "#2a2340" })));
  const bulbMesh = new T.InstancedMesh(new T.SphereGeometry(.09, 8, 6), new T.MeshBasicMaterial({ toneMapped: false }), bulbs.length);
  const m4 = new T.Matrix4(), col = new T.Color();
  bulbs.forEach((p, i) => { m4.makeTranslation(p.x, p.y, p.z); bulbMesh.setMatrixAt(i, m4); bulbMesh.setColorAt(i, col.set(bulbColors[i % 4]).multiplyScalar(2.2)); });
  sc.add(bulbMesh);

  // ildfluer
  const ffN = low ? 40 : 90, ffPos = new Float32Array(ffN * 3), ffSeed = [];
  for (let i = 0; i < ffN; i++) { const a = rand(0, 6.28), rr = rand(6, 14); ffSeed.push({ a, rr, y: rand(.5, 3.5), s: rand(.2, .6), p: rand(0, 6) }); }
  const ffGeo = new T.BufferGeometry(); ffGeo.setAttribute("position", new T.BufferAttribute(ffPos, 3));
  const ff = new T.Points(ffGeo, new T.PointsMaterial({ size: .35, map: glowTexture("rgba(255,240,140,1)"), transparent: true, depthWrite: false, blending: T.AdditiveBlending, color: new T.Color(2, 1.8, .9), toneMapped: false }));
  sc.add(ff);
  W.tick.push(t => {
    ffSeed.forEach((s, i) => {
      const a = s.a + t * .05 * s.s;
      ffPos[i * 3] = Math.cos(a) * s.rr + Math.sin(t * s.s + s.p) * .5;
      ffPos[i * 3 + 1] = s.y + Math.sin(t * s.s * 2 + s.p) * .4;
      ffPos[i * 3 + 2] = Math.sin(a) * s.rr + Math.cos(t * s.s + s.p) * .5;
    });
    ffGeo.attributes.position.needsUpdate = true;
  });

  return W;
}

// portal med hvirvlende skærm
function makePortal(game, col, rockMat) {
  const g = new T.Group();
  const c = new T.Color(col);
  const ring = new T.Mesh(new T.TorusGeometry(1.5, .2, 16, 64), new T.MeshStandardMaterial({ color: "#111", emissive: c, emissiveIntensity: 2.2, roughness: .3 }));
  ring.position.y = 1.85; g.add(ring);
  const swirl = new T.Mesh(new T.CircleGeometry(1.32, 48), new T.ShaderMaterial({
    transparent: true, side: T.DoubleSide, depthWrite: false, toneMapped: false,
    uniforms: { t: { value: 0 }, c: { value: c.clone().multiplyScalar(1.2) }, hot: { value: 0 } },
    vertexShader: "varying vec2 vU; void main(){ vU = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
    fragmentShader: `uniform float t; uniform vec3 c; uniform float hot; varying vec2 vU;
      void main(){ float r = length(vU); float a = atan(vU.y, vU.x);
        float s = sin(a * 4.0 + r * 9.0 - t * 3.0) * .5 + .5;
        float s2 = sin(a * -3.0 + r * 14.0 + t * 2.0) * .5 + .5;
        vec3 col = mix(c * .25, c * (1.4 + hot), s * .7 + s2 * .3) + vec3(1.0) * pow(1.0 - r, 3.0) * (.6 + hot);
        float alpha = smoothstep(1.0, .85, r) * (.75 + hot * .2);
        gl_FragColor = vec4(col, alpha); }`
  }));
  swirl.position.y = 1.85; g.add(swirl);
  const icon = label(game.icon || "🎲", "rgba(0,0,0,0)", "#fff"); icon.scale.set(3.2, .8, 1); icon.position.set(0, 1.85, .06); g.add(icon);
  // stensokkel og to søjler
  const base = new T.Mesh(new T.CylinderGeometry(1.9, 2.15, .3, 10), rockMat); base.position.y = .15; base.castShadow = base.receiveShadow = true; g.add(base);
  const glow = new T.Mesh(new T.RingGeometry(2.0, 2.35, 48), new T.MeshBasicMaterial({ color: c.clone().multiplyScalar(1.5), transparent: true, opacity: .8, toneMapped: false }));
  glow.rotation.x = -Math.PI / 2; glow.position.y = .32; g.add(glow);
  const lab = label(game.name, col, "#15133a"); lab.scale.set(3.4, .85, 1); lab.position.y = 3.95; g.add(lab);
  return { g, swirl, glow, ring };
}

// opts: { net, me: () => {name,avatar,color}, games, isHost: () => bool, hostName: () => string, onStart(gameId) }
export function createRoom3D(opts) {
  const S = { el: null, on: false, vis: true, keys: {}, pos: null, rot: 0, target: null, dance: false, lastSend: 0, lastSig: "", near: -1, nearSig: "", others: {}, dead: false };
  const music = createMusic();
  let r, sc, cam, look, v1, v2, ray, plane, portals, mark, meG, ui, card, ro, composer, bloom, W;
  const low = matchMedia("(max-width: 700px)").matches || (navigator.hardwareConcurrency || 8) <= 4;

  function build() {
    r = new T.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    r.setPixelRatio(Math.min(low ? 1.25 : 1.75, devicePixelRatio || 1));
    r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.15;
    r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
    sc = new T.Scene(); sc.fog = new T.FogExp2("#1b1450", .012);
    cam = new T.PerspectiveCamera(50, 1, .1, 400); cam.position.set(0, 10, 15);
    W = buildWorld(sc, r, low);

    const rockMat = new T.MeshStandardMaterial({ map: loadTex(new T.TextureLoader(), "rock_diff.jpg", [1, 1]), roughness: .9, color: "#9a95b8" });
    const G = opts.games;
    portals = G.map((game, i) => {
      const col = PORTAL_COLORS[i % PORTAL_COLORS.length];
      const a = i / G.length * Math.PI * 2 - Math.PI / 2, x = Math.cos(a) * 10.6, z = Math.sin(a) * 10.6;
      const p = makePortal(game, col, rockMat);
      p.g.position.set(x, 0, z); p.g.lookAt(0, 0, 0); sc.add(p.g);
      return { game, col, x, z, ...p };
    });
    mark = new T.Mesh(new T.RingGeometry(.3, .45, 24), new T.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: .8 }));
    mark.rotation.x = -Math.PI / 2; mark.position.y = .4; mark.visible = false; sc.add(mark);
    look = new T.Vector3(0, 1, 0); v1 = new T.Vector3(); v2 = new T.Vector3(); ray = new T.Raycaster(); plane = new T.Plane(new T.Vector3(0, 1, 0), -.06);

    // glød (bloom)
    try {
      composer = new ADD.EffectComposer(r);
      composer.addPass(new ADD.RenderPass(sc, cam));
      bloom = new ADD.UnrealBloomPass(new T.Vector2(256, 256), low ? .7 : .9, .55, .78);
      composer.addPass(bloom);
      composer.addPass(new ADD.OutputPass());
    } catch (e) { console.warn("Bloom slået fra", e); composer = null; }

    ui = document.createElement("div"); ui.className = "hubui";
    ui.innerHTML = `<div class="hhint">Klik på øen og gå med WASD eller piletasterne. På mobilen: tryk hvor du vil hen. Gå ind i en portal for at starte et spil.</div>
      <button class="hdance" type="button">💃 Dans (mellemrum)</button><div class="hcard" hidden></div>`;
    card = ui.querySelector(".hcard");
    ui.querySelector(".hdance").onclick = () => { music.unlock(); S.dance = !S.dance; S.target = null; };
    const cv = r.domElement; cv.tabIndex = 0;
    cv.setAttribute("aria-label", "3D-festø. Gå med WASD eller piletasterne, dans med mellemrum, start spillet ved en portal med E.");
    let pd = null;
    cv.addEventListener("pointerdown", e => { music.unlock(); pd = { x: e.clientX, y: e.clientY }; cv.focus({ preventScroll: true }); });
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
      music.unlock();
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
      ${names.length ? `<span><b>${names.map(esc).join(" og ")} står her også.</b></span>` : ""}</div>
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
      const rr = Math.hypot(p.x, p.z); if (rr > 14) { p.x *= 14 / rr; p.z *= 14 / rr; S.target = null; }
      S.rot = lerpA(S.rot, Math.atan2(dx, dz), Math.min(1, dt * 12));
    }
    // står man på dansegulvet, står man lidt højere
    const floorY = y => Math.hypot(p.x, p.z) < 5.4 ? .28 : 0;
    meG.position.set(p.x, floorY() + .01, p.z); meG.rotation.y = S.rot;
    animate(meG, t, mv, S.dance, opts.net.levels[opts.net.id]);
    mark.visible = !!S.target; if (S.target) { mark.position.x = S.target.x; mark.position.z = S.target.z; mark.material.opacity = .5 + Math.sin(t * 8) * .3; }

    const roster = opts.peers().filter(x => x.pid !== opts.net.id);
    const alive = new Set(roster.map(x => x.pid));
    for (const [pid, o] of Object.entries(S.others)) if (!alive.has(pid)) { if (o.g) sc.remove(o.g); delete S.others[pid]; }
    for (const { pid, info, slow, at } of roster) {
      const o = S.others[pid] ||= at ? { cx: at.x, cz: at.z, cr: at.r } : { x: 0, z: -2, cx: 0, cz: -2, cr: 0, r: 0 };
      if (at) { o.x = at.x; o.z = at.z; o.r = at.r; o.d = at.d; }
      const sig = `${info?.name}|${info?.avatar}|${info?.color}`;
      if (!o.g || o.g.userData.sig !== sig) { if (o.g) sc.remove(o.g); o.g = makeFigure(info || {}); o.n = info?.name || "?"; sc.add(o.g); }
      const f = Math.min(1, dt * (slow ? 2 : 10)), ox = o.cx, oz = o.cz;
      o.cx += (o.x - o.cx) * f; o.cz += (o.z - o.cz) * f; o.cr = lerpA(o.cr, o.r || 0, f);
      o.g.position.set(o.cx, (Math.hypot(o.cx, o.cz) < 5.4 ? .28 : 0) + .01, o.cz); o.g.rotation.y = o.cr;
      animate(o.g, t + pid.length, Math.hypot(o.cx - ox, o.cz - oz) > dt * .6, o.d, opts.net.levels[pid]);
    }

    const nowMs = Date.now();
    const sig = `${p.x.toFixed(2)},${p.z.toFixed(2)},${S.rot.toFixed(2)},${S.dance ? 1 : 0}`;
    if ((sig !== S.lastSig && nowMs - S.lastSend > 100) || nowMs - S.lastSend > 2000) {
      S.lastSig = sig; S.lastSend = nowMs;
      opts.net.send({ t: "pos", x: +p.x.toFixed(2), z: +p.z.toFixed(2), r: +S.rot.toFixed(2), d: S.dance ? 1 : 0 });
    }

    opts.onPos({ x: +p.x.toFixed(1), z: +p.z.toFixed(1), r: +S.rot.toFixed(1), d: S.dance ? 1 : 0 });

    let ni = -1, nd = 2.4;
    portals.forEach((q, i) => { const d = Math.hypot(q.x - p.x, q.z - p.z); if (d < nd) { nd = d; ni = i; } });
    portals.forEach((q, i) => {
      q.swirl.material.uniforms.t.value = t + i;
      q.swirl.material.uniforms.hot.value += ((ni === i ? 1 : 0) - q.swirl.material.uniforms.hot.value) * Math.min(1, dt * 6);
      q.glow.material.opacity = .5 + Math.sin(t * 4 + i) * .3;
      q.ring.rotation.z = Math.sin(t * .8 + i) * .08;
    });
    const names = ni < 0 ? [] : Object.values(S.others).filter(o => o.g && Math.hypot(portals[ni].x - o.cx, portals[ni].z - o.cz) < 2.6).map(o => o.n);
    const nsig = ni + "|" + names.join(",") + "|" + opts.isHost();
    if (nsig !== S.nearSig) { S.nearSig = nsig; S.near = ni; showCard(ni, names); }

    // diskolys og musik kun når nogen danser
    const dancing = S.dance || Object.values(S.others).some(o => o.g && o.d);
    W.disco += ((dancing ? 1 : 0) - W.disco) * Math.min(1, dt * (dancing ? 2.5 : 1.2));
    music.level(S.vis ? W.disco : 0);
    if (!S.vis) return;
    W.tick.forEach(fn => fn(t, dt));
    const far = S.aspect < 1 ? 1.5 : 1;
    v1.set(p.x * .9, 8.5 * far, p.z + 12.5 * far); cam.position.lerp(v1, Math.min(1, dt * 4));
    v2.set(p.x, 1.2, p.z); look.lerp(v2, Math.min(1, dt * 6)); cam.lookAt(look);
    const nearBall = cam.position.distanceTo(W.ball.position) > 5;
    W.ball.visible = W.rope.visible = nearBall;
    // palmer mellem kameraet og figuren skjules, så de ikke dækker udsynet
    W.palms.forEach(pm => { const q = pm.userData.top; pm.visible = !(q.z > p.z + 2 && Math.hypot(q.x - cam.position.x, q.z - cam.position.z) < 9); });
    if (composer) composer.render(); else r.render(sc, cam);
  }

  function resize() {
    if (!S.el || !r) return;
    const w = S.el.clientWidth || 600, h = S.el.clientHeight || 400;
    r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); S.aspect = w / h;
    if (composer) { composer.setPixelRatio(r.getPixelRatio()); composer.setSize(w, h); }
  }

  return {
    async mount(el) {
      S.el = el;
      if (!r) {
        el.innerHTML = `<div class="hmsg">Bygger festøen…</div>`;
        try { await loadThree(); } catch (e) { console.error(e); el.innerHTML = `<div class="hmsg">3D kunne ikke hentes. Spillene virker stadig nedenfor.</div>`; return; }
        if (S.dead || !el.isConnected) return;
        try { build(); } catch (e) { console.error(e); el.innerHTML = `<div class="hmsg">Denne enhed kan ikke vise 3D. Spillene virker stadig nedenfor.</div>`; return; }
      }
      el.innerHTML = ""; el.appendChild(r.domElement); el.appendChild(ui);
      ro?.disconnect(); ro = new ResizeObserver(resize); ro.observe(el); resize();
      S.nearSig = "x";
      if (!S.on) { S.on = true; S.t = 0; requestAnimationFrame(loop); }
    },
    destroy() { S.dead = true; music.stop(); ro?.disconnect(); try { composer?.dispose?.(); r?.dispose(); } catch {} r?.domElement.remove(); ui?.remove(); }
  };
}
