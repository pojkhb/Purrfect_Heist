/* "Baihe: Lotus Dream" — the second chapter's flow: the three cans and the open-can transaction at a
   box, the Tiny hole in the barn, the sluice and its dike, the chimes, the towel, the steam vent, the
   cart at the stairs and the shadow that wakes up when all three are open. */
import * as THREE from "three";
import { TUNING } from "@/game/data/tuning.js";
import { t } from "@/game/data/localization.js";
import { Flow, zoneAt, dist } from "@/game/flow.js";
import { applyForms, learn, allCansOpen } from "@/game/progress.js";
import { PawPrints } from "@/game/pawPrints.js";
import { AnchorGuard } from "@/game/anchorGuard.js";

const L = TUNING.chapters;
const B = TUNING.baihe;

export class Baihe extends Flow {
  setup(game) {
    this.canId = null;
    this.opened = new Set();
    this.cartK = 0;
    this.sluiceK = 0;
    this.sluiceT = 0;
    this.steam = { phase: "off", t: B.steamOff };
    this.towelDown = false;
    this.towelT = 0;
    this.woke = false;
    this.reached = new Set();
    this.guard = new AnchorGuard(this.level, B.tapeSeal, B.rewardTime);
    this.prints = null;

    if (!game) return;
    const p = game.player;
    applyForms(p);
    p.carrying = false;
    p.scripted = false;
    p.pipeHide = false;

    const w = game.setWorld;
    if (w) {
      w.parts.cart.setSlot(0);
      w.blockers("cart", true);
      w.setSluice(0);
      w.setSteam("off");
      w.setTowelDown(0);
      w.setCarryGlow(0, 0, 0, 0);
      if (w.parts.bowlWindow) w.parts.bowlWindow.bowl.visible = true;
      w.setLight("fire", true);
    }
    this.prints = new PawPrints(THREE, game.scene);
    this.prints.reset();
    if (game.seams) {
      for (const a of game.seams.anchors) {
        a.discovered = false;
        a.sealed = false;
        a.sealedT = 0;
      }
    }
    this.wireDogs(game);
    this.apply(game);
  }

  // a checkpoint remembers which can was in her mouth; one taken after it goes back to its spot, visible
  saveData() {
    return { canId: this.carrying ? this.canId : null };
  }

  loadData(d) {
    this.canId = this.carrying && d ? d.canId : null;
  }

  wireDogs(game) {
    const ashou = this.dogOf(game, "ashou");
    const paopao = this.dogOf(game, "paopao");
    if (ashou) {
      ashou.onTapeDone = (a) => {
        this.guard.close(a, game);
        this.say(t("bh.cap.tape"), 2.2);
      };
    }
    if (paopao) {
      paopao.onMopDone = (a) => {
        this.guard.close(a, game);
        this.say(t("bh.cap.mop"), 2.2);
      };
    }
  }

  /* ---------------- per tick ---------------- */
  tick(dt, game) {
    const p = game.player;
    this._pos = p.pos;
    this.guard.tick(dt);
    this.stepSluice(dt, game);
    this.stepSteam(dt, game);
    // the towel goes back on its line after a while
    if (this.towelDown && this.towelT > 0) {
      this.towelT = Math.max(0, this.towelT - dt);
      if (this.towelT === 0) {
        this.towelDown = false;
        game.setWorld.setTowelDown(0);
      }
    }
    this.stepPrints(dt, game);
    this.stepDogJobs(dt, game);
    this.apply(game);

    if (this.step === 0 && dist(p.pos, this.points.cpVillage) < 1.8) this.advance(game);
    // the shadow wakes up once all three cans are open
    if (this.step === 4 && !this.results && !this.woke && allCansOpen()) {
      this.woke = true;
      learn("shadow");
      this.apply(game);
      this.say(t("bh.cap.shadowWakes"), 3.2);
      this.mapT = L.mapReveal;
    }
  }

  stepCP(n) {
    return n === 0 ? "cpStart" : null;
  }

