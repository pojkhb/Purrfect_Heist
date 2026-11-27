import { Crown, Hand, Moon, PawPrint, Scissors, Lock, Sun, Swords } from "lucide-react";
import { t } from "@/game/data/localization.js";
import {
  BowlIcon,
  CanIcon,
  DogFace,
  FishboneIcon,
  FormIcon,
  HeartIcon,
  KeyIcon,
  SeamIcon,
  SteamIcon,
} from "@/components/game/HudIcons";

const FORMS = ["normal", "tiny", "giant", "liquid", "shadow"];

// the panels share one look: dark wood with a brass edge
const PANEL =
  "rounded-2xl border-2 border-[#8a5a2c] bg-[#2a1a12]/85 shadow-[0_6px_18px_rgba(0,0,0,0.45),inset_0_0_0_1px_rgba(232,180,90,0.25)] backdrop-blur";

// Miru now: a big face of the current form inside a ring that is the wonder (energy) left,
// and the five form tiles (keys 1-5) with their own faces; the ones still to find are padlocked
function FormPanel({ snap }) {
  const pct = Math.max(0, Math.min(1, snap.energy / snap.maxEnergy));
  const R = 27;
  const C = 2 * Math.PI * R;
  const ring = snap.tired ? "#8a8a8a" : pct < 0.2 ? "#e5484d" : snap.running ? "#f2c14e" : "#7fd0b8";
  const known = snap.formsKnown || {};
  return (
    <div className={`${PANEL} flex items-center gap-2.5 py-1.5 pl-1.5 pr-2.5`}>
      <div className="relative h-[64px] w-[64px] shrink-0">
        <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="32" cy="32" r={R} fill="#1a0f0a" stroke="rgba(255,255,255,0.12)" strokeWidth="5" />
          <circle
            cx="32"
            cy="32"
            r={R}
            fill="none"
            stroke={ring}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={`${C * pct} ${C}`}
            style={{ transition: "stroke-dasharray 150ms linear" }}
          />
        </svg>
        <FormIcon form={snap.form} className="absolute inset-[9px] h-[46px] w-[46px] drop-shadow" />
      </div>
      <div className="min-w-0">
        <div className="flex items-baseline gap-2">
          <span className="font-heading text-[15px] font-extrabold leading-none text-[#fff1cf]">{snap.formName}</span>
          <span className="text-[10px] font-semibold tabular-nums leading-none text-[#f6e7c8]/60">
            {Math.round(snap.energy)}/{snap.maxEnergy}
          </span>
        </div>
        <div className="mt-1.5 flex gap-1">
          {FORMS.map((k, i) => {
            const ok = k === "normal" || known[k];
            const on = snap.form === k;
            return (
              <span
                key={k}
                title={ok ? t(`hud.form.${k}`) : t("hud.formLocked")}
                className={`relative grid h-[30px] w-[30px] place-items-center rounded-lg border transition-transform ${
                  on
                    ? "-translate-y-0.5 border-[#ffd27a] bg-[#c8352b] shadow-[0_3px_0_#6e140e]"
                    : ok
                      ? "border-[#8a5a2c] bg-[#3a2418]"
                      : "border-[#5b3a22] bg-[#1f140e]"
                }`}
              >
                <FormIcon form={k} className={`h-[24px] w-[24px] ${ok ? "" : "opacity-30 grayscale"}`} />
                <span
                  className={`absolute -left-1 -top-1 grid h-3.5 min-w-3.5 place-items-center rounded-full px-0.5 font-mono text-[9px] font-bold leading-none ${
                    on ? "bg-[#ffd27a] text-[#3a2410]" : "bg-[#5b3a22] text-[#f6e7c8]"
                  }`}
                >
                  {i + 1}
                </span>
                {!ok && <Lock className="absolute h-3 w-3 text-[#f6e7c8]/80" aria-label={t("hud.formLocked")} />}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Miru's hearts
function Hearts({ hp, max }) {
  if (!max) return null;
  return (
    <div className="mb-1.5 flex items-center gap-0.5" aria-label={`${t("hud.hearts")} ${hp}/${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <HeartIcon key={i} full={i < hp} className={`h-6 w-6 drop-shadow ${i < hp ? "" : "opacity-80"}`} />
      ))}
    </div>
  );
}

// a dog's face with its mood in a little bubble: Zz calm, ? curious, ... searching, ! chasing
const MOOD = {
  "!": { text: "!", cls: "bg-[#e5484d] text-white animate-pulse" },
  "?": { text: "?", cls: "bg-[#f2c14e] text-[#3a2410]" },
  "...": { text: "…", cls: "bg-[#f2c14e] text-[#3a2410]" },
};
function DogChip({ label, nameKey }) {
  const kind = String(nameKey || "hud.ashou").split(".").pop();
  const m = MOOD[label] || { text: "Zz", cls: "bg-[#3f7f78] text-[#e9fbf6]" };
  return (
    <span className={`${PANEL} relative flex items-center gap-1.5 py-1 pl-1 pr-2.5`} title={`${t(nameKey)}: ${label}`}>
      <DogFace kind={kind} className="h-7 w-7" />
      <span className="text-[10px] font-bold leading-none text-[#f6e7c8] [@media(max-height:560px)]:hidden">{t(nameKey)}</span>
      <span
        className={`absolute -right-1.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full px-1 text-[9px] font-extrabold leading-none shadow ${m.cls}`}
      >
        {m.text}
      </span>
    </span>
  );
}

// a small icon chip (the bowl, the can, the key, the steam, the fishbone)
function Chip({ icon, text, tone = "", title }) {
  return (
    <span className={`${PANEL} flex items-center gap-1.5 py-1 pl-1 pr-2.5 ${tone}`} title={title || text}>
      {icon}
      <span className="text-[10px] font-bold leading-none text-[#f6e7c8]">{text}</span>
    </span>
  );
}

// the key line: each "KEYS word" pair becomes a keycap and its word
function HintKeys({ text }) {
  const items = String(text || "")
    .split(" · ")
    .map((part) => {
      const i = part.lastIndexOf(" ");
      return i > 0 ? { k: part.slice(0, i), w: part.slice(i + 1) } : { k: "", w: part };
    });
  return (
    <div className="mt-2 inline-flex max-w-[340px] flex-wrap gap-x-2 gap-y-1 rounded-lg bg-black/45 px-2 py-1 backdrop-blur-sm">
      {items.map((it) => (
        <span key={it.k + it.w} className="flex items-center gap-1 text-[10px] font-semibold text-[#f6e7c8]/85 drop-shadow">
          {it.k && (
            <span className="rounded border-b-2 border-[#a96f1f] bg-[#f2c14e] px-1 py-px font-mono text-[9px] font-bold leading-tight text-[#3a2410]">
              {it.k}
            </span>
          )}
          {it.w}
        </span>
      ))}
    </div>
  );
}

// a boss fight: the name and a bar in segments, top centre
function BossBar({ bar, scale }) {
  const pct = Math.max(0, Math.min(100, (bar.hp / bar.max) * 100));
  return (
    <div
      className="pointer-events-none absolute left-1/2 top-3 z-20 w-[min(30rem,70vw)] select-none"
      style={{ transform: `translateX(-50%) scale(${scale})`, transformOrigin: "top center" }}
    >
      <div className="flex items-center justify-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#ffe3b3] drop-shadow">
        {bar.big && <Crown className="h-4 w-4 text-[#ffd27a]" />}
        {bar.name}
        {!bar.big && <span className="font-medium normal-case tracking-normal text-[#ffe3b3]/70">· {t("boss.patience")}</span>}
      </div>
      <div className="relative mt-1 h-3.5 overflow-hidden rounded-full border-2 border-[#3a1414] bg-[#2a0f0f]/85 shadow-lg">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#c0392b] via-[#e74c3c] to-[#f39c12] transition-[width] duration-300"
          style={{ width: `${pct}%` }}
        />
        {Array.from({ length: (bar.segs || bar.max) - 1 }, (_, i) => (
          <span
            key={i}
            className="absolute top-0 h-full w-[2px] bg-[#2a0f0f]"
            style={{ left: `${((i + 1) / (bar.segs || bar.max)) * 100}%` }}
          />
        ))}
      </div>
    </div>
  );
}

// a boss walks on: black bars close in while the camera holds on their face, and a signboard names them
function BossIntro({ cine, scale, onSkip, touch }) {
  const bar = `${(cine.k * 12).toFixed(2)}vh`;
  const shade = "drop-shadow-[0_2px_2px_rgba(0,0,0,0.85)]";
  return (
    <div className="absolute inset-0 z-30 cursor-pointer select-none" onClick={onSkip}>
      <div className="absolute inset-x-0 top-0 bg-black transition-[height] duration-100 ease-linear" style={{ height: bar }} />
      <div
        className="absolute inset-x-0 bottom-0 bg-black transition-[height] duration-100 ease-linear"
        style={{ height: bar }}
      />
      <div className="absolute bottom-[15vh] left-[5vw]" style={{ transform: `scale(${scale})`, transformOrigin: "bottom left" }}>
        <div
          className={`transition-all duration-500 ease-out ${cine.show ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"}`}
        >
          <span className="tw-stamp inline-block bg-[#f5e9cf] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-[0.2em]">
            {cine.big ? t("boss.cine.big") : t("boss.cine.mini")}
          </span>
          <div className="mt-2">
            <span className="tw-sign font-sign inline-block rounded-md px-5 py-1.5 text-3xl sm:text-5xl">{cine.name}</span>
          </div>
          <div className={`mt-2 text-sm font-bold uppercase tracking-[0.16em] text-[#ffe3b3] sm:text-base ${shade}`}>
            {cine.title}
          </div>
          <div className={`mt-1 max-w-[min(28rem,80vw)] text-sm italic text-[#fff3dc]/90 ${shade}`}>{cine.quote}</div>
          <div className="mt-2 h-2.5 w-[min(18rem,60vw)] overflow-hidden rounded-full border-2 border-[#3a1414] bg-[#2a0f0f]/85">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#c0392b] via-[#e74c3c] to-[#f39c12] transition-[width] delay-300 duration-1000 ease-out"
              style={{ width: cine.show ? "100%" : "0%" }}
            />
          </div>
        </div>
      </div>
      <div
        className="absolute bottom-[3vh] right-4 flex items-center gap-2 text-[12px] font-semibold text-white/75"
        style={{ opacity: cine.k }}
      >
        <span className="grid h-6 min-w-6 place-items-center rounded-md border-b-[3px] border-[#a96f1f] bg-[#f2c14e] px-1.5 font-mono text-[12px] font-bold text-[#3a2410]">
          {touch ? <Hand className="h-3.5 w-3.5" /> : "E"}
        </span>
        {t(touch ? "boss.cine.tapSkip" : "boss.cine.skip")}
      </div>
    </div>
  );
}

// what the keys do right here (bottom centre, above the captions)
// on touch the keycap shows the button that does it: Use (E), Seam (R), Form (1-5)
const TOUCH_ICON = { E: Hand, R: Scissors, F: Swords };

function KeyPrompts({ keys, scale, touch }) {
  if (!keys || !keys.length) return null;
  return (
    <div
      className="pointer-events-none absolute bottom-36 left-1/2 z-20 flex max-w-[calc(100vw-6rem)] select-none flex-wrap justify-center gap-2 max-sm:bottom-[13.5rem]"
      style={{ transform: `translateX(-50%) scale(${scale})`, transformOrigin: "bottom center" }}
    >
      {keys.map((k) => (
        <span
          key={k.k + k.text}
          className="flex items-center gap-2 rounded-full border border-[#e8b45a]/60 bg-black/60 py-1 pl-1 pr-3 text-[13px] font-semibold text-[#fff3dc] shadow-lg backdrop-blur"
        >
          <span className="grid h-7 min-w-7 place-items-center rounded-md border-b-[3px] border-[#a96f1f] bg-[#f2c14e] px-1.5 font-mono text-[13px] font-bold text-[#3a2410]">
            {touch ? (() => {
              const Icon = TOUCH_ICON[k.k] || PawPrint;
              return <Icon className="h-4 w-4" />;
            })() : k.k}
          </span>
          {k.text}
        </span>
      ))}
    </div>
  );
}

export default function Hud({ snap, ui = 1, lockHint = false, touch = false, onSkip }) {
  if (!snap) return null;
  if (snap.cine) return <BossIntro cine={snap.cine} scale={ui} onSkip={onSkip} touch={touch} />;
  return (
    <>
      {snap.bossBar && <BossBar bar={snap.bossBar} scale={ui} />}
      <KeyPrompts keys={snap.keys} scale={ui} touch={touch} />
      {snap.clock && (
        <div
          className="pointer-events-none absolute right-3 z-10 flex select-none items-center gap-1.5 rounded-full border border-[#e8b45a]/50 bg-black/55 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-[#fff3dc] backdrop-blur"
          style={{
            top: `calc(0.75rem + ${(snap.mapPx || Math.round(168 * ui)) + 6}px)`,
            transform: `scale(${ui})`,
            transformOrigin: "top right",
          }}
        >
          {snap.daytime ? <Sun className="h-3.5 w-3.5 text-[#ffd27a]" /> : <Moon className="h-3.5 w-3.5 text-[#cfe0ff]" />}
          {snap.clock}
        </div>
      )}
      {lockHint && !snap.mouseLocked && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 translate-y-10 select-none rounded-full bg-black/55 px-3 py-1 text-[11px] font-medium text-[#fff3dc]/90 backdrop-blur">
          {t("hud.lockHint")}
        </div>
      )}
      <div
        className={`pointer-events-none absolute bottom-4 left-4 select-none ${touch ? "max-w-[calc(100vw-6.5rem)]" : ""}`}
        style={{ transform: `scale(${ui})`, transformOrigin: "bottom left" }}
      >
        <div className="origin-bottom-left [@media(max-height:560px)]:scale-[0.72]">
        <Hearts hp={snap.hp} max={snap.maxHp} />
        {snap.formsKnown && <FormPanel snap={snap} />}
        <div className="mt-2 flex max-w-[360px] flex-wrap items-center gap-2">
          {snap.hasDogs && <DogChip label={snap.dogLabel} nameKey={snap.dogKey} />}
          {snap.hasDogs && snap.bibiLabel && <DogChip label={snap.bibiLabel} nameKey={snap.dog2Key} />}
          {snap.hasDogs && snap.paopaoLabel && <DogChip label={snap.paopaoLabel} nameKey={snap.dog3Key} />}
          {(snap.bone > 0 || snap.friend) && (
            <Chip
              icon={<FishboneIcon level={snap.bone} className="h-7 w-9" />}
              text={snap.bone > 0 ? t("hud.boneLv", { n: snap.bone }) : t("hud.bone")}
              tone={snap.bone >= 5 ? "border-[#ffd25a]" : ""}
              title={`${t("hud.bone")} ${snap.bone}/5`}
            />
          )}
          {snap.friend && !snap.friend.helped && snap.friend.need > 0 && snap.friend.found > 0 && (
            <Chip
              icon={<PawPrint className="h-4 w-4 text-[#ffd27a]" />}
              text={t("hud.friend", { name: snap.friend.name, n: snap.friend.found, need: snap.friend.need })}
            />
          )}
          {snap.bowls > 0 && (
            <Chip icon={<BowlIcon className="h-6 w-6" />} text={`${snap.bowls}/2`} title={t("hud.bowlClue", { n: snap.bowls })} />
          )}
          {snap.carried && <Chip icon={<CanIcon className="h-6 w-6" />} text={t("hud.carrying")} />}
          {snap.hasLatch && <Chip icon={<KeyIcon className="h-6 w-6" />} text={t("hud.latch")} />}
          {snap.steamOn && <Chip icon={<SteamIcon className="h-6 w-6" />} text={t("hud.steam")} tone="border-sky-300" />}
          {snap.canWarn && (
            <Chip icon={<CanIcon className="h-6 w-6 animate-pulse" />} text={t("hud.canWarn")} tone="border-[#e5484d]" />
          )}
          {snap.seamPair && (
            <Chip
              icon={<SeamIcon className="h-6 w-6" />}
              text={t("hud.seamStatus", { uses: snap.seamPair.uses, time: Math.ceil(snap.seamPair.time) })}
            />
          )}
        </div>
        {/* Miru's own message (red), else the keyboard keys (a touch screen has no keys to show) */}
        {snap.alert ? (
          <p className="mt-2 inline-block max-w-[300px] rounded-lg bg-[#c8352b] px-2.5 py-1 text-[11px] font-bold leading-snug text-[#fff1cf] shadow">
            {snap.hint}
          </p>
        ) : (
          !touch && snap.hintKeys && <HintKeys text={snap.hint} />
        )}
        </div>
      </div>
    </>
  );
}
