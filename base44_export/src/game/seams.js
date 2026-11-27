/* Cat Seams: discovery, seam mode, pair validation, the clawing transaction, traversal, expiry and races.
   Miro claws a stitched tear between two fixed anchors; the pair lasts TUNING.seam.uses passes or TUNING.seam.life seconds. */
import { TUNING } from "@/game/data/tuning.js";
import { t } from "@/game/data/localization.js";
import { canFit } from "@/game/core/collision.js";
import { groundHeightAt } from "@/game/world/ground.js";
import { segmentBlocked } from "@/game/ai/perception.js";
import { SeamPreview } from "@/game/seamPreview.js";

export class Seams {
  constructor(THREE, kitModule, opts) {
    this.THREE = THREE;
    this.kit = kitModule;
    this.colliders = opts.colliders;
    this.scene = opts.scene;
    this.camera = opts.camera;
    this.host = opts.host;
    this.player = opts.player;
    this.rig = opts.rig;
    this.dog = null;
    this.anchors = (opts.anchors || []).map((a) => this.build(a));
    this.byId = new Map(this.anchors.map((a) => [a.id, a]));
    this.preview = new SeamPreview(THREE, opts.scene, opts.camera, opts.host, opts.renderer);
    this.raycaster = new THREE.Raycaster();
    this.ndc = new THREE.Vector2();
    this.reset();
  }

