import { t } from "@/game/data/localization.js";

/* The hand-drawn Taiwan map unfolding out of the box when the can comes home. */
export default function MapUnlockCard() {
  return (
    <div className="pointer-events-none absolute inset-0 z-30 grid place-items-center bg-background/60 px-6 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-xl border border-border bg-card p-5 text-center shadow-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          {t("results.map")}
        </p>
        <svg viewBox="0 0 200 240" className="mx-auto mt-3 h-40 w-auto" aria-hidden="true">
          <path
            d="M104 14c26 8 38 46 30 92-6 34-24 60-44 66-20 6-36-8-40-38-5-40 4-82 22-104 9-11 20-18 32-16z"
            fill="#dcbd90"
            stroke="#6f5233"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M100 44c10 18 6 34 14 50 7 15 4 34-6 46"
            fill="none"
            stroke="#c9733a"
            strokeWidth="2.5"
            strokeDasharray="6 5"
            strokeLinecap="round"
          />
          {[
            [100, 44],
            [114, 94],
            [108, 140],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" fill="#c9733a" stroke="#6f5233" strokeWidth="1.6" />
          ))}
          <text x="100" y="228" textAnchor="middle" fontSize="13" fontWeight="700" fill="#6f5233">
            {t("world.mapTitle")}
          </text>
        </svg>
        <p className="mt-2 text-[12px] leading-snug text-muted-foreground">{t("results.mapLine")}</p>
      </div>
    </div>
  );
}