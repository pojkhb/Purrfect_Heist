import { Check, Scissors, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TUNING } from "@/game/data/tuning.js";
import { t } from "@/game/data/localization.js";

/* Seam mode panel: what to pick next, the cost or the reason, Confirm and Cancel. */
export default function SeamOverlay({ snap, onConfirm, onCancel }) {
  if (!snap || !snap.seamMode) return null;
  const check = snap.seamCheck;
  const clawing = !!snap.seamClawing;
  const reason = check && !check.ok ? check.reason : "";
  const warn = !!check && check.ok && check.dogWarn;
  const ready = !!check && check.ok;

  let line = t("seam.pickStart", { range: TUNING.seam.startRange });
  if (snap.seamStart && !snap.seamEnd) line = t("seam.pickExit", { start: snap.seamStart });
  else if (snap.seamStart && snap.seamEnd)
    line = ready
      ? t("seam.ready", { start: snap.seamStart, end: snap.seamEnd })
      : t("seam.selected", { start: snap.seamStart, end: snap.seamEnd });
  if (clawing) line = t("seam.clawing");

  return (
    <div className="pointer-events-none absolute left-1/2 top-40 z-10 w-[19rem] max-w-[86vw] -translate-x-1/2 select-none">
      <div className="rounded-xl border border-border bg-card/95 p-3 text-center shadow-lg backdrop-blur">
        <div className="flex items-center justify-center gap-1.5 text-xs font-semibold">
          <Scissors className="h-3.5 w-3.5" />
          {t("seam.title")}
        </div>
        <p className="mt-1 text-[11px] leading-snug text-muted-foreground">{line}</p>

        {(snap.seamAnchors || []).some((a) => a.discovered) && (
          <div className="mt-1.5 flex flex-wrap justify-center gap-1">
            {(snap.seamAnchors || [])
              .filter((a) => a.discovered)
              .map((a) => (
                <span
                  key={a.id}
                  className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                    a.active
                      ? "bg-primary text-primary-foreground"
                      : a.id === snap.seamStart || a.id === snap.seamEnd
                        ? "bg-secondary text-secondary-foreground"
                        : "bg-secondary/60 text-muted-foreground"
                  }`}
                >
                  {a.id}
                </span>
              ))}
          </div>
        )}

        {check && !clawing && (
          <p
            className={`mt-1 text-[11px] font-semibold ${
              reason ? "text-destructive" : warn ? "text-yellow-500" : "text-muted-foreground"
            }`}
          >
            {reason ||
              (warn
                ? t("seam.dogWarn")
                : check.cost === 0
                  ? t("seam.costFree")
                  : t("seam.cost", { cost: check.cost }))}
          </p>
        )}

        {clawing && (
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${Math.round((snap.seamCreating || 0) * 100)}%` }}
            />
          </div>
        )}

        <div className="mt-2 flex justify-center gap-2">
          <Button
            size="sm"
            className="h-7 gap-1 text-[11px]"
            disabled={!ready || clawing}
            onClick={onConfirm}
          >
            <Check className="h-3.5 w-3.5" />
            {t("seam.confirm")}
          </Button>
          <Button size="sm" variant="outline" className="h-7 gap-1 text-[11px]" onClick={onCancel}>
            <X className="h-3.5 w-3.5" />
            {t("seam.cancel")}
          </Button>
        </div>
      </div>
    </div>
  );
}