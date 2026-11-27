/* Miru's fishbone: the weapon the five cat friends build link by link (data/npcs.js BONE).
   It rides on Miru's back; F (or a click while the mouse is captured, or the touch Attack button) swings it.
   Levels 1-2 swing it close; from level 3 it is thrown, flies out and comes back like a boomerang;
   level 5 is the Golden Fishbone. It only swings in Miru's own shape (Normal).
   What it can hit comes from the level's flow (attackTargets): [{ id, x, z, r, y, hit(dmg) }].
   update() returns the hits of this frame so the game can make the sound. */
import { kit, createFishbone } from "@/game/models/kit.js";
import { BONE } from "@/game/data/npcs.js";

const SWING_TIME = 0.28;
const THROW_SPEED = 13;

export class Fishbone {
  constructor(THREE, scene) {
    this.THREE = THREE;
    this.scene = scene;
    this.K = kit(THREE);
    this.level = 0;
    this.root = this.K.group();
    scene.add(this.root);
    this.model = null;
    this.cool = 0;
    this.swing = null;
    this.shot = null;
    this.sparks = [];
    this.flashT = 0;
  }

  setLevel(lv) {
    lv = Math.max(0, Math.min(5, lv | 0));
    if (lv === this.level && this.model) return;
    this.level = lv;
    if (this.model) this.root.remove(this.model);
    this.model = null;
    const B = BONE[lv];
    if (!B) return;
    const K = this.K;
    const mat = B.gold
      ? new this.THREE.MeshStandardMaterial({ color: B.color, emissive: "#ffb627", emissiveIntensity: 0.55, roughness: 0.35, metalness: 0.4 })
      : K.matte(B.color, { roughness: 0.55 });
    const g = K.group();
    const bone = createFishbone(this.THREE, mat, 0.42 + lv * 0.05);
    // one more rib pair for every link past the first, so the bone grows as it levels up
    for (let i = 2; i <= lv; i++) {
      const dx = -0.1 + (i - 2) * 0.06;
      const r = K.rbox(0.02, 0.1 + i * 0.008, 0.02, 0.008, mat, dx * (0.42 + lv * 0.05), 0, 0, bone);
      r.castShadow = false;
    }
    g.add(bone);
    if (B.gold) {
      const glow = new this.THREE.Mesh(K.G.sphereLo, K.basic("#ffd25a", 0.18, true));
      glow.scale.set(0.3, 0.12, 0.08);
      g.add(glow);
    }
    // yaw last: the rest pose lays it flat along Miru's back
    g.rotation.order = "YXZ";
    this.model = g;
    this.root.add(g);
  }

  get ready() {
    return this.level > 0 && this.cool <= 0 && !this.shot && !this.swing;
  }

  // start a swing or a throw; returns "" when it went, or why not ("none", "form", "busy")
  attack(player, targets) {
    const B = BONE[this.level];
    if (!B) return "none";
    if (player.form !== "normal" || player.hidden || player.caught || player.seam > 0 || player.pipeHide) return "form";
    if (this.cool > 0 || this.shot || this.swing) return "busy";
    // a little help aiming: turn to the nearest target in front (within reach and 60 degrees)
    let aim = player.yaw;
    let best = null;
    for (const tg of targets || []) {
      const dx = tg.x - player.pos.x;
      const dz = tg.z - player.pos.z;
      const d = Math.hypot(dx, dz);
      if (d > B.reach + (tg.r || 0.5)) continue;
      let da = Math.atan2(dx, dz) - player.yaw;
      while (da > Math.PI) da -= Math.PI * 2;
      while (da < -Math.PI) da += Math.PI * 2;
      if (Math.abs(da) > 1.05) continue;
      if (!best || d < best.d) best = { d, yaw: Math.atan2(dx, dz) };
    }
    if (best) {
      aim = best.yaw;
      player.yaw = aim;
    }
    this.cool = B.cool;
    if (B.thrown) {
      this.shot = {
        x: player.pos.x + Math.sin(aim) * 0.3,
        z: player.pos.z + Math.cos(aim) * 0.3,
        y: player.feet + 0.35,
        dx: Math.sin(aim),
        dz: Math.cos(aim),
        out: 0,
        back: false,
        hit: new Set(),
      };
    } else {
      this.swing = { t: 0, yaw: aim, hit: new Set() };
    }
    return "";
  }

