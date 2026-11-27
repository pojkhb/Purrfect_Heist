/* "The Golden Fort" — the finale's flow: the three devices outside, the gate, the dogs, the boss plaza
   with the Warden's three phases (the mirror, the fan nook, the light-and-shadow seal), the glass dome
   and the last can, then the choice that ends the run.
   The fishbone fight: Miru's fishbone (built by the cat friends) hits the Warden. His bar has three
   thirds, one per vault lock; knocking a third off opens that lock, just as the phase's own trick does.
   A hit while he is dizzy or getting up from a lunge counts double; the Golden Fishbone also stops a
   wind-up. The bone also dazes a dog for a moment. With no fishbone the old tricks still win the fight. */
import { TUNING } from "@/game/data/tuning.js";
import { t } from "@/game/data/localization.js";
import { Flow, dist } from "@/game/flow.js";
import { applyForms, learnAll } from "@/game/progress.js";
import { inCone, segmentBlocked } from "@/game/ai/perception.js";
import { AnchorGuard } from "@/game/anchorGuard.js";

const L = TUNING.chapters;
const F = TUNING.fort;

const turn = (from, to, k) => {
  let d = to - from;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return from + d * Math.min(1, k);
};

export class Fort extends Flow {
  setup(game) {
    this.m1K = 0;
    this.m1Hold = 0;
    this.m2On = false;
    this.m3On = false;
    this.gateK = 0;
    this.gateTo = 0;
    this.vaultK = 0;
    this.vaultTo = 0;
    this.coverK = 0;
    this.partitionK = 0;
    this.fanOn = false;
    this.bait = 0;
    this.lever = false;
    this.pedalDown = false;
    this.console2On = false;
    this.console3On = false;
    this.locks = [false, false, false];
    // the Warden's bar: one third per lock (the fishbone wears the current third down)
    this.bhp = [F.boneSeg, F.boneSeg, F.boneSeg];
    this.hitSay = 0;
    this.tries = F.tries;
    this.window = 0;
    this.phase = 1;
    this.bossActive = false;
    this.cut = null;
    this.tape = null;
    this.choice = null;
    this.ending = null;
    this.reached = new Set();
    this.refilled = new Set();
    this.boss = { mode: "idle", t: 0, dir: { x: 0, z: 1 }, gap: 0.6 };
    this.guard = new AnchorGuard(this.level, F.tapeSeal, F.rewardTime);

    if (!game) return;
    const p = game.player;
    learnAll();
    applyForms(p);
    p.carrying = false;
    p.scripted = false;
    p.pipeHide = false;

    const w = game.setWorld;
    if (w) {
      w.setGate(0);
      w.setVault(0);
      w.setPartition(0);
      w.setCover(0);
      w.blockers("gate.gate", true);
      w.blockers("vaultDoor.door", true);
      w.blockers("partition", true);
      w.blockers("cover", true);
      w.setLock(0, false);
      w.setLock(1, false);
      w.setLock(2, false);
      w.setLight("rigW", true);
      w.setLight("rigE", false);
      if (w.parts.m1) w.parts.m1.setDown(0);
      if (w.parts.m2) w.parts.m2.setOn(false);
      if (w.parts.m3) w.parts.m3.setActive(false);
      if (w.parts.fan) {
        w.parts.fan.setDir(1);
        w.parts.fan.setSpin(0);
      }
      w.boss.setVisible(false);
      w.boss.state.mode = "idle";
      w.boss.state.expression = "stern";
      w.setArrow(0, 0, 0, 0, false);
      w.setAim(0, 0, 0, false);
      w.setMarker(0, 0, false);
      w.setBubble(0, 0, 0, false);
    }
    const lulu = this.dogOf(game, "lulu");
    if (lulu) lulu.setGuardPost(this.points.luluStart);
    if (game.seams) {
      for (const a of game.seams.anchors) {
        a.discovered = false;
        a.sealed = false;
        a.sealedT = 0;
      }
    }
    this.apply(game);
  }

