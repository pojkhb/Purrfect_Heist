/* Keyboard, mouse-drag look and a two-zone touch surface (left = joystick, right = look). */
import { TUNING } from "@/game/data/tuning.js";

// 1 Normal, 2 Tiny, 3 Giant, 4 Liquid, 5 Shadow: the top row and the number pad both work
const FORM_KEYS = {
  Digit1: "form1",
  Digit2: "form2",
  Digit3: "form3",
  Digit4: "form4",
  Digit5: "form5",
  Numpad1: "form1",
  Numpad2: "form2",
  Numpad3: "form3",
  Numpad4: "form4",
  Numpad5: "form5",
};

export class Input {
  constructor(host) {
    this.host = host;
    this.keys = new Set();
    this.actions = [];
    this.look = { dx: 0, dy: 0 };
    this.joy = { id: null, ox: 0, oy: 0, x: 0, y: 0 };
    this.lookPointer = null;
    this.last = { x: 0, y: 0 };
    this.buttonSneak = false;
    this.buttonMeow = false;
    this.buttonRun = false;
    this.pointerFilter = null;
    // pointer lock: while locked, the mouse turns the camera with no button held (Esc frees it)
    this.lockable = false;
    this.locked = false;
    this.lastUnlock = -1e9;
    // a page that may not capture the mouse (some embedded previews): fall back to drag-to-look for good
    this.lockFailed = false;
    this.onLockError = () => {
      this.lockFailed = true;
    };
    this.onLockChange = null;
    this.onPointerLockChange = () => {
      const was = this.locked;
      this.locked = typeof document !== "undefined" && document.pointerLockElement === this.host;
      if (was && !this.locked) this.lastUnlock = performance.now();
      if (this.host && this.host.style) this.host.style.cursor = this.locked ? "none" : "";
      if (this.onLockChange && was !== this.locked) this.onLockChange(this.locked);
    };
    this.onMouseMove = (e) => {
      if (!this.locked) return;
      this.look.dx += e.movementX || 0;
      this.look.dy += e.movementY || 0;
    };

    this.onKeyDown = this.onKeyDown.bind(this);
    this.onKeyUp = this.onKeyUp.bind(this);
    this.onBlur = this.onBlur.bind(this);
    this.onVisibility = this.onVisibility.bind(this);
    this.onPointerDown = this.onPointerDown.bind(this);
    this.onPointerMove = this.onPointerMove.bind(this);
    this.onPointerUp = this.onPointerUp.bind(this);
    this.onContextMenu = (e) => e.preventDefault();
  }

  attach() {
    window.addEventListener("keydown", this.onKeyDown);
    window.addEventListener("keyup", this.onKeyUp);
    window.addEventListener("blur", this.onBlur);
    document.addEventListener("visibilitychange", this.onVisibility);
    const el = this.host;
    el.addEventListener("pointerdown", this.onPointerDown);
    el.addEventListener("pointermove", this.onPointerMove);
    el.addEventListener("pointerup", this.onPointerUp);
    el.addEventListener("pointercancel", this.onPointerUp);
    el.addEventListener("pointerleave", this.onPointerUp);
    el.addEventListener("contextmenu", this.onContextMenu);
    document.addEventListener("pointerlockchange", this.onPointerLockChange);
    document.addEventListener("pointerlockerror", this.onLockError);
    document.addEventListener("mousemove", this.onMouseMove);
    this.buildJoyUi();
  }

  requestLock() {
    const el = this.host;
    if (!el || this.locked) return;
    if (!el.requestPointerLock) {
      this.lockFailed = true;
      return;
    }
    try {
      const r = el.requestPointerLock();
      if (r && r.catch)
        r.catch((err) => {
          // too soon after Esc is worth another try; anything else means this page cannot capture the mouse
          if (!err || err.name !== "SecurityError" || !/exit/i.test(String(err.message))) this.lockFailed = true;
        });
    } catch {
      this.lockFailed = true;
    }
  }

  releaseLock() {
    if (typeof document !== "undefined" && document.pointerLockElement === this.host) document.exitPointerLock();
  }

