/* Miro's controller: camera-relative movement, capsule collision, forms and wonder energy.
   Under the sea (a level with underwater: true) she swims instead of walking: W goes where the camera looks
   (look down to dive, up to rise), Space held rises, C held dives, and a tap of Space blows a bubble that a
   dog hears like a meow. */
import { TUNING } from "@/game/data/tuning.js";
import { getLevel } from "@/game/data/levels/index.js";
import { t } from "@/game/data/localization.js";
import { moveCircle, canFit } from "@/game/core/collision.js";
import { groundHeightAt } from "@/game/world/ground.js";
import { holeAt, nearestSafePoint, isNearHole } from "@/game/world/holes.js";
import { clampDepth } from "@/game/swim.js";

// the number keys' actions and the form each picks
const FORM_OF = { form1: "normal", form2: "tiny", form3: "giant", form4: "liquid", form5: "shadow" };

const wrap = (a) => {
  let v = a;
  while (v > Math.PI) v -= Math.PI * 2;
  while (v < -Math.PI) v += Math.PI * 2;
  return v;
};

export class Player {
  constructor(miro, colliders) {
    this.miro = miro;
    this.colliders = colliders;
    const spawn = getLevel().spawn;
    this.swim = !!getLevel().underwater;
    this.vel = { x: 0, y: 0, z: 0 };
    this.tilt = 0;
    this.spaceT = 0;
    this.pos = { x: spawn.x, z: spawn.z };
    this.feet = spawn.y != null ? spawn.y : groundHeightAt(spawn.x, spawn.z);
    this.form = "normal";
    this.energy = TUNING.energy.max;
    this.yaw = spawn.yaw;
    this.morph = 0;
    this.scared = 0;
    this.canTiny = true;
    this.canGiant = false;
    this.canLiquid = false;
    this.canShadow = false;
    this.scripted = false;
    this.pipeHide = false;
    this.carrying = false;
    this.happyT = 0;
    this.message = "";
    this.msgTime = 0;
    this.glide = null;
    this.moving = false;
    this.sneak = false;
    this.running = false;
    this.tired = false;
    this.expression = "neutral";
    this.time = 0;
    this.hidden = false;
    this.caught = false;
    this.protect = 0;
    this.threat = null;
    this.stepT = 0;
    this.meowT = 0;
    this.meowCd = 0;
    this.dropping = false;
    this.dropFrom = 0;
    this.dropTo = 0;
    this.seam = 0;
    this.locked = false;
    this.stepping = false;
    this.onSound = null;
    // the carried can's glow: how much farther a dog notices him, and why a band refused him
    this.sightBonus = 0;
    this.bandBlock = "";
    this.applyTransform(0);
  }

  get collider() {
    return TUNING.forms[this.form];
  }

  reset() {
    const spawn = getLevel().spawn;
    this.pos = { x: spawn.x, z: spawn.z };
    this.feet = spawn.y != null ? spawn.y : groundHeightAt(this.pos.x, this.pos.z);
    this.vel = { x: 0, y: 0, z: 0 };
    this.tilt = 0;
    this.spaceT = 0;
    this.form = "normal";
    this.energy = TUNING.energy.max;
    this.yaw = spawn.yaw;
    this.canGiant = false;
    this.canLiquid = false;
    this.canShadow = false;
    this.scripted = false;
    this.pipeHide = false;
    this.carrying = false;
    this.happyT = 0;
    this.morph = 0;
    this.scared = 0;
    this.message = "";
    this.msgTime = 0;
    this.glide = null;
    this.moving = false;
    this.sneak = false;
    this.running = false;
    this.tired = false;
    this.expression = "neutral";
    this.time = 0;
    this.hidden = false;
    this.caught = false;
    this.protect = 0;
    this.threat = null;
    this.stepT = 0;
    this.meowT = 0;
    this.meowCd = 0;
    this.dropping = false;
    this.dropFrom = 0;
    this.dropTo = 0;
    this.seam = 0;
    this.locked = false;
    this.stepping = false;
    this.sightBonus = 0;
    this.bandBlock = "";
    this.applyTransform(0);
  }

  hasRoom(formKey, x = this.pos.x, z = this.pos.z) {
    const c = TUNING.forms[formKey];
    return canFit(x, z, c.radius, c.height, this.feet, this.colliders);
  }

  setForm(key) {
    if (this.form === key) return;
    this.form = key;
    this.morph = TUNING.transform.pop;
  }

  refuse() {
    this.message = t("hud.hint.noRoom");
    this.msgTime = TUNING.transform.failMessage;
    this.scared = TUNING.transform.scared;
  }

