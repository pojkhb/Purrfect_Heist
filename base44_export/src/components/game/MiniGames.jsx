import { useCallback, useEffect, useRef, useState } from "react";
import { t } from "@/game/data/localization.js";
import { audio } from "@/game/audio.js";

/* The cat friends' old Taiwanese street games, played in a window over the paused game.
     flip     Ang-a-phiau: slap your card down when the needle is in the gold zone; flip 3 cards in 5 slaps.
     top      Spinning top: wind the string fast, throw on the gold, spin longer than Uncle Lianzi's top.
     poke     Poke-a-prize board: every hole you poke says how many steps it is to the grand prize; 5 pokes.
     compass  Dong-Nan-Xi-Bei: watch the paper fortune teller open, then open it the same way; 3 rounds.
     marbles  Marbles: drag back and flick your shooter; knock 3 marbles out of the ring in 6 shots.
   Each game calls onEnd(won) once. Keys: Space / Enter / click (and arrows or WASD for the fortune teller,
   arrows + Space for the marbles). They are original drawings, all on a canvas or plain buttons. */

const W = 440;
const H = 300;

// every game canvas keeps its own shape and shrinks to fit a short screen (a phone held sideways)
const CANVAS_CLS = "mx-auto block h-auto w-auto max-w-full max-h-[min(400px,50vh)] rounded-lg";

// a canvas drawn every frame at the screen's pixel density; draw(ctx, dt, time)
function useCanvas(draw, h = H) {
  const ref = useRef(null);
  const drawRef = useRef(draw);
  drawRef.current = draw;
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return undefined;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = W * dpr;
    cv.height = h * dpr;
    const x = cv.getContext("2d");
    let raf = 0;
    let last = performance.now();
    const t0 = last;
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawRef.current(x, dt, (now - t0) / 1000);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [h]);
  return ref;
}