  detach() {
    window.removeEventListener("keydown", this.onKeyDown);
    window.removeEventListener("keyup", this.onKeyUp);
    window.removeEventListener("blur", this.onBlur);
    document.removeEventListener("visibilitychange", this.onVisibility);
    document.removeEventListener("pointerlockchange", this.onPointerLockChange);
    document.removeEventListener("pointerlockerror", this.onLockError);
    document.removeEventListener("mousemove", this.onMouseMove);
    this.releaseLock();
    const el = this.host;
    el.removeEventListener("pointerdown", this.onPointerDown);
    el.removeEventListener("pointermove", this.onPointerMove);
    el.removeEventListener("pointerup", this.onPointerUp);
    el.removeEventListener("pointercancel", this.onPointerUp);
    el.removeEventListener("pointerleave", this.onPointerUp);
    el.removeEventListener("contextmenu", this.onContextMenu);
    if (el.style) el.style.cursor = "";
    if (this.joyBase && this.joyBase.parentNode) this.joyBase.parentNode.removeChild(this.joyBase);
    if (this.joyKnob && this.joyKnob.parentNode) this.joyKnob.parentNode.removeChild(this.joyKnob);
    this.joyBase = null;
    this.joyKnob = null;
  }

  onKeyDown(e) {
    if (e.repeat) return;
    this.keys.add(e.code);
    const form = FORM_KEYS[e.code];
    if (e.code === "KeyQ") this.actions.push("cycle");
    else if (form) this.actions.push(form);
    else if (e.code === "KeyE") this.actions.push("hide");
    else if (e.code === "KeyR") this.actions.push("seam");
    else if (e.code === "KeyM") this.actions.push("map");
    else if (e.code === "KeyF") this.actions.push("attack");
    else if (e.code === "Space") {
      e.preventDefault();
      this.actions.push("meow");
    }
  }

  // visible joystick: a base ring where the thumb landed and a knob that follows it
  buildJoyUi() {
    const el = this.host;
    if (!el || this.joyBase) return;
    const r = TUNING.input.joystickRadius;
    const kd = TUNING.input.joystickKnob;
    const base = document.createElement("div");
    base.className = "pointer-events-none absolute rounded-full border-2 border-white/40 bg-white/10";
    base.style.cssText = `width:${r * 2}px;height:${r * 2}px;transform:translate(-50%,-50%);display:none;`;
    const knob = document.createElement("div");
    knob.className = "pointer-events-none absolute rounded-full bg-white/75 shadow";
    knob.style.cssText = `width:${kd * 2}px;height:${kd * 2}px;transform:translate(-50%,-50%);display:none;`;
    el.appendChild(base);
    el.appendChild(knob);
    this.joyBase = base;
    this.joyKnob = knob;
  }

  moveJoy() {
    if (!this.joyBase) return;
    const rect = this.host.getBoundingClientRect();
    const ox = this.joy.ox - rect.left;
    const oy = this.joy.oy - rect.top;
    this.joyBase.style.left = `${ox}px`;
    this.joyBase.style.top = `${oy}px`;
    this.joyKnob.style.left = `${ox + this.joy.x * TUNING.input.joystickRadius}px`;
    this.joyKnob.style.top = `${oy + this.joy.y * TUNING.input.joystickRadius}px`;
  }

  setJoyVisible(on) {
    if (!this.joyBase) return;
    this.joyBase.style.display = on ? "block" : "none";
    this.joyKnob.style.display = on ? "block" : "none";
  }

  onKeyUp(e) {
    this.keys.delete(e.code);
  }

  onBlur() {
    this.clearAll();
  }

  onVisibility() {
    if (document.hidden) this.clearAll();
  }

