/* Music and sound.
   - Music: the team's own recorded tracks (data/music.js holds their uploaded URLs), streamed one at a time
     with a short crossfade per place (title, Jiufen, Baihe, the Fort, the boss, the free-roam market).
     A place with no URL, or a file that fails to load, gets a small generative band made in code instead:
     bass, a soft pad, off-beat keys, a lead that plays a seeded motif (A A' B A) and light percussion.
     intensity(0..1) adds drive when a dog is on alert; duck(true) softens the music while paused.
   - Sound: short procedural effects (meow, forms, pick-ups, the bark, the seam warp...).
   The browser only allows sound after a click or a key: call unlock() from one (GameView does it on every press).
   Nothing touches window, Audio or AudioContext at import time, so server rendering is safe. */
import { FILES, PLAYS } from "@/game/data/music.js";

const PREF_KEY = "purrfect-heist-audio-v1";
// the recorded tracks' loudness next to the sound effects
const REC_VOL = 0.5;
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

// keys: scale steps from the root, chords as [root offset, "M" | "m"]
const MAJ = [0, 2, 4, 7, 9];
const MIN = [0, 3, 5, 7, 10];
const TRACKS = {
  title: { bpm: 72, root: 60, scale: MAJ, prog: [[0, "M"], [9, "m"], [5, "M"], [7, "M"]], lead: "pluck", pad: 0.6, keys: 0.5, kick: 0, snare: 0, hats: 0.25, swing: 0.12, density: 0.42, seed: 3 },
  jiufen: { bpm: 84, root: 57, scale: MIN, prog: [[0, "m"], [8, "M"], [3, "M"], [10, "M"]], lead: "zither", pad: 0.45, keys: 0.45, kick: 0.55, snare: 0.25, hats: 0.45, swing: 0.15, density: 0.55, seed: 7 },
  baihe: { bpm: 70, root: 65, scale: MAJ, prog: [[0, "M"], [9, "m"], [5, "M"], [7, "M"]], lead: "flute", pad: 0.6, keys: 0.35, kick: 0.3, snare: 0, hats: 0.22, swing: 0.1, density: 0.36, chimes: 1, seed: 11 },
  fort: { bpm: 92, root: 50, scale: MIN, prog: [[0, "m"], [8, "M"], [10, "M"], [7, "m"]], lead: "reed", pad: 0.45, keys: 0.35, kick: 0.75, snare: 0.45, hats: 0.55, swing: 0.08, density: 0.5, seed: 19 },
  boss: { bpm: 108, root: 52, scale: MIN, prog: [[0, "m"], [0, "m"], [8, "M"], [10, "M"]], lead: "reed", pad: 0.35, keys: 0.25, kick: 1, snare: 0.8, hats: 0.85, swing: 0, density: 0.6, bass8: true, seed: 23 },
  // Penghu under the sea: slow, airy, bubbly (no file: always played in code)
  penghu: { bpm: 64, root: 62, scale: MAJ, prog: [[0, "M"], [7, "M"], [9, "m"], [5, "M"]], lead: "flute", pad: 0.75, keys: 0.4, kick: 0.15, snare: 0, hats: 0.12, swing: 0.08, density: 0.3, chimes: 1, seed: 41 },
  market: { bpm: 96, root: 67, scale: MAJ, prog: [[0, "M"], [5, "M"], [7, "M"], [9, "m"]], lead: "pluck", pad: 0.4, keys: 0.5, kick: 0.6, snare: 0.4, hats: 0.6, swing: 0.18, density: 0.55, seed: 29 },
  chase: { bpm: 126, root: 57, scale: MIN, prog: [[0, "m"], [10, "M"], [8, "M"], [7, "m"]], lead: "reed", pad: 0.3, keys: 0.3, kick: 1, snare: 0.7, hats: 0.9, swing: 0, density: 0.62, bass8: true, seed: 31 },
  miniboss: { bpm: 100, root: 55, scale: MIN, prog: [[0, "m"], [8, "M"], [5, "m"], [7, "M"]], lead: "zither", pad: 0.4, keys: 0.35, kick: 0.85, snare: 0.55, hats: 0.6, swing: 0.06, density: 0.55, seed: 37 },
};

