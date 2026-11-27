import { Button } from "@/components/ui/button";
import { t } from "@/game/data/localization.js";

function clock(seconds) {
  const s = Math.max(0, Math.floor(seconds || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, "0")}`;
}

/* The chapter's results: a fun title, the run's numbers, replay or back to the title. */
export default function ResultsScreen({ data, onReplay, onTitle, onNext, nextLabel }) {
  if (!data) return null;
  const rows = [
    [t("results.time"), clock(data.time)],
    [t("results.spotted"), data.spotted],
    [t("results.captures"), data.captures],
    [t("results.seams"), data.seams],
    [t("results.bowls"), t("results.bowlsValue", { n: data.bowls })],
  ];
  return (
    <div className="absolute inset-0 z-30 grid place-items-center bg-background/80 px-5 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-xl border border-border bg-card p-6 text-center shadow-xl">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          {t(data.chapterKey || "results.chapter")}
        </p>
        <h2 className="mt-1.5 font-heading text-2xl font-semibold leading-tight">{t(data.titleKey)}</h2>
        <dl className="mt-4 divide-y divide-border rounded-lg border border-border text-left">
          {rows.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between px-3 py-1.5">
              <dt className="text-[11px] text-muted-foreground">{label}</dt>
              <dd className="text-[12px] font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 flex flex-col gap-2">
          {onNext && <Button onClick={onNext}>{nextLabel || t("results.next")}</Button>}
          <Button variant={onNext ? "outline" : "default"} onClick={onReplay}>
            {t("results.replay")}
          </Button>
          <Button variant="outline" onClick={onTitle}>
            {t("results.backToTitle")}
          </Button>
        </div>
        <p className="mt-4 text-[10px] leading-snug text-muted-foreground">{t("results.footer")}</p>
      </div>
    </div>
  );
}