  /* ---------------- per tick ---------------- */
  tick(dt, game) {
    const p = game.player;
    this._pos = p.pos;
    this.stepGuard(dt, game);
    this.stepGate(dt, game);
    this.stepVault(dt, game);
    this.stepDevices(dt, game);
    this.stepBoss(dt, game);
    if (this.window > 0) this.window = Math.max(0, this.window - dt);
    this.apply(game);

    // the devices: any order; the step counts how many are done (0, 1, 2), the third opens the gate
    if (this.step <= 2 && !this.m1K) {
      const onPad = p.form === "giant" && dist(p.pos, this.points.m1Pad) < 1.5;
      this.m1Hold = onPad ? this.m1Hold + dt : 0;
      if (onPad) game.setWorld.setMarker(this.points.m1Pad.x, this.points.m1Pad.z, true);
      if (this.m1Hold >= F.padHold) {
        this.m1K = 1;
        game.setWorld.parts.m1.setDown(1);
        game.setWorld.setMarker(0, 0, false);
        this.deviceDone(game, "ft.cap.m1done");
      }
    }
    // inside: the cutscene and the boss
    if (this.step === 3 && this.gateK > 0.9 && dist(p.pos, this.points.F1) < 2.2) this.startCut(game);
  }

  stepCP(n) {
    return n === 0 ? "F0" : null;
  }

  reachCheckpoints(game) {
    const p = game.player;
    for (const id of this.level.checkpointPoints || []) {
      if (this.reached.has(id)) continue;
      const pt = this.points[id];
      if (!pt) continue;
      if (dist(p.pos, pt) > L.checkpointRadius) continue;
      this.reached.add(id);
      this.saveCheckpoint(id, game);
    }
  }

  /* ---------------- the gate and the dome ---------------- */
  stepGate(dt, game) {
    if (this.gateK === this.gateTo) return;
    this.gateK += (this.gateTo - this.gateK) * Math.min(1, dt * 2.2);
    if (Math.abs(this.gateK - this.gateTo) < 0.01) this.gateK = this.gateTo;
    game.setWorld.setGate(this.gateK);
    if (this.gateK >= 0.99 && game.setWorld.refreshNav) game.setWorld.refreshNav();
  }

  stepVault(dt, game) {
    if (this.vaultK === this.vaultTo) return;
    this.vaultK += (this.vaultTo - this.vaultK) * Math.min(1, dt * 1.8);
    if (Math.abs(this.vaultK - this.vaultTo) < 0.01) this.vaultK = this.vaultTo;
    game.setWorld.setVault(this.vaultK);
    if (this.vaultK >= 0.99 && game.setWorld.refreshNav) game.setWorld.refreshNav();
  }

  /* ---------------- the three devices ---------------- */
  stepDevices(dt, game) {
    if (this.m1K === 0) return;
    game.setWorld.parts.m1.setDown(Math.min(1, this.m1K));
  }

  // one more device is running: say which and how many, and the third one opens the gate
  deviceDone(game, flavorKey) {
    const n = (this.m1K ? 1 : 0) + (this.m2On ? 1 : 0) + (this.m3On ? 1 : 0);
    if (n < 3) {
      this.say(t(flavorKey) + " " + t("ft.cap.devCount", { n }), 2.6);
      this.advance(game);
      return;
    }
    this.gateTo = 1;
    this.say(t(flavorKey) + " " + t("ft.cap.gateOpen"), 2.8);
    const lulu = this.dogOf(game, "lulu");
    if (lulu) lulu.setGuardPost(null);
    this.advance(game);
  }

  /* ---------------- the Warden's seam tape ---------------- */
  // he only knows a seam he saw Miro use, and he never closes the last way back to the box
  onSeam(game) {
    if (!this.bossActive || !game.seams || !game.seams.pair) return;
    if (!this.canSeeBoss(game)) return;
    this.guard.known.add(game.seams.pair.aId);
    this.guard.known.add(game.seams.pair.bId);
    this.say(t("ft.cap.tapeWarn"), 2);
  }