// rhythm cells for the lead (16 sixteenths per bar)
const RHYTHMS = [
  [0, 3, 6, 8, 12],
  [0, 4, 6, 10, 12, 14],
  [0, 2, 4, 8, 11],
  [0, 6, 8, 10, 12],
  [2, 4, 8, 12, 14],
  [0, 4, 8, 10],
];

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

let ctx = null;
let master = null;
let musicBus = null;
let sfxBus = null;
let leadBus = null;
let noise = null;
let timer = 0;
let muted = false;
let prefsRead = false;
let want = null;
let cur = null;
let step = 0;
let nextT = 0;
let duckOn = false;
let drive = 0;
let driveTo = 0;
let voices = 0;
const listeners = new Set();
// recorded music: one <audio> per file, kept so a file downloads once and resumes where it stopped;
// a file that fails falls back to code
const recEls = {};
const recFailed = {};
let recName = null;
let pageHidden = false;

function readPrefs() {
  if (prefsRead) return;
  prefsRead = true;
  try {
    muted = window.localStorage.getItem(PREF_KEY) === "muted";
  } catch {
    /* storage blocked: sound stays on */
  }
}

function build() {
  if (ctx) return true;
  const AC = typeof window !== "undefined" && (window.AudioContext || window.webkitAudioContext);
  if (!AC) return false;
  try {
    ctx = new AC();
  } catch {
    ctx = null;
    return false;
  }
  master = ctx.createGain();
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14;
  comp.ratio.value = 3;
  master.connect(comp);
  comp.connect(ctx.destination);
  musicBus = ctx.createGain();
  musicBus.gain.value = 0;
  musicBus.connect(master);
  sfxBus = ctx.createGain();
  sfxBus.gain.value = 0.8;
  sfxBus.connect(master);
  // the lead gets a soft dotted-eighth echo
  leadBus = ctx.createGain();
  leadBus.connect(musicBus);
  const dl = ctx.createDelay(1.5);
  const fb = ctx.createGain();
  const wet = ctx.createGain();
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 2400;
  fb.gain.value = 0.28;
  wet.gain.value = 0.22;
  leadBus.connect(dl);
  dl.connect(lp);
  lp.connect(fb);
  fb.connect(dl);
  lp.connect(wet);
  wet.connect(musicBus);
  leadBus.userData = { dl };
  const buf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  noise = buf;
  master.gain.value = muted ? 0 : 1;
  document.addEventListener("visibilitychange", () => {
    pageHidden = document.hidden;
    if (!ctx) return;
    if (document.hidden) ctx.suspend();
    else ctx.resume();
  });
  return true;
}

/* ---------------- instruments ---------------- */
function env(g, t, a, peak, dur, rel) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + a);
  g.gain.setTargetAtTime(0.0001, t + Math.max(a, dur), rel);
}

function osc(type, f, t, end, dest, detune) {
  const o = ctx.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  if (detune) o.detune.value = detune;
  o.connect(dest);
  o.start(t);
  o.stop(end);
  voices++;
  o.onended = () => {
    voices--;
  };
  return o;
}