// Space / Enter (and any extra keys) while the game window is up; the game below never sees them
function useKeys(onKey) {
  const ref = useRef(onKey);
  ref.current = onKey;
  useEffect(() => {
    const down = (e) => {
      if (e.code === "Escape") return;
      if (e.repeat && e.code !== "ArrowLeft" && e.code !== "ArrowRight") return;
      const used = ref.current(e.code, "down");
      if (used !== false) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    const up = (e) => {
      if (ref.current(e.code, "up") !== false) e.stopPropagation();
    };
    window.addEventListener("keydown", down, true);
    window.addEventListener("keyup", up, true);
    return () => {
      window.removeEventListener("keydown", down, true);
      window.removeEventListener("keyup", up, true);
    };
  }, []);
}

const sfx = (n) => audio.sfx(n);

function woodTable(x, w, h) {
  const g = x.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#6b4630");
  g.addColorStop(1, "#4a2f1e");
  x.fillStyle = g;
  x.fillRect(0, 0, w, h);
  x.strokeStyle = "rgba(0,0,0,0.15)";
  x.lineWidth = 1;
  for (let i = 0; i < 9; i++) {
    x.beginPath();
    x.moveTo(0, 18 + i * 34);
    x.bezierCurveTo(w * 0.3, 10 + i * 34, w * 0.6, 28 + i * 34, w, 16 + i * 34);
    x.stroke();
  }
}

function Status({ children }) {
  return <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-[12px] font-bold text-[#3a2416]">{children}</div>;
}

function Pill({ children, tone = "" }) {
  return <span className={`rounded-full border border-[#a0703c]/50 bg-[#fff6e3] px-2.5 py-0.5 ${tone}`}>{children}</span>;
}

/* ------------------------------------------------------------------ Ang-a-phiau */
const CARD_ART = [
  { ring: "#c8352b", bg: "#f6d36b", sym: "star" },
  { ring: "#2f4a6b", bg: "#cfe3f2", sym: "moon" },
  { ring: "#3f7f78", bg: "#d8f0e4", sym: "fish" },
  { ring: "#8e4a8e", bg: "#f6d8ef", sym: "flower" },
  { ring: "#c9733a", bg: "#ffe2bf", sym: "tiger" },
];

function drawSymbol(x, sym, r) {
  x.save();
  x.fillStyle = "#2b1b2e";
  x.strokeStyle = "#2b1b2e";
  x.lineWidth = 3;
  if (sym === "star") {
    x.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rr = i % 2 ? r * 0.25 : r * 0.55;
      x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    x.closePath();
    x.fillStyle = "#c8352b";
    x.fill();
  } else if (sym === "moon") {
    x.beginPath();
    x.arc(0, 0, r * 0.5, 0, Math.PI * 2);
    x.fillStyle = "#f2c14e";
    x.fill();
    x.beginPath();
    x.arc(r * 0.22, -r * 0.12, r * 0.42, 0, Math.PI * 2);
    x.fillStyle = "#cfe3f2";
    x.fill();
  } else if (sym === "fish") {
    x.beginPath();
    x.ellipse(-r * 0.05, 0, r * 0.42, r * 0.24, 0, 0, Math.PI * 2);
    x.fillStyle = "#e8604c";
    x.fill();
    x.beginPath();
    x.moveTo(r * 0.3, 0);
    x.lineTo(r * 0.6, -r * 0.22);
    x.lineTo(r * 0.6, r * 0.22);
    x.closePath();
    x.fill();
    x.fillStyle = "#2b1b2e";
    x.beginPath();
    x.arc(-r * 0.25, -r * 0.05, 3, 0, Math.PI * 2);
    x.fill();
  } else if (sym === "flower") {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      x.beginPath();
      x.arc(Math.cos(a) * r * 0.28, Math.sin(a) * r * 0.28, r * 0.2, 0, Math.PI * 2);
      x.fillStyle = "#e57d93";
      x.fill();
    }
    x.beginPath();
    x.arc(0, 0, r * 0.14, 0, Math.PI * 2);
    x.fillStyle = "#f2c14e";
    x.fill();
  } else {
    x.beginPath();
    x.arc(0, 0, r * 0.5, 0, Math.PI * 2);
    x.fillStyle = "#f29a4a";
    x.fill();
    x.lineWidth = 3.5;
    [-0.3, 0, 0.3].forEach((dx) => {
      x.beginPath();
      x.moveTo(dx * r, -r * 0.46);
      x.lineTo(dx * r * 0.7, -r * 0.18);
      x.stroke();
    });
    x.beginPath();
    x.arc(-r * 0.18, r * 0.05, 3, 0, Math.PI * 2);
    x.arc(r * 0.18, r * 0.05, 3, 0, Math.PI * 2);
    x.fill();
  }
  x.restore();
}

function FlipGame({ onEnd }) {
  const S = useRef({ left: 5, flipped: 0, cards: [0, 0, 0, 0, 0], anim: [0, 0, 0, 0, 0], drop: 0, zone: { c: 0.5, w: 0.18 }, pos: 0, msg: "", msgT: 0, end: 0, won: null, t: 0 });
  const [, setTick] = useState(0);
  const newZone = (n) => ({ c: 0.22 + Math.random() * 0.56, w: Math.max(0.1, 0.18 - n * 0.025) });
  useEffect(() => {
    S.current.zone = newZone(0);
  }, []);

  const slap = useCallback(() => {
    const s = S.current;
    if (s.won !== null || s.drop > 0) return;
    s.left -= 1;
    s.drop = 1;
    const hit = Math.abs(s.pos - s.zone.c) <= s.zone.w / 2;
    if (hit) {
      const i = s.cards.indexOf(0);
      if (i >= 0) s.cards[i] = 1;
      s.flipped += 1;
      s.msg = t("game.flip.hit");
      sfx("pick");
    } else {
      s.msg = t("game.flip.miss");
      sfx("miss");
    }
    s.msgT = 0.9;
    s.zone = newZone(s.flipped);
    if (s.flipped >= 3) s.won = true;
    else if (s.left <= 0) s.won = false;
    if (s.won !== null) s.end = 1.1;
    setTick((v) => v + 1);
  }, []);

  useKeys((code, kind) => {
    if (kind !== "down") return false;
    if (code === "Space" || code === "Enter") slap();
    else return false;
    return true;
  });

  const ref = useCanvas((x, dt, time) => {
    const s = S.current;
    const w = 2.4 + s.flipped * 0.7;
    s.pos = (Math.sin(time * w) + 1) / 2;
    s.drop = Math.max(0, s.drop - dt * 3.2);
    s.msgT = Math.max(0, s.msgT - dt);
    if (s.end > 0) {
      s.end -= dt;
      if (s.end <= 0) {
        s.end = -1;
        onEnd(s.won);
      }
    }
    woodTable(x, W, H);
    // the cards on the table
    for (let i = 0; i < 5; i++) {
      s.anim[i] += ((s.cards[i] ? 1 : 0) - s.anim[i]) * Math.min(1, dt * 8);
      const cx = 60 + i * 80;
      const cy = 150;
      const sc = Math.cos(s.anim[i] * Math.PI);
      x.save();
      x.translate(cx, cy - Math.sin(s.anim[i] * Math.PI) * 26);
      x.scale(Math.abs(sc), 1);
      x.beginPath();
      x.arc(0, 0, 33, 0, Math.PI * 2);
      x.fillStyle = "rgba(0,0,0,0.25)";
      x.fill();
      x.beginPath();
      x.arc(0, -2, 33, 0, Math.PI * 2);
      const back = sc < 0;
      const art = CARD_ART[i];
      x.fillStyle = back ? "#cdbb9a" : art.bg;
      x.fill();
      x.lineWidth = 5;
      x.strokeStyle = back ? "#8d7a5a" : art.ring;
      x.stroke();
      if (back) {
        x.strokeStyle = "rgba(80,60,40,0.4)";
        x.lineWidth = 1.5;
        for (let k = -30; k <= 30; k += 8) {
          x.beginPath();
          x.moveTo(k, -28);
          x.lineTo(k + 20, 28);
          x.stroke();
        }
      } else {
        x.translate(0, -2);
        drawSymbol(x, art.sym, 33);
      }
      x.restore();
    }
    // Miru's card coming down on the next one
    const target = Math.max(0, s.cards.indexOf(0));
    const hy = 60 + (1 - s.drop) * 0 + s.drop * 70;
    x.save();
    x.translate(60 + target * 80, s.won === null ? hy : 60);
    x.beginPath();
    x.arc(0, 0, 30, 0, Math.PI * 2);
    x.fillStyle = "#fff1cf";
    x.fill();
    x.lineWidth = 5;
    x.strokeStyle = "#c8352b";
    x.stroke();
    x.fillStyle = "#c8352b";
    x.font = "bold 13px sans-serif";
    x.textAlign = "center";
    x.fillText("MIRU", 0, 5);
    x.restore();
    // the gauge
    const gx = 70;
    const gw = 300;
    const gy = 250;
    x.fillStyle = "#2a1a12";
    x.fillRect(gx - 4, gy - 4, gw + 8, 26);
    x.fillStyle = "#5b3a22";
    x.fillRect(gx, gy, gw, 18);
    x.fillStyle = "#f2c14e";
    x.fillRect(gx + (s.zone.c - s.zone.w / 2) * gw, gy, s.zone.w * gw, 18);
    const nx = gx + s.pos * gw;
    x.fillStyle = "#fff";
    x.beginPath();
    x.moveTo(nx, gy - 2);
    x.lineTo(nx - 7, gy - 14);
    x.lineTo(nx + 7, gy - 14);
    x.closePath();
    x.fill();
    x.fillRect(nx - 1.5, gy, 3, 18);
    if (s.msgT > 0) {
      x.font = "bold 22px sans-serif";
      x.textAlign = "center";
      x.fillStyle = s.msg === t("game.flip.hit") ? "#ffd27a" : "#f6e7c8";
      x.fillText(s.msg, W / 2, 222);
    }
  });

  const s = S.current;
  return (
    <div>
      <canvas ref={ref} width={W} height={H} onPointerDown={slap} className={`${CANVAS_CLS} cursor-pointer`} />
      <Status>
        <Pill>{t("game.flip.left", { n: s.left })}</Pill>
        <Pill>{t("game.flip.flipped", { n: s.flipped })}</Pill>
      </Status>
    </div>
  );
}

/* ------------------------------------------------------------------ Spinning top */
const TOP_TARGET = 7.0;

function drawTop(x, cx, cy, ang, tilt, color, stripes, scale = 1) {
  x.save();
  x.translate(cx, cy);
  x.rotate(tilt);
  x.scale(scale, scale);
  // body: a wide cap on a cone down to the steel tip
  x.beginPath();
  x.moveTo(-34, -20);
  x.quadraticCurveTo(0, -34, 34, -20);
  x.lineTo(4, 26);
  x.lineTo(-4, 26);
  x.closePath();
  x.fillStyle = color;
  x.fill();
  x.lineWidth = 3;
  x.strokeStyle = "#2b1b2e";
  x.stroke();
  x.save();
  x.clip();
  for (let i = 0; i < stripes; i++) {
    const p = (((ang / (Math.PI * 2)) * 3 + i / stripes) % 1) * 2 - 1;
    x.fillStyle = i % 2 ? "rgba(255,240,200,0.75)" : "rgba(40,20,10,0.35)";
    x.fillRect(p * 34 - 4, -40, 8, 70);
  }
  x.restore();
  x.beginPath();
  x.ellipse(0, -22, 34, 8, 0, 0, Math.PI * 2);
  x.fillStyle = "#f6e7c8";
  x.fill();
  x.stroke();
  x.fillStyle = "#9aa0a6";
  x.fillRect(-2, 24, 4, 8);
  x.restore();
}

function TopGame({ onEnd }) {
  const S = useRef({ phase: "wind", wind: 0, windT: 3.2, mark: 0, acc: 0, mine: 0, spinT: 0, end: 0, done: false, ang: 0, ang2: 0 });
  const [, setTick] = useState(0);
  const bump = () => setTick((v) => v + 1);

  const press = useCallback(() => {
    const s = S.current;
    if (s.phase === "wind") {
      s.wind = Math.min(100, s.wind + 6);
      sfx("tick");
      bump();
    } else if (s.phase === "throw") {
      s.acc = 1 - Math.min(1, Math.abs(s.mark - 0.5) / 0.5);
      s.mine = 2.5 + (s.wind / 100) * 8 * (0.35 + 0.65 * s.acc);
      s.phase = "spin";
      s.spinT = 0;
      sfx(s.acc > 0.8 ? "pick" : "click");
      bump();
    }
  }, []);

  useKeys((code, kind) => {
    if (kind !== "down") return false;
    if (code === "Space" || code === "Enter") press();
    else return false;
    return true;
  });

  const ref = useCanvas((x, dt, time) => {
    const s = S.current;
    if (s.phase === "wind") {
      s.windT -= dt;
      if (s.windT <= 0) {
        s.phase = "throw";
        bump();
      }
    } else if (s.phase === "throw") {
      s.mark = (Math.sin(time * 3.4) + 1) / 2;
    } else if (s.phase === "spin") {
      s.spinT += dt * 1.6;
      const over = Math.max(s.mine, TOP_TARGET);
      if (s.spinT >= over + 0.6 && !s.done) {
        s.done = true;
        s.end = 0.6;
        sfx(s.mine > TOP_TARGET ? "win" : "miss");
        bump();
      }
    }
    if (s.end > 0) {
      s.end -= dt;
      if (s.end <= 0) onEnd(s.mine > TOP_TARGET);
    }
    // the yard
    x.fillStyle = "#c9a66b";
    x.fillRect(0, 0, W, H);
    x.fillStyle = "#b8935a";
    x.beginPath();
    x.ellipse(W / 2, 215, 200, 60, 0, 0, Math.PI * 2);
    x.fill();
    x.strokeStyle = "rgba(90,60,30,0.35)";
    x.lineWidth = 2;
    x.beginPath();
    x.ellipse(W / 2, 215, 170, 46, 0, 0, Math.PI * 2);
    x.stroke();
    if (s.phase === "wind" || s.phase === "throw") {
      // Miru's top in the paw: the string wraps grow with every tap
      drawTop(x, W / 2, 120, 0, 0, "#c8352b", 6, 1.5);
      const wraps = Math.floor(s.wind / 9);
      x.strokeStyle = "#f6e7c8";
      x.lineWidth = 3;
      for (let i = 0; i < wraps; i++) {
        x.beginPath();
        x.ellipse(W / 2, 112 + i * 4.2, 34 - i * 2.6, 5, 0, 0, Math.PI);
        x.stroke();
      }
      // the bar: wind progress, then the throw marker
      const gx = 70;
      const gw = 300;
      const gy = 250;
      x.fillStyle = "#2a1a12";
      x.fillRect(gx - 4, gy - 4, gw + 8, 26);
      x.fillStyle = "#5b3a22";
      x.fillRect(gx, gy, gw, 18);
      if (s.phase === "wind") {
        x.fillStyle = "#e8604c";
        x.fillRect(gx, gy, (gw * s.wind) / 100, 18);
        x.fillStyle = "#fff1cf";
        x.font = "bold 12px sans-serif";
        x.textAlign = "center";
        x.fillText(`${Math.max(0, s.windT).toFixed(1)} s`, W / 2, gy + 13);
      } else {
        x.fillStyle = "#f2c14e";
        x.fillRect(gx + 0.42 * gw, gy, 0.16 * gw, 18);
        const nx = gx + s.mark * gw;
        x.fillStyle = "#fff";
        x.fillRect(nx - 2, gy - 6, 4, 30);
      }
    } else {
      // both tops spin: Miru's (red) and Uncle Lianzi's (green); each wobbles, then tips over at its time
      const tops = [
        { cx: W / 2 - 90, life: s.mine, col: "#c8352b" },
        { cx: W / 2 + 90, life: TOP_TARGET, col: "#5f8a3c" },
      ];
      s.ang += dt * 40;
      tops.forEach((tp, i) => {
        const left = tp.life - s.spinT;
        if (left > 0) {
          const wob = Math.max(0, 1.5 - left) * 0.25;
          const tilt = Math.sin(time * 9 + i) * wob;
          drawTop(x, tp.cx + Math.sin(time * 4 + i) * wob * 30, 190, s.ang * (0.4 + Math.min(1, left / 3) * 0.6), tilt, tp.col, 6, 1.1);
        } else {
          drawTop(x, tp.cx, 214, 0, i ? -1.35 : 1.35, tp.col, 6, 1.1);
        }
        x.fillStyle = "#3a2416";
        x.font = "bold 14px sans-serif";
        x.textAlign = "center";
        x.fillText(`${Math.min(s.spinT, tp.life).toFixed(1)} s`, tp.cx, 268);
      });
      x.font = "bold 12px sans-serif";
      x.fillText("MIRU", W / 2 - 90, 288);
      x.fillText("LIANZI", W / 2 + 90, 288);
    }
  });

  const s = S.current;
  return (
    <div>
      <canvas ref={ref} width={W} height={H} onPointerDown={press} className={`${CANVAS_CLS} cursor-pointer`} />
      <Status>
        {s.phase === "wind" && <Pill tone="text-[#c8352b]">{t("game.top.wind", { n: Math.round(s.wind) })}</Pill>}
        {s.phase === "throw" && <Pill tone="text-[#a3281f]">{t("game.top.throw")}</Pill>}
        <Pill>{t("game.top.target", { s: TOP_TARGET.toFixed(1) })}</Pill>
        {(s.phase === "wind" || s.phase === "throw") && (
          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
              press();
            }}
            className="tw-sign rounded-lg px-4 py-1.5 text-sm font-bold"
          >
            {s.phase === "wind" ? t("game.top.btnWind") : t("game.top.btnThrow")}
          </button>
        )}
      </Status>
    </div>
  );
}

