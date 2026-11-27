/* The shared flow machinery of the three chapters: the step machine, the captions, the checkpoints,
   the carried can, the pipes, the pushes, the bowls and the results. A chapter supplies its own
   setup, its tick and its interactions; everything else is here so the three flows stay small. */
import { TUNING } from "@/game/data/tuning.js";
import { t } from "@/game/data/localization.js";
import { groundHeightAt } from "@/game/world/ground.js";
import { bowlCount, takeBowl } from "@/game/bowls.js";

const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const inRect = (r, x, z) => !!r && x >= r.minX && x <= r.maxX && z >= r.minZ && z <= r.maxZ;

export const zoneAt = (list, x, z) => (list || []).find((r) => inRect(r, x, z)) || null;
export { dist };

export class Flow {
  constructor(level) {
    this.level = level;
    this.steps = level.steps || [];
    this.points = level.points || {};
    this.byId = new Map((level.interactables || []).map((it) => [it.id, { ...it }]));
    // every pipe runs both ways: a pipe with one way in gets its way back at the far end
    for (const pipe of level.pipes || []) {
      const ends = [...this.byId.values()].filter((it) => it.kind === "pipe" && it.pipeId === pipe.id);
      if (ends.length !== 1) continue;
      const end = ends[0].end === "a" ? "b" : "a";
      const at = pipe[end];
      if (!at) continue;
      const id = `${ends[0].id}Back`;
      this.byId.set(id, { id, kind: "pipe", pipeId: pipe.id, end, x: at.x, z: at.z, radius: ends[0].radius || 1.1, promptKey: "prompt.pipeBack" });
    }
    this.reset(null);
  }

  /* ---------------- lifecycle ---------------- */
  reset(game) {
    this.step = 0;
    this.time = 0;
    this.walked = 0;
    this.looked = 0;
    this.spotted = 0;
    this.seams = 0;
    this.alert = 0;
    this.msg = "";
    this.msgT = 0;
    this.results = null;
    this.mapT = 0;
    this.carrying = false;
    this.bowl = false;
    this.consumed = new Set();
    this.seen = new Set();
    this.checkpoint = null;
    this.checkpointId = "";
    this.pipe = null;
    this.push = null;
    this.tinyUnlocked = true;
    this.hasLatch = false;
    this.burp = null;
    this.steam = null;
    this.colliders = [];
    // Miru's hearts (assist mode gives more) and the chapter boss, if one is running
    this.maxHp = game && game.assist ? TUNING.hearts.assist : TUNING.hearts.max;
    this.hp = this.maxHp;
    this.pboss = null;
    this.setup(game);
    if (!game) return;
    this.syncDogs(game);
    this.enterStep(0, game);
    const cp = this.stepCP(0);
    if (cp) this.saveCheckpoint(cp, game);
  }

  // a chapter's own fields and the props it starts with
  setup() {}

  syncDogs(game) {
    this.colliders = game.colliders || [];
    for (const d of game.dogs || []) {
      d.sightZones = [];
      d.extraSight = null;
      d.clearWatch();
      d.sweep = null;
    }
  }

  dogOf(game, kind) {
    return (game.dogs || []).find((d) => d.kind === kind) || null;
  }

  chasing(game) {
    return (game.dogs || []).some((d) => d.state === "chase");
  }

  /* ---------------- steps ---------------- */
  enterStep(n, game, again) {
    this.step = n;
    const s = this.steps[n];
    if (game && s && s.captionKey && (!again || !this.seen.has(n))) {
      this.seen.add(n);
      this.say(t(s.captionKey), TUNING.chapters.captionTime);
    }
    this.onEnter(n, game);
  }

  onEnter() {}

  advance(game) {
    if (this.results) return;
    if (this.step >= this.steps.length - 1) return;
    this.enterStep(this.step + 1, game);
    const cp = this.stepCP(this.step);
    if (cp) this.saveCheckpoint(cp, game);
  }

  // the checkpoint a step begins at (a point name in the level's points)
  stepCP() {
    return null;
  }

  /* ---------------- per tick ---------------- */
  update(dt, game) {
    if (this.results) return;
    this.time += dt;
    if (this.msgT > 0) {
      this.msgT = Math.max(0, this.msgT - dt);
      if (this.msgT === 0) this.msg = "";
    }
    if (this.mapT > 0) {
      this.mapT = Math.max(0, this.mapT - dt);
      if (this.mapT === 0) this.finish(game);
      return;
    }
    this.stepPipe(dt, game);
    this.stepPush(dt, game);
    this.tick(dt, game);
    this.reachCheckpoints(game);
    this.alert = this.chasing(game)
      ? 2
      : (game.dogs || []).some((d) => d.state === "suspicious" || d.state === "search")
        ? 1
        : 0;
  }