function voice(kind, m, t, len, vel, dest) {
  if (voices > 60) return;
  const f = mtof(m);
  const g = ctx.createGain();
  g.connect(dest);
  const v = vel;
  if (kind === "pluck") {
    env(g, t, 0.005, 0.16 * v, 0.02, 0.18);
    osc("triangle", f, t, t + 1.2, g);
    const g2 = ctx.createGain();
    g2.gain.value = 0.25;
    g2.connect(g);
    osc("sine", f * 2, t, t + 0.6, g2);
  } else if (kind === "zither") {
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(3200, t);
    lp.frequency.exponentialRampToValueAtTime(900, t + 0.5);
    lp.connect(g);
    env(g, t, 0.004, 0.15 * v, 0.03, 0.25);
    const o = osc("triangle", f * 0.985, t, t + 1.4, lp);
    o.frequency.exponentialRampToValueAtTime(f, t + 0.06);
    const s = ctx.createGain();
    s.gain.value = 0.18;
    s.connect(lp);
    osc("sawtooth", f, t, t + 1.4, s);
  } else if (kind === "flute") {
    const d = Math.max(0.18, len);
    env(g, t, 0.07, 0.11 * v, d, 0.12);
    const o = osc("sine", f, t, t + d + 0.8, g);
    const lfo = ctx.createOscillator();
    const lg = ctx.createGain();
    lfo.frequency.value = 5.2;
    lg.gain.value = f * 0.006;
    lfo.connect(lg);
    lg.connect(o.frequency);
    lfo.start(t + 0.12);
    lfo.stop(t + d + 0.8);
    const b = ctx.createGain();
    b.gain.value = 0.12;
    b.connect(g);
    osc("triangle", f * 2, t, t + d + 0.8, b);
  } else if (kind === "reed") {
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 1300;
    lp.Q.value = 2;
    lp.connect(g);
    env(g, t, 0.015, 0.09 * v, Math.max(0.08, len * 0.7), 0.12);
    osc("square", f, t, t + len + 0.8, lp);
  } else if (kind === "keys") {
    env(g, t, 0.006, 0.07 * v, 0.05, 0.3);
    osc("sine", f, t, t + 1.4, g);
    const b = ctx.createGain();
    b.gain.value = 0.2;
    b.connect(g);
    osc("triangle", f * 2, t, t + 0.7, b);
  } else if (kind === "pad") {
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 850;
    lp.connect(g);
    env(g, t, 0.5, 0.035 * v, len, 0.5);
    osc("sawtooth", f, t, t + len + 2.5, lp, -7);
    osc("sawtooth", f, t, t + len + 2.5, lp, 7);
  } else if (kind === "bass") {
    env(g, t, 0.01, 0.2 * v, 0.05, 0.22);
    osc("sine", f, t, t + 1.2, g);
    const b = ctx.createGain();
    b.gain.value = 0.25;
    b.connect(g);
    osc("triangle", f * 2, t, t + 0.5, b);
  } else if (kind === "chime") {
    env(g, t, 0.003, 0.05 * v, 0.02, 0.9);
    osc("sine", f, t, t + 4, g);
    const b = ctx.createGain();
    b.gain.value = 0.3;
    b.connect(g);
    osc("sine", f * 2.76, t, t + 2, b);
  }
}

function hit(kind, t, vel, dest) {
  if (voices > 60) return;
  const g = ctx.createGain();
  g.connect(dest);
  if (kind === "kick") {
    env(g, t, 0.003, 0.42 * vel, 0.02, 0.09);
    const o = osc("sine", 120, t, t + 0.4, g);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.16);
    return;
  }
  const s = ctx.createBufferSource();
  s.buffer = noise;
  const f = ctx.createBiquadFilter();
  if (kind === "hat") {
    f.type = "highpass";
    f.frequency.value = 7000;
    env(g, t, 0.002, 0.05 * vel, 0.01, 0.025);
  } else {
    f.type = "bandpass";
    f.frequency.value = 1900;
    f.Q.value = 0.8;
    env(g, t, 0.003, 0.12 * vel, 0.02, 0.06);
    const tg = ctx.createGain();
    tg.connect(dest);
    env(tg, t, 0.003, 0.06 * vel, 0.01, 0.05);
    osc("triangle", 190, t, t + 0.2, tg);
  }
  s.connect(f);
  f.connect(g);
  s.start(t, Math.random() * 0.5);
  s.stop(t + 0.3);
}

/* ---------------- the band ---------------- */
function chordTones(tr, bar) {
  const [off, q] = tr.prog[bar % tr.prog.length];
  const r = tr.root + off;
  return q === "M" ? [r, r + 4, r + 7] : [r, r + 3, r + 7];
}

function scaleNotes(tr, lo, hi) {
  const out = [];
  for (let m = lo; m <= hi; m++) if (tr.scale.includes((((m - tr.root) % 12) + 12) % 12)) out.push(m);
  return out;
}