  stepGuard(dt, game) {
    this.guard.tick(dt);
    const tape = this.tape;
    if (tape) {
      tape.t -= dt;
      if (tape.t <= 0) {
        this.tape = null;
        this.guard.close(tape.anchor, game);
        this.say(t("ft.cap.tape"), 2.2);
      }
      return;
    }
    if (!this.bossActive || this.cut || this.results || this.choice) return;
    if (this.window > 0 || this.boss.mode !== "idle" || this.guard.t > 0) return;
    const anchor = this.guard.target(game.seams);
    if (!anchor) return;
    if (!this.guard.routeToBox(game)) return;
    this.tape = { anchor, t: F.tapeTime };
    this.say(t("ft.cap.tapeWarn"), 2);
  }

  /* ---------------- the Warden ---------------- */
  startCut(game) {
    if (this.cut) return;
    this.cut = { t: 0 };
    const p = game.player;
    p.scripted = true;
    const w = game.setWorld;
    const b = this.points.bossStart;
    w.boss.place(b.x, b.z, Math.atan2(p.pos.x - b.x, p.pos.z - b.z));
    w.boss.setVisible(true);
    w.boss.state.mode = "idle";
    w.boss.state.expression = "stern";
    // the first time: the camera swings in on the Governor (he crouches and growls), then the fight starts
    const shown = game.startBossIntro({
      id: "wondel",
      head: w.boss.model.parts.head,
      x: b.x,
      z: b.z,
      yaw: w.boss.yaw,
      big: true,
      face: (yaw) => w.boss.place(w.boss.x, w.boss.z, yaw),
      animate: (dt, time, ct) => {
        w.boss.state.mode = ct > 1.2 && ct < 2.9 ? "windup" : "idle";
        w.boss.animate(dt, time);
      },
      onEnd: () => {
        w.boss.state.mode = "idle";
        if (this.cut) this.cut.t = Math.max(this.cut.t, F.cutscene - 0.5);
      },
    });
    if (!shown) this.say(t("ft.cap.bossLine"), F.cutscene);
  }

  /* ---------------- the fishbone ---------------- */
  // what the bone can hit: the Warden while the fight is on, and any dog
  attackTargets(game) {
    const out = [];
    const w = game.setWorld;
    if (w && w.boss && w.boss.visible && this.bossActive && !this.cut && !this.results && !this.choice && this.locks.includes(false))
      out.push({ id: "warden", boss: true, x: w.boss.x, z: w.boss.z, r: 0.85, y: 0, hit: (dmg) => this.hitBoss(game, dmg) });
    for (const d of game.dogs || [])
      out.push({ id: d.kind, x: d.x, z: d.z, r: 0.45, y: d.feet || 0, hit: () => this.hitDog(game, d) });
    return out;
  }

  hitDog(game, d) {
    if (!d) return;
    d.blind(F.dogDaze);
    d.forget();
    if (this.hitSay <= 0) {
      this.say(t("ft.cap.boneDog", { name: t(`hud.${d.kind}`) }), 1.8);
      this.hitSay = 1.2;
    }
  }

  hitBoss(game, dmg) {
    const i = this.locks.indexOf(false);
    if (i < 0) return;
    const w = game.setWorld;
    const b = this.boss;
    const open = this.window > 0 || b.mode === "recover" || b.mode === "stun";
    const k = open ? 2 : 1;
    this.bhp[i] = Math.max(0, this.bhp[i] - dmg * k);
    // the Golden Fishbone knocks him out of a wind-up
    if (game.bone && game.bone.level >= 5 && b.mode === "windup") {
      b.mode = "recover";
      b.t = F.recover;
      w.setArrow(0, 0, 0, 0, false);
    }
    // a little shove back, away from Miru
    const p = game.player;
    const dx = w.boss.x - p.pos.x;
    const dz = w.boss.z - p.pos.z;
    const d = Math.hypot(dx, dz) || 1;
    const nx = w.boss.x + (dx / d) * F.boneStagger;
    const nz = w.boss.z + (dz / d) * F.boneStagger;
    if (!this.blocked(game, nx, nz)) w.boss.place(nx, nz);
    w.boss.state.expression = "angry";
    if (this.bhp[i] <= 0) {
      this.say(t("ft.cap.boneLock"), 2.6);
      this.openLock(game, i);
      return;
    }
    if (this.hitSay <= 0) {
      this.say(t(open ? "ft.cap.boneCrit" : "ft.cap.boneHit"), 1.4);
      this.hitSay = 0.9;
    }
  }

