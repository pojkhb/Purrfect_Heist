/* "Jiufen: First Bite" — the tutorial's flow: the eight zones, the four tastes, the tiny hole, the
   cart, the drain, the recovery ring, the gap under the eaves, the first seam, the taro stall and
   the four lanes home. Ashou only works zone 7. Every zone has its own caption and checkpoint. */
import { TUNING } from "@/game/data/tuning.js";
import { t } from "@/game/data/localization.js";
import { Flow, zoneAt, dist } from "@/game/flow.js";
import { applyForms } from "@/game/progress.js";
import { inCone } from "@/game/ai/perception.js";

const L = TUNING.chapters;
const J = TUNING.tutorial;

// the checkpoint a step starts at
const CP_OF = ["CP1", "CP1", "CP2", "CP3", "CP3", "CP4", "CP6", "CP7", "CP7", "CP8"];

export class Jiufen extends Flow {
  setup(game) {
    this.forms = { tiny: false, giant: false, liquid: false, shadow: false };
    this.cartK = 0;
    this.crateK = 0;
    this.swingT = 0;
    this.laneT = 0;
    this.swingOn = true;
    this.laneOn = true;
    this.fallCool = 0;
    this.delivered = false;

    if (!game) return;
    const p = game.player;
    p.canTiny = false;
    p.canGiant = false;
    p.canLiquid = false;
    p.canShadow = false;
    p.carrying = false;
    p.basketHide = false;
    p.scripted = false;
    p.pipeHide = false;

    const w = game.setWorld;
    if (w) {
      w.setCart(0);
      w.setCrate(0);
      w.setAllLights(true);
      if (w.swing) w.swing.setLit(true);
      if (w.laneLamp) w.laneLamp.setLit(true);
      if (w.parts.bowlWindow) w.parts.bowlWindow.bowl.visible = true;
      if (w.finishBox) w.finishBox.setOpen(0);
      w.setBubble(0, 0, 0, false);
    }
    const ash = this.dogOf(game, "ashou");
    // Ashou keeps an eye on his taro stall all chapter: he sees and chases anyone who comes close
    if (ash) ash.setGuardPost(this.points.ashouStart, { watch: true });
    if (game.seams) {
      for (const a of game.seams.anchors) {
        a.discovered = false;
        a.sealed = false;
        a.sealedT = 0;
      }
    }
    this.apply(game);
  }

  stepCP(n) {
    return CP_OF[n] || "CP1";
  }

  onEnter(n, game) {
    if (!game) return;
    const p = game.player;
    const ash = this.dogOf(game, "ashou");
    // zone 7's boss: Ashou plants himself by the taro cabinet until he has been fooled three times
    if (n === 8 && ash)
      this.startPatienceBoss(game, ash, {
        hp: TUNING.miniBoss.jiufenHp,
        nameKey: "boss.ashou",
        introKey: "jf.cap.bossIntro",
        post: this.points.ashouStart,
      });
    // the recovery lesson starts as a puddle and tops the wonder up
    if (n === 5) {
      p.energy = TUNING.energy.max;
      if (this.forms.liquid) p.setForm("liquid");
    }
    if (n === 2 && ash) ash.setGuardPost(this.points.ashouStart, { watch: true });
    this.apply(game);
  }

  /* ---------------- per tick ---------------- */
  tick(dt, game) {
    const p = game.player;
    this._pos = p.pos;
    if (this.fallCool > 0) this.fallCool = Math.max(0, this.fallCool - dt);

    this.runLamps(dt, game);
    this.stepHole(game);
    this.stepBaskets(game);
    this.stepLedge(game);
    this.stepCartByWalking(game);
    this.stepCrate(game);
    this.apply(game);

    if (this.step === 2 && p.form === "tiny" && p.pos.x > 0.7) this.advance(game);
    if (this.step === 5 && zoneAt(this.level.zones && this.level.zones.recovery, p.pos.x, p.pos.z)) {
      p.setForm("normal");
      this.say(t("jf.cap.recovered"), 2.2);
      this.advance(game);
    }
    if (this.step === 6 && p.pos.x > -7.6 && p.feet > 2.2) this.advance(game);
  }

