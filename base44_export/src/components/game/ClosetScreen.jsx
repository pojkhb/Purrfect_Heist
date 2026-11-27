import { useEffect, useRef, useState } from "react";
import { Check, RotateCcw, Shuffle } from "lucide-react";
import { t } from "@/game/data/localization.js";
import { CLOSET, DEFAULT_LOOK } from "@/game/models/cosmetics.js";

/* Miru on a little cushion in his own small canvas: the title screen and the Closet both show him.
   He turns slowly by himself; drag to turn him. A new outfit gets a happy little hop. */
export function MiruPreview({ look, className }) {
  const hostRef = useRef(null);
  const lookRef = useRef(look);
  const apiRef = useRef(null);

  // only a real outfit change re-dresses him (a new object with the same pieces does not)
  const lookKey = look ? [look.outfit, look.hat, look.back, look.face, look.scarf].join("|") : "";
  useEffect(() => {
    lookRef.current = look;
    if (apiRef.current) apiRef.current.setLook(look);
  }, [lookKey]);

  useEffect(() => {
    let alive = true;
    let raf = 0;
    let ro = null;
    let renderer = null;
    let scene = null;
    let detach = () => {};
    (async () => {
      const THREE = await import("three");
      const [{ setupStoryLook }, { createMiro }, { dressMiro }] = await Promise.all([
        import("@/game/models/kit.js"),
        import("@/game/models/miro.js"),
        import("@/game/models/cosmetics.js"),
      ]);
      const host = hostRef.current;
      if (!alive || !host) return;
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.style.display = "block";
      renderer.domElement.style.touchAction = "none";
      host.appendChild(renderer.domElement);
      scene = new THREE.Scene();
      const lights = setupStoryLook(THREE, renderer, scene, { hemi: 0.95, sunI: 1.5 });
      lights.sun.position.set(2.5, 5, 4);
      lights.sun.shadow.camera.left = lights.sun.shadow.camera.bottom = -1.5;
      lights.sun.shadow.camera.right = lights.sun.shadow.camera.top = 1.5;
      lights.sun.shadow.mapSize.set(1024, 1024);
      const warm = new THREE.PointLight("#ffb86b", 1.4, 4, 2);
      warm.position.set(-0.9, 0.9, 1.2);
      scene.add(warm);

      // the cushion: a round pad with an orange rim
      const pad = new THREE.Mesh(
        new THREE.CylinderGeometry(0.46, 0.5, 0.07, 48),
        new THREE.MeshStandardMaterial({ color: "#e9d3ab", roughness: 0.9 }),
      );
      pad.position.y = -0.035;
      pad.receiveShadow = true;
      scene.add(pad);
      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(0.48, 0.018, 10, 64),
        new THREE.MeshStandardMaterial({ color: "#c9733a", roughness: 0.7 }),
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.0;
      scene.add(rim);

      const miro = createMiro(THREE, {});
      scene.add(miro.root);
      const dress = dressMiro(THREE, miro, lookRef.current || DEFAULT_LOOK);
      let hop = 0;
      apiRef.current = {
        setLook(l) {
          dress.set(l || DEFAULT_LOOK);
          hop = 1.1;
        },
      };

      const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 50);
      const fit = () => {
        const w = host.clientWidth || 300;
        const h = host.clientHeight || 300;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        // keep Miru and his tallest hat in frame on narrow and wide boxes alike
        const dist = camera.aspect < 0.8 ? 2.7 : camera.aspect < 1.3 ? 2.35 : 2.1;
        camera.position.set(0, 0.62, dist);
        camera.lookAt(0, 0.3, 0);
        camera.updateProjectionMatrix();
      };
      fit();
      ro = new ResizeObserver(fit);
      ro.observe(host);

      // drag to turn
      let yaw = 0.5;
      let spin = 0.35;
      let drag = null;
      const down = (e) => {
        drag = { x: e.clientX, yaw };
        spin = 0;
        renderer.domElement.setPointerCapture(e.pointerId);
      };
      const move = (e) => {
        if (drag) yaw = drag.yaw + (e.clientX - drag.x) * 0.012;
      };
      const up = () => {
        drag = null;
      };
      const el = renderer.domElement;
      el.addEventListener("pointerdown", down);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);
      detach = () => {
        el.removeEventListener("pointerdown", down);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerup", up);
        el.removeEventListener("pointercancel", up);
      };

      const clock = new THREE.Clock();
      const frame = () => {
        raf = requestAnimationFrame(frame);
        const dt = Math.min(clock.getDelta(), 0.05);
        const time = clock.elapsedTime;
        if (!drag) {
          spin = Math.min(0.35, spin + dt * 0.2);
          yaw += spin * dt;
        }
        hop = Math.max(0, hop - dt);
        miro.root.rotation.y = yaw;
        miro.root.position.y = hop > 0.75 ? Math.sin(((hop - 0.75) / 0.35) * Math.PI) * 0.06 : 0;
        const st = {
          form: "normal",
          moving: false,
          expression: hop > 0 ? "happy" : "neutral",
          morph: hop > 0.75 ? (hop - 0.75) : 0,
        };
        miro.update(st, time, dt);
        dress.update(time, st);
        renderer.render(scene, camera);
      };
      frame();
    })().catch((e) => console.warn("[closet] preview failed", e));

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      detach();
      if (ro) ro.disconnect();
      apiRef.current = null;
      if (scene) {
        scene.traverse((o) => {
          if (!o.isMesh) return;
          if (o.geometry && o.geometry.dispose) o.geometry.dispose();
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m && m.dispose && m.dispose());
        });
      }
      if (renderer) {
        const el = renderer.domElement;
        renderer.dispose();
        if (el && el.parentNode) el.parentNode.removeChild(el);
      }
    };
  }, []);

  return <div ref={hostRef} className={className} />;
}