  tick() {}

  // proximity checkpoints: a chapter names the points it saves at
  reachCheckpoints() {}

  /* ---------------- checkpoints ---------------- */
  saveCheckpoint(pointId, game) {
    const p = this.points[pointId] || this.points.spawn;
    if (!p || !game) return;
    this.checkpointId = pointId;
    this.checkpoint = {
      id: pointId,
      x: p.x,
      z: p.z,
      step: this.step,
      energy: game.player.energy,
      carrying: this.carrying,
      bowl: this.bowl,
      consumed: Array.from(this.consumed),
      discovered: game.seams ? game.seams.anchors.filter((a) => a.discovered).map((a) => a.id) : [],
      dogs: (game.dogs || []).map((d) => d.snapshot()),
      data: this.saveData ? this.saveData() : null,
    };
  }

  restoreLatest(game) {
    const cp = this.checkpoint;
    if (!cp) return;
    const p = game.player;
    p.restore({ x: cp.x, z: cp.z, yaw: p.yaw, form: "normal", energy: cp.energy, carrying: cp.carrying });
    p.caught = false;
    p.scripted = false;
    p.pipeHide = false;
    p.protect = TUNING.dog.respawnProtection;
    this.carrying = cp.carrying;
    this.bowl = cp.bowl;
    this.consumed = new Set(cp.consumed);
    if (this.loadData) this.loadData(cp.data);
    if (game.seams) {
      for (const a of game.seams.anchors) a.discovered = cp.discovered.includes(a.id);
      game.seams.onCapture();
    }
    (game.dogs || []).forEach((d, i) => d.restore(cp.dogs[i]));
    game.rig.reset();
    game.rig.easeBehind(p.yaw);
    this.msg = "";
    this.msgT = 0;
    this.pipe = null;
    this.push = null;
    this.enterStep(cp.step, game, true);
    this.apply(game);
  }

  /* ---------------- events from the game ---------------- */
  onWalk(d) {
    this.walked += d;
  }

  onLook(pixels) {
    this.looked += Math.abs(pixels) * TUNING.camera.lookSensitivity;
  }

  onSpotted() {
    this.spotted += 1;
  }

  onSeamTraversal(game) {
    this.seams += 1;
    this.onSeam(game);
  }

  onSeam() {}

  // a capture costs a heart; out of hearts, the hearts refill and a boss gets all its patience back
  onCapture(game) {
    const out = this.loseHeart();
    this.restoreLatest(game);
    this.syncBoss();
    // a breath to get away: the dogs close to the checkpoint do not see her for a moment
    const cp = this.checkpoint;
    if (cp)
      for (const d of game.dogs || [])
        if (Math.hypot(d.x - cp.x, d.z - cp.z) <= TUNING.dog.respawnGraceRadius) d.immune(TUNING.dog.respawnGrace);
    this.say(out ? t("cap.outOfHearts") : t("cap.heartLost", { n: this.hp }), 3);
  }

  /* ---------------- hearts ---------------- */
  // true when that was the last heart (the hearts are already refilled)
  loseHeart() {
    this.hp = Math.max(0, this.hp - 1);
    if (this.hp > 0) return false;
    this.hp = this.maxHp;
    if (this.pboss && !this.pboss.done) this.pboss.hp = this.pboss.max;
    return true;
  }

  /* ---------------- a chapter boss: a dog to fool, never to fight ---------------- */
  // He watches his post. Each time a noise leads him nowhere, a chase goes cold or a trick lands on him,
  // he loses one point of patience; at zero he gives up and dozes at his post for good.
  startPatienceBoss(game, dog, o) {
    if (!dog || (this.pboss && this.pboss.dog === dog)) return;
    this.pboss = { dog, hp: o.hp, max: o.hp, nameKey: o.nameKey, post: o.post, onDone: o.onDone, done: false };
    dog.setGuardPost(o.post, { watch: true });
    dog.onFooled = (kind) => this.foolBoss(game, kind);
    if (o.introKey) this.say(t(o.introKey), 3.6);
    // the first time: the camera swings in on his face
    const m = dog.model;
    if (game && game.startBossIntro && m && m.parts && m.parts.head)
      game.startBossIntro({
        id: o.nameKey.split(".").pop(),
        head: m.parts.head,
        avoid: m.parts.sockets && m.parts.sockets.tool,
        x: dog.x,
        z: dog.z,
        yaw: dog.yaw,
        face: (yaw) => {
          dog.yaw = yaw;
          dog.lookYaw = 0;
          m.root.rotation.y = yaw;
        },
        animate: (dt, time) =>
          m.update({ mode: "idle", moving: false, run: false, lookYaw: 0, icon: null, tape: 0, towel: false }, time, dt),
      });
  }

