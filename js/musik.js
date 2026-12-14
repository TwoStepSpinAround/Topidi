// Lille housebeat (124 BPM) lavet direkte med Web Audio. Ingen lydfiler, ingen ophavsret.
// createMusic() → { unlock(), level(0..1), stop() }
// level() styrer lydstyrken. Ved 0 stopper beatet helt, så det ikke bruger strøm.
const BPM = 124, STEP = 60 / BPM / 4;              // 16.-dele
const VOL = 0.14;                                  // "lidt musik"
// Am – F – C – G (rodtone i Hz til bassen, akkord som halvtoner over A3)
const BARS = [
  { bass: 55.00, chord: [0, 3, 7] },               // Am
  { bass: 43.65, chord: [-4, 0, 3] },              // F
  { bass: 65.41, chord: [3, 7, 10] },              // C
  { bass: 49.00, chord: [-2, 2, 5] }               // G
];
const A3 = 220;

export function createMusic() {
  let ctx = null, master = null, noise = null, timer = null, next = 0, step = 0, lvl = 0, quietSince = 0;

  function init() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
    master.connect(comp); comp.connect(ctx.destination);
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }

  function env(g, t, peak, dur, attack = .003) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  }
  function kick(t) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + .12);
    env(g, t, 1, .32); o.connect(g); g.connect(master); o.start(t); o.stop(t + .35);
  }
  function hiss(t, freq, type, peak, dur) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noise; f.type = type; f.frequency.value = freq;
    env(g, t, peak, dur, .001); s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + dur + .02);
  }
  function bass(t, hz) {
    const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    o.type = "sawtooth"; o.frequency.value = hz * 2;
    f.type = "lowpass"; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(180, t + .18); f.Q.value = 6;
    env(g, t, .35, .22, .005); o.connect(f); f.connect(g); g.connect(master); o.start(t); o.stop(t + .25);
  }
  function stab(t, chord) {
    const f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = "lowpass"; f.frequency.value = 2200; f.Q.value = 2;
    env(g, t, .09, .28, .006); f.connect(g); g.connect(master);
    chord.forEach(n => [-6, 6].forEach(det => {
      const o = ctx.createOscillator(); o.type = "sawtooth";
      o.frequency.value = A3 * Math.pow(2, n / 12); o.detune.value = det;
      o.connect(f); o.start(t); o.stop(t + .3);
    }));
  }

  function play(s, t) {
    const i = s % 16, bar = BARS[Math.floor(s / 16) % BARS.length];
    if (i % 4 === 0) kick(t);
    if (i === 4 || i === 12) hiss(t, 1500, "bandpass", .45, .16);          // clap
    if (i % 4 === 2) hiss(t, 7500, "highpass", .22, .09);                  // åben hihat på offbeat
    else hiss(t, 9000, "highpass", .06, .03);                              // lukket hihat
    if (i % 4 === 2) bass(t, bar.bass);
    if (i === 3 || i === 10) stab(t, bar.chord);
  }

  function schedule() {
    if (!ctx) return;
    while (next < ctx.currentTime + .12) { play(step, next); step++; next += STEP; }
  }

  function startBeat() {
    if (timer || !ctx || ctx.state !== "running") return;
    next = ctx.currentTime + .05; step = 0;
    timer = setInterval(schedule, 25);
  }
  function stopBeat() { clearInterval(timer); timer = null; }

  const anyGesture = () => api.unlock();
  ["pointerdown", "keydown"].forEach(e => window.addEventListener(e, anyGesture, { once: true, capture: true }));

  const api = {
    // skal kaldes fra et klik eller tastetryk, ellers må browseren ikke spille lyd
    unlock() {
      init();
      if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
    },
    level(v) {
      if (!ctx) return;
      v = Math.max(0, Math.min(1, v));
      if (Math.abs(v - lvl) > .01) { lvl = v; master.gain.setTargetAtTime(VOL * v, ctx.currentTime, .15); }
      if (v > .02) { quietSince = 0; startBeat(); }
      else if (timer) {
        quietSince ||= performance.now();
        if (performance.now() - quietSince > 1500) stopBeat();
      }
    },
    stop() {
      stopBeat();
      ["pointerdown", "keydown"].forEach(e => window.removeEventListener(e, anyGesture, { capture: true }));
      try { ctx?.close(); } catch {} ctx = null;
    }
  };
  return api;
}