  stepBoss(dt, game) {
    this.hitSay = Math.max(0, this.hitSay - dt);
    if (this.cut) {
      this.cut.t += dt;
      if (this.cut.t >= F.cutscene) this.endCut(game);
      return;
    }
    if (!this.bossActive || this.results || this.choice) return;
    const w = game.setWorld;
    const b = this.boss;
    const p = game.player;
    const boss = w.boss;

    if (this.window > 0) {
      boss.state.mode = "stunned";
      boss.state.expression = "dizzy";
      w.setArrow(0, 0, 0, 0, false);
      return;
    }

    b.gap = Math.max(0, b.gap - dt);
    switch (b.mode) {
      case "idle": {
        boss.state.mode = "idle";
        boss.state.expression = "stern";
        const dx = p.pos.x - boss.x;
        const dz = p.pos.z - boss.z;
        boss.yaw = turn(boss.yaw, Math.atan2(dx, dz), dt * 3);
        boss.root.rotation.y = boss.yaw;
        if (b.gap > 0) return;
        if (this.canSeeBoss(game)) {
          b.mode = "windup";
          b.t = F.windup;
          b.dir = { x: dx / (Math.hypot(dx, dz) || 1), z: dz / (Math.hypot(dx, dz) || 1) };
          w.setArrow(boss.x, boss.z, Math.atan2(b.dir.x, b.dir.z), F.bossReach, true);
          this.say(t("ft.cap.show"), 1.6);
        }
        return;
      }
      case "windup": {
        boss.state.mode = "windup";
        boss.state.expression = "angry";
        b.t -= dt;
        // the arrow follows Miro until the very last moment
        const dx = p.pos.x - boss.x;
        const dz = p.pos.z - boss.z;
        const d = Math.hypot(dx, dz) || 1;
        b.dir = { x: dx / d, z: dz / d };
        w.setArrow(boss.x, boss.z, Math.atan2(b.dir.x, b.dir.z), F.bossReach, true);
        if (b.t <= 0) {
          b.mode = "lunge";
          b.t = F.lunge;
          w.setArrow(0, 0, 0, 0, false);
        }
        return;
      }
      case "lunge": {
        boss.state.mode = "charge";
        b.t -= dt;
        const speed = F.bossReach / F.lunge;
        const nx = boss.x + b.dir.x * speed * dt;
        const nz = boss.z + b.dir.z * speed * dt;
        // the mirror in the lunge path stops him cold
        if (this.hitsMirror(game, nx, nz)) {
          boss.place(boss.x, boss.z);
          this.crash(game);
          return;
        }
        if (this.blocked(game, nx, nz)) {
          boss.place(boss.x, boss.z);
          b.mode = "recover";
          b.t = F.recover;
          this.say(t("ft.cap.wall"), 1.6);
          return;
        }
        boss.place(nx, nz, Math.atan2(b.dir.x, b.dir.z));
        if (dist(p.pos, { x: boss.x, z: boss.z }) < 0.55) {
          this.caught(game);
          return;
        }
        if (b.t <= 0) {
          b.mode = "recover";
          b.t = F.recover;
        }
        return;
      }
      default: {
        boss.state.mode = "idle";
        b.t -= dt;
        if (b.t <= 0) {
          b.mode = "idle";
          b.gap = F.recover * 0.6;
        }
      }
    }
  }

  endCut(game) {
    this.cut = null;
    this.bossActive = true;
    const p = game.player;
    p.scripted = false;
    p.protect = Math.max(p.protect, F.protect);
    this.boss.mode = "idle";
    this.boss.gap = 0.8;
    this.enterStep(4, game);
    this.saveCheckpoint("phase1", game);
  }

