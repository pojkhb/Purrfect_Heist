import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import { t } from "@/game/data/localization.js";
import { DEFAULT_LOOK } from "@/game/models/cosmetics.js";

/* The opening story: four short shots played with the game's own models (no drawn art), one line each.
   Click, tap, Space or Enter goes on; Esc or Skip ends it. Each shot also moves on by itself after a while. */
const SHOTS = [
  { text: "story.1", bg: "#1b2338", cam: [[1.35, 1.55, 2.0], [0.75, 1.15, 1.3]], look: [[0, 0.32, 0], [0, 0.38, 0]] },
  { text: "story.2", bg: "#1d1638", cam: [[33.9, 1.9, 2.2], [32.9, 1.45, 3.7]], look: [[30, 1.15, 0], [30, 1.1, 0]] },
  { text: "story.3", bg: "#18202e", cam: [[61.2, 0.55, 6.4], [60.4, 0.95, 4.7]], look: [[60, 1.7, 0], [60, 1.55, 0]] },
  { text: "story.4", bg: "#1f2236", cam: [[90.15, 0.62, 1.5], [90.3, 0.85, 2.7]], look: [[90, 0.42, 0], [90, 0.45, 0]] },
];
const SHOT_SECONDS = 7;

const ease = (k) => k * k * (3 - 2 * k);

