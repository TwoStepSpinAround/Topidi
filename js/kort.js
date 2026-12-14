// Verdenskort man kan zoome i og sætte nåle på (d3 + topojson + data/world.json).
let geoP = null;
const loadJS = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
function loadGeo() {
  geoP ??= Promise.all([
    window.d3 ? 0 : loadJS("https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"),
    window.topojson ? 0 : loadJS("https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js"),
    fetch("data/world.json").then(r => r.json())
  ]).then(([, , w]) => topojson.feature(w, w.objects.countries).features.filter(f => f.id !== "010"))
    .catch(e => { geoP = null; throw e; });
  return geoP;
}
export function hav(a, b, c, d) {
  const r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(x)));
}
export const km = d => d < 10 ? d.toFixed(1) + " km" : Math.round(d).toLocaleString("da-DK") + " km";

export async function makeMap(el, o = {}) {
  el.innerHTML = `<div class="map-msg">Henter verden…</div>`;
  let feats;
  try { feats = await loadGeo(); } catch (e) { el.innerHTML = `<div class="map-msg">Kortet kunne ikke hentes. Prøv igen om lidt.</div>`; return null; }
  if (!el.isConnected) return null;
  el.innerHTML = "";
  const W = el.clientWidth || 640, H = el.clientHeight || 420;
  const svg = d3.select(el).append("svg").attr("viewBox", `0 0 ${W} ${H}`);
  const proj = d3.geoMercator().fitSize([W, H], { type: "FeatureCollection", features: feats });
  const path = d3.geoPath(proj);
  const g = svg.append("g");
  g.selectAll("path").data(feats).join("path").attr("class", "land").attr("d", path);
  const top = svg.append("g");
  let t = d3.zoomIdentity, pins = [], lines = [];
  const zoom = d3.zoom().scaleExtent([1, 600]).on("zoom", e => { t = e.transform; g.attr("transform", t); draw(); });
  svg.call(zoom);
  const xy = p => t.apply(proj([p.lng, p.lat]));
  function draw() {
    top.selectAll("*").remove();
    lines.forEach(([a, b]) => { const A = xy(a), B = xy(b); top.append("line").attr("x1", A[0]).attr("y1", A[1]).attr("x2", B[0]).attr("y2", B[1]).attr("stroke", "#15133a").attr("stroke-width", 2).attr("stroke-dasharray", "5 4"); });
    pins.forEach(p => {
      const [x, y] = xy(p);
      if (p.star) top.append("path").attr("d", d3.symbol(d3.symbolStar, 420)()).attr("transform", `translate(${x},${y})`).attr("fill", "#ff3d8b").attr("stroke", "#fff").attr("stroke-width", 2);
      else top.append("circle").attr("cx", x).attr("cy", y).attr("r", 9).attr("fill", p.c || "#ff3d8b").attr("stroke", "#15133a").attr("stroke-width", 2.5);
      if (p.label) top.append("text").attr("x", x + 12).attr("y", y + 5).text(p.label).attr("font-size", 13).attr("font-weight", 800).attr("fill", "#15133a").attr("stroke", "#fff").attr("stroke-width", 3).attr("paint-order", "stroke");
    });
  }
  svg.on("click", e => {
    if (!o.onPick) return;
    const [x, y] = t.invert(d3.pointer(e, svg.node()));
    const ll = proj.invert([x, y]);
    if (!ll || !isFinite(ll[1])) return;
    o.onPick({ lat: Math.max(-85, Math.min(85, ll[1])), lng: ((ll[0] + 540) % 360) - 180 });
  });
  const zb = document.createElement("div");
  zb.className = "zbtn";
  zb.innerHTML = `<button type="button" aria-label="Zoom ind">+</button><button type="button" aria-label="Zoom ud">−</button>`;
  el.appendChild(zb);
  zb.children[0].onclick = e => { e.stopPropagation(); svg.transition().duration(250).call(zoom.scaleBy, 2); };
  zb.children[1].onclick = e => { e.stopPropagation(); svg.transition().duration(250).call(zoom.scaleBy, .5); };
  return {
    set(p, l = []) { pins = p; lines = l; draw(); },
    fit(pts) {
      if (!pts.length) return;
      const P = pts.map(p => proj([p.lng, p.lat])), xs = P.map(p => p[0]), ys = P.map(p => p[1]);
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const k = Math.min(80, Math.max(1, .7 / Math.max((x1 - x0) / W, (y1 - y0) / H, .002)));
      svg.transition().duration(900).call(zoom.transform, d3.zoomIdentity.translate(W / 2 - k * (x0 + x1) / 2, H / 2 - k * (y0 + y1) / 2).scale(k));
    }
  };
}