  requestForm(key) {
    if (!TUNING.forms[key] || key === this.form) return;
    // the tutorial keeps Tiny asleep until Miro eats the first can; Giant is the reward
    if (key === "tiny" && !this.canTiny) return;
    if (key === "giant" && !this.canGiant) return;
    if (key === "liquid" && !this.canLiquid) return;
    if (key === "shadow" && !this.canShadow) return;
    if (TUNING.forms[key].height > this.collider.height && !this.hasRoom(key)) {
      this.refuse();
      return;
    }
    this.setForm(key);
  }

  // is this form learned yet? (Normal always is)
  knowsForm(key) {
    if (key === "tiny") return !!this.canTiny;
    if (key === "giant") return !!this.canGiant;
    if (key === "liquid") return !!this.canLiquid;
    if (key === "shadow") return !!this.canShadow;
    return true;
  }

  // keys 1-5: straight to that form; one not learned yet says so instead of doing nothing
  pickForm(key) {
    if (!this.knowsForm(key)) {
      this.message = t("hud.hint.formLocked", { form: t(`hud.form.${key}`) });
      this.msgTime = TUNING.transform.failMessage;
      return;
    }
    this.requestForm(key);
  }

  cycleForm() {
    if (!this.canTiny) return;
    const list = TUNING.order.filter(
      (key) =>
        (key !== "giant" || this.canGiant) &&
        (key !== "liquid" || this.canLiquid) &&
        (key !== "shadow" || this.canShadow),
    );
    const i = list.indexOf(this.form);
    this.requestForm(list[(i + 1) % list.length]);
  }

  startGlide(hole) {
    const to = nearestSafePoint(hole, this.pos);
    this.glide = { t: 0, from: { x: this.pos.x, z: this.pos.z }, to: { x: to.x, z: to.z } };
    this.moving = true;
  }

  /* Actions come from the game, which decides what E means (box, anchor or seam confirm). */
  act(a) {
    if (a === "cycle") this.cycleForm();
    else if (FORM_OF[a]) this.pickForm(FORM_OF[a]);
    else if (a === "hide") this.toggleHide();
    else if (a === "meow") this.meow();
  }

  // Put Miro somewhere else at once (a seam exit). No glide, no drop easing.
  teleport(x, z, yaw, y) {
    this.pos = { x, z };
    this.feet = y != null ? y : groundHeightAt(x, z);
    this.vel = { x: 0, y: 0, z: 0 };
    this.dropping = false;
    this.glide = null;
    this.moving = false;
    this.hidden = false;
    if (yaw != null) this.yaw = yaw;
  }

  update(dt, input, camYaw, camPitch = 0) {
    this.time += dt;
    this.morph = Math.max(0, this.morph - dt);
    this.scared = Math.max(0, this.scared - dt);
    this.meowT = Math.max(0, this.meowT - dt);
    this.meowCd = Math.max(0, this.meowCd - dt);
    this.happyT = Math.max(0, this.happyT - dt);
    this.protect = Math.max(0, this.protect - dt);
    if (this.msgTime > 0) {
      this.msgTime = Math.max(0, this.msgTime - dt);
      if (this.msgTime === 0) this.message = "";
    }

    if (this.caught) {
      this.moving = false;
      this.applyTransform(dt);
      return;
    }

    // under the sea C dives instead of creeping
    this.sneak = this.swim ? false : input.sneak;
    this.wantRun = !!input.run && !this.sneak;
    this.running = false;

    if (this.hidden) {
      this.moving = false;
      this.feet = 0;
      this.glide = null;
    } else if (this.glide) {
      const g = this.glide;
      g.t += dt;
      const k = Math.min(1, g.t / TUNING.transform.glide);
      this.pos.x = g.from.x + (g.to.x - g.from.x) * k;
      this.pos.z = g.from.z + (g.to.z - g.from.z) * k;
      const dx = g.to.x - g.from.x;
      const dz = g.to.z - g.from.z;
      if (Math.abs(dx) + Math.abs(dz) > 1e-4) this.yaw = wrap(Math.atan2(dx, dz));
      this.moving = true;
      if (k >= 1) {
        this.glide = null;
        if (this.hasRoom("normal")) this.setForm("normal");
        else this.refuse();
      }
    } else if (this.locked) {
      this.moving = false;
      this.vel.x = this.vel.y = this.vel.z = 0;
    } else if (this.swim) {
      this.stepSwim(dt, input, camYaw, camPitch);
    } else {
      this.stepMove(dt, input, camYaw);
    }

    // Shadow only walks inside a shadow band. A level with several bands (Jiufen) refuses the step
    // instead, and its flow is the one that turns him back when a lamp switches on over him.
    if (this.form === "shadow" && !getLevel().shadowZones && !this.inShadowBand()) this.setForm("normal");

    if (!this.hidden) {
      if (!this.swim) this.stepFeet(dt);
      this.stepEnergy(dt);
    }
    this.stepSounds(dt);
    this.stepExpression();
    this.applyTransform(dt);
  }

