import { useCallback, useEffect, useState } from "react";
import { Gamepad2, X } from "lucide-react";
import { t } from "@/game/data/localization.js";
import { audio } from "@/game/audio.js";
import MiniGame from "@/components/game/MiniGames";
import { FishboneIcon, FriendFace } from "@/components/game/HudIcons";

/* A cat friend's window (the game is paused under it): their face, name and what they say, then their
   street game, then the result. Winning the first time adds one link to Miru's fishbone.
   info comes from game.friends.talk(); onWin() returns { first, level }; onClose() resumes the game. */
export default function FriendWindow({ info, onWin, onClose }) {
  // talk -> play -> result
  const [stage, setStage] = useState("talk");
  const [round, setRound] = useState(0);
  const [result, setResult] = useState(null);

  // Esc closes the window (and never opens the pause menu behind it)
  useEffect(() => {
    const down = (e) => {
      if (e.code !== "Escape") return;
      e.preventDefault();
      e.stopPropagation();
      onClose();
    };
    window.addEventListener("keydown", down, true);
    return () => window.removeEventListener("keydown", down, true);
  }, [onClose]);

  const play = () => {
    audio.sfx("click");
    setResult(null);
    setRound((r) => r + 1);
    setStage("play");
  };

  const ended = useCallback(
    (won) => {
      let reward = null;
      if (won) reward = onWin ? onWin() : null;
      setResult({ won: !!won, reward });
      setStage("result");
    },
    [onWin],
  );

  const line =
    stage === "result" ? t(`npc.${info.id}.${result && result.won ? "win" : "lose"}`) : info.line;

  return (
    <div className="absolute inset-0 z-40 grid place-items-center overflow-y-auto bg-black/55 p-3 backdrop-blur-[2px]">
      <div className="tw-board relative w-full max-w-[520px] rounded-2xl p-3 text-[#f6e7c8] animate-in fade-in zoom-in-95 duration-200 sm:p-4">
        <button
          type="button"
          onClick={onClose}
          aria-label={t("mg.close")}
          className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full border border-[#8a5a2c] bg-[#3a2418] text-[#f6e7c8] hover:bg-[#5b3a24]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* who is talking (while a game is up on a short screen, the game gets the room) */}
        <div className={`flex items-start gap-3 pr-8 ${stage === "play" ? "[@media(max-height:560px)]:hidden" : ""}`}>
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full border-2 border-[#e8b45a] bg-[#f5e9cf] shadow-inner">
            <FriendFace kind={info.kind} className="h-14 w-14" />
          </div>
          <div className="min-w-0">
            <div className="font-heading text-lg font-extrabold leading-tight text-[#fff1cf]">{info.name}</div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#e8b45a]">{info.title}</div>
            {stage !== "play" && (
              <p className="tw-paper relative mt-2 rounded-xl px-3 py-2 text-[13px] leading-snug shadow">
                <span className="absolute -left-1.5 top-3 h-3 w-3 rotate-45 bg-[#f5e9cf]" />
                {line}
              </p>
            )}
          </div>
        </div>

        {stage === "play" && (
          <div className="mt-3">
            <div className="mb-1 flex items-center gap-2 font-heading text-[15px] font-bold text-[#ffd27a]">
              <Gamepad2 className="h-4 w-4" />
              {info.gameName}
            </div>
            <p className="mb-2 text-[11px] leading-snug text-[#f6e7c8]/80 [@media(max-height:560px)]:line-clamp-2">
              {t(`game.${info.game}.how`, { s: "7.0" })}
            </p>
            <div className="tw-paper rounded-xl p-2">
              <MiniGame id={info.game} round={round} onEnd={ended} />
            </div>
            <p className="mt-1.5 text-center text-[10px] text-[#f6e7c8]/50 [@media(max-height:560px)]:hidden">{t("mg.escHint")}</p>
          </div>
        )}

        {stage === "result" && result && (
          <div className="mt-3 flex flex-col items-center gap-2 text-center">
            <div className={`font-sign text-2xl ${result.won ? "text-[#ffd27a]" : "text-[#f6e7c8]/80"}`}>
              {result.won ? t("mg.win") : t("mg.lose")}
            </div>
            {result.won && result.reward && result.reward.first && (
              <div className="flex items-center gap-2 rounded-full border-2 border-[#e8b45a] bg-[#3a2418] px-3 py-1">
                <FishboneIcon level={result.reward.level} className="h-8 w-11" />
                <span className="text-[13px] font-bold text-[#fff1cf]">
                  {result.reward.level >= 5 ? t("mg.rewardGold") : t("mg.reward", { n: result.reward.level })}
                </span>
              </div>
            )}
            {result.won && result.reward && !result.reward.first && (
              <div className="text-[11px] text-[#f6e7c8]/70">{t("mg.replay")}</div>
            )}
          </div>
        )}

        {/* buttons */}
        <div className="mt-3 flex flex-wrap justify-end gap-2">
          {stage === "talk" && info.canPlay && (
            <button type="button" onClick={play} className="tw-sign flex items-center gap-1.5 rounded-lg px-5 py-2 font-heading text-sm font-bold hover:brightness-110">
              <Gamepad2 className="h-4 w-4" />
              {t("mg.play")} · {info.gameName}
            </button>
          )}
          {stage === "talk" && !info.canPlay && (
            <span className="rounded-lg border border-[#8a5a2c] px-3 py-2 text-[12px] font-semibold text-[#f6e7c8]/80">
              {t("mg.need", { n: info.found, need: info.need })}
            </span>
          )}
          {stage === "result" && (
            <button type="button" onClick={play} className="rounded-lg border border-[#8a5a2c] bg-[#4a2f1e] px-4 py-2 text-sm font-semibold hover:bg-[#5b3a24]">
              {t("mg.again")}
            </button>
          )}
          <button
            type="button"
            onClick={stage === "play" ? () => setStage("talk") : onClose}
            className="rounded-lg border border-[#8a5a2c] bg-[#4a2f1e] px-4 py-2 text-sm font-semibold hover:bg-[#5b3a24]"
          >
            {stage === "play" ? t("mg.back") : stage === "result" ? t("mg.close") : t("mg.later")}
          </button>
        </div>
      </div>
    </div>
  );
}
