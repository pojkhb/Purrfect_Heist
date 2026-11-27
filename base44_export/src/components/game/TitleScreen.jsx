import { useEffect, useState } from "react";
import { BookOpen, Check, ChevronRight, Info, Map as MapIcon, Play, Shell, Shirt, Soup, Timer, Volume2, VolumeX } from "lucide-react";
import CreditsDialog from "@/components/game/CreditsDialog";
import ClosetScreen, { MiruPreview } from "@/components/game/ClosetScreen";
import { t } from "@/game/data/localization.js";
import { clearedInfo, friendsHelped } from "@/game/save.js";
import { FRIEND_ORDER } from "@/game/data/npcs.js";
import { FishboneIcon, FriendFace } from "@/components/game/HudIcons";
import { hasBowl } from "@/game/bowls.js";
import { audio } from "@/game/audio.js";

const CHAPTERS = [
  { id: "jiufen", n: 1 },
  { id: "baihe", n: 2 },
  { id: "fort", n: 3 },
];

function clock(seconds) {
  const s = Math.max(0, Math.floor(seconds || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

const CONTROLS = [
  ["title.move", "title.moveValue"],
  ["title.look", "title.lookValue"],
  ["title.run", "title.runValue"],
  ["title.sneak", "title.sneakValue"],
  ["title.interact", "title.interactValue"],
  ["title.meow", "title.meowValue"],
  ["title.form", "title.formValue"],
  ["title.seam", "title.seamValue"],
  ["title.attack", "title.attackValue"],
  ["title.pause", "title.pauseValue"],
];

/* The title screen: the game's name, Play / Continue, the three chapters with what you have done in them,
   Miru in his current outfit (the Closet is one tap away), free roam, the story again, the keys and the credits. */
export default function TitleScreen({ onPlay, onFreeRoam, onStory, look, onLook }) {
  const [credits, setCredits] = useState(false);
  const [closet, setCloset] = useState(false);
  const [howTo, setHowTo] = useState(false);
  const [saved, setSaved] = useState({});
  const [friends, setFriends] = useState([]);
  const [sound, setSound] = useState(true);

  useEffect(() => {
    setSound(!audio.isMuted());
    return audio.onMute((m) => setSound(!m));
  }, []);

  // the save lives in this browser: read it after the first render, never during it
  useEffect(() => {
    const s = {};
    for (const c of CHAPTERS) s[c.id] = { clear: clearedInfo(c.id), bowl: hasBowl(c.id) };
    setSaved(s);
    setFriends(friendsHelped());
  }, []);

  const next = CHAPTERS.find((c) => !(saved[c.id] && saved[c.id].clear));
  const anyCleared = CHAPTERS.some((c) => saved[c.id] && saved[c.id].clear);
  const playId = next ? next.id : "jiufen";
  const playLabel = !anyCleared
    ? t("title.play")
    : next
      ? t("title.continueLevel", { name: t(`level.${next.id}`) })
      : t("title.playAgain");

  return (
    <div
      className="absolute inset-0 z-30 overflow-y-auto text-[#f6e7c8]"
      style={{
        background:
          "radial-gradient(90% 80% at 72% 40%, rgba(70,40,26,0.55) 0%, rgba(28,16,12,0.82) 55%, rgba(12,8,6,0.94) 100%)",
      }}
    >
      <button
        type="button"
        onClick={() => {
          audio.unlock();
          audio.setMuted(sound);
        }}
        aria-label={t("title.sound")}
        className="absolute right-4 top-4 z-10 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/25 px-3 py-1.5 text-[11px] font-medium text-[#f6e7c8]/80 backdrop-blur hover:bg-black/40"
      >
        {sound ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
        {sound ? t("title.soundOn") : t("title.soundOff")}
      </button>
      <div className="mx-auto flex min-h-full w-full max-w-6xl flex-col items-center gap-4 px-5 py-6 md:flex-row md:items-center md:gap-10 md:px-10">
        {/* Miru and the Closet */}
        <section className="flex w-full flex-col items-center md:order-last md:flex-1">
          {/* one preview at a time: while the Closet is open it shows its own big Miru */}
          <div className="h-[30vh] w-full max-w-[520px] md:h-[62vh]">
            {!closet && <MiruPreview look={look} className="h-full w-full cursor-grab active:cursor-grabbing" />}
          </div>
          <button
            type="button"
            onClick={() => setCloset(true)}
            className="tw-sign mt-1 flex items-center gap-2 rounded-full px-5 py-2 font-heading text-sm font-bold hover:brightness-110"
          >
            <Shirt className="h-4 w-4" />
            {t("title.closet")}
          </button>
          <p className="mt-1.5 hidden text-[10px] text-[#f6e7c8]/45 md:block">{t("title.dragHint")}</p>
        </section>

        {/* name, play and the chapters: a night-market snack stall's menu board */}
        <section className="tw-board relative w-full max-w-[470px] rounded-2xl px-4 pb-4 pt-9 md:px-5">
          {/* two paper lanterns hang from the top of the board */}
          {[0, 1].map((i) => (
            <span
              key={i}
              aria-hidden="true"
              className="pointer-events-none absolute -top-5 h-12 w-9 rounded-[45%] border-2 border-[#5a1712] bg-gradient-to-b from-[#ef5a43] to-[#b8261c] shadow-[0_0_24px_rgba(255,120,70,0.55)]"
              style={{ [i ? "right" : "left"]: "1.4rem" }}
            >
              <span className="absolute inset-x-1 top-1/2 h-px bg-[#5a1712]/50" />
              <span className="absolute -bottom-2 left-1/2 h-2 w-px -translate-x-1/2 bg-[#e8b45a]" />
            </span>
          ))}
          <div className="tw-sign rounded-lg px-4 py-3 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#ffd27a]">{t("title.kicker")}</p>
            <h1 className="font-sign mt-1 text-[1.9rem] leading-[1.05] text-[#fff1cf] [text-shadow:0_2px_0_#6e140e,0_0_18px_rgba(255,200,120,0.35)] md:text-[2.4rem]">
              {t("title.name")}
            </h1>
          </div>
          <p className="mt-3 text-center text-[13px] leading-relaxed text-[#f6e7c8]/80">{t("title.blurb")}</p>

          <button
            type="button"
            onClick={() => onPlay(playId)}
            className="tw-sign mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 font-heading text-lg font-bold transition-transform hover:-translate-y-0.5 hover:brightness-110"
          >
            <Play className="h-5 w-5 fill-current" />
            {playLabel}
          </button>

          <div className="tw-paper mt-4 grid gap-1 rounded-lg p-2 shadow-inner">
            {CHAPTERS.map((c) => {
              const info = saved[c.id] || {};
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onPlay(c.id)}
                  className="group flex items-center gap-3 rounded-md border-b border-dashed border-[#a0703c]/40 px-2 py-2 text-left transition-colors last:border-b-0 hover:bg-[#ecd9b4]"
                >
                  <span
                    className={`tw-stamp grid h-9 w-9 shrink-0 place-items-center font-heading text-base font-extrabold ${
                      info.clear ? "bg-[#c8352b] text-[#fff1cf]" : "bg-transparent"
                    }`}
                  >
                    {info.clear ? <Check className="h-4 w-4" /> : c.n}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline gap-2">
                      <span className="font-heading text-[15px] font-bold leading-tight text-[#3a2416]">{t(`level.${c.id}`)}</span>
                      <span className="tw-leader h-2 min-w-4 flex-1 self-center" />
                    </span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-[#6b4a32]">{t(`title.desc.${c.id}`)}</span>
                    {(info.clear || info.bowl) && (
                      <span className="mt-1 flex flex-wrap gap-1.5">
                        {info.clear && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#3f7f78]/15 px-2 py-0.5 text-[10px] font-semibold text-[#2f6b63]">
                            <Timer className="h-3 w-3" />
                            {t("title.best", { time: clock(info.clear.best) })}
                          </span>
                        )}
                        {info.bowl && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#c8352b]/12 px-2 py-0.5 text-[10px] font-semibold text-[#a3281f]">
                            <Soup className="h-3 w-3" />
                            {t("title.bowl")}
                          </span>
                        )}
                      </span>
                    )}
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[#a0703c] transition-transform group-hover:translate-x-0.5 group-hover:text-[#c8352b]" />
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-center text-[10px] text-[#f6e7c8]/55">{t("title.order")}</p>

          {/* the fishbone: one link per cat friend helped (one friend on every map) */}
          <div className="mt-3 rounded-lg border border-[#8a5a2c] bg-[#3a2418]/80 p-2.5">
            <div className="flex items-center gap-2">
              <FishboneIcon level={Math.min(5, friends.length)} className="h-8 w-12 shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="font-heading text-[13px] font-bold leading-tight text-[#ffd27a]">
                  {t("title.bone")} · {Math.min(5, friends.length)}/5
                </div>
                <div className="text-[10px] leading-snug text-[#f6e7c8]/65">{t("title.boneHint")}</div>
              </div>
            </div>
            <div className="mt-2 grid grid-cols-5 gap-1">
              {FRIEND_ORDER.map((f) => {
                const done = friends.includes(f.id);
                return (
                  <div key={f.id} className="flex flex-col items-center gap-0.5" title={t(`npc.${f.id}.name`)}>
                    <span
                      className={`relative grid h-10 w-10 place-items-center rounded-full border-2 ${
                        done ? "border-[#ffd27a] bg-[#f5e9cf]" : "border-[#5b3a22] bg-[#2a1a12]"
                      }`}
                    >
                      <FriendFace kind={f.id} className={`h-8 w-8 ${done ? "" : "opacity-40 grayscale"}`} />
                      {done && (
                        <span className="absolute -bottom-1 -right-1 grid h-4 w-4 place-items-center rounded-full bg-[#c8352b] text-[#fff1cf]">
                          <Check className="h-3 w-3" />
                        </span>
                      )}
                    </span>
                    <span className="max-w-full truncate text-[9px] font-semibold text-[#f6e7c8]/70">
                      {t(`npc.${f.id}.name`).split(" ").pop()}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {onFreeRoam && (
              <button
                type="button"
                onClick={() => onFreeRoam("market")}
                className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg border border-[#8a5a2c] bg-[#4a2f1e] px-2 py-2 text-xs font-semibold text-[#f6e7c8] shadow-sm hover:bg-[#5b3a24]"
              >
                <MapIcon className="h-3.5 w-3.5" />
                {t("title.freeRoam")}
              </button>
            )}
            {onFreeRoam && (
              <button
                type="button"
                onClick={() => onFreeRoam("penghu")}
                className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg border border-[#3f88b8] bg-[#173a52] px-2 py-2 text-xs font-semibold text-[#e6f6ff] shadow-sm hover:bg-[#1f4b69]"
              >
                <Shell className="h-3.5 w-3.5" />
                {t("title.freeRoam2")}
              </button>
            )}
            <button
              type="button"
              onClick={onStory}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-[#8a5a2c] bg-[#4a2f1e] px-2 py-2 text-xs font-semibold text-[#f6e7c8] shadow-sm hover:bg-[#5b3a24]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              {t("title.story")}
            </button>
            <button
              type="button"
              onClick={() => setHowTo((v) => !v)}
              className={`flex items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-xs font-semibold text-[#f6e7c8] shadow-sm hover:bg-[#5b3a24] ${
                howTo ? "border-[#e8b45a] bg-[#5b3a24]" : "border-[#8a5a2c] bg-[#4a2f1e]"
              }`}
            >
              <Info className="h-3.5 w-3.5" />
              {t("title.howTo")}
            </button>
          </div>

          {howTo && (
            <dl className="tw-paper mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 rounded-lg p-3 text-[11px] animate-in fade-in duration-200">
              {CONTROLS.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="font-bold text-[#3a2416]">{t(k)}</dt>
                  <dd className="text-[#6b4a32]">{t(v)}</dd>
                </div>
              ))}
            </dl>
          )}

          <button
            type="button"
            onClick={() => setCredits(true)}
            className="mt-3 w-full rounded-lg px-2 py-1.5 text-[11px] text-[#f6e7c8]/55 hover:text-[#f6e7c8]"
          >
            {t("credits.open")}
          </button>
        </section>
      </div>

      {closet && <ClosetScreen look={look} onChange={onLook} onClose={() => setCloset(false)} />}
      <CreditsDialog open={credits} onOpenChange={setCredits} />
    </div>
  );
}
