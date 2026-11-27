import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/models")({
  head: () => ({
    meta: [
      { title: "Model test — Purrfect Heist" },
      { name: "description", content: "Temporary scene with every character and prop of the game." },
    ],
  }),
  component: ModelsPage,
});

const MIRO_ROW = [
  { form: "normal", x: -5.6, st: { moving: true, expression: "happy", carrying: true } },
  { form: "tiny", x: -3.0, st: { moving: true, run: true, expression: "alert" } },
  { form: "giant", x: -0.2, st: { moving: true, expression: "suspicious" } },
  { form: "liquid", x: 2.6, st: { expression: "happy", mouthOpen: true } },
  { form: "shadow", x: 5.0, st: { expression: "scared" } },
];

const DOG_ROW = [
  { kind: "ashou", x: -4.8, st: (t) => ({ mode: "tape", tape: (t % 3.2) / 3.2 }) },
  { kind: "bibi", x: -2.4, st: () => ({ mode: "sniff", moving: true }) },
  { kind: "paopao", x: 0, st: () => ({ mode: "wipe" }) },
  { kind: "lulu", x: 2.4, st: (t) => ({ mode: "idle", lookYaw: Math.sin(t * 0.8) * 0.7 }) },
  { kind: "baba", x: 4.8, st: (t) => ({ mode: "alarm", alarm: (t % 2.6) / 2.6, icon: "!" }) },
];

const BOSS_MODES = ["idle", "windup", "lunge", "tailSweep", "searchlight", "sniff", "shockwave", "stunned", "yield"];

