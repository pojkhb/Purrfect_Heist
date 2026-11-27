/* Builds "Penghu Undersea" (models/penghu.js), a free-roam map under the sea: the water look instead of
   the night sky (a blue-green fog, a bright surface above and deep blue below, sunlight from the top),
   the camera occluders, the cat's floor grid and the sea currents (the game pushes Miru along them).
   Nobody patrols it; the cat friend of this map (Granny Haili) comes from data/npcs.js. */
import { buildPenghu } from "@/game/models/penghu.js";
import { fitSunShadow } from "@/game/models/scenery.js";
import { setupStoryLook } from "@/game/models/kit.js";
import { buildGrid } from "@/game/ai/gridGraph.js";
import { TUNING } from "@/game/data/tuning.js";
import { occludersFor } from "./setKit.js";

const CAT_CELL = 0.35;
const WATER = "#1d6f86";

// the water all round: bright where the surface is, deep blue below; it rides with the camera
function waterDome(THREE) {
  const geo = new THREE.SphereGeometry(110, 32, 16);
  const top = new THREE.Color("#7fd6ea");
  const mid = new THREE.Color(WATER);
  const low = new THREE.Color("#0a2c40");
  const c = new THREE.Color();
  const col = [];
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) / 110;
    if (y > 0) c.copy(mid).lerp(top, Math.pow(y, 0.7));
    else c.copy(mid).lerp(low, Math.min(1, -y * 1.6));
    col.push(c.r, c.g, c.b);
  }
  geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  const dome = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
  dome.renderOrder = -10;
  dome.frustumCulled = false;
  dome.raycast = () => {};
  dome.onBeforeRender = (_r, _s, camera) => {
    dome.position.copy(camera.position);
    dome.updateMatrixWorld();
  };
  return dome;
}

export function buildPenghuSet(THREE, renderer, scene, level) {
  const set = buildPenghu(THREE);
  scene.add(set.root);
  const lights = setupStoryLook(THREE, renderer, scene, set.look);
  // under the sea: the water colour all round, the light comes from the surface above
  scene.background = new THREE.Color(WATER);
  scene.add(waterDome(THREE));
  scene.fog = new THREE.FogExp2(WATER, 0.03);
  if ("environmentIntensity" in scene) scene.environmentIntensity = 0.7;
  renderer.toneMappingExposure = 1.05;
  lights.hemi.color.set(set.look.sky);
  lights.hemi.groundColor.set(set.look.ground);
  lights.hemi.intensity = set.look.hemi;
  lights.sun.color.set(set.look.sun);
  lights.sun.intensity = set.look.sunI;
  lights.rim.color.set(set.look.rim);
  lights.rim.intensity = 0.4;
  fitSunShadow(lights.sun, set.size[0] / 2, set.size[1] / 2);
  // the sun stands high over the water
  lights.sun.position.set(4, 22, 6);
  lights.sun.shadow.camera.far = 70;
  lights.sun.shadow.camera.updateProjectionMatrix();

  const colliders = set.colliders.slice();
  const occluders = occludersFor(THREE, colliders, scene);

  const [W, D] = set.size;
  level.inner = { minX: -W / 2, maxX: W / 2, minZ: -D / 2, maxZ: D / 2 };
  const catGrid = buildGrid({
    minX: -W / 2 + 0.4,
    maxX: W / 2 - 0.4,
    minZ: -D / 2 + 0.4,
    maxZ: D / 2 - 0.4,
    cell: CAT_CELL,
    radius: TUNING.forms.tiny.radius,
    height: TUNING.forms.tiny.height,
    colliders,
  });

  const sp = set.points.spawn;
  if (sp) level.spawn = { x: sp[0], z: sp[2], yaw: level.spawn.yaw };

  return {
    set,
    colliders,
    occluders,
    points: set.points,
    parts: set.parts,
    lights,
    size: set.size,
    catGrid,
    currents: set.currents,
    update: (t) => set.update(t),
  };
}
