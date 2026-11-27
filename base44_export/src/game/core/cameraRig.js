/* Low third-person orbit camera: drag to orbit, pulled in by walls, never inside the cat or the floor.
   On a level with several heights it never sinks below the floor under it: it pulls in instead. */
import { TUNING } from "@/game/data/tuning.js";
import { groundHeightAt } from "@/game/world/ground.js";

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

// centre ray plus four offset rays (metres)
const OFFSETS = [
  [0, 0],
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];

export class CameraRig {
  constructor(THREE, camera) {
    this.THREE = THREE;
    this.camera = camera;
    this.yaw = TUNING.camera.yawStart;
    this.pitch = TUNING.camera.pitchStart;
    this.dist = TUNING.forms.normal.cameraDistance;
    this.pivot = new THREE.Vector3();
    this.dir = new THREE.Vector3();
    this.right = new THREE.Vector3();
    this.up = new THREE.Vector3();
    this.origin = new THREE.Vector3();
    this.ray = new THREE.Raycaster();
    this.ray.near = 0.01;
    this.peek = null;
    this.ease = null;
    // a boss intro's close-up { pos, look, k }: k blends from the follow camera (0) to the close-up (1)
    this.cine = null;
    this.aim = new THREE.Vector3();
    // under the sea the camera may look up from below her and stays under the surface
    this.swim = null;
  }

  setPeek(pos, target) {
    this.peek = { pos, target };
  }

  clearPeek() {
    this.peek = null;
  }

  reset() {
    this.yaw = TUNING.camera.yawStart;
    this.pitch = this.swim ? TUNING.swim.pitchStart : TUNING.camera.pitchStart;
    this.dist = TUNING.forms.normal.cameraDistance;
    this.ease = null;
  }

  // Swing the camera round behind Miro (used when he comes out of a seam).
  easeBehind(yaw, dur = 0.35) {
    this.ease = { from: this.yaw, to: yaw + Math.PI, t: 0, dur };
  }

  update(dt, x, feetY, z, formKey, look, meshes) {
    this.follow(dt, x, feetY, z, formKey, look, meshes);
    const c = this.cine;
    if (!c || c.k <= 0) return;
    const s = c.k * c.k * (3 - 2 * c.k);
    this.camera.position.lerp(c.pos, s);
    this.aim.lerp(c.look, s);
    this.camera.lookAt(this.aim);
  }

  follow(dt, x, feetY, z, formKey, look, meshes) {
    if (this.peek) {
      this.camera.position.set(this.peek.pos.x, this.peek.pos.y, this.peek.pos.z);
      this.aim.set(this.peek.target.x, this.peek.target.y, this.peek.target.z);
      this.camera.lookAt(this.aim);
      return;
    }
    const cam = TUNING.camera;
    if (this.ease && look.dx !== 0) this.ease = null;
    if (this.ease) {
      const e = this.ease;
      e.t += dt;
      const k = Math.min(1, e.t / e.dur);
      const s = k * k * (3 - 2 * k);
      const d = ((e.to - e.from + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      this.yaw = e.from + d * s;
      if (k >= 1) this.ease = null;
    }
    this.yaw -= look.dx * cam.lookSensitivity;
    const lo = this.swim ? TUNING.swim.pitchMin : cam.pitchMin;
    const hi = this.swim ? TUNING.swim.pitchMax : cam.pitchMax;
    this.pitch = clamp(this.pitch - look.dy * cam.lookSensitivity, lo, hi);

    const form = TUNING.forms[formKey] || TUNING.forms.normal;
    const targetDist = form.cameraDistance;
    this.dist += (targetDist - this.dist) * Math.min(1, dt * cam.smooth);

    this.pivot.set(x, feetY + form.cameraTargetHeight, z);
    const cp = Math.cos(this.pitch);
    this.dir.set(Math.sin(this.yaw) * cp, Math.sin(this.pitch), Math.cos(this.yaw) * cp);

    // five rays (centre plus four offset) so a corner never clips the camera into a wall
    let dist = this.dist;
    if (meshes && meshes.length) {
      this.right.set(this.dir.z, 0, -this.dir.x).normalize();
      this.up.crossVectors(this.right, this.dir).normalize();
      let nearest = Infinity;
      for (const [ox, oy] of OFFSETS) {
        this.origin
          .copy(this.pivot)
          .addScaledVector(this.right, ox * cam.rayOffset)
          .addScaledVector(this.up, oy * cam.rayOffset);
        this.ray.set(this.origin, this.dir);
        this.ray.far = this.dist + cam.wallMargin;
        const hits = this.ray.intersectObjects(meshes, false);
        if (hits.length && hits[0].distance < nearest) nearest = hits[0].distance;
      }
      if (nearest < Infinity) dist = Math.max(cam.distanceMin, nearest - cam.wallMargin);
    }
    // the floor under the camera wins: it comes in closer rather than sinking into a terrace
    let px = 0;
    let py = 0;
    let pz = 0;
    for (let i = 0; i < 6; i++) {
      const closeK = this.dist > 0 ? clamp(1 - dist / this.dist, 0, 1) : 0;
      px = this.pivot.x + this.dir.x * dist;
      pz = this.pivot.z + this.dir.z * dist;
      py = this.pivot.y + this.dir.y * dist + cam.closeLift * closeK;
      const floor = groundHeightAt(px, pz) + cam.floorMinY;
      if (py >= floor || dist <= cam.distanceMin) {
        py = Math.max(floor, py);
        break;
      }
      dist = Math.max(cam.distanceMin, dist * 0.72);
    }

    if (this.swim) py = Math.min(py, this.swim.ceiling);
    this.camera.position.set(px, py, pz);
    this.aim.set(this.pivot.x, this.pivot.y + (cam.aimLift || 0) * dist, this.pivot.z);
    this.camera.lookAt(this.aim);
  }
}