  onEnter(n, game) {
    if (!game) return;
    // the street's boss: Paopao guards the Liquid can until she has been fooled four times
    const pp = this.dogOf(game, "paopao");
    if (n === 3 && pp)
      this.startPatienceBoss(game, pp, {
        hp: TUNING.miniBoss.baiheHp,
        nameKey: "boss.paopao",
        introKey: "bh.cap.bossIntro",
        post: this.points.paopaoGuard || this.points.paopaoStart,
      });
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

  /* ---------------- the sluice ---------------- */
  stepSluice(dt, game) {
    if (this.sluiceK <= 0) return;
    this.sluiceT = Math.max(0, this.sluiceT - dt);
    if (this.sluiceT === 0) {
      this.sluiceK = 0;
      game.setWorld.setSluice(0);
      this.say(t("bh.cap.sluiceShut"), 2);
    }
  }

  /* ---------------- the steam vent ---------------- */
  stepSteam(dt, game) {
    const s = this.steam;
    s.t -= dt;
    if (s.t <= 0) {
      if (s.phase === "off") {
        s.phase = "warn";
        s.t = B.steamWarn;
      } else if (s.phase === "warn") {
        s.phase = "on";
        s.t = B.steamOn;
      } else {
        s.phase = "off";
        s.t = B.steamOff;
      }
      game.setWorld.setSteam(s.phase);
    }
    // steam hides Miro the way the old courtyard's did: the dogs cannot see through it
    const zones = s.phase === "on" ? this.level.steamZones || [] : [];
    for (const d of game.dogs || []) d.sightZones = zones;
  }

  /* ---------------- paw prints and the two seam jobs ---------------- */
  stepPrints(dt, game) {
    const p = game.player;
    const wet = !!zoneAt(this.level.waterZones, p.pos.x, p.pos.z) && this.sluiceK > 0.4;
    this.prints.update(dt, { x: p.pos.x, z: p.pos.z, active: this.carrying, wet });
    if (this.carrying) game.setWorld.setCarryGlow(p.pos.x, p.feet + 0.35, p.pos.z, 0.9);
    else game.setWorld.setCarryGlow(0, 0, 0, 0);
  }

  stepDogJobs(dt, game) {
    const bibi = this.dogOf(game, "bibi");
    if (bibi && (bibi.state === "patrol" || bibi.state === "return")) {
      const print = this.prints.oldest();
      if (print && this.carrying) bibi.startTrail(print);
    }
    if (this.guard.t > 0) return;
    const anchor = this.guard.target(game.seams);
    if (!anchor) return;
    if (!this.guard.routeToBox(game)) return;
    const ashou = this.dogOf(game, "ashou");
    const paopao = this.dogOf(game, "paopao");
    const busy = (d) => !d || !["patrol", "return", "investigate"].includes(d.state);
    if (ashou && !busy(ashou)) ashou.startTape(anchor);
    else if (paopao && !busy(paopao)) paopao.startMop(anchor);
  }

  onSeam(game) {
    this.guard.watch(game.seams, game.dogs);
    if ((game.dogs || []).some((d) => d.seen)) this.say(t("bh.cap.seen"), 2.2);
  }

  /* ---------------- E ---------------- */
  handle(game, it) {
    const p = game.player;
    if (it.kind === "canTiny" || it.kind === "canGiant" || it.kind === "canLiquid") {
      if (this.carrying) return true;
      const need = it.kind === "canTiny" ? 1 : it.kind === "canGiant" ? 2 : 3;
      // walking straight to C1 skips the "follow the lane" step: that is fine
      if (this.step === 0 && need === 1) this.advance(game);
      if (this.step !== need) {
        this.say(t("bh.cap.notYet"), 2);
        return true;
      }
      if (it.kind === "canLiquid" && this.pboss && !this.pboss.done) {
        this.say(t("bh.cap.bossFirst"), 2.6);
        return true;
      }
      this.canId = it.kind;
      this.takeCan(game, it.id);
      this.say(t("bh.cap.carry"), 2.4);
      this.apply(game);
      return true;
    }
    if (it.kind === "barnDoor") {
      this.say(t("bh.cap.barnLocked"), 2.2);
      return true;
    }
    if (it.kind === "sluice") {
      if (this.sluiceK > 0) {
        this.say(t("bh.cap.sluiceBusy"), 2);
        return true;
      }
      this.sluiceK = 1;
      this.sluiceT = B.sluiceTime;
      game.setWorld.setSluice(1);
      this.say(t("bh.cap.sluiceOpen"), 2.4);
      return true;
    }
    if (it.kind === "chime") {
      game.setWorld.ringChime(game.time);
      this.say(t("bh.cap.chime"), 2);
      for (const d of game.dogs) d.hearSound(it.x, it.z, B.chimeRadius);
      return true;
    }
    if (it.kind === "towel") {
      if (this.towelDown) {
        this.say(t("bh.cap.towelWait"), 1.8);
        return true;
      }
      this.towelDown = true;
      this.towelT = B.towelBack;
      game.setWorld.setTowelDown(1);
      this.say(t("bh.cap.towel"), 2);
      for (const d of game.dogs) {
        if (dist(d, this.points.towelDrop) < 1.3) {
          d.blind(B.towelTime);
          if (this.pboss && this.pboss.dog === d) this.foolBoss(game, "towel");
        }
      }
      return true;
    }
    if (it.kind === "cart") {
      if (this.cartK >= 1) return true;
      this.pushCart(game);
      return true;
    }
    return false;
  }

  pushCart(game) {
    const a = { x: this.points.cartSlotA.x - 1.1, z: this.points.cartSlotA.z };
    const b = { x: this.points.cartSlotB.x - 1.1, z: this.points.cartSlotB.z };
    this.startPush(game, {
      a,
      b,
      set: (k) => {
        this.cartK = k;
        game.setWorld.setCart(k);
      },
      sayKey: "jf.cap.push",
      doneKey: "bh.cap.cartDone",
    });
  }

  /* ---------------- the goal marker ---------------- */
  goal(game) {
    const P = this.points;
    const p = game.player;
    if (this.step >= 4) return null;
    // a can in the mouth: the nearer box (out of the barn through its Tiny hole first: the door is locked)
    if (this.carrying) {
      const inBarn = p.pos.x < -16.4 && p.pos.z < -11.4;
      return inBarn ? this.at(P.barnHole, "tiny") : this.nearestTo(p.pos, [P.boxB1, P.boxB2]);
    }
    if (this.step <= 1) return P.canTiny;
    if (this.step === 2) {
      // C2 sits in the barn: point at the Tiny hole until Miru is inside
      const inBarn = p.pos.x < -16.4 && p.pos.z < -11.4;
      return inBarn ? P.canGiant : this.at(P.barnHole, "tiny");
    }
    if (this.cartK < 1) return this.at(P.cartPush, "giant");
    // the boss: the steam is the place to lose her; once she gives up, the can
    return this.pboss && !this.pboss.done ? P.vent : P.canLiquid;
  }

  /* ---------------- the open can ---------------- */
  openAtBox(game) {
    if (!this.carrying || !this.canId) return false;
    const form = this.canId.replace("can", "").toLowerCase();
    this.carrying = false;
    game.player.carrying = false;
    this.opened.add(form);
    learn(form);
    game.player.eat();
    this.apply(game);
    this.say(t(`bh.cap.open.${form}`), 3.2);
    if (game.setWorld.box2) game.setWorld.box2.setOpen(1);
    this.advance(game);
    return true;
  }

  /* ---------------- props ---------------- */
  apply(game) {
    applyForms(game.player);
    const w = game.setWorld;
    if (!w) return;
    if (w.parts.bowlWindow) w.parts.bowlWindow.bowl.visible = !this.bowl;
    if (w.cans) {
      for (const id of ["canTiny", "canGiant", "canLiquid"]) {
        const m = w.cans[id];
        if (m) m.visible = !this.opened.has(id.replace("can", "").toLowerCase()) && this.canId !== id;
      }
    }
  }
}