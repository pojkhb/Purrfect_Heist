/* The cat friends of this chapter (data/npcs.js): three cats, each with their model, the "!" over their head,
   and their errand: the things they lost (picked up by walking over them), a kitten to lead home, a letter to
   post, or just their street game. E by a friend opens their window (a React window: the game hands it over
   through opts.onFriend). Nothing here is saved except which friends were helped (save.js), so a restart
   puts the lost things back.
   Under the sea every friend, lost thing and drop-off has its own depth (y) and the reach is measured in 3D. */
import { NPCS } from "@/game/data/npcs.js";
import { createNpcCat } from "@/game/models/npcCats.js";
import { kit } from "@/game/models/kit.js";
import { groundHeightAt } from "@/game/world/ground.js";
import { moveCircle } from "@/game/core/collision.js";
import { hasHelped, boneLevel, helpedIn } from "@/game/save.js";
import { t } from "@/game/data/localization.js";

const TALK_RANGE = 1.6;
const PICK_RANGE = 0.8;
const POST_RANGE = 1.3;
const KITTEN_HOME = 1.6;

function itemModel(THREE, K, kind) {
  const g = K.group();
  const spin = K.group(0, 0.32, 0, g);
  if (kind === "string") {
    // a wooden spool of red top string
    K.cyl(0.07, 0.03, "#8a5a2c", 0, -0.07, 0, spin);
    K.cyl(0.07, 0.03, "#8a5a2c", 0, 0.07, 0, spin);
    K.cyl(0.05, 0.13, K.cloth("#c8352b"), 0, 0, 0, spin);
    const tail = K.cyl(0.008, 0.18, K.cloth("#c8352b"), 0.08, -0.06, 0, spin);
    tail.rotation.z = 1.1;
    spin.rotation.z = Math.PI / 2;
  } else if (kind === "candy") {
    // a wrapped fruit candy, twisted at both ends
    K.ball(0.07, 0.055, 0.055, K.matte("#e8604c", { roughness: 0.35 }), 0, 0, 0, spin);
    [-1, 1].forEach((s) => {
      const c = K.cone(0.045, 0.07, K.matte("#f2c14e", { roughness: 0.5 }), s * 0.1, 0, 0, spin);
      c.rotation.z = (s * Math.PI) / 2;
    });
    K.torus(0.056, 0.008, "#fff4dc", 0, 0, 0, spin).rotation.y = Math.PI / 2;
  } else if (kind === "lantern") {
    // a little red paper lantern with gold caps and a tassel
    K.ball(0.09, 0.11, 0.09, K.glow("#e0453a", 0.8), 0, 0, 0, spin).castShadow = false;
    K.cyl(0.055, 0.02, "#f2c14e", 0, 0.105, 0, spin);
    K.cyl(0.055, 0.02, "#f2c14e", 0, -0.105, 0, spin);
    K.cyl(0.006, 0.08, "#f2c14e", 0, -0.155, 0, spin);
    [0, 1, 2].forEach((i) => K.torus(0.088, 0.004, "#8a1e18", 0, -0.05 + i * 0.05, 0, spin).rotation.x = Math.PI / 2);
  } else if (kind === "charm") {
    // a little golden fishbone charm (the forge melts three of them into the Golden Fishbone)
    const gold = K.brass("#f2c14e", { metalness: 0.7, roughness: 0.3 });
    K.cyl(0.012, 0.2, gold, 0, 0, 0, spin).rotation.z = Math.PI / 2;
    K.cone(0.05, 0.07, gold, 0.12, 0, 0, spin).rotation.z = -Math.PI / 2;
    for (let i = 0; i < 3; i++) {
      const r = K.cyl(0.007, 0.11, gold, -0.06 + i * 0.05, 0, 0, spin);
      r.rotation.x = Math.PI / 2;
    }
    K.cone(0.04, 0.05, gold, -0.12, 0, 0, spin).rotation.z = Math.PI / 2;
  } else {
    // a pearl in a half-open shell
    const shell = K.matte("#e9c9b3", { roughness: 0.6 });
    const lower = K.mesh(K.G.sphere, shell, 0.13, 0.04, 0.11, 0, -0.03, 0, spin);
    lower.castShadow = true;
    const lid = K.group(0, -0.02, -0.08, spin);
    K.mesh(K.G.sphere, shell, 0.13, 0.035, 0.11, 0, 0.0, 0.08, lid);
    lid.rotation.x = -0.75;
    K.ball(0.045, 0.045, 0.045, new THREE.MeshPhysicalMaterial({ color: "#fbf6ee", roughness: 0.15, sheen: 1, sheenColor: new THREE.Color("#ffd6f0") }), 0, 0.02, 0.01, spin);
  }
  const marker = glowMarker(THREE, K);
  g.add(marker.group);
  return { root: g, spin, ring: marker.ring, beam: marker.beam };
}