  canSeeBoss(game) {
    const w = game.setWorld;
    const p = game.player;
    if (!w.boss.visible || p.hidden || p.pipeHide || p.protect > 0) return false;
    if (p.form === "shadow") return false;
    const dx = p.pos.x - w.boss.x;
    const dz = p.pos.z - w.boss.z;
    const d = Math.hypot(dx, dz);
    if (d > F.bossSight) return false;
    if (!inCone(dx, dz, Math.sin(w.boss.yaw), Math.cos(w.boss.yaw), F.bossHalf, F.bossSight)) return false;
    return !segmentBlocked(w.boss.x, 1.4, w.boss.z, p.pos.x, p.feet + 0.2, p.pos.z, game.colliders);
  }

  blocked(game, x, z) {
    for (const c of game.colliders) {
      if (c.y1 <= 0.6 || (c.y0 || 0) > 1.2) continue;
      if (x + 0.5 < c.minX || x - 0.5 > c.maxX || z + 0.5 < c.minZ || z - 0.5 > c.maxZ) continue;
      return true;
    }
    return false;
  }

  // the mirror panel only stops him once it has been shoved into the lunge path
  hitsMirror(game, x, z) {
    if (this.partitionK < 0.95) return false;
    const a = this.points.partitionB;
    return Math.hypot(x - a.x, z - a.z) < 1.5;
  }

  crash(game) {
    const w = game.setWorld;
    w.boss.state.mode = "stunned";
    w.boss.state.expression = "dizzy";
    this.window = game.assist ? F.stunAssist : F.stun;
    this.boss.mode = "stun";
    this.boss.gap = this.window;
    this.say(t("ft.cap.crash"), 2.4);
  }

  caught(game) {
    const out = this.loseHeart();
    const p = game.player;
    if (out) {
      this.window = 0;
      this.boss.mode = "idle";
      this.boss.gap = 1.2;
      this.say(t("ft.cap.restart"), 2.6);
    } else {
      this.say(t("ft.cap.hit", { n: this.hp }), 2.6);
    }
    const cp = this.checkpoint;
    p.teleport(cp ? cp.x : this.points.phase1.x, cp ? cp.z : this.points.phase1.z);
    p.protect = F.protect;
    p.scripted = false;
    if (game.rig) game.rig.reset();
    const b = this.points.bossStart;
    game.setWorld.boss.place(b.x, b.z, Math.PI);
    this.boss.mode = "idle";
    this.boss.gap = 1.4;
  }

