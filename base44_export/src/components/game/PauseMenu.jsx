import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useEffect, useState } from "react";
import { t } from "@/game/data/localization.js";
import { audio } from "@/game/audio.js";

const SIZES = [0.85, 1, 1.2, 1.4];

export default function PauseMenu({
  onResume,
  onRestart,
  assist,
  onAssist,
  onTitle,
  uiScale = 1,
  onUiScale,
  mouseLock = true,
  onMouseLock,
  showMouse = true,
}) {
  const [sound, setSound] = useState(true);
  useEffect(() => {
    setSound(!audio.isMuted());
    return audio.onMute((m) => setSound(!m));
  }, []);
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-background/70 px-6 backdrop-blur-sm">
      <div className="w-full max-w-xs rounded-xl border border-border bg-card p-6 text-center shadow-lg">
        <h2 className="font-heading text-xl font-semibold">{t("pause.title")}</h2>
        <p className="mt-1 text-xs text-muted-foreground">{t("pause.line")}</p>
        <div className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2 text-left">
          <div>
            <p className="text-xs font-semibold leading-none">{t("pause.assist")}</p>
            <p className="mt-1 text-[10px] leading-snug text-muted-foreground">{t("pause.assistHint")}</p>
          </div>
          <Switch checked={!!assist} onCheckedChange={onAssist} />
        </div>
        <div className="mt-2 flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2 text-left">
          <div>
            <p className="text-xs font-semibold leading-none">{t("pause.sound")}</p>
            <p className="mt-1 text-[10px] leading-snug text-muted-foreground">{t("pause.soundHint")}</p>
          </div>
          <Switch checked={sound} onCheckedChange={(v) => audio.setMuted(!v)} />
        </div>
        {showMouse && onMouseLock && (
          <div className="mt-2 flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2 text-left">
            <div>
              <p className="text-xs font-semibold leading-none">{t("pause.mouse")}</p>
              <p className="mt-1 text-[10px] leading-snug text-muted-foreground">{t("pause.mouseHint")}</p>
            </div>
            <Switch checked={!!mouseLock} onCheckedChange={onMouseLock} />
          </div>
        )}
        {onUiScale && (
          <div className="mt-2 rounded-lg border border-border px-3 py-2 text-left">
            <p className="text-xs font-semibold leading-none">{t("pause.uiSize")}</p>
            <div className="mt-2 grid grid-cols-4 gap-1">
              {SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => onUiScale(s)}
                  className={`rounded-md border px-1 py-1 text-[11px] font-semibold ${
                    Math.abs(uiScale - s) < 0.01
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-secondary text-secondary-foreground hover:bg-accent"
                  }`}
                >
                  {Math.round(s * 100)}%
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="mt-3 flex flex-col gap-2">
          <Button onClick={onResume}>{t("pause.resume")}</Button>
          <Button variant="outline" onClick={onRestart}>
            {t("pause.restart")}
          </Button>
          {onTitle && (
            <Button variant="ghost" onClick={onTitle}>
              {t("pause.backToTitle")}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}