  foolBoss(game, kind) {
    const b = this.pboss;
    if (!b || b.done) return;
    b.hp = Math.max(0, b.hp - 1);
    const name = t(b.nameKey);
    if (b.hp > 0) {
      this.say(`${t(`boss.fooled.${kind}`, { name })} ${t("boss.left", { n: b.hp })}`, 3);
      return;
    }
    b.done = true;
    b.dog.onFooled = null;
    b.dog.setGuardPost(b.post);
    this.hp = this.maxHp;
    this.say(t("boss.down", { name }), 3.6);
    if (b.onDone) b.onDone(game);
  }

  // a checkpoint may hold the boss dog as he was before the fight (or before he gave up)
  syncBoss() {
    const b = this.pboss;
    if (!b) return;
    if (b.done) b.dog.setGuardPost(b.post);
    else if (!b.dog.guardWatch) b.dog.setGuardPost(b.post, { watch: true });
  }

  // { name, hp, max, big } while a boss fight runs (the HUD draws its bar); null otherwise
  bossBar() {
    const b = this.pboss;
    return b && !b.done && !this.results ? { name: t(b.nameKey), hp: b.hp, max: b.max, big: false } : null;
  }

  // a goal spot with the form it wants (a fresh object: the level's points are never changed)
  at(q, form) {
    if (!q) return null;
    return form ? { x: q.x, z: q.z, form } : q;
  }

  /* ---------------- E ---------------- */
  nearest(pos) {
    let best = null;
    let bd = Infinity;
    for (const it of this.byId.values()) {
      if (this.consumed.has(it.id)) continue;
      const d = dist(pos, it);
      if (d <= (it.radius || 1) && d < bd) {
        bd = d;
        best = it;
      }
    }
    return best;
  }

  prompt(pos) {
    if (this.results) return "";
    if (this.carrying && this.nearBox()) return t("prompt.openCan");
    const it = this.nearest(pos);
    if (!it) return this.promptExtra ? this.promptExtra(pos) : "";
    return t(it.promptKey);
  }

  interact(game) {
    const p = game.player;
    if (!p || p.hidden || p.caught || this.results || this.pipe) return false;
    if (this.carrying && this.nearBox()) return this.openAtBox(game);
    const it = this.nearest(p.pos);
    if (!it) return false;
    if (it.kind === "pipe") return this.startPipe(game, it);
    if (it.kind === "bowl") return this.pickBowl(game);
    return this.handle(game, it);
  }

  handle() {
    return false;
  }

  // where the goal marker points ({ x, z }) for the current step; null hides it
  goal() {
    return null;
  }

  // the nearest of some spots to Miru (skips missing ones)
  nearestTo(pos, list) {
    let best = null;
    let bd = Infinity;
    for (const q of list) {
      if (!q) continue;
      const d = dist(pos, q);
      if (d < bd) {
        bd = d;
        best = q;
      }
    }
    return best;
  }

  // E on something that is not ready yet: always say so (a silent E feels broken)
  notYet() {
    this.say(t("cap.notYet"), 2);
    return true;
  }

  pickBowl(game) {
    if (this.bowl) return true;
    this.bowl = true;
    this.consumed.add("bowl");
    takeBowl(this.level.id);
    this.say(t("bowl.clue", { n: bowlCount() }), 2.6);
    this.apply(game);
    return true;
  }

  /* ---------------- the carried can ---------------- */
  boxes() {
    const b = this.points;
    return [b.boxB1, b.boxB2, b.box].filter(Boolean);
  }

  nearBox() {
    if (!this._pos) return false;
    return this.boxes().some((b) => Math.hypot(this._pos.x - b.x, this._pos.z - b.z) <= TUNING.hide.range + 0.45);
  }

  // a chapter opens its can at a box; the shared part is the happy face and the hand-off
  openAtBox() {
    return false;
  }

  takeCan(game, id) {
    if (this.carrying) return false;
    this.carrying = true;
    game.player.carrying = true;
    this.consumed.add(id);
    this.apply(game);
    return true;
  }