// a seeded 8-bar melody: phrase A (2 bars), A with a new ending, B, A again
function compose(tr) {
  const r = rng(tr.seed);
  const notes = scaleNotes(tr, tr.root + 12, tr.root + 26);
  const phrase = (bar0) => {
    const out = [];
    let idx = Math.floor(notes.length / 2);
    for (let b = 0; b < 2; b++) {
      const cells = RHYTHMS[Math.floor(r() * RHYTHMS.length)];
      const chord = chordTones(tr, bar0 + b).map((m) => (((m - tr.root) % 12) + 12) % 12);
      cells.forEach((s, k) => {
        if (k > 0 && r() > tr.density + 0.35) return;
        idx = Math.max(0, Math.min(notes.length - 1, idx + Math.round((r() - 0.5) * 4)));
        // strong beats lean on a chord tone
        if (s % 8 === 0) {
          let best = idx;
          for (let d = 0; d < 3; d++)
            for (const j of [idx - d, idx + d])
              if (j >= 0 && j < notes.length && chord.includes((((notes[j] - tr.root) % 12) + 12) % 12)) {
                best = j;
                d = 3;
                break;
              }
          idx = best;
        }
        const nextS = cells[k + 1] != null ? cells[k + 1] : 16;
        out.push({ s: b * 16 + s, m: notes[idx], len: (nextS - s) / 4 });
      });
    }
    return out;
  };
  const A = phrase(0);
  const B = phrase(4);
  const A2 = A.map((n, i) => (i === A.length - 1 ? { ...n, m: tr.root + 12 } : n));
  return [A, A2, B, A];
}

function scheduleStep(tr, s, t) {
  const spb = 60 / tr.bpm;
  const st = spb / 4;
  const bar = Math.floor(s / 16);
  const i = s % 16;
  const chord = chordTones(tr, bar);
  const k = drive;
  if (i === 0) {
    voice("bass", chord[0] - 12, t, st * 4, 1, musicBus);
    if (tr.pad) chord.forEach((m) => voice("pad", m, t, spb * 4, tr.pad, musicBus));
  }
  if (i === 8 || (tr.bass8 && i % 4 === 0 && i !== 0)) voice("bass", (i === 8 ? chord[2] : chord[0]) - 12, t, st * 2, 0.75, musicBus);
  if (tr.keys && (i === 4 || i === 12)) chord.forEach((m, j) => voice("keys", m + 12, t + j * 0.012, st * 2, tr.keys, musicBus));
  if (tr.kick && (i === 0 || i === 8 || (k > 0.6 && i === 10))) hit("kick", t, tr.kick, musicBus);
  if (tr.snare && (i === 4 || i === 12)) hit("snare", t, tr.snare, musicBus);
  const hatP = tr.hats + k * 0.4;
  if (hatP > 0 && (i % 2 === 0 || k > 0.5) && Math.random() < hatP) hit("hat", t, i % 4 === 0 ? 0.9 : 0.55, musicBus);
  if (tr.chimes && Math.random() < 0.06) {
    const ns = scaleNotes(tr, tr.root + 24, tr.root + 36);
    voice("chime", ns[Math.floor(Math.random() * ns.length)], t, 1, 0.8, musicBus);
  }
  // the lead: the 8-bar song, phrase by phrase
  const ph = cur.song[Math.floor(bar / 2) % 4];
  const local = (bar % 2) * 16 + i;
  for (const n of ph) if (n.s === local) voice(tr.lead, n.m, t, n.len * spb, 1 + k * 0.2, leadBus);
}

/* ---------------- recorded music ---------------- */
// the file a moment plays, when it has a working URL
function recFile(name) {
  const f = name && PLAYS[name];
  return f && FILES[f] && !recFailed[f] ? f : null;
}

function recUrl(name) {
  return recFile(name) ? FILES[recFile(name)] : null;
}

function recEl(file) {
  if (recEls[file]) return recEls[file];
  const a = new Audio();
  a.loop = true;
  a.preload = "auto";
  a.volume = 0;
  a.addEventListener("error", () => {
    recFailed[file] = true;
  });
  a.src = FILES[file];
  recEls[file] = a;
  return a;
}