async function buildStory(THREE, look) {
  const [kitM, miroM, dogsM, wardenM, cosM, sceneryM] = await Promise.all([
    import("@/game/models/kit.js"),
    import("@/game/models/miro.js"),
    import("@/game/models/dogs.js"),
    import("@/game/models/warden.js"),
    import("@/game/models/cosmetics.js"),
    import("@/game/models/scenery.js"),
  ]);
  await Promise.all([import("@/game/models/scenery_tw.js"), import("@/game/models/scenery_anping.js")]);
  const K = kitM.kit(THREE);
  const { piece, place } = sceneryM;
  const scene = new THREE.Scene();
  const ups = [];
  const add = (kind, o, x, z, turns, y) => {
    const p = piece(THREE, kind, o);
    if (y) p.root.position.y = y;
    place(p, x, z, turns || 0, scene);
    if (p.update) ups.push(p.update);
    return p;
  };
  const ground = (x, color, size) => {
    const g = new THREE.Mesh(new THREE.PlaneGeometry(size || 14, size || 14), K.matte(color));
    g.rotation.x = -Math.PI / 2;
    g.position.set(x, 0, 0);
    g.receiveShadow = true;
    scene.add(g);
  };
  const warm = (color, i, x, y, z, d) => {
    const l = new THREE.PointLight(color, i, d || 6, 2);
    l.position.set(x, y, z);
    scene.add(l);
  };

  // ---- 1: Miru asleep in a cardboard box under a moonlit window ----
  ground(0, "#5b4535", 10);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(10, 5), K.matte("#2f3550"));
  wall.position.set(0, 2.5, -1.6);
  scene.add(wall);
  K.rbox(1.5, 1.2, 0.08, 0.02, "#6b4a32", 0.55, 1.45, -1.55, scene);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(1.32, 1.02), new THREE.MeshBasicMaterial({ color: "#22345e" }));
  glass.position.set(0.55, 1.45, -1.5);
  scene.add(glass);
  const moon = new THREE.Mesh(new THREE.CircleGeometry(0.16, 32), new THREE.MeshBasicMaterial({ color: "#fff3c4" }));
  moon.position.set(0.85, 1.7, -1.49);
  scene.add(moon);
  K.rbox(0.06, 1.02, 0.04, 0.01, "#6b4a32", 0.55, 1.45, -1.47, scene);
  const box = kitM.createBox(THREE, {});
  box.root.rotation.y = Math.PI / 2 + 0.3;   // the flaps open to the sides, so the front stays clear
  box.setOpen(1);
  scene.add(box.root);
  const sleeper = miroM.createMiro(THREE, {});
  sleeper.root.position.set(0, 0.13, 0.02);
  sleeper.root.rotation.y = 0.75;
  sleeper.root.scale.setScalar(0.92);
  scene.add(sleeper.root);
  const sleeperDress = cosM.dressMiro(THREE, sleeper, look);
  const zz = K.icon("z");
  zz.scale.set(0.16, 0.16, 1);
  zz.position.set(0.3, 0.95, 0.1);
  scene.add(zz);
  const bubbles = [0, 1, 2, 3].map((i) => {
    const b = new THREE.Mesh(
      K.G.sphereLo,
      new THREE.MeshBasicMaterial({ color: "#cfe7ff", transparent: true, opacity: 0.35, depthWrite: false }),
    );
    b.userData.k = i / 4;
    scene.add(b);
    return b;
  });
  warm("#ffb86b", 2.4, -1.2, 1.3, 0.9, 5);
  warm("#9fb8ff", 1.2, 0.6, 1.6, -1.1, 4);

  // ---- 2: the dream: magic flavor cans floating among the stars ----
  const starGeo = new THREE.BufferGeometry();
  const sp = [];
  for (let i = 0; i < 420; i++) {
    const a = Math.random() * Math.PI * 2;
    const b = Math.acos(Math.random() * 2 - 1);
    const r = 9 + Math.random() * 4;
    sp.push(30 + r * Math.sin(b) * Math.cos(a), 1.2 + r * Math.cos(b), r * Math.sin(b) * Math.sin(a));
  }
  starGeo.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3));
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: "#fff1d0", size: 0.06, sizeAttenuation: true })));
  const LABELS = ["#c9733a", "#e8604c", "#f2c14e", "#5F9C8E", "#b05a78", "#4f86a8", "#7a4e32"];
  const cans = LABELS.map((label, i) => {
    const c = kitM.createCan(THREE, { label });
    const a = (i / LABELS.length) * Math.PI * 2;
    c.userData.a = a;
    c.scale.setScalar(1.7);
    const halo = new THREE.Mesh(
      K.G.sphereLo,
      new THREE.MeshBasicMaterial({ color: label, transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    halo.scale.setScalar(0.13);
    halo.position.y = 0.12;
    c.add(halo);
    scene.add(c);
    return c;
  });
  warm("#ffcf8a", 3, 30, 2.6, 1.5, 8);
  warm("#b38bff", 2, 28.5, 0.6, -1.2, 8);

  // ---- 3: Governor Wondel and the Bureau of Woof Order before the Golden Fort ----
  ground(60, "#3f4a3c", 16);
  add("gatehouse", { gap: 2.2, w: 5.4, h: 3.8, t: 2.2 }, 60, -3.2);
  add("fortWall", { len: 6, t: 1.4, h: 3.0 }, 54.3, -3.2);
  add("fortWall", { len: 6, t: 1.4, h: 3.0 }, 65.7, -3.2);
  const warden = wardenM.createWarden(THREE);
  warden.root.position.set(60, 0, 0);
  scene.add(warden.root);
  const pack = [
    ["ashou", 58.3, 1.0, 0.25],
    ["bibi", 61.7, 1.0, -0.25],
    ["paopao", 57.0, 2.1, 0.45],
  ].map(([kind, x, z, ry]) => {
    const d = dogsM.createDog(THREE, kind);
    d.root.position.set(x, 0, z);
    d.root.rotation.y = ry;
    scene.add(d.root);
    return d;
  });
  warm("#ffb86b", 3, 60, 2.6, -1.2, 7);
  warm("#9fb8ff", 1.4, 63, 3, 4, 9);

  // ---- 4: Miru sets off down a lantern-lit night lane ----
  ground(90, "#6a645c", 14);
  add("nightStall", { sign: "TARO BALLS|#6E4A8E|#f6e7c8", goods: "taro", seed: 7 }, 88.2, -1.4, 1);
  add("nightStall", { sign: "MANGO ICE|#f2c14e|#5a3422", goods: "mango", seed: 8 }, 91.8, -2.6, 3);
  add("lanternString", { len: 4.4, n: 5 }, 90, -1.8);
  const hero = miroM.createMiro(THREE, {});
  hero.root.position.set(90, 0, 0);
  scene.add(hero.root);
  const heroDress = cosM.dressMiro(THREE, hero, look);
  warm("#ffb86b", 2.6, 88.8, 1.8, 0.6, 6);
  warm("#ffd38a", 1.8, 91.4, 1.6, -0.4, 6);

  const lights = kitM.addStoryLights(THREE, scene, { hemi: 0.55, sunI: 0.75, sun: "#c6d6f2", sky: "#a9bfdc", ground: "#3f5f5c" });
  lights.sun.position.set(48, 12, 10);
  lights.sun.target.position.set(45, 0, 0);
  lights.sun.shadow.camera.left = -55;
  lights.sun.shadow.camera.right = 55;
  lights.sun.shadow.camera.top = 12;
  lights.sun.shadow.camera.bottom = -12;
  lights.sun.shadow.camera.far = 80;

  function update(time, dt) {
    sleeper.update({ form: "normal", moving: false, expression: "sleepy" }, time, dt);
    sleeper.parts.eyes.forEach((e) => {
      e.visible = false;
    });
    sleeper.parts.happy.visible = false;
    sleeper.parts.closed.visible = true;
    sleeperDress.update(time, {});
    zz.position.y = 0.92 + Math.sin(time * 1.6) * 0.04;
    bubbles.forEach((b) => {
      const k = (time * 0.18 + b.userData.k) % 1;
      b.position.set(0.2 + Math.sin(k * 6 + b.userData.k * 9) * 0.15, 0.7 + k * 1.1, 0.05);
      b.scale.setScalar(0.02 + k * 0.05);
      b.material.opacity = 0.4 * Math.sin(k * Math.PI);
    });
    cans.forEach((c, i) => {
      const a = c.userData.a + time * 0.18;
      c.position.set(30 + Math.cos(a) * 1.4, 0.95 + Math.sin(time * 1.3 + i) * 0.15 + (i % 2) * 0.35, Math.sin(a) * 1.4);
      c.rotation.y = time * 0.7 + i;
      c.rotation.z = Math.sin(time + i) * 0.2;
    });
    warden.update({ mode: "idle", expression: "stern" }, time, dt);
    pack.forEach((d) => d.update({ mode: "idle" }, time, dt));
    hero.update({ form: "normal", moving: true, expression: "alert" }, time, dt);
    heroDress.update(time, { moving: true });
    ups.forEach((f) => f(time));
  }

  return { scene, update };
}

export default function StoryIntro({ look, onDone }) {
  const hostRef = useRef(null);
  const shotRef = useRef({ i: 0, t0: 0 });
  const [shot, setShot] = useState(0);
  const [ready, setReady] = useState(false);
  const doneRef = useRef(false);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone();
  }, [onDone]);

  const next = useCallback(() => {
    setShot((s) => {
      if (s >= SHOTS.length - 1) {
        finish();
        return s;
      }
      return s + 1;
    });
  }, [finish]);

  useEffect(() => {
    shotRef.current = { i: shot, t0: performance.now() };
    const id = setTimeout(next, SHOT_SECONDS * 1000);
    return () => clearTimeout(id);
  }, [shot, next]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        next();
      } else if (e.code === "Escape") {
        e.preventDefault();
        finish();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, finish]);

  useEffect(() => {
    let alive = true;
    let raf = 0;
    let ro = null;
    let renderer = null;
    let story = null;
    (async () => {
      const THREE = await import("three");
      const host = hostRef.current;
      if (!alive || !host) return;
      story = await buildStory(THREE, { ...DEFAULT_LOOK, ...(look || {}) });
      if (!alive) return;
      const { setupRenderer, makeStoryEnvironment } = await import("@/game/models/kit.js");
      renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.domElement.style.display = "block";
      setupRenderer(THREE, renderer);
      story.scene.environment = makeStoryEnvironment(THREE, renderer);
      if ("environmentIntensity" in story.scene) story.scene.environmentIntensity = 0.45;
      host.appendChild(renderer.domElement);
      const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 120);
      const bg = new THREE.Color(SHOTS[0].bg);
      story.scene.background = bg;
      story.scene.fog = new THREE.Fog(SHOTS[0].bg, 9, 22);
      const fit = () => {
        const w = host.clientWidth || 800;
        const h = host.clientHeight || 600;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        // narrow screens step back so the whole shot still fits
        camera.fov = camera.aspect < 1 ? 52 : 38;
        camera.updateProjectionMatrix();
      };
      fit();
      ro = new ResizeObserver(fit);
      ro.observe(host);
      const clock = new THREE.Clock();
      const lookAt = new THREE.Vector3();
      const frame = () => {
        raf = requestAnimationFrame(frame);
        const dt = Math.min(clock.getDelta(), 0.05);
        const { i, t0 } = shotRef.current;
        const s = SHOTS[i];
        const k = ease(Math.min(1, (performance.now() - t0) / (SHOT_SECONDS * 1000)));
        const [a, b] = s.cam;
        const [la, lb] = s.look;
        camera.position.set(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k);
        lookAt.set(la[0] + (lb[0] - la[0]) * k, la[1] + (lb[1] - la[1]) * k, la[2] + (lb[2] - la[2]) * k);
        camera.lookAt(lookAt);
        bg.set(s.bg);
        story.scene.fog.color.set(s.bg);
        story.update(clock.elapsedTime, dt);
        renderer.render(story.scene, camera);
      };
      frame();
      setReady(true);
    })().catch((e) => {
      console.warn("[story] failed, skipping it", e);
      finish();
    });
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
      if (story) {
        story.scene.traverse((o) => {
          if (!o.isMesh && !o.isPoints) return;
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
    // built once; the outfit is read when the story starts
  }, []);

  return (
    <div className="absolute inset-0 z-50 select-none bg-[#11182a] text-[#f6e7c8]" onClick={next}>
      <div ref={hostRef} className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`} />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
        style={{ background: "linear-gradient(to top, rgba(10,14,26,0.92) 0%, rgba(10,14,26,0.55) 45%, rgba(10,14,26,0) 100%)" }}
      />
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          finish();
        }}
        className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/30 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#f6e7c8] backdrop-blur hover:bg-black/50"
      >
        {t("story.skip")}
      </button>
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-6 pb-8 text-center md:pb-12">
        <p key={shot} className="max-w-2xl animate-in fade-in slide-in-from-bottom-2 font-heading text-lg leading-snug duration-700 md:text-2xl">
          {t(SHOTS[shot].text)}
        </p>
        <div className="mt-5 flex items-center gap-4">
          <div className="flex gap-1.5">
            {SHOTS.map((s, i) => (
              <span key={s.text} className={`h-1.5 rounded-full transition-all ${i === shot ? "w-6 bg-[#f2a23c]" : "w-1.5 bg-white/30"}`} />
            ))}
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="flex items-center gap-1 rounded-full bg-[#f2a23c] px-4 py-1.5 text-sm font-semibold text-[#1b1420] hover:bg-[#ffb550]"
          >
            {shot >= SHOTS.length - 1 ? t("story.begin") : t("story.next")}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-3 text-[10px] text-[#f6e7c8]/45">{t("story.hint")}</p>
      </div>
    </div>
  );
}

const CHAPTER = { jiufen: 1, baihe: 2, fort: 3 };

/* The card before a chapter starts: its name, the goal, three things worth knowing and the keys. */
export function MissionCard({ levelId, onGo }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        onGo();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onGo]);
  const id = CHAPTER[levelId] ? levelId : "jiufen";
  return (
    <div className="absolute inset-0 z-40 grid place-items-center bg-[#0e1626]/60 px-5 backdrop-blur-[2px]">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#141d31]/95 p-6 text-[#f6e7c8] shadow-2xl animate-in fade-in zoom-in-95 duration-300">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f2a23c]">
          {t("title.chapter", { n: CHAPTER[id] })}
        </p>
        <h2 className="mt-1 font-heading text-2xl font-semibold leading-tight">{t(`level.${id}`)}</h2>
        <div className="mt-4 rounded-xl border border-[#f2a23c]/30 bg-[#f2a23c]/10 p-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f2a23c]">{t("mission.goal")}</p>
          <p className="mt-1 text-sm leading-relaxed">{t(`mission.${id}.goal`)}</p>
        </div>
        <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f6e7c8]/60">{t("mission.tips")}</p>
        <ul className="mt-1.5 space-y-1.5 text-[13px] leading-snug text-[#f6e7c8]/85">
          {[1, 2, 3].map((n) => (
            <li key={n} className="flex gap-2">
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#5F9C8E]" />
              <span>{t(`mission.${id}.tip${n}`)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 rounded-lg bg-white/5 px-3 py-2 text-[11px] leading-relaxed text-[#f6e7c8]/70">{t("mission.keys")}</p>
        <button
          type="button"
          onClick={onGo}
          className="mt-5 w-full rounded-xl bg-[#f2a23c] px-4 py-3 text-sm font-semibold text-[#1b1420] shadow-lg shadow-[#f2a23c]/20 hover:bg-[#ffb550]"
        >
          {t("mission.go")}
        </button>
      </div>
    </div>
  );
}
