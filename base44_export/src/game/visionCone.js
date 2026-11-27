/* The dog's faint vision cone on the floor, cut off by anything that blocks its walk line. */
import { TUNING } from "@/game/data/tuning.js";
import { castRay2D } from "@/game/ai/perception.js";

const CALM = "#f3e3c3";
const SUSPICIOUS = "#f5c84a";
const CHASE = "#e8604c";

export class VisionCone {
  constructor(THREE, colliders) {
    this.colliders = colliders;
    this.rays = TUNING.dog.coneRays;
    this.positions = new Float32Array((this.rays + 2) * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(this.positions, 3));
    const idx = [];
    for (let i = 0; i < this.rays; i++) idx.push(0, i + 1, i + 2);
    geo.setIndex(idx);
    this.geo = geo;
    this.material = new THREE.MeshBasicMaterial({
      color: CALM,
      transparent: true,
      opacity: TUNING.dog.coneOpacity,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.mesh = new THREE.Mesh(geo, this.material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 1;
  }

  update(x, z, yaw, state, feet = 0) {
    const D = TUNING.dog;
    const half = D.fov / 2;
    const pos = this.positions;
    const y = feet + D.coneY;
    pos[0] = x;
    pos[1] = y;
    pos[2] = z;
    for (let i = 0; i <= this.rays; i++) {
      const a = yaw - half + (D.fov * i) / this.rays;
      const dx = Math.sin(a);
      const dz = Math.cos(a);
      const d = castRay2D(x, z, dx, dz, D.sightRange, this.colliders, feet, D.height);
      const q = (i + 1) * 3;
      pos[q] = x + dx * d;
      pos[q + 1] = y;
      pos[q + 2] = z + dz * d;
    }
    this.geo.attributes.position.needsUpdate = true;
    const color =
      state === "chase"
        ? CHASE
        : state === "patrol" || state === "return" || state === "guard"
          ? CALM
          : SUSPICIOUS;
    this.material.color.set(color);
  }
}