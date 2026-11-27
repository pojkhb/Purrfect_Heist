import { Button } from "@/components/ui/button";
import { t } from "@/game/data/localization.js";

export default function DebugPanel({
  snap,
  frozen,
  onTestEnergy,
  onFreeze,
  onDiscoverAll,
  onSwitchLevel,
}) {
  const sandbox = snap && snap.levelId === "sandbox";
  return (
    <div className="pointer-events-auto absolute right-3 top-3 w-52 rounded-lg border border-border bg-card/95 p-2.5 font-mono text-[10px] leading-relaxed text-muted-foreground shadow-sm">
      <div className="mb-1 flex items-center justify-between">
        <span className="font-semibold text-foreground">{t("debug.title")}</span>
        <span>`</span>
      </div>
      {snap ? (
        <>
          <div>level {snap.levelId}</div>
          <div>fps {snap.fps}</div>
          <div>
            pos {snap.x.toFixed(2)} {snap.z.toFixed(2)} y{snap.feet.toFixed(2)}
          </div>
          <div>form {snap.form}</div>
          <div>energy {snap.energy.toFixed(1)}</div>
          <div>
            capsule r{snap.radius.toFixed(2)} h{snap.height.toFixed(2)}
          </div>
          <div className="mt-1 border-t border-border pt-1">
            <div>
              dog {snap.dogState} · susp {snap.suspicion.toFixed(2)}
            </div>
            <div>
              seen{" "}
              {snap.lastSeen
                ? `${snap.lastSeen.x.toFixed(1)} ${snap.lastSeen.z.toFixed(1)}`
                : "—"}
            </div>
            <div>
              path{" "}
              {snap.path && snap.path.next
                ? `${snap.path.left} → ${snap.path.next.x.toFixed(1)} ${snap.path.next.z.toFixed(1)}`
                : "—"}
            </div>
            <div>caught {snap.captures}</div>
          </div>
          <div className="mt-1 border-t border-border pt-1">
            <div>
              seam {snap.seamMode ? "mode" : snap.seamTraversal || "idle"}
              {snap.seamClawing ? " · clawing" : ""}
            </div>
            <div>
              pair{" "}
              {snap.seamPair
                ? `${snap.seamPair.uses}u ${snap.seamPair.time.toFixed(1)}s`
                : "—"}
            </div>
            <div>queued {snap.seamQueued || "—"}</div>
            <div>refused {snap.seamRefusal || "—"}</div>
            <div className="mt-1 grid grid-cols-4 gap-x-1">
              {(snap.seamAnchors || []).map((a) => (
                <span
                  key={a.id}
                  className={
                    a.active ? "font-semibold text-foreground" : a.discovered ? "" : "opacity-40"
                  }
                  title={a.discovered ? "discovered" : "undiscovered"}
                >
                  {a.id}
                </span>
              ))}
            </div>
          </div>
          {snap.objectiveStep >= 0 && (
            <div className="mt-1 border-t border-border pt-1">
              <div>
                step {snap.objectiveStep} · spotted {snap.spotted} · seams {snap.seamsUsed}
              </div>
              <div>
                bowls {snap.bowls} · alert {snap.alertLabel}
              </div>
            </div>
          )}
        </>
      ) : (
        <div>{t("debug.waiting")}</div>
      )}
      <Button size="sm" variant="outline" className="mt-2 h-6 w-full text-[10px]" onClick={onTestEnergy}>
        {t("debug.energy")}
      </Button>
      <Button size="sm" variant="outline" className="mt-1 h-6 w-full text-[10px]" onClick={onFreeze}>
        {frozen ? t("debug.unfreeze") : t("debug.freeze")}
      </Button>
      <Button size="sm" variant="outline" className="mt-1 h-6 w-full text-[10px]" onClick={onDiscoverAll}>
        {t("debug.discoverAll")}
      </Button>
      <Button size="sm" variant="outline" className="mt-1 h-6 w-full text-[10px]" onClick={onSwitchLevel}>
        {sandbox ? t("debug.tutorial") : t("debug.sandbox")}
      </Button>
    </div>
  );
}