const SLOTS = [
  { id: "outfit", key: "closet.outfit" },
  { id: "hat", key: "closet.hat" },
  { id: "back", key: "closet.back" },
  { id: "face", key: "closet.face" },
  { id: "scarf", key: "closet.scarf" },
];

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)].id;

/* Miru's Closet: pick a hat, something for the back, something for the face and a kerchief colour.
   Every change shows at once on the preview; the parent saves it and dresses the in-game Miru too. */
export default function ClosetScreen({ look, onChange, onClose }) {
  const [slot, setSlot] = useState("hat");
  const cur = { ...DEFAULT_LOOK, ...(look || {}) };
  const set = (patch) => onChange({ ...cur, ...patch });
  const surprise = () =>
    onChange({
      outfit: Math.random() < 0.7 ? pickRandom(CLOSET.outfit.slice(1)) : "none",
      hat: pickRandom(CLOSET.hat.slice(1)),
      back: Math.random() < 0.75 ? pickRandom(CLOSET.back.slice(1)) : "none",
      face: Math.random() < 0.6 ? pickRandom(CLOSET.face.slice(1)) : "none",
      scarf: pickRandom(CLOSET.scarf),
    });

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col overflow-y-auto text-[#f6e7c8] md:flex-row md:overflow-hidden"
      style={{ background: "radial-gradient(120% 90% at 30% 35%, #2b3a5c 0%, #172238 55%, #0e1626 100%)" }}
    >
      <div className="relative flex min-h-[42vh] flex-1 flex-col items-center justify-center md:min-h-0">
        <MiruPreview look={cur} className="h-[42vh] w-full max-w-[560px] cursor-grab active:cursor-grabbing md:h-[78vh]" />
        <p className="pointer-events-none absolute bottom-3 text-[11px] text-[#f6e7c8]/60">{t("title.dragHint")}</p>
      </div>
      <div className="flex w-full flex-col gap-4 border-t border-white/10 bg-[#0e1626]/70 p-5 backdrop-blur md:w-[420px] md:border-l md:border-t-0 md:p-7">
        <div>
          <h2 className="font-heading text-2xl font-semibold tracking-tight">{t("closet.title")}</h2>
          <p className="mt-1 text-xs leading-relaxed text-[#f6e7c8]/70">{t("closet.line")}</p>
        </div>
        <div className="grid grid-cols-4 gap-1 rounded-lg bg-white/5 p-1">
          {SLOTS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSlot(s.id)}
              className={`rounded-md px-2 py-1.5 text-xs font-semibold transition-colors ${
                slot === s.id ? "bg-[#f2a23c] text-[#1b1420]" : "text-[#f6e7c8]/80 hover:bg-white/10"
              }`}
            >
              {t(s.key)}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {CLOSET[slot].map((item) => {
            const on = cur[slot] === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => set({ [slot]: item.id })}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left text-sm transition-colors ${
                  on
                    ? "border-[#f2a23c] bg-[#f2a23c]/15 text-[#fff4dc]"
                    : "border-white/10 bg-white/5 text-[#f6e7c8]/85 hover:border-white/30 hover:bg-white/10"
                }`}
              >
                {item.color && (
                  <span className="h-4 w-4 shrink-0 rounded-full border border-white/40" style={{ background: item.color }} />
                )}
                <span className="flex-1 leading-tight">{item.name}</span>
                {on && <Check className="h-4 w-4 shrink-0 text-[#f2a23c]" />}
              </button>
            );
          })}
        </div>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <button
            type="button"
            onClick={surprise}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-sm hover:bg-white/10"
          >
            <Shuffle className="h-4 w-4" />
            {t("closet.random")}
          </button>
          <button
            type="button"
            onClick={() => onChange({ ...DEFAULT_LOOK })}
            className="flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-sm hover:bg-white/10"
          >
            <RotateCcw className="h-4 w-4" />
            {t("closet.reset")}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-lg bg-[#f2a23c] px-4 py-3 text-sm font-semibold text-[#1b1420] shadow-lg shadow-[#f2a23c]/20 hover:bg-[#ffb550]"
          >
            {t("closet.done")}
          </button>
        </div>
      </div>
    </div>
  );
}
