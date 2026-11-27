import { t } from "@/game/data/localization.js";

/* Top-left objective, its one-line hint and the alert level (the key prompts live in the HUD). */
export default function ObjectivePanel({ snap, ui = 1 }) {
  if (!snap || !snap.objective) return null;
  const hunt = snap.alertLabel === t("objective.alert.hunt");
  const stir = !hunt && snap.alertLabel === t("objective.alert.stir");
  return (
    <div
      className="pointer-events-none absolute left-3 top-3 z-10 w-[19rem] max-w-[calc(100vw-9rem)] select-none"
      style={{ transform: `scale(${ui})`, transformOrigin: "top left" }}
    >
      <div className="rounded-xl border border-border bg-card/90 p-3 shadow-sm backdrop-blur">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {t("objective.title")} {snap.objectiveStep + 1}/{snap.objectiveCount}
          </span>
          <span
            className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold leading-none ${
              hunt
                ? "border-destructive bg-destructive/10 text-destructive"
                : stir
                  ? "border-amber-300 bg-amber-100 text-amber-900"
                  : "border-border bg-secondary text-secondary-foreground"
            }`}
          >
            {snap.alertLabel}
          </span>
        </div>
        <p className="mt-1.5 text-[13px] font-semibold leading-snug text-foreground">{snap.objective}</p>
        <p className="mt-1 text-[11px] leading-snug text-muted-foreground">{snap.objectiveHint}</p>
      </div>
    </div>
  );
}