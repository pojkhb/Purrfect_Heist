/* The minimap (top right): the level from above, turned so the camera's forward is up, with Miru in the
   middle as an arrow, the dogs as dots (red chasing, amber suspicious, grey calm) and the goal as a gold
   star, pinned to the rim when it is farther than the map shows. The walls are drawn once into a cached
   layer; each frame only turns and moves it. M hides and shows the map. */

const SIZE = 168; // CSS pixels at panel size 1
const RANGE = 13; // metres from the centre to the rim
const PPM = 6; // pixels per metre in the cached wall layer

const DOG_COLOR = { chase: "#ef4444", suspicious: "#f59e0b", investigate: "#f59e0b", search: "#f59e0b" };

export class Minimap {
  constructor(host, colliders, floors) {
    this.on = true;
    this.shown = false;
    this.scale = 1;
    this.el = null;
    this.layer = null;
    if (!host || typeof document === "undefined") return;

    // the level's extent from its blockers (very large boxes are ground or sky, not walls)
    // (a terrace top is ground to walk on, not a wall)
    const list = (colliders || []).filter(
      (c) => c && !c.top && isFinite(c.minX) && c.maxX - c.minX < 60 && c.maxZ - c.minZ < 60,
    );
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    for (const c of list) {
      minX = Math.min(minX, c.minX);
      maxX = Math.max(maxX, c.maxX);
      minZ = Math.min(minZ, c.minZ);
      maxZ = Math.max(maxZ, c.maxZ);
    }
    if (!isFinite(minX)) {
      minX = -20;
      maxX = 20;
      minZ = -20;
      maxZ = 20;
    }
    this.minX = minX - 2;
    this.minZ = minZ - 2;
    const lw = Math.ceil((maxX - minX + 4) * PPM);
    const lh = Math.ceil((maxZ - minZ + 4) * PPM);
    const layer = document.createElement("canvas");
    layer.width = Math.min(1024, lw);
    layer.height = Math.min(1024, lh);
    const x = layer.getContext("2d");
    // the walkable floors, a little lighter the higher they are (Jiufen's terraces)
    const fl = floors || [];
    for (const f of fl) {
      x.fillStyle = `rgba(120,160,200,${Math.min(0.3, 0.08 + (f.y || 0) * 0.07)})`;
      x.fillRect((f.minX - this.minX) * PPM, (f.minZ - this.minZ) * PPM, (f.maxX - f.minX) * PPM, (f.maxZ - f.minZ) * PPM);
    }
    // a block whose top is a floor's height is that terrace's body: ground, drawn as an edge only
    const isGround = (c) =>
      fl.some((f) => {
        if (Math.abs((c.y1 == null ? -1 : c.y1) - (f.y || 0)) > 0.06) return false;
        const ox = Math.min(c.maxX, f.maxX) - Math.max(c.minX, f.minX);
        const oz = Math.min(c.maxZ, f.maxZ) - Math.max(c.minZ, f.minZ);
        return ox > 0 && oz > 0 && ox * oz >= 0.6 * (c.maxX - c.minX) * (c.maxZ - c.minZ);
      });
    // tall walls bright, low things (benches, crates, kerbs) faint; overhead beams are skipped
    for (const c of list) {
      if (isGround(c)) {
        x.strokeStyle = "rgba(246,231,200,0.3)";
        x.lineWidth = 1;
        x.strokeRect((c.minX - this.minX) * PPM, (c.minZ - this.minZ) * PPM, (c.maxX - c.minX) * PPM, (c.maxZ - c.minZ) * PPM);
        continue;
      }
      const h = (c.y1 == null ? 2 : c.y1) - (c.y0 || 0);
      if ((c.y0 || 0) > 1) continue;
      x.fillStyle = h >= 1.1 ? "rgba(246,231,200,0.9)" : "rgba(246,231,200,0.35)";
      x.fillRect((c.minX - this.minX) * PPM, (c.minZ - this.minZ) * PPM, (c.maxX - c.minX) * PPM, (c.maxZ - c.minZ) * PPM);
    }
    this.layer = layer;

    const el = document.createElement("canvas");
    el.className = "pointer-events-none absolute right-3 top-3 z-10 rounded-full shadow-lg";
    el.style.display = "none";
    host.appendChild(el);
    this.el = el;
    this.ctx = el.getContext("2d");
    this.setScale(1);
  }