/* ------------------------------------------------------------------ Poke-a-prize */
const PC = 6;
const PR = 5;

function PokeGame({ onEnd }) {
  const [prize] = useState(() => ({ c: Math.floor(Math.random() * PC), r: Math.floor(Math.random() * PR) }));
  const [open, setOpen] = useState({});
  const [left, setLeft] = useState(5);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (result === null) return undefined;
    const id = setTimeout(() => onEnd(result), 1200);
    return () => clearTimeout(id);
  }, [result, onEnd]);

  const poke = (c, r) => {
    const key = `${c},${r}`;
    if (result !== null || open[key] != null) return;
    const d = Math.abs(c - prize.c) + Math.abs(r - prize.r);
    setOpen((o) => ({ ...o, [key]: d }));
    const n = left - 1;
    setLeft(n);
    if (d === 0) {
      sfx("win");
      setResult(true);
    } else {
      sfx(d <= 1 ? "pick" : "click");
      if (n <= 0) {
        sfx("miss");
        setResult(false);
      }
    }
  };

  const heat = (d) =>
    d === 0
      ? { bg: "bg-[#f2c14e]", label: "★" }
      : d === 1
        ? { bg: "bg-[#e5484d]", label: t("game.poke.hot") }
        : d === 2
          ? { bg: "bg-[#f08a3c]", label: t("game.poke.warm") }
          : d <= 4
            ? { bg: "bg-[#e9c46a]", label: t("game.poke.cool") }
            : { bg: "bg-[#5f9fc9]", label: t("game.poke.cold") };

  return (
    <div>
      <div className="rounded-xl border-4 border-[#c8352b] bg-[#f5e9cf] p-2 shadow-inner">
        <div className="mb-1.5 text-center font-sign text-[13px] text-[#c8352b]">LUCKY POKE · GRAND PRIZE</div>
        <div
          className="mx-auto grid w-full max-w-[min(100%,calc(50vh*1.15))] gap-1.5"
          style={{ gridTemplateColumns: `repeat(${PC}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: PR }, (_, r) =>
            Array.from({ length: PC }, (_, c) => {
              const d = open[`${c},${r}`];
              const shown = d != null || (result === false && c === prize.c && r === prize.r);
              const h = heat(d == null ? 0 : d);
              return (
                <button
                  key={`${c},${r}`}
                  type="button"
                  onClick={() => poke(c, r)}
                  className={`relative grid aspect-square place-items-center rounded-md border-2 text-[10px] font-extrabold transition-transform ${
                    shown
                      ? `${h.bg} border-[#3a2416]/40 text-[#2b1b2e]`
                      : "border-[#d6c3a0] bg-[radial-gradient(circle_at_50%_45%,#fffaf0_0%,#f1e2c4_60%,#e2cda4_100%)] hover:-translate-y-0.5 hover:border-[#c8352b]"
                  }`}
                >
                  {shown ? (
                    <span className="leading-tight">
                      {h.label}
                      {d != null && d > 0 && <span className="block text-[9px] opacity-75">{d}</span>}
                    </span>
                  ) : (
                    <span className="h-2 w-2 rounded-full bg-[#d6c3a0]" />
                  )}
                </button>
              );
            }),
          )}
        </div>
      </div>
      <Status>
        <Pill>{t("game.poke.left", { n: left })}</Pill>
        <Pill tone="text-[#e5484d]">● {t("game.poke.hot")} 1</Pill>
        <Pill tone="text-[#f08a3c]">● {t("game.poke.warm")} 2</Pill>
        <Pill tone="text-[#b08a2a]">● {t("game.poke.cool")} 3-4</Pill>
        <Pill tone="text-[#3f7fa9]">● {t("game.poke.cold")} 5+</Pill>
      </Status>
    </div>
  );
}

/* ------------------------------------------------------------------ Dong-Nan-Xi-Bei */
const DIRS = ["n", "e", "s", "w"];
const DIR_KEYS = { ArrowUp: "n", KeyW: "n", ArrowRight: "e", KeyD: "e", ArrowDown: "s", KeyS: "s", ArrowLeft: "w", KeyA: "w" };
const PETAL = { n: "#e8604c", e: "#f2c14e", s: "#5f9fc9", w: "#8fd18a" };

function CompassGame({ onEnd }) {
  const S = useRef({ round: 1, seq: [], show: 0, showT: 0, input: 0, phase: "watch", lit: null, litT: 0, end: 0, won: null });
  const [, setTick] = useState(0);
  const bump = () => setTick((v) => v + 1);

  const newRound = (n) => {
    const s = S.current;
    s.round = n;
    s.seq = Array.from({ length: n + 2 }, () => DIRS[Math.floor(Math.random() * 4)]);
    s.show = 0;
    s.showT = -0.6;
    s.input = 0;
    s.phase = "watch";
    bump();
  };
  useEffect(() => {
    newRound(1);
  }, []);

  const pick = useCallback((d) => {
    const s = S.current;
    if (s.phase !== "input" || s.won !== null) return;
    s.lit = d;
    s.litT = 0.25;
    if (s.seq[s.input] !== d) {
      sfx("miss");
      s.won = false;
      s.end = 1;
      s.phase = "end";
      bump();
      return;
    }
    sfx("tick");
    s.input += 1;
    if (s.input >= s.seq.length) {
      if (s.round >= 3) {
        sfx("win");
        s.won = true;
        s.end = 1;
        s.phase = "end";
      } else {
        sfx("pick");
        s.phase = "next";
        s.showT = 0.8;
      }
    }
    bump();
  }, []);

  useKeys((code, kind) => {
    if (kind !== "down") return false;
    const d = DIR_KEYS[code];
    if (!d) return false;
    pick(d);
    return true;
  });

  const ref = useCanvas((x, dt) => {
    const s = S.current;
    s.litT = Math.max(0, s.litT - dt);
    if (s.phase === "watch") {
      s.showT += dt;
      // each direction opens for 0.55 s with a short gap
      const step = 0.75;
      const i = Math.floor(s.showT / step);
      const inStep = s.showT - i * step;
      if (s.showT >= 0 && i < s.seq.length) {
        const d = inStep < 0.55 ? s.seq[i] : null;
        if (d && s.lit !== d && inStep < 0.06) sfx("click");
        s.lit = d;
        s.litT = d ? 0.05 : 0;
      } else if (i >= s.seq.length) {
        s.phase = "input";
        s.lit = null;
        bump();
      }
    } else if (s.phase === "next") {
      s.showT -= dt;
      if (s.showT <= 0) newRound(s.round + 1);
    } else if (s.phase === "end" && s.end > 0) {
      s.end -= dt;
      if (s.end <= 0) onEnd(s.won);
    }
    // the paper fortune teller from above: four petals round a square, the open one lifts out
    x.fillStyle = "#2f5458";
    x.fillRect(0, 0, W, H);
    x.fillStyle = "rgba(255,255,255,0.05)";
    for (let i = 0; i < 12; i++) x.fillRect(0, i * 26, W, 1);
    const cx = W / 2;
    const cy = H / 2;
    const R = 92;
    const pts = { n: [0, -1], e: [1, 0], s: [0, 1], w: [-1, 0] };
    for (const d of DIRS) {
      const on = s.lit === d && (s.litT > 0 || s.phase === "watch");
      const [dx, dy] = pts[d];
      const lift = on ? 22 : 0;
      x.save();
      x.translate(cx + dx * lift, cy + dy * lift);
      x.beginPath();
      // a triangle petal from the centre to the edge
      const px = -dy;
      const py = dx;
      x.moveTo(0, 0);
      x.lineTo(dx * R + px * R * 0.72, dy * R + py * R * 0.72);
      x.lineTo(dx * R - px * R * 0.72, dy * R - py * R * 0.72);
      x.closePath();
      x.fillStyle = on ? "#fff8e6" : PETAL[d];
      x.fill();
      x.lineWidth = 3;
      x.strokeStyle = "#2b1b2e";
      x.stroke();
      x.beginPath();
      x.moveTo(0, 0);
      x.lineTo(dx * R * 0.8, dy * R * 0.8);
      x.strokeStyle = "rgba(43,27,46,0.35)";
      x.lineWidth = 1.5;
      x.stroke();
      x.fillStyle = on ? PETAL[d] : "#2b1b2e";
      x.font = "bold 22px sans-serif";
      x.textAlign = "center";
      x.textBaseline = "middle";
      x.fillText(d.toUpperCase(), dx * R * 0.62, dy * R * 0.62);
      x.restore();
    }
    x.beginPath();
    x.arc(cx, cy, 10, 0, Math.PI * 2);
    x.fillStyle = "#c8352b";
    x.fill();
  });

  const s = S.current;
  const Btn = ({ d, className }) => (
    <button
      type="button"
      onClick={() => pick(d)}
      className={`absolute grid h-10 w-10 place-items-center rounded-full border-2 border-[#2b1b2e] text-sm font-extrabold text-[#2b1b2e] shadow active:scale-95 ${className}`}
      style={{ background: PETAL[d] }}
      aria-label={t(`game.compass.${d}`)}
    >
      {d.toUpperCase()}
    </button>
  );
  return (
    <div>
      <div className="relative mx-auto w-fit max-w-full">
        <canvas ref={ref} width={W} height={H} className={CANVAS_CLS} />
        <Btn d="n" className="left-1/2 top-1 -translate-x-1/2" />
        <Btn d="s" className="bottom-1 left-1/2 -translate-x-1/2" />
        <Btn d="w" className="left-1 top-1/2 -translate-y-1/2" />
        <Btn d="e" className="right-1 top-1/2 -translate-y-1/2" />
      </div>
      <Status>
        <Pill>{t("game.compass.round", { n: s.round })}</Pill>
        <Pill tone="text-[#2f6b63]">
          {s.phase === "watch" ? t("game.compass.watch") : t("game.compass.your", { n: s.input, len: s.seq.length })}
        </Pill>
      </Status>
    </div>
  );
}

/* ------------------------------------------------------------------ Marbles */
const MH = 340;
const RING = { x: W / 2, y: 160, r: 124 };
const START = { x: W / 2, y: RING.y + RING.r + 30 };
const MARBLE_COLS = ["#e8604c", "#5f9fc9", "#8fd18a", "#f2c14e", "#b07ad6", "#f29ab0"];

function MarblesGame({ onEnd }) {
  const S = useRef(null);
  if (!S.current) {
    const balls = [{ x: START.x, y: START.y, vx: 0, vy: 0, r: 13, shooter: true, col: "#f6f3ee", out: false }];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.3;
      const d = i % 2 ? 26 : 58;
      balls.push({ x: RING.x + Math.cos(a) * d, y: RING.y + Math.sin(a) * d, vx: 0, vy: 0, r: 10, col: MARBLE_COLS[i], out: false, fade: 1 });
    }
    S.current = { balls, shots: 5, out: 0, moving: false, drag: null, aim: -Math.PI / 2, charge: 0, charging: false, end: 0, won: null };
  }
  const [, setTick] = useState(0);
  const bump = () => setTick((v) => v + 1);
  const cvRef = useRef(null);

  const shoot = (vx, vy) => {
    const s = S.current;
    if (s.moving || s.won !== null || s.shots <= 0) return;
    const sh = s.balls[0];
    sh.vx = vx;
    sh.vy = vy;
    s.moving = true;
    s.shots -= 1;
    sfx("click");
    bump();
  };

  useKeys((code, kind) => {
    const s = S.current;
    if (code === "ArrowLeft" || code === "KeyA") {
      if (kind === "down") s.aim -= 0.06;
      return true;
    }
    if (code === "ArrowRight" || code === "KeyD") {
      if (kind === "down") s.aim += 0.06;
      return true;
    }
    if (code === "Space" || code === "Enter") {
      if (kind === "down" && !s.moving) {
        s.charging = true;
        s.charge = 0;
      } else if (kind === "up" && s.charging) {
        s.charging = false;
        const p = 240 + s.charge * 580;
        shoot(Math.cos(s.aim) * p, Math.sin(s.aim) * p);
      }
      return true;
    }
    return false;
  });

  // drag back from the shooter and let go (a slingshot)
  const local = (e) => {
    const r = cvRef.current.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * MH };
  };
  const onDown = (e) => {
    const s = S.current;
    if (s.moving || s.won !== null) return;
    const p = local(e);
    const sh = s.balls[0];
    if (Math.hypot(p.x - sh.x, p.y - sh.y) > 60) return;
    s.drag = p;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  };
  const onMove = (e) => {
    const s = S.current;
    if (!s.drag) return;
    s.drag = local(e);
    const sh = s.balls[0];
    s.aim = Math.atan2(sh.y - s.drag.y, sh.x - s.drag.x);
  };
  const onUp = () => {
    const s = S.current;
    if (!s.drag) return;
    const sh = s.balls[0];
    const dx = sh.x - s.drag.x;
    const dy = sh.y - s.drag.y;
    const d = Math.min(120, Math.hypot(dx, dy));
    s.drag = null;
    if (d < 10) return;
    const k = (d / 120) * 820;
    const n = Math.hypot(dx, dy) || 1;
    shoot((dx / n) * k, (dy / n) * k);
  };

  const ref = useCanvas((x, dt) => {
    const s = S.current;
    if (s.charging) s.charge = Math.min(1, s.charge + dt * 0.9);
    // physics in small steps: rolling friction, marble-to-marble bounces, the yard's edge
    if (s.moving) {
      const N = 4;
      const h = dt / N;
      for (let k = 0; k < N; k++) {
        for (const b of s.balls) {
          if (b.out && !b.shooter) continue;
          const sp = Math.hypot(b.vx, b.vy);
          if (sp > 0) {
            const ns = Math.max(0, sp - 620 * h);
            b.vx *= ns / sp;
            b.vy *= ns / sp;
          }
          b.x += b.vx * h;
          b.y += b.vy * h;
          if (b.x < b.r || b.x > W - b.r) {
            b.vx *= -0.6;
            b.x = Math.max(b.r, Math.min(W - b.r, b.x));
          }
          if (b.y < b.r || b.y > MH - b.r) {
            b.vy *= -0.6;
            b.y = Math.max(b.r, Math.min(MH - b.r, b.y));
          }
        }
        for (let i = 0; i < s.balls.length; i++)
          for (let j = i + 1; j < s.balls.length; j++) {
            const a = s.balls[i];
            const b = s.balls[j];
            if ((a.out && !a.shooter) || (b.out && !b.shooter)) continue;
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const d = Math.hypot(dx, dy);
            const min = a.r + b.r;
            if (d <= 0 || d >= min) continue;
            const nx = dx / d;
            const ny = dy / d;
            const ov = (min - d) / 2;
            a.x -= nx * ov;
            a.y -= ny * ov;
            b.x += nx * ov;
            b.y += ny * ov;
            const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
            if (rv < 0) {
              const imp = -rv * 0.95;
              a.vx -= imp * nx;
              a.vy -= imp * ny;
              b.vx += imp * nx;
              b.vy += imp * ny;
              if (Math.abs(rv) > 60) sfx("tick");
            }
          }
      }
      for (const b of s.balls) {
        if (b.shooter || b.out) continue;
        if (Math.hypot(b.x - RING.x, b.y - RING.y) > RING.r + 2) {
          b.out = true;
          s.out += 1;
          sfx("pick");
          bump();
        }
      }
      const still = s.balls.every((b) => (b.out && !b.shooter) || Math.hypot(b.vx, b.vy) < 6);
      if (still) {
        s.moving = false;
        for (const b of s.balls) {
          b.vx = 0;
          b.vy = 0;
        }
        const sh = s.balls[0];
        sh.x = START.x;
        sh.y = START.y;
        if (s.out >= 3) {
          s.won = true;
          sfx("win");
        } else if (s.shots <= 0) {
          s.won = false;
          sfx("miss");
        }
        if (s.won !== null) s.end = 0.9;
        bump();
      }
    }
    if (s.end > 0) {
      s.end -= dt;
      if (s.end <= 0) onEnd(s.won);
    }
    // the yard, the chalk ring, the marbles
    x.fillStyle = "#b8935a";
    x.fillRect(0, 0, W, MH);
    x.fillStyle = "rgba(255,255,255,0.05)";
    for (let i = 0; i < 40; i++) x.fillRect((i * 97) % W, (i * 53) % MH, 3, 2);
    x.beginPath();
    x.arc(RING.x, RING.y, RING.r, 0, Math.PI * 2);
    x.strokeStyle = "#fff8e6";
    x.lineWidth = 4;
    x.setLineDash([10, 6]);
    x.stroke();
    x.setLineDash([]);
    for (const b of s.balls) {
      if (b.out && !b.shooter) {
        b.fade = Math.max(0, (b.fade || 1) - dt * 1.5);
        if (b.fade <= 0) continue;
      }
      x.globalAlpha = b.out && !b.shooter ? b.fade : 1;
      x.beginPath();
      x.arc(b.x + 2, b.y + 3, b.r, 0, Math.PI * 2);
      x.fillStyle = "rgba(0,0,0,0.25)";
      x.fill();
      const g = x.createRadialGradient(b.x - b.r * 0.4, b.y - b.r * 0.4, 1, b.x, b.y, b.r);
      g.addColorStop(0, "#ffffff");
      g.addColorStop(0.35, b.col);
      g.addColorStop(1, "#2b1b2e");
      x.beginPath();
      x.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      x.fillStyle = g;
      x.fill();
      x.globalAlpha = 1;
    }
    // the aim: a dotted line while dragging (or the keyboard's aim)
    const sh = s.balls[0];
    if (!s.moving && s.won === null) {
      const len = s.drag ? Math.min(120, Math.hypot(sh.x - s.drag.x, sh.y - s.drag.y)) * 1.4 : s.charging ? 40 + s.charge * 120 : 60;
      x.setLineDash([4, 6]);
      x.strokeStyle = "#fff1cf";
      x.lineWidth = 2.5;
      x.beginPath();
      x.moveTo(sh.x, sh.y);
      x.lineTo(sh.x + Math.cos(s.aim) * len, sh.y + Math.sin(s.aim) * len);
      x.stroke();
      x.setLineDash([]);
      if (s.drag) {
        x.strokeStyle = "rgba(43,27,46,0.6)";
        x.beginPath();
        x.moveTo(sh.x, sh.y);
        x.lineTo(s.drag.x, s.drag.y);
        x.stroke();
      }
    }
  }, MH);

  const setRefs = (el) => {
    ref.current = el;
    cvRef.current = el;
  };
  const s = S.current;
  return (
    <div>
      <canvas
        ref={setRefs}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        width={W}
        height={MH}
        className={`${CANVAS_CLS} touch-none`}

      />
      <Status>
        <Pill>{t("game.marbles.left", { n: s.shots })}</Pill>
        <Pill>{t("game.marbles.out", { n: s.out })}</Pill>
      </Status>
    </div>
  );
}

const GAMES = { flip: FlipGame, top: TopGame, poke: PokeGame, compass: CompassGame, marbles: MarblesGame };

export default function MiniGame({ id, onEnd, round = 0 }) {
  const Game = GAMES[id] || FlipGame;
  // a new key each round starts the game over
  return <Game key={round} onEnd={onEnd} />;
}
