/* The goal marker: a soft golden beam and a pulsing ring over whatever the current step wants (a can,
   a box, a device), and, while that spot is off screen, a small arrow pill at the screen's edge with the
   distance. Each chapter says where through flow.goal(game); the marker hides when Miru stands on it. */
import { groundHeightAt } from "@/game/world/ground.js";

const BEAM_H = 5;
const NEAR = 1.1;
// the arrow stays inside this box (NDC), clear of the objective panel and the HUD
const EDGE = { x: 0.88, top: 0.76, bottom: 0.58 };

function beamTexture(THREE) {
  if (typeof document === "undefined") return null;
  const cv = document.createElement("canvas");
  cv.width = 4;
  cv.height = 128;
  const x = cv.getContext("2d");
  const g = x.createLinearGradient(0, 128, 0, 0);
  g.addColorStop(0, "rgba(255,255,255,0.95)");
  g.addColorStop(0.35, "rgba(255,255,255,0.4)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 4, 128);
  return new THREE.CanvasTexture(cv);
}

export class GoalMarker {
  constructor(THREE, scene, host) {
    this.scene = scene;
    this.v = new THREE.Vector3();
    this.group = new THREE.Group();
    this.group.visible = false;
    const noHit = () => {};

    this.beamMat = new THREE.MeshBasicMaterial({
      color: "#ffd27a",
      map: beamTexture(THREE),
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false,
    });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, BEAM_H, 20, 1, true), this.beamMat);
    beam.position.y = BEAM_H / 2;
    beam.raycast = noHit;

    this.ringMat = new THREE.MeshBasicMaterial({
      color: "#ffd27a",
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    this.ring = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.38, 40), this.ringMat);
    this.ring.rotation.x = -Math.PI / 2;
    this.ring.position.y = 0.03;
    this.ring.raycast = noHit;

    this.group.add(beam, this.ring);
    scene.add(this.group);

    this.el = null;
    if (host && typeof document !== "undefined") {
      const el = document.createElement("div");
      el.className =
        "pointer-events-none absolute left-0 top-0 z-10 flex items-center gap-1 rounded-full border border-[#ffd27a]/40 bg-black/55 px-2 py-1 text-[11px] font-semibold text-[#ffd27a] shadow backdrop-blur-sm";
      el.style.display = "none";
      el.style.willChange = "transform";
      el.innerHTML =
        '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h13M12 5l7 7-7 7" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><span></span>';
      host.appendChild(el);
      this.el = el;
      this.svg = el.firstChild;
      this.label = el.lastChild;
    }
  }

  hide() {
    this.group.visible = false;
    if (this.el) this.el.style.display = "none";
  }

  // goal: { x, z } or null; w, h: the canvas size in pixels; t: seconds (for the pulse)
  // right: pixels kept clear on the right edge (the touch buttons' column)
  update(goal, player, camera, w, h, t, right = 0) {
    if (!goal || !player) {
      this.hide();
      return;
    }
    const y = groundHeightAt(goal.x, goal.z);
    const d = Math.hypot(goal.x - player.pos.x, goal.z - player.pos.z);
    const near = d < NEAR;
    this.group.visible = !near;
    this.group.position.set(goal.x, y, goal.z);
    const pulse = Math.sin(t * 3);
    this.beamMat.opacity = 0.42 + 0.12 * pulse;
    this.ring.scale.setScalar(1 + 0.18 * pulse);
    this.ringMat.opacity = 0.65 + 0.2 * pulse;

    if (!this.el) return;
    this.v.set(goal.x, y + 0.6, goal.z).project(camera);
    const behind = this.v.z > 1;
    let nx = behind ? -this.v.x : this.v.x;
    let ny = behind ? -this.v.y : this.v.y;
    const onScreen = !behind && Math.abs(nx) < EDGE.x && ny < EDGE.top && ny > -EDGE.bottom;
    if (onScreen || near || !w || !h) {
      this.el.style.display = "none";
      return;
    }
    if (Math.abs(nx) < 1e-3 && Math.abs(ny) < 1e-3) ny = -1;
    const a = Math.atan2(ny, nx);
    // push the point out (or in) onto the edge box, keeping its direction from the centre
    const m = Math.max(Math.abs(nx) / EDGE.x, ny > 0 ? ny / EDGE.top : -ny / EDGE.bottom);
    nx /= m;
    ny /= m;
    const px = Math.min((nx * 0.5 + 0.5) * w, w - right - 34);
    const py = (-ny * 0.5 + 0.5) * h;
    this.el.style.display = "flex";
    this.el.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px) translate(-50%, -50%)`;
    this.svg.style.transform = `rotate(${(-a).toFixed(3)}rad)`;
    const text = `${Math.max(1, Math.round(d))} m`;
    if (this.label.textContent !== text) this.label.textContent = text;
  }

  dispose() {
    if (this.el && this.el.parentNode) this.el.parentNode.removeChild(this.el);
    this.el = null;
    this.scene.remove(this.group);
    this.group.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
    });
    if (this.beamMat.map) this.beamMat.map.dispose();
    this.beamMat.dispose();
    this.ringMat.dispose();
  }
}