  onPointerDown(e) {
    // seam mode gets first refusal on a press (it consumes clicks that land on an anchor)
    if (this.pointerFilter && this.pointerFilter(e.clientX, e.clientY, e.button, e.pointerId)) return;
    const el = this.host;
    if (e.pointerType === "mouse") {
      if (e.button !== 0) return;
      // a click captures the mouse; once captured, moving it turns the camera
      if (this.lockable && !this.locked && !this.lockFailed) {
        this.requestLock();
        return;
      }
      // a click while the mouse is captured swings the fishbone
      if (this.locked) {
        this.actions.push("attack");
        return;
      }
      this.lookPointer = e.pointerId;
      this.last = { x: e.clientX, y: e.clientY };
      if (el.style) el.style.cursor = "none";
      try {
        el.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      return;
    }
    const rect = el.getBoundingClientRect();
    const onLeftHalf = e.clientX - rect.left < rect.width / 2;
    if (onLeftHalf && this.joy.id === null) {
      this.joy = { id: e.pointerId, ox: e.clientX, oy: e.clientY, x: 0, y: 0 };
      this.setJoyVisible(true);
      this.moveJoy();
    } else if (this.lookPointer === null) {
      this.lookPointer = e.pointerId;
      this.last = { x: e.clientX, y: e.clientY };
    }
  }

  onPointerMove(e) {
    if (e.pointerId === this.joy.id) {
      const r = TUNING.input.joystickRadius;
      let dx = (e.clientX - this.joy.ox) / r;
      let dy = (e.clientY - this.joy.oy) / r;
      const len = Math.hypot(dx, dy);
      if (len > 1) {
        dx /= len;
        dy /= len;
      }
      this.joy.x = dx;
      this.joy.y = dy;
      this.moveJoy();
      return;
    }
    if (e.pointerId === this.lookPointer) {
      this.look.dx += e.clientX - this.last.x;
      this.look.dy += e.clientY - this.last.y;
      this.last = { x: e.clientX, y: e.clientY };
    }
  }

  onPointerUp(e) {
    if (e.pointerId === this.joy.id) {
      this.joy = { id: null, ox: 0, oy: 0, x: 0, y: 0 };
      this.setJoyVisible(false);
    }
    if (e.pointerId === this.lookPointer) {
      this.lookPointer = null;
      if (this.host.style) this.host.style.cursor = "";
      try {
        this.host.releasePointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    }
  }

  get moveForward() {
    const k = (this.keys.has("KeyW") ? 1 : 0) - (this.keys.has("KeyS") ? 1 : 0);
    return k + (Math.abs(this.joy.y) > TUNING.input.deadZone ? -this.joy.y : 0);
  }

  get moveRight() {
    const k = (this.keys.has("KeyD") ? 1 : 0) - (this.keys.has("KeyA") ? 1 : 0);
    return k + (Math.abs(this.joy.x) > TUNING.input.deadZone ? this.joy.x : 0);
  }

  // Shift held: run. C held (or the touch button): sneak.
  get run() {
    return this.buttonRun || this.keys.has("ShiftLeft") || this.keys.has("ShiftRight");
  }

  get sneak() {
    return this.buttonSneak || this.keys.has("KeyC");
  }

  // E held down (the burping can is soothed by holding E through its warning)
  get actionHeld() {
    return this.keys.has("KeyE");
  }

  // the touch Attack button (a tap)
  pressAttack() {
    this.actions.push("attack");
  }

  // Space held down: the meow button aims while it is held and fires on release
  get meowHeld() {
    return this.buttonMeow || this.keys.has("Space");
  }

  consumeLook() {
    const out = { dx: this.look.dx, dy: this.look.dy };
    this.look.dx = 0;
    this.look.dy = 0;
    return out;
  }

  consumeActions() {
    const out = this.actions;
    this.actions = [];
    return out;
  }

  pressAction(name) {
    this.actions.push(name);
  }

  setButtonSneak(on) {
    this.buttonSneak = !!on;
  }

  setButtonRun(on) {
    this.buttonRun = !!on;
  }

  setButtonMeow(on) {
    this.buttonMeow = !!on;
  }

  clearAll() {
    this.keys.clear();
    this.actions = [];
    this.joy = { id: null, ox: 0, oy: 0, x: 0, y: 0 };
    this.lookPointer = null;
    this.look.dx = 0;
    this.look.dy = 0;
    this.buttonSneak = false;
    this.buttonMeow = false;
    this.buttonRun = false;
    if (this.host && this.host.style) this.host.style.cursor = "";
    this.setJoyVisible(false);
  }
}