function ModelsPage() {
  const hostRef = useRef(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let cancelled = false;
    let teardown = () => {};

    (async () => {
      const THREE = await import("three");

      let kitMod = null;
      let miroMod = null;
      let dogsMod = null;
      let wardenMod = null;
      try {
        kitMod = await import("@/game/models/kit.js");
      } catch (e) {
        console.warn("[models] kit.js failed to load", e);
      }
      try {
        miroMod = await import("@/game/models/miro.js");
      } catch (e) {
        console.warn("[models] miro.js failed to load — showing a placeholder", e);
      }
      try {
        dogsMod = await import("@/game/models/dogs.js");
      } catch (e) {
        console.warn("[models] dogs.js failed to load — showing placeholders", e);
      }
      try {
        wardenMod = await import("@/game/models/warden.js");
      } catch (e) {
        console.warn("[models] warden.js failed to load — showing a placeholder", e);
      }
      if (cancelled) return;
      if (!kitMod) {
        setStatus("error");
        return;
      }

      const K = kitMod.kit(THREE);
      const renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      const el = renderer.domElement;
      el.style.display = "block";
      el.style.touchAction = "none";
      host.appendChild(el);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color("#efe3d2");
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200);

      kitMod.setupStoryLook(THREE, renderer, scene);

      const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), K.matte("#e8d7bf"));
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      scene.add(floor);

      const size = () => {
        const w = host.clientWidth || 640;
        const h = host.clientHeight || 420;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      size();
      const ro = new ResizeObserver(size);
      ro.observe(host);

      const target = new THREE.Vector3(0, 1.1, 0.8);
      const orbit = { theta: 0, phi: 0.34, dist: 17 };
      const applyCam = () => {
        const cp = Math.cos(orbit.phi);
        camera.position.set(
          target.x + orbit.dist * cp * Math.sin(orbit.theta),
          target.y + orbit.dist * Math.sin(orbit.phi),
          target.z + orbit.dist * cp * Math.cos(orbit.theta),
        );
        camera.lookAt(target);
      };
      applyCam();

      let drag = null;
      const onDown = (e) => {
        drag = { x: e.clientX, y: e.clientY };
        try { el.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      };
      const onMove = (e) => {
        if (!drag) return;
        orbit.theta -= (e.clientX - drag.x) * 0.006;
        orbit.phi = Math.min(1.3, Math.max(0.06, orbit.phi - (e.clientY - drag.y) * 0.005));
        drag = { x: e.clientX, y: e.clientY };
        applyCam();
      };
      const onUp = (e) => {
        drag = null;
        try { el.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
      };
      const onWheel = (e) => {
        e.preventDefault();
        orbit.dist = Math.min(45, Math.max(5, orbit.dist * (1 + Math.sign(e.deltaY) * 0.08)));
        applyCam();
      };
      el.addEventListener("pointerdown", onDown);
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerup", onUp);
      el.addEventListener("pointercancel", onUp);
      el.addEventListener("wheel", onWheel, { passive: false });

      const animators = [];
      const place = (obj, x, z, yaw) => {
        obj.root.position.set(x, 0, z);
        obj.root.rotation.y = yaw || 0;
        scene.add(obj.root);
        return obj;
      };
      const stub = (h, color) => {
        const g = K.group();
        K.rbox(0.5, h, 0.5, 0.08, color, 0, h / 2, 0, g);
        K.ball(0.22, 0.22, 0.22, color, 0, h + 0.16, 0, g);
        return { root: g, update() {} };
      };

      // Miro in all five forms
      MIRO_ROW.forEach((def) => {
        const m = miroMod ? miroMod.createMiro(THREE, { canLabel: "#c9733a" }) : stub(0.5, "#c99a63");
        place(m, def.x, -3.6);
        animators.push((t, dt) => m.update({ ...def.st, form: def.form }, t, dt));
      });

      // the five dogs
      DOG_ROW.forEach((def) => {
        const d = dogsMod ? dogsMod.createDog(THREE, def.kind) : stub(0.6, "#a98f76");
        place(d, def.x, 0.8, 0.15);
        animators.push((t, dt) => d.update(def.st(t), t, dt));
      });

      // the Warden, cycling through its moves
      const boss = wardenMod ? wardenMod.createWarden(THREE) : stub(2.2, "#6f7f95");
      place(boss, -4.2, 4.6, 0.1);
      animators.push((t, dt) => {
        const seg = 3.4;
        const mode = BOSS_MODES[Math.floor(t / seg) % BOSS_MODES.length];
        const ph = (t % seg) / seg;
        boss.update({
          mode,
          moving: mode === "idle" || mode === "lunge",
          sweep: mode === "tailSweep" ? ph : 0,
          shock: mode === "shockwave" ? ph : 0,
          expression: mode === "stunned" ? "confused" : mode === "yield" ? "relieved" : "stern",
          unequipped: mode === "yield",
        }, t, dt);
      });

      // props
      const can = kitMod.createCan(THREE, { label: "#c9733a" });
      can.position.set(-0.6, 0, 4.6);
      can.scale.setScalar(1.6);
      scene.add(can);

      const box = kitMod.createBox(THREE, { finish: true });
      box.root.position.set(0.9, 0, 4.6);
      box.root.scale.setScalar(1.2);
      scene.add(box.root);

      const anchor = kitMod.createAnchor(THREE);
      anchor.root.position.set(2.6, 0, 4.6);
      anchor.root.scale.setScalar(1.8);
      scene.add(anchor.root);

      const tape = kitMod.createTapeSeal(THREE);
      tape.position.set(4.4, 0.42, 4.6);
      tape.scale.setScalar(1.8);
      scene.add(tape);

      const towel = kitMod.createTowel(THREE);
      towel.position.set(5.8, 0.02, 4.6);
      towel.scale.setScalar(1.8);
      scene.add(towel);

      animators.push((t) => {
        box.setOpen(0.5 + 0.5 * Math.sin(t * 0.9));
        anchor.update(t, { active: true, discovered: true, sealed: Math.sin(t * 0.7) > 0.4 });
        can.rotation.y = t * 0.7;
        tape.position.y = 0.42 + Math.sin(t * 1.6) * 0.03;
        tape.rotation.z = Math.sin(t * 0.9) * 0.15;
      });

      const clock = new THREE.Clock();
      let raf = 0;
      const tick = () => {
        const dt = Math.min(clock.getDelta(), 0.05);
        const t = clock.elapsedTime;
        animators.forEach((a) => a(t, dt));
        renderer.render(scene, camera);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      setStatus("ready");

      teardown = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        el.removeEventListener("pointerdown", onDown);
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerup", onUp);
        el.removeEventListener("pointercancel", onUp);
        el.removeEventListener("wheel", onWheel);
        scene.traverse((o) => {
          if (!o.isMesh) return;
          if (o.geometry && o.geometry.dispose) o.geometry.dispose();
          if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
        });
        renderer.dispose();
        if (el.parentNode) el.parentNode.removeChild(el);
      };
    })().catch((e) => {
      console.warn("[models] scene failed to start", e);
      if (!cancelled) setStatus("error");
    });

    return () => {
      cancelled = true;
      teardown();
    };
  }, []);

  return (
    <div className="flex h-screen w-full flex-col bg-muted text-foreground">
      <header className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-border px-4 py-3">
        <h1 className="font-heading text-base font-semibold">Model test</h1>
        <p className="text-xs text-muted-foreground">
          Miro ×5 · Ashou, Bibi, Paopao, Lulu, Baba · Warden · can, box, anchor, tape seal, towel — drag to orbit, scroll to zoom
        </p>
      </header>
      <div ref={hostRef} className="relative min-h-0 flex-1">
        {status === "loading" && (
          <div className="absolute inset-0 grid place-items-center text-sm text-muted-foreground">Loading models…</div>
        )}
        {status === "error" && (
          <div className="absolute inset-0 grid place-items-center text-sm text-destructive">
            The model kit could not be loaded.
          </div>
        )}
      </div>
    </div>
  );
}