  /* ---------------- E ---------------- */
  handle(game, it) {
    const p = game.player;
    switch (it.kind) {
      case "hatch": {
        if (this.step > 2 || this.m2On) return true;
        if (p.form !== "tiny") {
          this.say(t("caption.needTiny"), 2);
          return true;
        }
        this.m2On = true;
        game.setWorld.parts.m2.setOn(true);
        this.deviceDone(game, "ft.cap.m2done");
        return true;
      }
      case "console3d": {
        if (this.step > 2 || this.m3On) return true;
        if (p.form !== "normal") {
          this.say(t("ft.cap.needNormal"), 2);
          return true;
        }
        this.m3On = true;
        game.setWorld.parts.m3.setActive(true);
        game.setWorld.parts.m3.setDir(1);
        this.deviceDone(game, "ft.cap.m3done");
        return true;
      }
      case "energy": {
        if (this.refilled.has(this.checkpointId)) {
          this.say(t("ft.cap.energySpent"), 2);
          return true;
        }
        this.refilled.add(this.checkpointId);
        p.energy = TUNING.energy.max;
        this.say(t("ft.cap.energy"), 2.2);
        return true;
      }
      case "towel": {
        game.setWorld.setTowelDown(1);
        this.say(t("ft.cap.towel"), 2);
        for (const d of game.dogs) if (dist(d, it) < 1.4) d.blind(6);
        return true;
      }
      case "partition": {
        if (this.step !== 4 || this.partitionK >= 1) return true;
        const a = { x: this.points.partitionA.x - 0.85, z: this.points.partitionA.z - 1.0 };
        const b = { x: this.points.partitionB.x - 0.85, z: this.points.partitionB.z - 1.0 };
        this.startPush(game, {
          a,
          b,
          set: (k) => {
            this.partitionK = k;
            game.setWorld.setPartition(k);
          },
          doneKey: "ft.cap.partitionB",
        });
        return true;
      }
      case "chime": {
        game.setWorld.parts.chime.ring(game.time);
        this.say(t("ft.cap.chime"), 2);
        for (const d of game.dogs) d.hearSound(it.x, it.z, 8);
        return true;
      }
      case "cover": {
        if (this.coverK >= 1) return true;
        const a = { x: this.points.coverSlotA.x - 1.1, z: this.points.coverSlotA.z };
        const b = { x: this.points.coverSlotB.x - 1.1, z: this.points.coverSlotB.z };
        this.startPush(game, {
          a,
          b,
          set: (k) => {
            this.coverK = k;
            game.setWorld.setCover(k);
          },
          doneKey: "ft.cap.coverDone",
        });
        return true;
      }
      case "control": {
        if (this.window <= 0) {
          this.say(t("ft.cap.notNow"), 2);
          return true;
        }
        if (p.form !== "tiny") {
          this.say(t("caption.needTiny"), 2);
          return true;
        }
        this.openLock(game, 0);
        return true;
      }
      case "fan": {
        if (this.step !== 5) return true;
        if (p.form !== "normal") {
          this.say(t("ft.cap.needNormal"), 2);
          return true;
        }
        this.fanOn = true;
        game.setWorld.parts.fan.setDir(1);
        game.setWorld.parts.fan.setSpin(1);
        this.say(t("ft.cap.fanOn"), 2.4);
        return true;
      }
      case "conf": {
        if (!this.fanOn || this.step !== 5) return true;
        if (this.consumed.has(it.id)) return true;
        this.consumed.add(it.id);
        this.bait += 1;
        this.say(t("ft.cap.bait", { n: this.bait }), 2);
        if (this.bait >= 2) {
          this.window = game.assist ? F.stunAssist : F.stun;
          const w = game.setWorld;
          w.boss.state.mode = "stunned";
          w.boss.state.expression = "dizzy";
          this.boss.mode = "stun";
          this.boss.gap = this.window;
          this.say(t("ft.cap.scent"), 2.6);
        }
        return true;
      }
      case "console2": {
        if (this.step !== 5) return true;
        if (this.window <= 0) {
          this.say(t("ft.cap.notNow"), 2);
          return true;
        }
        this.openLock(game, 1);
        return true;
      }
      case "lever": {
        if (this.step !== 6 || this.lever) return true;
        this.lever = true;
        game.setWorld.setLight("rigW", false);
        game.setWorld.setLight("rigE", true);
        this.say(t("ft.cap.lever"), 2.6);
        return true;
      }
      case "pedal": {
        if (!this.lever || this.pedalDown) return true;
        if (p.form !== "shadow") {
          this.say(t("ft.cap.needShadow"), 2);
          return true;
        }
        this.pedalDown = true;
        game.setWorld.parts.pedal.setDown(1);
        this.say(t("ft.cap.pedal"), 2.4);
        return true;
      }
      case "console3": {
        if (!this.pedalDown || this.console3On) return true;
        this.console3On = true;
        this.say(t("ft.cap.console3"), 2.2);
        return true;
      }
      case "finalLever": {
        if (!this.console3On) {
          this.say(t("ft.cap.notNow"), 2);
          return true;
        }
        this.openLock(game, 2);
        return true;
      }
      case "mainCan": {
        if (this.step !== 7 || this.carrying) return true;
        this.carrying = true;
        p.carrying = true;
        this.consumed.add("mainCan");
        this.say(t("ft.cap.lastCan"), 3);
        this.apply(game);
        this.enterStep(8, game);
        this.choice = { a: "ft.choice.share", b: "ft.choice.keep" };
        return true;
      }
      default:
        return false;
    }
  }