  // Walking off the platform eases down over TUNING.fall.time instead of snapping.
  stepFeet(dt) {
    const target = groundHeightAt(this.pos.x, this.pos.z);
    if (target < this.feet - 1e-4) {
      if (!this.dropping) {
        this.dropping = true;
        this.dropFrom = this.feet;
        this.dropTo = target;
      }
      const rate = (this.dropFrom - this.dropTo) / TUNING.fall.time;
      this.feet = Math.max(this.dropTo, this.feet - rate * dt);
      if (this.feet <= this.dropTo + 1e-4) {
        this.feet = this.dropTo;
        this.dropping = false;
      }
    } else {
      this.feet = target;
      this.dropping = false;
    }
  }

  // The first footstep lands as soon as he starts walking, then every interval.
  stepSounds(dt) {
    if (!this.onSound) return;
    const loud = this.form === "giant";
    // a swimmer is quiet unless she kicks hard (Shift)
    const walking = !this.hidden && this.moving && !this.sneak && (this.form === "normal" || loud) && !this.locked && (!this.swim || this.running);
    // running paws land more often and carry farther
    const every = this.running ? TUNING.run.stepInterval : TUNING.sound.footstepInterval;
    if (!walking) {
      this.stepT = 0;
      this.stepping = false;
      return;
    }
    if (!this.stepping) {
      this.stepping = true;
      this.stepT = every;
    }
    this.stepT += dt;
    if (this.stepT >= every) {
      this.stepT = 0;
      const radius = loud
        ? TUNING.sound.giantFootstepRadius
        : this.running
          ? TUNING.run.stepRadius
          : TUNING.sound.footstepRadius;
      this.onSound(this.pos.x, this.pos.z, radius, this.feet);
    }
  }

  meow() {
    this.meowAt(this.pos.x, this.pos.z, this.feet);
  }

  // Meow Projection: the sound lands where Miro aims, not where he stands.
  meowAt(x, z, y) {
    if (this.meowCd > 0 || this.hidden || this.caught) return;
    this.meowT = TUNING.sound.meowMouth;
    this.meowCd = TUNING.sound.meowCooldown;
    if (this.onSound) this.onSound(x, z, TUNING.sound.meowRadius, y);
  }

  nearBox() {
    const b = getLevel().boxProp;
    if (!b) return false;
    return Math.hypot(this.pos.x - b.x, this.pos.z - b.z) <= TUNING.hide.range;
  }

  // The tutorial can: a happy face with puffed cheeks for a moment.
  eat() {
    this.happyT = TUNING.tutorial.canEatHappy;
    this.message = "";
  }

  // Put Miro back exactly where a checkpoint snapshot found him.
  restore(s) {
    this.pos = { x: s.x, z: s.z };
    this.feet = s.y != null ? s.y : groundHeightAt(s.x, s.z);
    this.vel = { x: 0, y: 0, z: 0 };
    this.spaceT = 0;
    this.form = s.form;
    this.energy = s.energy;
    this.yaw = s.yaw;
    this.morph = 0;
    this.scared = 0;
    this.happyT = 0;
    this.hidden = false;
    this.caught = false;
    this.seam = 0;
    this.locked = false;
    this.pipeHide = false;
    this.glide = null;
    this.dropping = false;
    this.moving = false;
    this.message = "";
    this.msgTime = 0;
    this.carrying = !!s.carrying;
    this.protect = TUNING.dog.respawnProtection;
    this.stepT = 0;
    this.stepping = false;
    this.applyTransform(0);
  }

  toggleHide() {
    if (this.caught) return;
    const level = getLevel();
    const b = level.boxProp;
    if (!b) return;
    if (this.hidden) {
      this.hidden = false;
      this.pos = { x: b.x, z: b.z - TUNING.hide.exitDistance };
      this.feet = groundHeightAt(this.pos.x, this.pos.z);
      this.dropping = false;
      this.yaw = level.spawn.yaw;
      this.moving = false;
    } else if (this.nearBox()) {
      this.hidden = true;
      this.pos = { x: b.x, z: b.z };
      this.feet = 0;
      this.moving = false;
      this.glide = null;
    }
  }