  build(a) {
    const THREE = this.THREE;
    let model;
    let root;
    if (this.kit && this.kit.createAnchor) {
      model = this.kit.createAnchor(THREE);
      root = model.root;
    } else {
      root = new THREE.Group();
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.1, 12, 10),
        new THREE.MeshStandardMaterial({ color: "#8fe0cf", emissive: "#8fe0cf", emissiveIntensity: 0.8 }),
      );
      mesh.position.y = 0.45;
      root.add(mesh);
      model = { root, update() {} };
    }
    root.position.set(a.x, a.y, a.z);
    root.rotation.y = Math.atan2(a.forward.x, a.forward.z);
    const hit = new THREE.Mesh(
      new THREE.SphereGeometry(0.34, 10, 8),
      new THREE.MeshBasicMaterial({ visible: false }),
    );
    hit.position.y = 0.45;
    root.add(hit);
    const halo = new THREE.Mesh(
      new THREE.RingGeometry(0.92, 1, 40),
      new THREE.MeshBasicMaterial({
        color: "#8fe0cf",
        transparent: true,
        opacity: 0.24,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    halo.position.y = 0.45;
    halo.scale.set(0.2, 0.52, 1);
    halo.visible = false;
    root.add(halo);
    this.scene.add(root);
    return { ...a, sealed: !!a.sealed, sealedT: a.sealedT || 0, root, model, hit, halo };
  }

  reset() {
    for (const a of this.anchors) {
      a.discovered = false;
      a.sealed = false;
      a.sealedT = 0;
    }
    this.mode = "idle";
    this.startId = null;
    this.endId = null;
    this.check = null;
    this.creating = null;
    this.pair = null;
    this.queued = null;
    this.traversal = null;
    this.reentry = 0;
    this.free = true;
    this.lastRefusal = "";
    this.hovered = null;
    this.drag = null;
    this.msg = "";
    this.msgT = 0;
    if (this.player) this.player.seam = 0;
    if (this.preview) this.preview.hide();
    this.syncVisuals(0);
  }

  flash(text) {
    this.msg = text;
    this.msgT = 2;
  }

  busy() {
    return this.mode === "select" || !!this.creating || !!this.traversal;
  }

  activeIds() {
    return this.pair ? [this.pair.aId, this.pair.bId] : [];
  }

  cost() {
    return this.free ? 0 : TUNING.seam.cost;
  }

  landingFits(anchor) {
    if (!anchor) return false;
    const { x, z } = anchor.landing;
    const feet = groundHeightAt(x, z);
    for (const key of ["normal", "tiny"]) {
      const c = TUNING.forms[key];
      if (!canFit(x, z, c.radius, c.height, feet, this.colliders)) return false;
    }
    return true;
  }

  // The one place that decides whether a pair may be clawed open, and why not.
  evaluate(fromId, toId) {
    const a = this.byId.get(fromId);
    const b = this.byId.get(toId);
    if (!a || !b || a === b) return { ok: false, reason: t("seam.reason.connect") };
    if (!a.discovered || !b.discovered) return { ok: false, reason: t("seam.reason.undiscovered") };
    if (a.sealed || b.sealed) return { ok: false, reason: t("seam.reason.sealed") };
    // an anchor that is not in place right now (A2a rides on the cart)
    if (a.available === false) return { ok: false, reason: a.unavailableReason || t("seam.reason.unavailable") };
    if (b.available === false) return { ok: false, reason: b.unavailableReason || t("seam.reason.unavailable") };
    if (!a.pairOptions.includes(toId) || !b.pairOptions.includes(fromId))
      return { ok: false, reason: t("seam.reason.connect") };
    if (!b.allowedForms.includes(this.player.form)) return { ok: false, reason: t("seam.reason.form") };
    const d = Math.hypot(a.x - b.x, a.z - b.z);
    if (d > TUNING.seam.maxDistance)
      return {
        ok: false,
        reason: t("seam.reason.tooFar", { d: d.toFixed(1), max: TUNING.seam.maxDistance }),
      };
    const cost = this.cost();
    if (this.player.energy < cost)
      return { ok: false, reason: t("seam.reason.wonder", { cost }) };
    if (!this.landingFits(b)) return { ok: false, reason: t("seam.reason.exitBlocked") };
    const dogWarn =
      !!this.dog &&
      Math.hypot(this.dog.x - b.landing.x, this.dog.z - b.landing.z) <= TUNING.seam.exitWarnRadius;
    return { ok: true, dist: d, cost, dogWarn };
  }

  // ---------- mode ----------
  toggleMode() {
    if (this.traversal || this.creating) return;
    if (this.mode === "select") {
      this.cancel();
      return;
    }
    this.mode = "select";
    this.startId = null;
    this.endId = null;
    this.check = null;
    this.hovered = null;
    this.preview.hide();
  }

  cancel() {
    // a cancelled claw costs nothing
    this.creating = null;
    this.mode = "idle";
    this.startId = null;
    this.endId = null;
    this.check = null;
    this.hovered = null;
    this.drag = null;
    this.preview.hide();
  }

  // Esc: true when it did something, so the pause menu stays shut
  escape() {
    if (!this.busy()) return false;
    if (this.traversal) return false;
    this.cancel();
    return true;
  }

  // ---------- picking ----------
  pick(clientX, clientY) {
    const rect = this.host.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    this.ndc.set(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1,
    );
    this.raycaster.setFromCamera(this.ndc, this.camera);
    const targets = this.anchors.filter((a) => a.discovered);
    for (const a of targets) a.hit.updateWorldMatrix(true, false);
    const hits = this.raycaster.intersectObjects(targets.map((a) => a.hit), false);
    if (!hits.length) return null;
    return this.anchors.find((a) => a.hit === hits[0].object) || null;
  }

  // returns true when the press belongs to the seam (the camera must not orbit)
  pointerDown(clientX, clientY, button, pointerId = null) {
    if (this.traversal || this.creating) return false;
    if (button === 2) {
      if (this.mode === "select") {
        this.cancel();
        return true;
      }
      return false;
    }
    if (this.mode !== "select" || button !== 0) return false;
    const a = this.pick(clientX, clientY);
    if (!a) return false;
    this.drag = { id: a.id, x: clientX, y: clientY, moved: 0, pointerId };
    this.hovered = a.id;
    return true;
  }

  pointerMove(clientX, clientY) {
    if (this.mode !== "select") {
      this.hovered = null;
      return;
    }
    const a = this.pick(clientX, clientY);
    this.hovered = a ? a.id : null;
    if (this.drag) {
      this.drag.moved = Math.max(this.drag.moved, Math.hypot(clientX - this.drag.x, clientY - this.drag.y));
    }
  }

  pointerUp(clientX, clientY, pointerId = null) {
    const drag = this.drag;
    if (!drag) return false;
    // only the finger that started on the anchor finishes the seam
    if (pointerId != null && drag.pointerId != null && drag.pointerId !== pointerId) return false;
    this.drag = null;
    if (this.mode !== "select" || this.creating) return false;
    const target = this.pick(clientX, clientY);
    if (drag.moved > 12 && target && target.id !== drag.id) {
      // a drag from one anchor to another: start, then exit
      this.clickAnchor(drag.id);
      this.clickAnchor(target.id);
      return true;
    }
    this.clickAnchor(drag.id);
    return true;
  }

  clickAnchor(id) {
    const a = this.byId.get(id);
    if (!a || this.creating) return;
    if (this.startId === null) {
      const d = Math.hypot(this.player.pos.x - a.x, this.player.pos.z - a.z);
      if (d > TUNING.seam.startRange) {
        this.lastRefusal = t("seam.reason.tooFarReach");
        this.flash(this.lastRefusal);
        return;
      }
      this.startId = id;
      this.endId = null;
      this.check = null;
      return;
    }
    if (this.endId === null) {
      if (id === this.startId) return;
      this.endId = id;
      this.check = this.evaluate(this.startId, id);
      if (!this.check.ok) this.lastRefusal = this.check.reason;
      return;
    }
    if (id === this.endId) {
      this.confirm();
      return;
    }
    this.endId = id;
    this.check = this.evaluate(this.startId, id);
    if (!this.check.ok) this.lastRefusal = this.check.reason;
  }

  // ---------- creation ----------
  confirm() {
    if (this.creating || this.traversal) return;
    if (!this.startId || !this.endId) return;
    const check = this.evaluate(this.startId, this.endId);
    this.check = check;
    if (!check.ok) {
      this.lastRefusal = check.reason;
      return;
    }
    this.creating = { t: 0, fromId: this.startId, toId: this.endId };
    this.preview.hide();
  }

  // One atomic transaction: spend, replace the old pair (or queue it behind a traversal in progress).
  commit(fromId, toId) {
    const cost = this.cost();
    this.player.energy = Math.max(0, this.player.energy - cost);
    this.free = false;
    this.creating = null;
    this.mode = "idle";
    this.startId = null;
    this.endId = null;
    this.check = null;
    this.preview.hide();
    if (this.traversal) {
      this.queued = { aId: fromId, bId: toId };
      return;
    }
    this.activate(fromId, toId);
  }

  activate(aId, bId) {
    this.pair = { aId, bId, uses: TUNING.seam.uses, time: TUNING.seam.life };
    this.queued = null;
    this.flash(t("caption.seamOpen", { n: TUNING.seam.uses }));
  }

  // ---------- one-press seam (R) ----------
  // the nearest discovered mark Miru can claw from right now, or null
  quickFrom() {
    if (this.traversal || this.creating) return null;
    const p = this.player;
    let best = null;
    for (const a of this.anchors) {
      if (!a.discovered || a.sealed || a.available === false) continue;
      const d = Math.hypot(p.pos.x - a.x, p.pos.z - a.z);
      if (d <= TUNING.seam.startRange && (!best || d < best.d)) best = { a, d };
    }
    return best ? best.a : null;
  }

  // R by a mark: claw it open to its partner and go straight through. Miru is never left frozen in a menu.
  quick() {
    if (this.traversal || this.creating) return false;
    if (this.mode === "select") this.cancel();
    const a = this.quickFrom();
    if (!a) {
      this.flash(t("seam.reason.noneNear"));
      return false;
    }
    const toId = a.pairOptions[0];
    const b = this.byId.get(toId);
    if (b) b.discovered = true;
    // an open pair from this mark: just step in
    if (this.pair && (this.pair.aId === a.id || this.pair.bId === a.id)) {
      this.enter(a.id);
      return true;
    }
    const check = this.evaluate(a.id, toId);
    if (!check.ok) {
      this.lastRefusal = check.reason;
      this.flash(check.reason);
      return false;
    }
    this.creating = { t: 0, fromId: a.id, toId, auto: true };
    return true;
  }

  // through the open pair from this mark, wherever Miru stands next to it
  enter(fromId) {
    if (!this.pair || this.traversal) return;
    const otherId = this.pair.aId === fromId ? this.pair.bId : this.pair.aId;
    const b = this.byId.get(otherId);
    if (!b || !this.landingFits(b)) {
      this.flash(t("seam.reason.exitBlocked"));
      return;
    }
    this.pair.uses = Math.max(0, this.pair.uses - 1);
    this.traversal = { fromId, toId: otherId, phase: "out", t: 0, tick: -1 };
    this.preview.hide();
  }

  // ---------- using a seam ----------
  nearestUsable() {
    if (!this.pair || this.reentry > 0 || this.creating || this.traversal) return null;
    let best = null;
    for (const id of [this.pair.aId, this.pair.bId]) {
      const a = this.byId.get(id);
      if (!a || a.sealed || a.available === false) continue;
      const d = Math.hypot(this.player.pos.x - a.x, this.player.pos.z - a.z);
      if (d <= TUNING.seam.useRadius && (!best || d < best.dist)) best = { anchor: a, dist: d };
    }
    return best;
  }

  // The entry is committed here; the capture phase may still overrule it on the same tick.
  beginEntry(tick) {
    const hit = this.nearestUsable();
    if (!hit) return null;
    const a = hit.anchor;
    const otherId = this.pair.aId === a.id ? this.pair.bId : this.pair.aId;
    const b = this.byId.get(otherId);
    if (!b || !this.landingFits(b)) return null;
    this.pair.uses = Math.max(0, this.pair.uses - 1);
    this.traversal = { fromId: a.id, toId: otherId, phase: "out", t: 0, tick };
    this.mode = "idle";
    this.startId = null;
    this.endId = null;
    this.check = null;
    this.preview.hide();
    return a;
  }

  // same tick as the capture: the capture wins, so give the pass back
  abortEntry() {
    if (!this.traversal) return;
    if (this.pair) this.pair.uses = Math.min(TUNING.seam.uses, this.pair.uses + 1);
    this.traversal = null;
    this.player.seam = 0;
  }

  stepTraversal(dt) {
    const tr = this.traversal;
    if (!tr) return;
    tr.t += dt;
    const k = Math.min(1, tr.t / TUNING.seam.traversal);
    if (tr.phase === "out") {
      this.player.seam = k;
      if (k >= 1) {
        const b = this.byId.get(tr.toId);
        this.player.teleport(b.landing.x, b.landing.z, Math.atan2(b.forward.x, b.forward.z));
        this.player.seam = 1;
        this.reentry = TUNING.seam.reentry;
        if (this.rig) this.rig.easeBehind(this.player.yaw);
        tr.phase = "in";
        tr.t = 0;
      }
    } else {
      this.player.seam = Math.max(0, 1 - k);
      if (k >= 1) {
        this.player.seam = 0;
        this.traversal = null;
      }
    }
  }

  // ---------- Ashou's tape: an anchor that cannot be used or clawed for a while ----------
  seal(id, seconds) {
    const a = this.byId.get(id);
    if (!a) return;
    a.sealed = true;
    a.sealedT = seconds;
    if (this.pair && (this.pair.aId === id || this.pair.bId === id)) {
      this.pair = null;
      this.queued = null;
      this.flash(t("caption.seamSealed"));
    }
  }

  stepSeals(dt) {
    for (const a of this.anchors) {
      if (!a.sealed) continue;
      a.sealedT -= dt;
      if (a.sealedT <= 0) {
        a.sealed = false;
        a.sealedT = 0;
      }
    }
  }

  // ---------- discovery and the per-tick housekeeping ----------
  discover() {
    const p = this.player;
    if (p.hidden || p.seam > 0 || p.caught) return;
    const hy = p.feet + p.collider.height * 0.85;
    for (const a of this.anchors) {
      if (a.discovered) continue;
      if (Math.hypot(a.x - p.pos.x, a.z - p.pos.z) > TUNING.seam.discoverRange) continue;
      if (segmentBlocked(p.pos.x, hy, p.pos.z, a.x, a.y + 0.45, a.z, this.colliders)) continue;
      a.discovered = true;
      this.flash(t("caption.seamAnchor", { id: a.id }));
    }
  }

  settle() {
    if (this.traversal) return;
    if (this.queued) {
      const q = this.queued;
      this.queued = null;
      this.activate(q.aId, q.bId);
      return;
    }
    if (this.pair && (this.pair.uses <= 0 || this.pair.time <= 0)) {
      this.pair = null;
      this.flash(t("caption.seamClosed"));
    }
  }

  update(dt, time) {
    if (this.msgT > 0) {
      this.msgT = Math.max(0, this.msgT - dt);
      if (this.msgT === 0) this.msg = "";
    }
    this.reentry = Math.max(0, this.reentry - (this.traversal ? 0 : dt));
    this.stepSeals(dt);
    this.discover();
    if (this.creating) {
      this.creating.t += dt;
      if (this.creating.t >= TUNING.seam.createTime) {
        const c = this.creating;
        this.commit(c.fromId, c.toId);
        if (c.auto) this.enter(c.fromId);
      }
    }
    // the clock keeps running through a traversal, but the pair only closes once Miro is out
    if (this.pair && !this.traversal) this.pair.time = Math.max(0, this.pair.time - dt);
    this.settle();
    if (this.mode === "select" && this.startId && this.endId && !this.creating) {
      this.check = this.evaluate(this.startId, this.endId);
      this.preview.show(this.byId.get(this.startId), this.byId.get(this.endId), this.check);
    }
    this.syncVisuals(time);
    this.preview.update(time);
  }

  syncVisuals(time) {
    for (const a of this.anchors) {
      const active = !!this.pair && (this.pair.aId === a.id || this.pair.bId === a.id);
      // an anchor that is out of place reads dim, as if not found yet
      a.model.update(time, {
        discovered: a.discovered && a.available !== false,
        active,
        sealed: a.sealed,
      });
      const outlined = this.mode === "select" && a.discovered && !this.creating;
      a.halo.visible = outlined;
      a.halo.material.opacity = this.hovered === a.id ? 0.6 : this.startId === a.id ? 0.45 : 0.2;
    }
  }

  onCapture() {
    this.creating = null;
    this.mode = "idle";
    this.startId = null;
    this.endId = null;
    this.check = null;
    this.drag = null;
    this.traversal = null;
    this.pair = null;
    this.queued = null;
    this.player.seam = 0;
    this.preview.hide();
  }

  // the tutorial reveals the pair it teaches
  discoverIds(ids) {
    for (const id of ids || []) {
      const a = this.byId.get(id);
      if (a) a.discovered = true;
    }
  }

  discoverAll() {
    for (const a of this.anchors) a.discovered = true;
  }

  // ---------- read-outs for the HUD and the debug panel ----------
  get creatingProgress() {
    return this.creating ? Math.min(1, this.creating.t / TUNING.seam.createTime) : 0;
  }

  anchorInfo() {
    return this.anchors.map((a) => ({
      id: a.id,
      discovered: a.discovered,
      active: !!this.pair && (this.pair.aId === a.id || this.pair.bId === a.id),
    }));
  }
}