  // the Warden's bar: three thirds, one per vault lock; the fishbone wears the current third down
  bossBar() {
    if ((!this.bossActive && !this.cut) || this.results || this.choice) return null;
    const hp = this.locks.reduce((sum, open, i) => sum + (open ? 0 : this.bhp[i]), 0);
    return hp > 0 ? { name: t("boss.wondel"), hp, max: 3 * F.boneSeg, segs: 3, big: true } : null;
  }

  /* ---------------- the goal marker ---------------- */
  goal(game) {
    const P = this.points;
    const p = game.player;
    const it = (id) => this.byId.get(id) || P[id];
    switch (this.step) {
      case 0:
      case 1:
      case 2:
        // inside the M3 booth (its only door is the pipe): the console, then the pipe back out
        if (p.pos.x > 22.8) return this.m3On ? this.at(it("m3PipeBack"), "liquid") : this.at(P.m3Use, "normal");
        // the three devices in any order: the nearest one still asleep
        return this.nearestTo(p.pos, [
          this.m1K ? null : this.at(P.m1Pad, "giant"),
          this.m2On ? null : this.at(P.m2Hatch, "tiny"),
          this.m3On ? null : this.at(P.m3PipeA, "liquid"),
        ]);
      case 3:
        return P.gateInside;
      case 4:
        return this.partitionK < 1 ? it("partition") : this.at(it("controlHatch"), "tiny");
      case 5:
        if (!this.fanOn) return p.pos.z < -7 ? this.at(it("fanUse"), "normal") : this.at(it("fanPipe"), "liquid");
        // the fan turns: out of its nook through the pipe first
        if (p.pos.z < -7 && p.pos.x > 3) return this.at(it("fanPipeBack"), "liquid");
        if (this.window > 0 || this.bait >= 2) return it("console2");
        return this.nearestTo(p.pos, ["confL", "confR"].filter((id) => !this.consumed.has(id)).map(it));
      case 6:
        if (!this.lever) return it("sideLever");
        if (!this.pedalDown) return this.at(it("pedal"), "shadow");
        if (!this.console3On) return it("console3");
        return it("finalLever");
      case 7:
        return it("mainCan");
      default:
        return null;
    }
  }

  openLock(game, i) {
    if (this.locks[i]) return;
    this.locks[i] = true;
    this.bhp[i] = 0;
    game.setWorld.setLock(i, true);
    this.window = 0;
    this.boss.mode = "idle";
    this.boss.gap = 1.2;
    const w = game.setWorld;
    w.boss.state.expression = "stern";
    const n = this.locks.filter(Boolean).length;
    this.say(t("ft.cap.lock", { n }), 2.8);
    if (n >= 3) {
      this.vaultTo = 1;
      this.say(t("ft.cap.vaultOpen"), 3);
      this.enterStep(7, game);
      this.saveCheckpoint("phase3", game);
      return;
    }
    if (i === 0) {
      this.enterStep(5, game);
      this.saveCheckpoint("phase2", game);
    } else if (i === 1) {
      this.enterStep(6, game);
      this.saveCheckpoint("phase3", game);
    }
  }

  onPipeDone(pf, game) {
    if (pf.to && this.points.fanUse && dist(pf.to, this.points.fanUse) < 2.5) this.say(t("ft.cap.fanNook"), 2.4);
  }

  /* ---------------- the ending ---------------- */
  chooseEnding(which) {
    if (!this.choice) return;
    this.ending = which;
    this.choice = null;
    this.say(t(which === "share" ? "ft.cap.share" : "ft.cap.keep"), 3);
    this.mapT = L.mapReveal;
  }

  finish(game, extra) {
    super.finish(game, { ending: this.ending, ...(extra || {}) });
  }

  /* ---------------- props ---------------- */
  apply(game) {
    const p = game.player;
    applyForms(p);
    const w = game.setWorld;
    if (!w) return;
    if (w.cans && w.cans.mainCan) w.cans.mainCan.visible = !this.carrying;
  }
}