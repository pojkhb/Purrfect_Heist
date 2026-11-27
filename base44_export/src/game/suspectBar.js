/* The small suspicion bar that floats over the dog's head while it is filling. */
import { TUNING } from "@/game/data/tuning.js";

const W = 0.3;
const H = 0.036;

export class SuspectBar {
  constructor(THREE) {
    this.group = new THREE.Group();
    const back = new THREE.Sprite(
      new THREE.SpriteMaterial({ color: "#2e2024", transparent: true, opacity: 0.55, depthTest: false }),
    );
    back.scale.set(W + 0.03, H + 0.02, 1);
    this.fill = new THREE.Sprite(
      new THREE.SpriteMaterial({ color: "#f5c84a", transparent: true, opacity: 0.95, depthTest: false }),
    );
    this.fill.scale.set(W, H, 1);
    this.group.add(back, this.fill);
    this.group.visible = false;
    this.group.renderOrder = 11;
  }

  update(x, z, value, show, time, feet = 0) {
    this.group.visible = show;
    if (!show) return;
    const k = Math.max(0.02, Math.min(1, value));
    this.group.position.set(x, feet + TUNING.dog.barHeight + Math.sin(time * 3) * 0.02, z);
    this.fill.scale.set(W * k, H, 1);
    this.fill.position.x = -(W - W * k) / 2;
  }
}