function playEl(a) {
  const p = a.play();
  if (p && p.catch) p.catch(() => {});
}

// the wanted moment's file fades in (from where it stopped last time); every other one fades out, then pauses
function tickRecorded() {
  const name = recFile(want);
  if (name !== recName) {
    if (name) playEl(recEl(name));
    recName = name;
  }
  for (const k in recEls) {
    const a = recEls[k];
    const on = k === recName && !muted && !pageHidden;
    const target = on ? REC_VOL * (duckOn ? 0.4 : 1) * (1 + drive * 0.12) : 0;
    let v = a.volume + (target - a.volume) * (target > a.volume ? 0.05 : 0.12);
    if (Math.abs(v - target) < 0.004) v = target;
    a.volume = Math.max(0, Math.min(1, v));
    if (!on && a.volume === 0 && !a.paused) a.pause();
    if (on && a.paused) playEl(a);
  }
}

function tick() {
  if (!ctx) return;
  drive += (driveTo - drive) * 0.08;
  tickRecorded();
  // the code-made band plays only where no recorded track does
  const pw = recUrl(want) ? null : want;
  if (!cur) {
    if (!pw) return;
    startTrack(pw);
  }
  // eased drive and duck; a track change fades the old one out first, then the new one starts
  const switching = cur.name !== pw;
  const target = (pw && !switching ? 0.62 : 0) * (duckOn ? 0.4 : 1) * (1 + drive * 0.15);
  musicBus.gain.setTargetAtTime(target, ctx.currentTime, switching ? 0.12 : 0.4);
  if (switching) {
    if (musicBus.gain.value < 0.015) {
      if (pw) startTrack(pw);
      else cur = null;
    }
    return;
  }
  const tr = cur.tr;
  const st = 60 / tr.bpm / 4;
  if (nextT < ctx.currentTime) nextT = ctx.currentTime + 0.05;
  while (nextT < ctx.currentTime + 0.15) {
    const sw = step % 2 === 1 ? st * tr.swing : 0;
    scheduleStep(tr, step, nextT + sw);
    nextT += st;
    step += 1;
  }
}

function startTrack(name) {
  const tr = TRACKS[name];
  if (!tr) return;
  cur = { name, tr, song: compose(tr) };
  step = 0;
  nextT = ctx.currentTime + 0.1;
  if (leadBus && leadBus.userData) leadBus.userData.dl.delayTime.value = (60 / tr.bpm) * 0.75;
}

