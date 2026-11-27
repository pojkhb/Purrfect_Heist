import { useRef } from "react";
import { Footprints, Hand, PawPrint, Scissors, Swords, Volume2, Zap } from "lucide-react";
import { t } from "@/game/data/localization.js";

const BASE =
  "pointer-events-auto flex touch-none select-none flex-col items-center justify-center gap-0.5 rounded-full border shadow-md active:scale-95";
const PLAIN = `${BASE} h-14 w-14 border-[#e8b45a]/50 bg-card/90 text-foreground active:bg-secondary`;

function Face({ icon: Icon, label, big }) {
  return (
    <>
      <Icon className={big ? "h-6 w-6" : "h-5 w-5"} />
      <span className="text-[9px] font-semibold leading-none">{label}</span>
    </>
  );
}

// tapped once
function Tap({ icon, label, onTap, className = PLAIN, big }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={className}
      onPointerDown={(e) => {
        e.preventDefault();
        onTap();
      }}
    >
      <Face icon={icon} label={label} big={big} />
    </button>
  );
}

// held down: on while the finger stays, off once when it lifts or slides away
function Hold({ icon, label, onHold }) {
  const down = useRef(false);
  const off = () => {
    if (!down.current) return;
    down.current = false;
    onHold(false);
  };
  return (
    <button
      type="button"
      aria-label={label}
      className={PLAIN}
      onPointerDown={(e) => {
        e.preventDefault();
        down.current = true;
        onHold(true);
      }}
      onPointerUp={off}
      onPointerCancel={off}
      onPointerLeave={off}
    >
      <Face icon={icon} label={label} />
    </button>
  );
}

/* The touch buttons: one column on the right edge (two on a short, landscape screen), with the big Use
   button at the bottom where the thumb rests. The left half of the screen is the joystick. */
export default function TouchControls({ onInteract, onRun, onForm, onSneak, onSeam, onMeow, onAttack, showAttack }) {
  return (
    <div
      className={`pointer-events-none absolute bottom-4 right-3 z-20 grid select-none justify-items-center gap-2 ${
        showAttack ? "[@media(max-height:560px)]:grid-cols-3" : "[@media(max-height:560px)]:grid-cols-2"
      }`}
    >
      {showAttack && (
        <Tap
          icon={Swords}
          label={t("touch.attack")}
          onTap={onAttack}
          className={`${BASE} h-14 w-14 border-[#ffd27a] bg-[#c9733a] text-[#fff1cf]`}
        />
      )}
      <Tap icon={Scissors} label={t("touch.seam")} onTap={onSeam} />
      <Hold icon={Volume2} label={t("touch.meow")} onHold={onMeow} />
      <Tap icon={PawPrint} label={t("touch.form")} onTap={onForm} />
      <Hold icon={Footprints} label={t("touch.sneak")} onHold={onSneak} />
      <Hold icon={Zap} label={t("touch.run")} onHold={onRun} />
      <Tap
        icon={Hand}
        label={t("touch.interact")}
        onTap={onInteract}
        big
        className={`${BASE} h-16 w-16 border-[#e8b45a] bg-primary text-primary-foreground`}
      />
    </div>
  );
}