  // the swinging lantern over the eave band and the lane's lamp: on / off cycles
  runLamps(dt, game) {
    const w = game.setWorld;
    if (!w) return;
    this.swingT += dt;
    if (this.swingT >= 2.5) {
      this.swingT = 0;
      this.swingOn = !this.swingOn;
      w.setLight("swing", this.swingOn);
      if (w.swing) w.swing.setLit(this.swingOn);
    }
    this.laneT += dt;
    const laneCycle = this.laneOn ? 2 : 3;
    if (this.laneT >= laneCycle) {
      this.laneT = 0;
      this.laneOn = !this.laneOn;
      w.setLight("laneLight", this.laneOn);
      if (w.laneLamp) w.laneLamp.setLit(this.laneOn);
    }
    // a lamp switching on over a Shadow turns him back
    const p = game.player;
    if (p.form === "shadow") {
      const lit = (this.level.lightZones || []).some(
        (g) =>
          g.on &&
          p.pos.x >= g.minX &&
          p.pos.x <= g.maxX &&
          p.pos.z >= g.minZ &&
          p.pos.z <= g.maxZ &&
          Math.abs((g.y || 0) - p.feet) < 0.6,
      );
      if (lit) {
        p.setForm("normal");
        this.say(t("jf.cap.lit"), 2.2);
      }
    }
  }

  // a cat that grows inside the tiny hole cannot stretch
  stepHole(game) {
    const p = game.player;
    const hole = zoneAt(this.level.zones && this.level.zones.tinyHole, p.pos.x, p.pos.z);
    if (!hole || p.form === "tiny") return;
    p.setForm("tiny");
    this.say(t("jf.cap.cantStretch"), 2);
  }

  // a basket hides Miro unless Ashou is close and facing him
  stepBaskets(game) {
    const p = game.player;
    const inBasket = !!zoneAt(this.level.zones && this.level.zones.hide, p.pos.x, p.pos.z);
    if (!inBasket) {
      p.basketHide = false;
      return;
    }
    const ash = this.dogOf(game, "ashou");
    let seen = false;
    if (ash) {
      const dx = p.pos.x - ash.x;
      const dz = p.pos.z - ash.z;
      const d = Math.hypot(dx, dz);
      if (d <= L.basketDogRange) {
        const yaw = ash.yaw + ash.lookYaw;
        seen = inCone(dx, dz, Math.sin(yaw), Math.cos(yaw), TUNING.dog.fov / 2, L.basketDogRange);
      }
    }
    p.basketHide = !seen;
  }

  // stepping off the ledge as anything but a Shadow is a stumble, never a capture
  stepLedge(game) {
    if (this.step < 6 || this.fallCool > 0) return;
    const p = game.player;
    const onLedge = zoneAt(this.level.zones && this.level.zones.fall, p.pos.x, p.pos.z);
    if (!onLedge || p.form === "shadow") return;
    this.fallCool = 2;
    p.teleport(this.points.CP6.x, this.points.CP6.z);
    game.rig.reset();
    this.say(t("jf.cap.oops"), 2.4);
  }

  // walking into the cart's west end is the same as pressing E at it
  stepCartByWalking(game) {
    if (this.step !== 3 || this.cartK >= 1 || this.push) return;
    const p = game.player;
    if (p.form !== "giant") return;
    if (dist(p.pos, this.points.cartPush) > 1.3) return;
    this.pushCart(game);
  }

  pushCart(game) {
    this.pushCartNow(game);
  }

