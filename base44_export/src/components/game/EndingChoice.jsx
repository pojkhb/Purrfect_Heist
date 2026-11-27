import { Button } from "@/components/ui/button";
import { t } from "@/game/data/localization.js";

/* The Warden's last question: two ways to end the run. */
export default function EndingChoice({ choice, onPick }) {
  if (!choice) return null;
  return (
    <div className="absolute inset-0 z-20 grid place-items-center bg-background/70 px-6 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-xl border border-border bg-card p-6 text-center shadow-lg">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {t("ft.choice.title")}
        </p>
        <p className="mt-2 text-sm text-card-foreground">{t("ft.choice.line")}</p>
        <div className="mt-5 flex flex-col gap-2">
          <Button onClick={() => onPick("share")}>{t(choice.a)}</Button>
          <Button variant="outline" onClick={() => onPick("keep")}>
            {t(choice.b)}
          </Button>
        </div>
      </div>
    </div>
  );
}