  stepMove(dt, input, camYaw) {
    let f = input.moveForward;
    let r = input.moveRight;
    const len0 = Math.hypot(f, r);
    if (len0 > 1) {
      f /= len0;
      r /= len0;
    }
    this.moving = len0 > TUNING.input.deadZone;
    if (!this.moving) return;

    const fx = -Math.sin(camYaw);
    const fz = -Math.cos(camYaw);
    let dx = fx * f + -fz * r;
    let dz = fz * f + fx * r;
    const len = Math.hypot(dx, dz);
    if (len < 1e-5) return;
    dx /= len;
    dz /= len;

    const c = this.collider;
    // Shift runs: only in her own shape, and only while she has breath (wonder) left
    this.running = this.wantRun && this.form === "normal" && !this.tired;
    const speed = this.sneak ? TUNING.sneak.speed : this.running ? TUNING.run.speed : c.speed;

    // a shadow may not step into the light or off its band: it stops at the edge
    if (this.form === "shadow" && getLevel().shadowZones) {
      const spot = this.shadowSpot(this.pos.x + dx * speed * dt, this.pos.z + dz * speed * dt);
      if (spot !== "ok") {
        this.moving = false;
        this.bandBlock = spot;
        this.message = t(spot === "light" ? "hud.hint.tooBright" : "hud.hint.bandEnd");
        this.msgTime = 0.8;
        return;
      }
    }
    this.bandBlock = "";

    moveCircle(this.pos, dx * speed * dt, dz * speed * dt, c.radius, this.colliders, this.feet, c.height);

    const target = Math.atan2(dx, dz);
    this.yaw = wrap(this.yaw + wrap(target - this.yaw) * Math.min(1, dt * TUNING.turn.smooth));
  }

  /* Swimming: the stick (or WASD) pushes along the camera's heading, tipped up or down by where the camera
     looks (a dead band round the usual angle keeps a plain W level); Space held rises and C held dives.
     The body eases to the wanted velocity, slides along walls, rests on rock tops and stays under the surface.
     A tap of Space (shorter than TUNING.swim.tapTime) blows a bubble: a sound a dog comes to check. */
  stepSwim(dt, input, camYaw, camPitch) {
    const S = TUNING.swim;
    const c = this.collider;
    const held = !!input.meowHeld;
    if (held) this.spaceT += dt;
    else {
      if (this.spaceT > 0 && this.spaceT < S.tapTime) this.meow();
      this.spaceT = 0;
    }
    let f = input.moveForward;
    let r = input.moveRight;
    const len0 = Math.hypot(f, r);
    if (len0 > 1) {
      f /= len0;
      r /= len0;
    }
    const pushing = len0 > TUNING.input.deadZone;
    const fx = -Math.sin(camYaw);
    const fz = -Math.cos(camYaw);
    let wx = pushing ? fx * f + -fz * r : 0;
    let wz = pushing ? fz * f + fx * r : 0;
    // where the camera looks tips the forward stroke: the camera above her looks down, so W dives
    const tilt = camPitch - S.neutralPitch;
    const over = Math.abs(tilt) > S.deadPitch ? tilt - Math.sign(tilt) * S.deadPitch : 0;
    let wy = pushing ? -Math.sin(over) * f * S.lookClimb : 0;
    if (held && this.spaceT >= S.riseDelay) wy += 1;
    if (input.sneak) wy -= 1;
    wy = Math.max(-1, Math.min(1, wy));
    this.running = this.wantRun && this.form === "normal" && !this.tired && pushing;
    const speed = (this.running ? S.fast : S.speed) * (c.speed / TUNING.forms.normal.speed);
    const k = Math.min(1, dt * S.accel);
    this.vel.x += (wx * speed - this.vel.x) * k;
    this.vel.z += (wz * speed - this.vel.z) * k;
    this.vel.y += (wy * S.vSpeed - this.vel.y) * k;
    const hs = Math.hypot(this.vel.x, this.vel.z);
    this.moving = hs > 0.25 || Math.abs(this.vel.y) > 0.35;
    if (hs > 1e-4) moveCircle(this.pos, this.vel.x * dt, this.vel.z * dt, c.radius, this.colliders, this.feet, c.height);
    const before = this.feet;
    this.feet = clampDepth(this.colliders, this.pos.x, this.pos.z, c.radius, c.height, this.feet, this.feet + this.vel.y * dt, S.ceiling);
    // resting on something (or bumping the surface) stops the climb or the dive
    if (Math.abs(this.feet - (before + this.vel.y * dt)) > 1e-3) this.vel.y = 0;
    if (pushing && Math.hypot(wx, wz) > 1e-4) {
      const target = Math.atan2(wx, wz);
      this.yaw = wrap(this.yaw + wrap(target - this.yaw) * Math.min(1, dt * TUNING.turn.smooth));
    }
    // the body pitches with the stroke: nose up while rising, down while diving
    const want = Math.atan2(this.vel.y, Math.max(0.6, hs)) * 0.8;
    this.tilt += (want - this.tilt) * Math.min(1, dt * 6);
  }