// a soft glow ring on the floor and a faint beam, so a thing (or a drop-off) is found from afar
function glowMarker(THREE, K, color = "#ffe39a") {
  const group = K.group();
  const ring = new THREE.Mesh(K.G.ring, K.basic(color, 0.6, true));
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.02;
  ring.scale.set(0.38, 0.38, 1);
  group.add(ring);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 1.6, 16, 1, true), K.basic(color, 0.16, true));
  beam.position.y = 0.8;
  beam.raycast = () => {};
  group.add(beam);
  return { group, ring, beam };
}

// the letter Bobo hands over: it rides on Miru's back until it is posted
function letterModel(K) {
  const g = K.group();
  K.rbox(0.16, 0.1, 0.01, 0.006, K.matte("#fbf4e4"), 0, 0, 0, g);
  K.ball(0.02, 0.02, 0.006, K.matte("#c8352b"), 0, -0.005, 0.008, g);
  return g;
}

class Friend {
  constructor(THREE, K, scene, def, colliders) {
    this.def = def;
    const d = def;
    this.cat = createNpcCat(THREE, d.kind);
    this.y = d.y != null ? d.y : groundHeightAt(d.x, d.z);
    this.cat.root.position.set(d.x, this.y, d.z);
    this.cat.root.rotation.y = d.yaw;
    scene.add(this.cat.root);
    // they sit where they sit: a small block Miru walks (or swims) around, and that a dog sees past
    if (colliders) colliders.push({ minX: d.x - 0.27, maxX: d.x + 0.27, minZ: d.z - 0.27, maxZ: d.z + 0.27, y0: this.y, y1: this.y + 0.5, npc: true });
    // "!" when there is something to do, "?" while they are waiting on Miru
    this.bang = K.icon("!");
    this.ask = K.icon("?");
    for (const s of [this.bang, this.ask]) {
      s.scale.set(0.32, 0.32, 1);
      s.position.set(d.x, this.y + 1.0, d.z);
      scene.add(s);
    }
    const q = d.quest || {};
    this.items = [];
    if (q.type === "fetch")
      this.items = (q.items || []).map((p) => {
        const m = itemModel(THREE, K, q.item);
        const y = p.y != null ? p.y : groundHeightAt(p.x, p.z);
        m.root.position.set(p.x, y, p.z);
        scene.add(m.root);
        return { ...p, y, got: false, ...m };
      });
    this.kitten = null;
    if (q.type === "escort" && q.kitten) {
      const k = q.kitten;
      const m = createNpcCat(THREE, "pip");
      const y = k.y != null ? k.y : groundHeightAt(k.x, k.z);
      m.root.position.set(k.x, y, k.z);
      scene.add(m.root);
      const marker = glowMarker(THREE, K, "#ffd0a0");
      marker.group.position.set(k.x, y, k.z);
      scene.add(marker.group);
      this.kitten = { home: { x: k.x, z: k.z, y }, x: k.x, z: k.z, y, yaw: 0, follow: false, cat: m, marker };
    }
    this.drop = null;
    if (q.type === "deliver" && q.to) {
      const to = q.to;
      const y = to.y != null ? to.y : groundHeightAt(to.x, to.z);
      const marker = glowMarker(THREE, K, "#a8e6ff");
      marker.group.position.set(to.x, y, to.z);
      scene.add(marker.group);
      this.drop = { x: to.x, z: to.z, y, marker };
      this.letter = letterModel(K);
      this.letter.visible = false;
      scene.add(this.letter);
    }
  }