  spark(x, y, z) {
    const K = this.K;
    const s = new this.THREE.Mesh(K.G.sphereLo, K.basic(this.level >= 5 ? "#ffd25a" : "#fff4dc", 0.9, true));
    s.position.set(x, y, z);
    s.scale.setScalar(0.05);
    this.scene.add(s);
    const ring = new this.THREE.Mesh(K.G.ring, K.basic("#ffffff", 0.8, true));
    ring.position.set(x, y, z);
    ring.scale.setScalar(0.1);
    this.scene.add(ring);
    this.sparks.push({ s, ring, t: 0 });
  }

  // hits one target once per swing/throw
  tryHit(list, x, z, y, reach, seen) {
    const out = [];
    const B = BONE[this.level];
    for (const tg of list || []) {
      if (seen.has(tg.id)) continue;
      if (Math.hypot(tg.x - x, tg.z - z) > reach + (tg.r || 0.5)) continue;
      seen.add(tg.id);
      tg.hit(B.dmg);
      this.spark(tg.x, (tg.y || 0) + 0.7, tg.z);
      out.push(tg.id);
    }
    return out;
  }

  update(dt, time, player, targets) {
    const hits = [];
    this.cool = Math.max(0, this.cool - dt);
    for (const sp of this.sparks) {
      sp.t += dt;
      const k = sp.t / 0.35;
      sp.s.scale.setScalar(0.05 + k * 0.35);
      sp.s.material.opacity = Math.max(0, 0.9 * (1 - k));
      sp.ring.scale.setScalar(0.1 + k * 0.7);
      sp.ring.lookAt(sp.ring.position.x, sp.ring.position.y + 1, sp.ring.position.z + 0.001);
      sp.ring.material.opacity = Math.max(0, 0.8 * (1 - k));
      if (k >= 1) {
        this.scene.remove(sp.s);
        this.scene.remove(sp.ring);
        sp.s.material.dispose();
        sp.ring.material.dispose();
      }
    }
    this.sparks = this.sparks.filter((sp) => sp.t < 0.35);
    const m = this.model;
    if (!m) return hits;
    const show = player.form === "normal" && !player.hidden && !player.pipeHide && player.seam <= 0.3;
    const B = BONE[this.level];

    if (this.shot) {
      // the thrown bone: out to its reach, then home to Miru
      const s = this.shot;
      const step = THROW_SPEED * dt;
      if (!s.back) {
        s.x += s.dx * step;
        s.z += s.dz * step;
        s.out += step;
        if (s.out >= B.reach) s.back = true;
      } else {
        const hx = player.pos.x - s.x;
        const hz = player.pos.z - s.z;
        const hd = Math.hypot(hx, hz);
        if (hd < 0.4) this.shot = null;
        else {
          s.x += (hx / hd) * Math.min(hd, step * 1.1);
          s.z += (hz / hd) * Math.min(hd, step * 1.1);
          s.y += (player.feet + 0.35 - s.y) * Math.min(1, dt * 6);
        }
      }
      if (this.shot) {
        hits.push(...this.tryHit(targets, s.x, s.z, s.y, 0.35, s.hit));
        m.visible = true;
        m.position.set(s.x, s.y, s.z);
        m.rotation.set(Math.PI / 2, 0, time * 22);
        return hits;
      }
    }

    if (this.swing) {
      // a quick arc in front of Miru, left to right; it lands halfway through
      const w = this.swing;
      w.t += dt;
      const k = Math.min(1, w.t / SWING_TIME);
      const a = w.yaw + (0.9 - k * 1.8);
      const r = 0.32 + B.reach * 0.12;
      m.visible = true;
      m.position.set(player.pos.x + Math.sin(a) * r, player.feet + 0.33, player.pos.z + Math.cos(a) * r);
      m.rotation.set(0, a + Math.PI / 2, 0.2);
      if (k >= 0.4 && k < 0.75) {
        const cx = player.pos.x + Math.sin(w.yaw) * B.reach * 0.55;
        const cz = player.pos.z + Math.cos(w.yaw) * B.reach * 0.55;
        hits.push(...this.tryHit(targets, cx, cz, player.feet, B.reach * 0.55, w.hit));
      }
      if (k >= 1) this.swing = null;
      return hits;
    }

    // at rest: slung across Miru's back
    m.visible = show;
    const back = -0.12;
    m.position.set(player.pos.x + Math.sin(player.yaw) * back, player.feet + 0.43, player.pos.z + Math.cos(player.yaw) * back);
    m.rotation.set(Math.PI / 2 - 0.3, player.yaw + Math.PI / 2, 0.22 + Math.sin(time * 2) * 0.03);
    return hits;
  }

  reset() {
    this.swing = null;
    this.shot = null;
    this.cool = 0;
  }
}