  /* ---------------- the Liquid pipes ---------------- */
  startPipe(game, it) {
    const p = game.player;
    if (p.form !== "liquid") {
      this.say(t("caption.needLiquid"), 1.8);
      return true;
    }
    if (this.pipe) return true;
    const pipe = (this.level.pipes || []).find((x) => x.id === it.pipeId);
    if (!pipe) return true;
    const from = pipe[it.end];
    const to = it.end === "a" ? pipe.b : pipe.a;
    const need = TUNING.energy.liquidDrain * TUNING.chapters.pipeTime;
    if (p.energy < need) {
      this.say(t("caption.pipeLow"), 2);
      return true;
    }
    const near = (game.dogs || []).some((d) => dist(d, to) <= TUNING.chapters.pipeWarnRadius);
    this.pipe = { t: 0, from, to, end: it.end === "a" ? "b" : "a" };
    p.scripted = true;
    p.pipeHide = true;
    this.say(t(near ? "caption.pipeDog" : "caption.intoPipe"), 2);
    return true;
  }

  stepPipe(dt, game) {
    const pf = this.pipe;
    if (!pf) return;
    const w = game.setWorld;
    pf.t = Math.min(TUNING.chapters.pipeTime, pf.t + dt);
    const k = pf.t / TUNING.chapters.pipeTime;
    if (w && w.setBubble) w.setBubble(pf.from.x + (pf.to.x - pf.from.x) * k, pf.from.z + (pf.to.z - pf.from.z) * k, true);
    if (pf.t < TUNING.chapters.pipeTime) return;
    this.pipe = null;
    const p = game.player;
    p.scripted = false;
    p.pipeHide = false;
    p.teleport(pf.to.x, pf.to.z, pf.to.yaw);
    if (game.rig) {
      game.rig.reset();
      game.rig.easeBehind(pf.to.yaw);
    }
    if (w && w.setBubble) w.setBubble(0, 0, false);
    this.say(t("caption.outPipe"), 1.8);
    this.onPipeDone(pf, game);
  }

  onPipeDone() {}

  /* ---------------- a shove (a cart, a crate, a partition) ---------------- */
  startPush(game, o) {
    const p = game.player;
    if (this.push) return true;
    if (p.form !== "giant") {
      this.say(t("caption.needGiant"), 2);
      return true;
    }
    this.push = { t: 0, ...o };
    p.scripted = true;
    this.say(t(o.sayKey || "caption.push"), 2);
    return true;
  }

  stepPush(dt, game) {
    const pf = this.push;
    if (!pf) return;
    pf.t = Math.min(TUNING.chapters.pushTime, pf.t + dt);
    const k = pf.t / TUNING.chapters.pushTime;
    pf.set(k);
    const p = game.player;
    // Miro shoulders it from the near face and walks with it
    p.pos.x = pf.a.x + (pf.b.x - pf.a.x) * k + (pf.offset ? pf.offset.x : 0);
    p.pos.z = pf.a.z + (pf.b.z - pf.a.z) * k + (pf.offset ? pf.offset.z : 0);
    p.feet = groundHeightAt(p.pos.x, p.pos.z);
    if (k < 0.99) return;
    this.push = null;
    p.scripted = false;
    if (game.setWorld && game.setWorld.refreshNav) game.setWorld.refreshNav();
    this.say(t(pf.doneKey || "caption.pushed"), 2.2);
    if (pf.onDone) pf.onDone(game);
  }

  /* ---------------- results ---------------- */
  finish(game, extra) {
    this.mapT = 0;
    const captures = game ? game.captures : 0;
    this.results = {
      chapterKey: this.level.chapterKey,
      time: this.time,
      spotted: this.spotted,
      captures,
      seams: this.seams,
      bowls: bowlCount(),
      titleKey:
        captures === 0
          ? "results.title.quiet"
          : captures === 1
            ? "results.title.slippery"
            : captures === 2
              ? "results.title.lucky"
              : "results.title.rusty",
      ...(extra || {}),
    };
  }

  /* ---------------- read-outs ---------------- */
  say(text, seconds) {
    this.msg = text;
    this.msgT = seconds;
  }

  objective() {
    const s = this.steps[this.step];
    return s ? t(s.objectiveKey) : "";
  }

  hint() {
    const s = this.steps[this.step];
    return s ? t(s.hintKey) : "";
  }

  alertLabel() {
    return t(this.alert > 0 ? "objective.alert.stir" : "objective.alert.calm");
  }

  seamAllowed() {
    return !this.results;
  }

  bossInfo() {
    return null;
  }

  // the props a chapter drives
  apply() {}
}