  reset() {
    this.talked = false;
    this.talkT = 0;
    this.happyT = 0;
    this.helped = hasHelped(this.def.id);
    this.carrying = false;
    for (const it of this.items) {
      it.got = this.helped;
      it.root.visible = !this.helped;
    }
    const k = this.kitten;
    if (k) {
      k.follow = false;
      // a kitten already brought home sits by its mother
      const home = this.helped ? this.besideMother() : k.home;
      k.x = home.x;
      k.z = home.z;
      k.y = home.y;
      k.cat.root.position.set(k.x, k.y, k.z);
      k.marker.group.visible = !this.helped;
    }
    if (this.drop) {
      this.drop.marker.group.visible = false;
      this.letter.visible = false;
    }
  }

  besideMother() {
    const d = this.def;
    return { x: d.x + Math.cos(d.yaw) * 0.42, z: d.z - Math.sin(d.yaw) * 0.42, y: this.y };
  }

  name() {
    return t(`npc.${this.def.id}.name`);
  }

  need() {
    return this.items.length;
  }

  found() {
    return this.items.filter((i) => i.got).length;
  }

  ready() {
    return this.found() >= this.need();
  }

  dist(pos, y) {
    const d = this.def;
    return Math.hypot(pos.x - d.x, pos.z - d.z, y == null ? 0 : (y - this.y) * 0.8);
  }

  // what's on their mind right now: the window's line and its button
  //   action: 'play' (their game), 'give' (hand back what they lost), 'take' (take the letter), null (just talk)
  info() {
    const d = this.def;
    const id = d.id;
    const q = d.quest || {};
    let line;
    let action = null;
    if (this.helped) line = t(`npc.${id}.after`);
    else if (q.type === "escort") line = t(`npc.${id}.${this.kitten && this.kitten.follow ? "follow" : "hello"}`);
    else if (q.type === "deliver") {
      line = t(`npc.${id}.${this.carrying ? "taken" : "hello"}`);
      if (!this.carrying) action = "take";
    } else if (!this.ready()) line = t(`npc.${id}.${this.found() > 0 ? "more" : "hello"}`, { n: this.found(), need: this.need() });
    else {
      line = t(`npc.${id}.${this.need() ? "ready" : "hello"}`);
      action = d.game ? "play" : "give";
    }
    return {
      id,
      kind: d.kind,
      game: d.game,
      name: this.name(),
      title: t(`npc.${id}.title`),
      line,
      gameName: d.game ? t(`game.${d.game}.name`) : "",
      action,
      canPlay: action === "play",
      helped: this.helped,
      found: this.found(),
      need: this.need(),
      bone: boneLevel(),
    };
  }

  // the next thing to go to for this friend (null when helped)
  goal(pos) {
    const d = this.def;
    if (this.helped) return null;
    const here = { x: d.x, z: d.z, y: this.y };
    const q = d.quest || {};
    if (q.type === "escort") return this.kitten && !this.kitten.follow ? { x: this.kitten.x, z: this.kitten.z, y: this.kitten.y } : here;
    if (q.type === "deliver") return this.carrying ? { x: this.drop.x, z: this.drop.z, y: this.drop.y } : here;
    if (!this.talked && !this.found()) return here;
    let best = null;
    for (const it of this.items) {
      if (it.got) continue;
      const dd = Math.hypot(it.x - pos.x, it.z - pos.z);
      if (!best || dd < best.d) best = { x: it.x, z: it.z, y: it.y, d: dd };
    }
    return best ? { x: best.x, z: best.z, y: best.y } : here;
  }
}

export class Friends {
  constructor(THREE, scene, levelId, colliders) {
    this.THREE = THREE;
    this.scene = scene;
    this.levelId = levelId;
    this.colliders = colliders || [];
    this.list = [];
    this.current = null;
    if (typeof document === "undefined") return;
    const defs = NPCS[levelId] || [];
    if (!defs.length) return;
    const K = kit(THREE);
    this.K = K;
    this.list = defs.map((d) => new Friend(THREE, K, scene, d, colliders));
    this.reset();
  }

  get active() {
    return this.list.length > 0;
  }

