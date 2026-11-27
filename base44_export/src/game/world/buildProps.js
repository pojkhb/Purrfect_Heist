/* The tutorial's visible props: the snack-stop sign, the hand-drawn map wall, the practice-can
   rack, the tutorial can, the toy ball and the empty bowl. Collision for the rack lives in the
   level's boxes; everything here is decoration plus the handles the tutorial toggles. */
import { createCan } from "@/game/models/kit.js";
import { t } from "@/game/data/localization.js";

const C = {
  wood: "#a9784c",
  woodDark: "#8a5f3a",
  cream: "#f6e7c8",
  ball: "#d8664f",
  bowl: "#e8d3ad",
  bowlIn: "#b99a6e",
  ink: "#6f5233",
};

export function buildProps(THREE, level) {
  const group = new THREE.Group();
  const cache = new Map();
  const mat = (color, o) => {
    const key = color + (o ? JSON.stringify(o) : "");
    if (!cache.has(key)) {
      cache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...(o || {}) }));
    }
    return cache.get(key);
  };
  const tex = (canvas) => {
    const texture = new THREE.CanvasTexture(canvas);
    if (THREE.SRGBColorSpace) texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  };

  const out = { group, ball: null, bowl: null, can: null, rackCan: null };

  for (const p of level.props || []) {
    if (p.kind === "sign") {
      const c = document.createElement("canvas");
      c.width = 512;
      c.height = 148;
      const x = c.getContext("2d");
      x.fillStyle = "#3a2a26";
      x.fillRect(0, 0, 512, 148);
      x.strokeStyle = "#f2c14e";
      x.lineWidth = 8;
      x.strokeRect(10, 10, 492, 128);
      x.fillStyle = "#ffd98a";
      x.font = "bold 74px ui-sans-serif, system-ui, sans-serif";
      x.textAlign = "center";
      x.textBaseline = "middle";
      x.fillText(t("world.sign"), 256, 78);
      const g = new THREE.Group();
      g.position.set(p.x, p.y, p.z);
      g.rotation.y = p.yaw || 0;
      const board = new THREE.Mesh(
        new THREE.PlaneGeometry(1.5, 0.43),
        new THREE.MeshStandardMaterial({ map: tex(c), roughness: 0.7, metalness: 0 }),
      );
      g.add(board);
      const glow = new THREE.PointLight("#ffcf8a", 3.5, 2.6, 2);
      glow.position.set(0, -0.1, 0.25);
      g.add(glow);
      group.add(g);
      continue;
    }

    if (p.kind === "mapWall") {
      const c = document.createElement("canvas");
      c.width = 512;
      c.height = 352;
      const x = c.getContext("2d");
      x.fillStyle = "#f2e2c2";
      x.fillRect(0, 0, 512, 352);
      x.strokeStyle = "rgba(138,106,69,0.22)";
      x.lineWidth = 1;
      for (let i = 44; i < 512; i += 44) {
        x.beginPath();
        x.moveTo(i, 18);
        x.lineTo(i, 334);
        x.stroke();
      }
      for (let j = 44; j < 352; j += 44) {
        x.beginPath();
        x.moveTo(18, j);
        x.lineTo(494, j);
        x.stroke();
      }
      // the island: a leaf, hand-drawn
      x.beginPath();
      x.moveTo(252, 62);
      x.bezierCurveTo(306, 78, 326, 150, 302, 222);
      x.bezierCurveTo(290, 268, 248, 300, 224, 288);
      x.bezierCurveTo(198, 268, 194, 198, 206, 138);
      x.bezierCurveTo(216, 92, 232, 66, 252, 62);
      x.closePath();
      x.fillStyle = "#dcbd90";
      x.fill();
      x.strokeStyle = C.ink;
      x.lineWidth = 5;
      x.stroke();
      // a dashed night-market route with three stops
      x.setLineDash([9, 7]);
      x.lineWidth = 3;
      x.beginPath();
      x.moveTo(240, 110);
      x.bezierCurveTo(268, 150, 232, 190, 262, 232);
      x.stroke();
      x.setLineDash([]);
      [
        [240, 110],
        [258, 178],
        [262, 232],
      ].forEach(([px, py]) => {
        x.beginPath();
        x.arc(px, py, 7, 0, Math.PI * 2);
        x.fillStyle = "#c9733a";
        x.fill();
        x.strokeStyle = C.ink;
        x.lineWidth = 3;
        x.stroke();
      });
      x.fillStyle = C.ink;
      x.font = "bold 27px ui-sans-serif, system-ui, sans-serif";
      x.textAlign = "center";
      x.fillText(t("world.mapTitle"), 256, 330);
      x.strokeStyle = C.ink;
      x.lineWidth = 7;
      x.strokeRect(14, 14, 484, 324);

      const wall = new THREE.Group();
      wall.position.set(p.x, p.y, p.z);
      wall.rotation.y = p.yaw || 0;
      const paper = new THREE.Mesh(
        new THREE.PlaneGeometry(1.5, 1.03),
        new THREE.MeshStandardMaterial({ map: tex(c), roughness: 0.95, metalness: 0 }),
      );
      paper.receiveShadow = true;
      wall.add(paper);
      group.add(wall);
      continue;
    }

    if (p.kind === "rack") {
      // the shelf itself is the scenery canRack piece; this is the practice can standing on its top
      const g = new THREE.Group();
      g.position.set(p.x, 0, p.z);
      g.rotation.y = p.yaw || 0;
      const can = createCan(THREE, { label: "#c9733a" });
      can.position.set(0, 0.9, 0);
      g.add(can);
      out.rackCan = { root: can };
      group.add(g);
      continue;
    }

    if (p.kind === "can") {
      const can = createCan(THREE, { label: "#c9733a" });
      can.position.set(p.x, 0, p.z);
      group.add(can);
      out.can = { root: can };
      continue;
    }

    if (p.kind === "ball") {
      const g = new THREE.Group();
      const spin = new THREE.Group();
      g.add(spin);
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 14), mat(C.ball));
      sphere.castShadow = true;
      sphere.receiveShadow = true;
      spin.add(sphere);
      const stripe = new THREE.Mesh(new THREE.TorusGeometry(0.104, 0.018, 8, 22), mat(C.cream));
      stripe.rotation.x = Math.PI / 2;
      stripe.castShadow = true;
      spin.add(stripe);
      g.position.set(p.x, 0.11, p.z);
      group.add(g);
      out.ball = {
        root: g,
        setPos(x, z, rolled) {
          g.position.set(x, 0.11, z);
          spin.rotation.x = rolled / 0.11;
        },
      };
      continue;
    }

    if (p.kind === "bowl") {
      const g = new THREE.Group();
      g.position.set(p.x, 0, p.z);
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.1, 0.075, 22, 1, true), mat(C.bowl, { side: THREE.DoubleSide }));
      body.position.y = 0.038;
      body.castShadow = true;
      g.add(body);
      const inside = new THREE.Mesh(new THREE.CircleGeometry(0.14, 22), mat(C.bowlIn));
      inside.rotation.x = -Math.PI / 2;
      inside.position.y = 0.07;
      g.add(inside);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.148, 0.012, 8, 24), mat(C.cream));
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.076;
      g.add(rim);
      group.add(g);
      out.bowl = { root: g };
      continue;
    }
  }

  return out;
}