/* ---------------- sound effects ---------------- */
function tone(f, dur, type, vol, f2, delay) {
  if (voices > 70) return;
  const t0 = ctx.currentTime + (delay || 0);
  const g = ctx.createGain();
  g.connect(sfxBus);
  g.gain.setValueAtTime(vol || 0.1, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  const o = osc(type || "triangle", f, t0, t0 + dur + 0.03, g);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
}
function hiss(dur, vol, freq, delay, type) {
  if (voices > 70) return;
  const t0 = ctx.currentTime + (delay || 0);
  const s = ctx.createBufferSource();
  const f = ctx.createBiquadFilter();
  const g = ctx.createGain();
  s.buffer = noise;
  f.type = type || "lowpass";
  f.frequency.value = freq || 1200;
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  s.connect(f);
  f.connect(g);
  g.connect(sfxBus);
  s.start(t0, Math.random() * 0.5);
  s.stop(t0 + dur + 0.03);
}
const SFX = {
  shrink: () => { tone(900, 0.28, "sine", 0.14, 220); hiss(0.25, 0.05, 3000); },
  grow: () => { tone(90, 0.3, "sine", 0.25, 160); tone(700, 0.07, "square", 0.06, 1200, 0.26); },
  back: () => tone(400, 0.15, "triangle", 0.12, 600),
  shade: () => { tone(300, 0.4, "sine", 0.12, 80); hiss(0.4, 0.05, 900); },
  splash: () => { tone(500, 0.25, "sine", 0.12, 180); hiss(0.3, 0.08, 1800); },
  meow: () => { tone(620, 0.16, "sawtooth", 0.06, 880); tone(880, 0.26, "sawtooth", 0.05, 520, 0.14); },
  roar: () => { tone(160, 0.5, "sawtooth", 0.16, 90); hiss(0.5, 0.1, 500); },
  click: () => tone(700, 0.05, "square", 0.05, 500),
  pick: () => { tone(988, 0.08, "triangle", 0.08); tone(1319, 0.12, "triangle", 0.08, null, 0.07); },
  take: () => [784, 988, 1175].forEach((f, i) => tone(f, 0.16, "triangle", 0.09, null, i * 0.07)),
  unlock: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.3, "triangle", 0.09, null, i * 0.09)),
  caught: () => { tone(500, 0.5, "sine", 0.14, 120); hiss(0.3, 0.08, 2500); },
  bark: () => { tone(260, 0.09, "square", 0.1, 180); tone(300, 0.12, "square", 0.1, 170, 0.13); },
  sus: () => { tone(520, 0.1, "triangle", 0.08); tone(660, 0.14, "triangle", 0.08, null, 0.11); },
  warp: () => { tone(300, 0.3, "sine", 0.12, 1200); hiss(0.3, 0.06, 3000); },
  choir: () => [523, 659, 784, 1046].forEach((f, i) => { tone(f, 0.9, "sawtooth", 0.03, f * 1.02, i * 0.09); tone(f * 0.99, 0.9, "sine", 0.05, f, i * 0.09); }),
  no: () => tone(180, 0.12, "square", 0.05, 140),
  // the fishbone: a swish through the air, and a hollow whack when it lands
  swish: () => hiss(0.16, 0.07, 2200, 0, "bandpass"),
  whack: () => { tone(220, 0.12, "square", 0.1, 90); tone(660, 0.08, "triangle", 0.08, 330, 0.02); hiss(0.1, 0.08, 1400); },
  // a street game: a win jingle and a miss
  win: () => [659, 784, 988, 1319].forEach((f, i) => tone(f, 0.22, "triangle", 0.09, null, i * 0.08)),
  miss: () => { tone(330, 0.14, "triangle", 0.07, 220); },
  tick: () => tone(1200, 0.03, "square", 0.03),
  // a boss walks on: a low drum, a gong shimmer and a brass stab
  boss: () => {
    tone(98, 0.9, "sawtooth", 0.12, 49);
    hiss(0.7, 0.14, 380);
    [196, 233, 294].forEach((f) => tone(f, 0.7, "square", 0.035, f * 0.98, 0.32));
    tone(1568, 0.6, "sine", 0.04, 1480, 0.32);
  },
};

/* ---------------- the API ---------------- */
export const audio = {
  // call from a click or a key: makes (or wakes) the sound and starts the wanted music
  unlock() {
    readPrefs();
    if (!build()) return;
    if (ctx.state === "suspended") ctx.resume();
    if (!timer) timer = window.setInterval(tick, 25);
    // some browsers only let a track start inside the press itself: start (or resume) it right here
    tickRecorded();
  },
  music(name) {
    want = name && TRACKS[name] ? name : null;
    if (ctx && want && !cur && !recUrl(want)) startTrack(want);
  },
  intensity(k) {
    driveTo = Math.max(0, Math.min(1, k || 0));
  },
  duck(on) {
    duckOn = !!on;
  },
  sfx(name) {
    if (!ctx || muted || ctx.state !== "running") return;
    const f = SFX[name];
    if (f) f();
  },
  isMuted() {
    readPrefs();
    return muted;
  },
  setMuted(v) {
    readPrefs();
    muted = !!v;
    try {
      window.localStorage.setItem(PREF_KEY, muted ? "muted" : "on");
    } catch {
      /* storage blocked: only this visit remembers */
    }
    if (master) master.gain.setTargetAtTime(muted ? 0 : 1, ctx.currentTime, 0.05);
    listeners.forEach((fn) => fn(muted));
  },
  onMute(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
};