  reset() {
    this.current = null;
    for (const f of this.list) f.reset();
  }

  byId(id) {
    return this.list.find((f) => f.def.id === id) || null;
  }

  count() {
    return { n: this.list.filter((f) => f.helped).length, of: this.list.length };
  }

  allHelped() {
    return this.list.every((f) => f.helped);
  }

  // the friend within talking reach (the nearest one), or null
  nearest(pos, y) {
    let best = null;
    let bd = TALK_RANGE;
    for (const f of this.list) {
      const d = f.dist(pos, y);
      if (d <= bd) {
        bd = d;
        best = f;
      }
    }
    return best;
  }

  near(pos, y) {
    return !!this.nearest(pos, y);
  }

  dist(pos, y) {
    const f = this.nearest(pos, y);
    return f ? f.dist(pos, y) : Infinity;
  }

  prompt(pos, y) {
    const f = this.nearest(pos, y);
    return f ? t("prompt.talk", { name: f.name() }) : "";
  }

  // E by a friend: what their window shows (and they become the one the window talks to)
  talk(pos, y) {
    const f = this.nearest(pos, y) || this.current;
    if (!f) return null;
    this.current = f;
    f.talked = true;
    f.talkT = 2.5;
    return f.info();
  }

  // the window's button that is not a game: take the letter
  take() {
    const f = this.current;
    if (!f || !f.drop || f.carrying || f.helped) return null;
    f.carrying = true;
    f.drop.marker.group.visible = true;
    f.letter.visible = true;
    return f.info();
  }

  // the friend's errand is done (their game won, their things handed back, the kitten home, the letter
  // posted): mark them helped here; the game saves it and hands out the fishbone link. Returns the friend.
  complete(f) {
    f = f || this.current;
    if (!f) return null;
    f.happyT = 4;
    f.helped = true;
    f.carrying = false;
    if (f.drop) {
      f.drop.marker.group.visible = false;
      f.letter.visible = false;
    }
    if (f.kitten) f.kitten.marker.group.visible = false;
    return f;
  }

  // the next thing to walk to: the nearest unfinished errand's next spot (null when all are helped)
  goal(pos) {
    let best = null;
    for (const f of this.list) {
      const g = f.goal(pos);
      if (!g) continue;
      const d = Math.hypot(g.x - pos.x, g.z - pos.z);
      if (!best || d < best.d) best = { ...g, d };
    }
    return best ? { x: best.x, z: best.z, y: best.y } : null;
  }

  // the HUD's row of faces
  hud() {
    const c = this.count();
    return {
      n: c.n,
      of: c.of,
      list: this.list.map((f) => ({ id: f.def.id, kind: f.def.kind, helped: f.helped })),
      letter: this.list.some((f) => f.carrying),
      kitten: this.list.some((f) => f.kitten && f.kitten.follow),
      saved: helpedIn(this.levelId),
    };
  }

