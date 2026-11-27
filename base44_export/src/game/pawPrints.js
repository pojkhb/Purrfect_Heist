/* Miro's paw prints: a decal every half metre while he carries the can, twenty seconds each.
   The water basins wash them: no prints for a while and the trail ends there. A sniffer dog
   reads this list from the oldest print forward; it never learns where Miro is right now. */
import { TUNING } from "@/game/data/tuning.js";

const L = TUNING.anping;

export class PawPrints {
  constructor(THREE, scene) {
    this.THREE = THREE;
    this.group = new THREE.Group();
    scene.add(this.group);
    this.geo = new THREE.CircleGeometry(0.055, 10);
    this.mat = new THREE.MeshBasicMaterial({
      color: "#3b2a22",
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
    });
    this.list = [];
    this.last = null;
    this.noPrintT = 0;
    this.active = false;
  }

  reset() {
    this.clear();
    this.noPrintT = 0;
    this.active = false;
  }

  clear() {
    for (const p of this.list) this.group.remove(p.mesh);
    this.list.length = 0;
    this.last = null;
  }

  // the basins: no prints for a while, and the trail stops here
  wash(seconds) {
    this.noPrintT = Math.max(this.noPrintT, seconds);
    this.clear();
  }

  add(x, z) {
    const mesh = new this.THREE.Mesh(this.geo, this.mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0.012 + this.list.length * 1e-4, z);
    this.group.add(mesh);
    this.list.push({ x, z, age: 0, mesh });
    if (this.list.length > 60) {
      const old = this.list.shift();
      this.group.remove(old.mesh);
    }
  }

  // o = { x, z, active, wet }
  update(dt, o) {
    this.active = !!o.active;
    this.noPrintT = Math.max(0, this.noPrintT - dt);
    if (o.wet) this.wash(L.washTime);
    for (let i = this.list.length - 1; i >= 0; i--) {
      const p = this.list[i];
      p.age += dt;
      if (p.age >= L.printLife) {
        this.group.remove(p.mesh);
        this.list.splice(i, 1);
      }
    }
    if (!this.active || this.noPrintT > 0) {
      this.last = null;
      return;
    }
    if (!this.last) {
      this.last = { x: o.x, z: o.z };
      return;
    }
    if (Math.hypot(o.x - this.last.x, o.z - this.last.z) >= L.printSpacing) {
      this.add(o.x, o.z);
      this.last = { x: o.x, z: o.z };
    }
  }

  oldest() {
    return this.list[0] || null;
  }

  after(print) {
    const i = this.list.indexOf(print);
    return i >= 0 && i + 1 < this.list.length ? this.list[i + 1] : null;
  }
}