  /* The dark band a Shadow may walk: a short rectangle from the box, given by the level. */
  inShadowBand() {
    const b = getLevel().shadowBand;
    if (!b || !b.from || !b.to) return false;
    const dx = b.to.x - b.from.x;
    const dz = b.to.z - b.from.z;
    const len2 = dx * dx + dz * dz;
    if (len2 < 1e-6) return false;
    const t = Math.max(0, Math.min(1, ((this.pos.x - b.from.x) * dx + (this.pos.z - b.from.z) * dz) / len2));
    const cx = b.from.x + dx * t;
    const cz = b.from.z + dz * t;
    return Math.hypot(this.pos.x - cx, this.pos.z - cz) <= (b.w || 1.4) / 2;
  }

  /* A level with several shadow bands lists them with their level height, plus the lamps that cut
     them. Returns "ok", "band" (no dark band here) or "light" (a lamp is on over it). */
  shadowSpot(x, z) {
    const lv = getLevel();
    const bands = lv.shadowZones;
    if (!bands) return this.inShadowBand() ? "ok" : "band";
    const at = (r) => x >= r.minX && x <= r.maxX && z >= r.minZ && z <= r.maxZ && Math.abs((r.y || 0) - this.feet) < 0.5;
    if (!bands.some(at)) return "band";
    if ((lv.lightZones || []).some((g) => g.on && at(g))) return "light";
    return "ok";
  }

  stepEnergy(dt) {
    if (this.form === "tiny" || this.form === "giant" || this.form === "liquid" || this.form === "shadow") {
      const drain =
        this.form === "giant"
          ? TUNING.energy.giantDrain
          : this.form === "liquid"
            ? TUNING.energy.liquidDrain
            : this.form === "shadow"
              ? TUNING.energy.shadowDrain
              : TUNING.energy.tinyDrain;
      this.energy = Math.max(0, this.energy - drain * dt);
      if (this.energy <= 0 && !this.glide) {
        if (this.hasRoom("normal")) {
          this.setForm("normal");
        } else {
          const hole = holeAt(this.pos);
          if (hole) this.startGlide(hole);
          else if (this.msgTime === 0) this.refuse();
        }
      }
    } else if (this.running && this.moving) {
      this.energy = Math.max(0, this.energy - TUNING.run.drain * dt);
      if (this.energy <= 0) {
        this.tired = true;
        this.running = false;
        this.message = t("hud.hint.tired");
        this.msgTime = 1.8;
      }
    } else {
      this.energy = Math.min(TUNING.energy.max, this.energy + TUNING.energy.normalGain * dt);
    }
    if (this.tired && this.energy >= TUNING.run.recover) this.tired = false;
  }

  stepExpression() {
    if (this.scared > 0 || this.threat === "chase") {
      this.expression = "scared";
      return;
    }
    if (this.threat === "suspicious" || isNearHole(this.pos, TUNING.alert.holeRadius)) {
      this.expression = "alert";
      return;
    }
    this.expression = "neutral";
  }

  applyTransform(dt) {
    const root = this.miro.root;
    if (this.swim) {
      // she hangs in the water: a slow bob, the body tipped with the stroke (yaw first, then the pitch)
      root.rotation.order = "YXZ";
      root.position.set(this.pos.x, this.feet + Math.sin(this.time * 1.7) * 0.025, this.pos.z);
      root.rotation.set(-this.tilt, this.yaw, 0);
    } else {
      root.position.set(this.pos.x, this.feet, this.pos.z);
      root.rotation.y = this.yaw;
    }
    this.miro.update(
      {
        form: this.form,
        moving: this.moving,
        run: this.running && this.moving,
        sneak: this.sneak,
        morph: this.morph,
        expression: this.happyT > 0 ? "happy" : this.expression,
        mouthOpen: this.meowT > 0,
        cheekPuff: this.happyT > 0,
        carrying: this.carrying,
        seam: this.seam,
        hidden: this.hidden || this.pipeHide || (this.protect > 0 && Math.floor(this.time * 8) % 2 === 1),
      },
      this.time,
      dt,
    );
  }
}