  pushCartNow(game) {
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
      doneKey: "jf.cap.cartDone",
      onDone: () => this.advance(game),
    });
  }

  // the Giant shoves the crate in the lane
  stepCrate(game) {
    if (this.crateK >= 1 || this.push) return;
    const p = game.player;
    if (p.form !== "giant") return;
    if (dist(p.pos, this.points.cratePush) > 1.3) return;
    const a = { x: this.points.crateSlotA.x, z: this.points.crateSlotA.z - 1.1 };
    const b = { x: this.points.crateSlotB.x, z: this.points.crateSlotB.z - 1.1 };
    this.startPush(game, {
      a,
      b,
      set: (k) => {
        this.crateK = k;
        game.setWorld.setCrate(k);
      },
      sayKey: "jf.cap.push",
      doneKey: "jf.cap.crateDone",
    });
  }

  /* ---------------- E ---------------- */
  handle(game, it) {
    const p = game.player;
    if (it.kind === "sign") {
      this.say(t("jf.cap.sign"), 3);
      if (this.step === 0) this.advance(game);
      return true;
    }
    if (it.kind === "canTiny") {
      // walking straight past the sign is fine: the first lesson counts as done
      if (this.step === 0) this.advance(game);
      if (this.forms.tiny) return true;
      if (this.step !== 1) return this.notYet();
      this.forms.tiny = true;
      p.eat();
      this.say(t("jf.cap.tinyLearned"), 3.4);
      this.apply(game);
      this.advance(game);
      return true;
    }
    if (it.kind === "canGiant") {
      if (this.forms.giant) return true;
      if (this.step !== 3) return this.notYet();
      this.forms.giant = true;
      p.eat();
      this.say(t("jf.cap.giantLearned"), 3.4);
      this.apply(game);
      return true;
    }
    if (it.kind === "canLiquid") {
      if (this.forms.liquid) return true;
      if (this.step !== 4) return this.notYet();
      this.forms.liquid = true;
      p.eat();
      this.say(t("jf.cap.liquidLearned"), 3.4);
      this.apply(game);
      return true;
    }
    if (it.kind === "canShadow") {
      if (this.forms.shadow) return true;
      if (this.step !== 6) return this.notYet();
      this.forms.shadow = true;
      p.eat();
      this.say(t("jf.cap.shadowLearned"), 3.4);
      this.apply(game);
      return true;
    }
    if (it.kind === "cart") {
      if (this.step !== 3) return this.step > 3 ? true : this.notYet();
      this.pushCart(game);
      return true;
    }
    if (it.kind === "pot") {
      this.say(t("jf.cap.pot"), 2);
      for (const d of game.dogs) d.hearSound(it.x, it.z, TUNING.miniBoss.potRadius);
      return true;
    }
    if (it.kind === "mainCan") {
      if (this.carrying) return true;
      // reached the stall another way than the seam: the seam lesson counts as done
      if (this.step === 7) this.advance(game);
      if (this.step !== 8) return this.notYet();
      if (this.pboss && !this.pboss.done) {
        this.say(t("jf.cap.bossFirst"), 2.6);
        return true;
      }
      this.takeCan(game, "mainCan");
      this.say(t("jf.cap.canTaken"), 2.6);
      this.apply(game);
      this.advance(game);
      return true;
    }
    if (it.kind === "finish") {
      if (!this.carrying) return true;
      this.delivered = true;
      game.setBoxGlow && game.setBoxGlow(true);
      this.say(t("jf.cap.tasteFades"), 3);
      this.mapT = L.mapReveal;
      return true;
    }
    return false;
  }

  /* ---------------- the goal marker ---------------- */
  goal() {
    const P = this.points;
    const f = this.forms;
    if (this.delivered) return null;
    switch (this.step) {
      case 0:
        return P.sign;
      case 1:
        return P.canTiny;
      case 2:
        return P.tinyHoleW && P.tinyHoleE ? { x: (P.tinyHoleW.x + P.tinyHoleE.x) / 2, z: P.tinyHoleW.z, form: "tiny" } : null;
      case 3:
        return f.giant ? this.at(P.cartPush, "giant") : P.canGiant;
      case 4:
        return f.liquid ? this.at(P.drain, "liquid") : P.canLiquid;
      case 5:
        return P.recovery;
      case 6:
        return f.shadow ? this.at(P.ledgeEast || P.shadowLanding, "shadow") : P.canShadow;
      case 7: {
        const a = (this.level.seamAnchors || [])[0];
        return a ? a.position : null;
      }
      case 8:
        // the boss: the pot lid sends him off; once he gives up, the cabinet
        return this.pboss && !this.pboss.done ? P.potLid : P.cabinetUse;
      case 9:
        return P.finishBox;
      default:
        return null;
    }
  }

  // out of the drain in the side alley: the Liquid lesson is done
  onPipeDone(pf, game) {
    if (this.step !== 4 || pf.end !== "b") return;
    this.say(t("jf.cap.pipeOut"), 2.2);
    this.advance(game);
  }

  onSeam(game) {
    if (this.step === 7) this.advance(game);
  }

  // the seam lesson is step 7; once it is learned the seams stay open for the rest of the chapter
  // (it used to allow only step 7, so the seam worked exactly once and then went quiet for good)
  seamAllowed() {
    return this.step >= 7 && !this.results;
  }

  // the tutorial's box is the start box; the can is opened at the sea-view box instead
  boxes() {
    return [];
  }

  /* ---------------- props ---------------- */
  apply(game) {
    const p = game.player;
    applyForms(p, this.forms);
    const w = game.setWorld;
    if (w && w.parts.bowlWindow) w.parts.bowlWindow.bowl.visible = !this.bowl;
    if (w && w.cans) {
      for (const id of ["canTiny", "canGiant", "canLiquid", "canShadow"]) {
        const m = w.cans[id];
        if (m) m.visible = !this.forms[id.replace("can", "").toLowerCase()];
      }
      if (w.cans.mainCan) w.cans.mainCan.visible = !this.carrying && !this.delivered;
    }
  }
}