import { t } from "@/game/data/localization.js";

const TONES = {
  Calm: "border-border bg-secondary text-secondary-foreground",
  "?": "border-amber-300 bg-amber-100 text-amber-900",
  "!": "border-red-300 bg-red-100 text-red-900",
};

export default function DogBadge({ label, name }) {
  return (
    <span
      className={`flex items-center gap-1.5 rounded-full border px-2 py-1 text-[10px] font-semibold leading-none shadow-sm ${
        TONES[label] || TONES.Calm
      }`}
    >
      <span className="text-muted-foreground">{t(name || "hud.ashou")}</span>
      <span>{label}</span>
    </span>
  );
}