  setScale(s) {
    this.scale = Math.max(0.6, Math.min(1.8, s || 1));
    if (!this.el) return;
    const css = Math.round(SIZE * this.scale);
    const dpr = Math.min(2, (typeof window !== "undefined" && window.devicePixelRatio) || 1);
    this.el.style.width = `${css}px`;
    this.el.style.height = `${css}px`;
    this.el.width = Math.round(css * dpr);
    this.el.height = Math.round(css * dpr);
  }

  toggle() {
    this.on = !this.on;
    this.setVisible(this.shown);
  }

  setVisible(v) {
    this.shown = !!v;
    if (this.el) this.el.style.display = this.shown && this.on ? "block" : "none";
  }

  // player: the Player; yaw: the camera rig's yaw; dogs: the dogs; goal: { x, z } or null
  draw(player, yaw, dogs, goal) {
    if (!this.el || !this.shown || !this.on || !player) return;
    const c = this.ctx;
    const W = this.el.width;
    const R = W / 2;
    const s = (R - 4) / RANGE; // canvas pixels per metre
    const px = player.pos.x;
    const pz = player.pos.z;
    // the camera looks along -dir; that forward is up on the map, its right is right
    const fx = -Math.sin(yaw);
    const fz = -Math.cos(yaw);
    const rx = -fz;
    const rz = fx;
    const toMap = (wx, wz) => {
      const dx = wx - px;
      const dz = wz - pz;
      return [R + s * (dx * rx + dz * rz), R - s * (dx * fx + dz * fz)];
    };

    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, W, W);
    c.save();
    c.beginPath();
    c.arc(R, R, R - 2, 0, Math.PI * 2);
    c.fillStyle = "rgba(13,22,38,0.82)";
    c.fill();
    c.clip();

    // the walls: the cached layer, turned and moved under Miru
    const k = s / PPM;
    const ox = (this.minX - px) * PPM;
    const oz = (this.minZ - pz) * PPM;
    c.setTransform(k * rx, -k * fx, k * rz, -k * fz, R + k * (ox * rx + oz * rz), R - k * (ox * fx + oz * fz));
    c.drawImage(this.layer, 0, 0);
    c.setTransform(1, 0, 0, 1, 0, 0);

    // the dogs
    for (const d of dogs || []) {
      const [x, y] = toMap(d.x, d.z);
      if (Math.hypot(x - R, y - R) > R - 6) continue;
      c.fillStyle = DOG_COLOR[d.state] || "#cbd5e1";
      c.beginPath();
      c.arc(x, y, 4.5 * (W / SIZE), 0, Math.PI * 2);
      c.fill();
    }

    // the goal: a gold star, pinned to the rim when it is off the map
    if (goal) {
      let [x, y] = toMap(goal.x, goal.z);
      const d = Math.hypot(x - R, y - R);
      const rim = R - 9 * (W / SIZE);
      if (d > rim) {
        x = R + ((x - R) / d) * rim;
        y = R + ((y - R) / d) * rim;
      }
      star(c, x, y, 6.5 * (W / SIZE), "#ffd27a");
    }

    // Miru: an arrow where he faces
    const hx = Math.sin(player.yaw);
    const hz = Math.cos(player.yaw);
    const a = Math.atan2(-(hx * fx + hz * fz), hx * rx + hz * rz);
    const u = W / SIZE;
    c.translate(R, R);
    c.rotate(a);
    c.beginPath();
    c.moveTo(8 * u, 0);
    c.lineTo(-5 * u, 5.5 * u);
    c.lineTo(-2.5 * u, 0);
    c.lineTo(-5 * u, -5.5 * u);
    c.closePath();
    c.fillStyle = "#f2a64a";
    c.strokeStyle = "#fff7e6";
    c.lineWidth = 1.5 * u;
    c.fill();
    c.stroke();
    c.restore();

    // the rim
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.beginPath();
    c.arc(R, R, R - 2, 0, Math.PI * 2);
    c.strokeStyle = "rgba(232,180,90,0.85)";
    c.lineWidth = 3 * u;
    c.stroke();
  }

  dispose() {
    if (this.el && this.el.parentNode) this.el.parentNode.removeChild(this.el);
    this.el = null;
  }
}

function star(c, x, y, r, color) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  c.closePath();
  c.fillStyle = color;
  c.strokeStyle = "rgba(0,0,0,0.5)";
  c.lineWidth = 1;
  c.fill();
  c.stroke();
}
