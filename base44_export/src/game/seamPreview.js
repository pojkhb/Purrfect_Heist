/* The seam preview: a dotted arc between the two anchors, the cost, an arrow, and a small window
   rendered from the exit anchor looking along its forward.

   The window is NOT a second canvas: it is a transparent frame laid over the game canvas, and the
   main renderer draws the exit view into that corner with setViewport + setScissor + setScissorTest,
   then restores the full viewport. One WebGL context for the whole game (tablets refuse a second). */
import { TUNING } from "@/game/data/tuning.js";

const OK = "#8fe0cf";
const WARN = "#f5c84a";
const BAD = "#e8604c";

function dotTexture(THREE) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const x = c.getContext("2d");
  const g = x.createRadialGradient(32, 32, 1, 32, 32, 30);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.45, "rgba(255,255,255,0.9)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g;
  x.beginPath();
  x.arc(32, 32, 30, 0, Math.PI * 2);
  x.fill();
  const t = new THREE.CanvasTexture(c);
  if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function labelTexture(THREE, text) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const x = c.getContext("2d");
  x.font = "bold 78px ui-sans-serif, system-ui, sans-serif";
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.lineJoin = "round";
  x.lineWidth = 14;
  x.strokeStyle = "#2e2024";
  x.strokeText(text, 128, 66);
  x.fillStyle = "#fff1dc";
  x.fillText(text, 128, 66);
  const t = new THREE.CanvasTexture(c);
  if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class SeamPreview {
  constructor(THREE, scene, camera, host, renderer) {
    this.THREE = THREE;
    this.scene = scene;
    this.host = host;
    this.renderer = renderer;
    this.mainCamera = camera;
    this.group = new THREE.Group();
    this.group.visible = false;
    scene.add(this.group);

    this.N = 34;
    this.pts = new Float32Array(this.N * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(this.pts, 3));
    this.dotTex = dotTexture(THREE);
    this.dotMat = new THREE.PointsMaterial({
      size: 0.075,
      map: this.dotTex,
      transparent: true,
      depthWrite: false,
      color: OK,
      sizeAttenuation: true,
    });
    this.points = new THREE.Points(geo, this.dotMat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 6;
    this.group.add(this.points);

    this.arrowMat = new THREE.MeshBasicMaterial({ color: OK, transparent: true, opacity: 0.95 });
    this.arrow = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.2, 12), this.arrowMat);
    this.group.add(this.arrow);

    this.costText = "";
    this.costMat = new THREE.SpriteMaterial({
      map: labelTexture(THREE, "20"),
      transparent: true,
      depthTest: false,
    });
    this.costText = "20";
    this.cost = new THREE.Sprite(this.costMat);
    this.cost.scale.set(0.6, 0.3, 1);
    this.cost.renderOrder = 12;
    this.group.add(this.cost);

    this.up = new THREE.Vector3(0, 1, 0);
    this.dir = new THREE.Vector3();
    this.from = null;
    this.to = null;
    this.state = null;
    this.wrap = null;
    this.exitCamera = new THREE.PerspectiveCamera(
      62,
      TUNING.seam.previewWidth / TUNING.seam.previewHeight,
      0.05,
      60,
    );
    this.shown = false;
  }

  // a transparent frame: only the border is drawn, the pixels come from the main canvas
  buildWindow() {
    if (this.wrap) return;
    const W = TUNING.seam.previewWidth;
    const H = TUNING.seam.previewHeight;
    const wrap = document.createElement("div");
    wrap.className =
      "pointer-events-none absolute left-1/2 top-3 -translate-x-1/2 rounded-md border-2 border-white/30 shadow-lg";
    wrap.style.cssText = `width:${W}px;height:${H}px;display:none;`;
    this.host.appendChild(wrap);
    this.wrap = wrap;
  }

  show(from, to, state) {
    this.from = from;
    this.to = to;
    this.state = state;
    this.buildWindow();
    const color = !state || !state.ok ? BAD : state.dogWarn ? WARN : OK;
    this.dotMat.color.set(color);
    this.arrowMat.color.set(color);
    const text = state && state.cost === 0 ? "FREE" : String(TUNING.seam.cost);
    if (text !== this.costText) {
      this.costText = text;
      if (this.costMat.map) this.costMat.map.dispose();
      this.costMat.map = labelTexture(this.THREE, text);
      this.costMat.needsUpdate = true;
    }
    this.layout();
    this.group.visible = true;
    this.shown = true;
    if (this.wrap) this.wrap.style.display = "block";
  }

  layout() {
    const a = this.from;
    const b = this.to;
    if (!a || !b) return;
    const ax = a.x;
    const ay = a.y + 0.45;
    const az = a.z;
    const bx = b.x;
    const by = b.y + 0.45;
    const bz = b.z;
    const mx = (ax + bx) / 2;
    const my = (ay + by) / 2 + TUNING.seam.arcLift;
    const mz = (az + bz) / 2;
    for (let i = 0; i < this.N; i++) {
      const t = i / (this.N - 1);
      const u = 1 - t;
      this.pts[i * 3] = u * u * ax + 2 * u * t * mx + t * t * bx;
      this.pts[i * 3 + 1] = u * u * ay + 2 * u * t * my + t * t * by;
      this.pts[i * 3 + 2] = u * u * az + 2 * u * t * mz + t * t * bz;
    }
    this.points.geometry.attributes.position.needsUpdate = true;

    const e = (this.N - 1) * 3;
    const s = (this.N - 5) * 3;
    this.dir.set(this.pts[e] - this.pts[s], this.pts[e + 1] - this.pts[s + 1], this.pts[e + 2] - this.pts[s + 2]);
    const len = this.dir.length() || 1;
    this.dir.divideScalar(len);
    this.arrow.position.set(this.pts[e] - this.dir.x * 0.17, this.pts[e + 1] - this.dir.y * 0.17, this.pts[e + 2] - this.dir.z * 0.17);
    this.arrow.quaternion.setFromUnitVectors(this.up, this.dir);
    this.cost.position.set(mx, my + 0.26, mz);
  }

  update(time) {
    if (!this.group.visible) return;
    this.dotMat.size = 0.075 + Math.sin(time * 6) * 0.012;
    const k = 1 + Math.sin(time * 5) * 0.08;
    this.arrow.scale.set(k, k, k);
  }

  /* One scissored render of the exit view per display frame, into the frame's corner of the
     game canvas. Runs right after the main render, then puts the renderer back as it was. */
  frame() {
    const r = this.renderer;
    if (!r || !this.wrap || !this.shown || !this.to) return;
    if (this.wrap.style.display === "none") return;
    const hostRect = this.host.getBoundingClientRect();
    const rect = this.wrap.getBoundingClientRect();
    if (!hostRect.width || !hostRect.height || rect.width < 8 || rect.height < 8) return;

    const x = rect.left - hostRect.left;
    // WebGL's viewport origin is the bottom-left corner
    const y = hostRect.height - (rect.top - hostRect.top) - rect.height;
    const w = rect.width;
    const h = rect.height;

    const cam = this.exitCamera;
    const a = this.to;
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    cam.position.set(a.landing.x, a.y + 0.95, a.landing.z);
    cam.lookAt(a.landing.x + a.forward.x * 3.2, a.y + 0.3, a.landing.z + a.forward.z * 3.2);

    const prevAutoClear = r.autoClear;
    const prevShadows = r.shadowMap.autoUpdate;
    r.autoClear = false; // never wipe the main view
    r.shadowMap.autoUpdate = false; // reuse this frame's shadow map
    r.setScissorTest(true);
    r.setViewport(x, y, w, h);
    r.setScissor(x, y, w, h);
    r.clearDepth(); // start the corner with a clean depth buffer
    r.render(this.scene, cam);
    r.setScissorTest(false);
    r.setViewport(0, 0, hostRect.width, hostRect.height);
    r.setScissor(0, 0, hostRect.width, hostRect.height);
    r.autoClear = prevAutoClear;
    r.shadowMap.autoUpdate = prevShadows;
  }

  hide() {
    this.group.visible = false;
    this.shown = false;
    if (this.wrap) this.wrap.style.display = "none";
  }

  dispose() {
    this.hide();
    if (this.dotTex) this.dotTex.dispose();
    if (this.costMat.map) this.costMat.map.dispose();
    if (this.wrap && this.wrap.parentNode) this.wrap.parentNode.removeChild(this.wrap);
    this.wrap = null;
  }
}