  /* Per frame: each friend looks at Miru, the lost things bob and glow and are picked up by walking over them,
     a found kitten trots after Miru and a carried letter rides on her back.
     Returns { said: a line to show (or ""), done: [the friends whose errand just finished in the world] }. */
  update(dt, time, player, underwater) {
    const out = { said: "", done: [] };
    const py = player.feet;
    for (const f of this.list) {
      const d = f.def;
      f.talkT = Math.max(0, f.talkT - dt);
      f.happyT = Math.max(0, f.happyT - dt);
      const dx = player.pos.x - d.x;
      const dz = player.pos.z - d.z;
      let look = 0;
      if (Math.hypot(dx, dz) < 6) {
        look = Math.atan2(dx, dz) - d.yaw;
        while (look > Math.PI) look -= Math.PI * 2;
        while (look < -Math.PI) look += Math.PI * 2;
      }
      f.cat.update(time, dt, { look, talk: f.talkT > 0, happy: f.happyT > 0 });
      const q = d.quest || {};
      const waiting =
        !f.helped &&
        f.talked &&
        ((q.type === "fetch" && !f.ready()) || q.type === "escort" || (q.type === "deliver" && f.carrying));
      const todo = !f.helped && !waiting;
      const bob = Math.sin(time * 3 + d.x) * 0.05;
      f.bang.visible = todo;
      f.ask.visible = waiting;
      f.bang.position.y = f.ask.position.y = f.y + 1.0 + bob;
      const free = !player.hidden && !player.caught;

      // the lost things
      for (const it of f.items) {
        if (it.got) continue;
        it.spin.rotation.y = time * 1.6;
        it.spin.position.y = 0.32 + Math.sin(time * 2.4 + it.x) * 0.06;
        it.ring.scale.setScalar(0.34 + Math.sin(time * 3 + it.z) * 0.05);
        const near = Math.hypot(player.pos.x - it.x, player.pos.z - it.z) <= PICK_RANGE && Math.abs(py + 0.2 - (it.y + 0.3)) <= 0.9;
        if (near && free) {
          it.got = true;
          it.root.visible = false;
          out.said = t(`npc.item.${q.item}`, { n: f.found(), need: f.need(), name: f.name() });
        }
      }

      // the kitten: found -> follows Miru -> home by its mother; a capture sends it back to where it hid
      const k = f.kitten;
      if (k && !f.helped) {
        k.marker.ring.scale.setScalar(0.34 + Math.sin(time * 3) * 0.05);
        if (!k.follow) {
          if (free && Math.hypot(player.pos.x - k.x, player.pos.z - k.z) <= 0.9 && Math.abs(py - k.y) < 1) {
            k.follow = true;
            k.marker.group.visible = false;
            out.said = t(`npc.${d.id}.found`);
          }
        } else if (player.caught) {
          k.follow = false;
          k.x = k.home.x;
          k.z = k.home.z;
          k.y = k.home.y;
          k.marker.group.visible = true;
          out.said = t(`npc.${d.id}.lost`);
        } else {
          // trot to a spot just behind Miru (it catches up at once when it falls far behind)
          const bx = player.pos.x - Math.sin(player.yaw) * 0.55;
          const bz = player.pos.z - Math.cos(player.yaw) * 0.55;
          const ddx = bx - k.x;
          const ddz = bz - k.z;
          const dd = Math.hypot(ddx, ddz);
          if (dd > 5) {
            k.x = bx;
            k.z = bz;
          } else if (dd > 0.15) {
            const sp = Math.min(dd, Math.max(2.2, dd * 3) * dt);
            const pos = { x: k.x, z: k.z };
            moveCircle(pos, (ddx / dd) * sp, (ddz / dd) * sp, 0.1, this.colliders, k.y, 0.25);
            k.x = pos.x;
            k.z = pos.z;
            k.yaw = Math.atan2(ddx, ddz);
          }
          k.y = underwater ? k.y + (py - k.y) * Math.min(1, dt * 4) : groundHeightAt(k.x, k.z);
          // home: by its mother
          if (Math.hypot(k.x - d.x, k.z - d.z) <= KITTEN_HOME && Math.abs(k.y - f.y) < 1.2) {
            k.follow = false;
            const at = f.besideMother();
            k.x = at.x;
            k.z = at.z;
            k.y = at.y;
            out.done.push(f);
          }
        }
        k.cat.root.position.set(k.x, k.y, k.z);
        k.cat.root.rotation.y = k.follow ? k.yaw : Math.sin(time * 0.4) * 0.6;
      }
      if (k) k.cat.update(time, dt, { look: 0, talk: false, happy: f.helped || k.follow });

      // the letter rides on Miru's back; reaching the drop-off posts it
      if (f.drop && f.carrying && !f.helped) {
        f.letter.position.set(player.pos.x - Math.sin(player.yaw) * 0.12, py + 0.42, player.pos.z - Math.cos(player.yaw) * 0.12);
        f.letter.rotation.set(0, player.yaw, 0.2);
        f.drop.marker.ring.scale.setScalar(0.4 + Math.sin(time * 3) * 0.06);
        const at = Math.hypot(player.pos.x - f.drop.x, player.pos.z - f.drop.z, (py - f.drop.y) * 0.8);
        if (at <= POST_RANGE && free) out.done.push(f);
      }
    }
    return out;
  }

  dispose() {
    // the scene's own dispose walks every mesh; nothing else is held here
  }
}
