/* Builds "Baihe: Lotus Dream" (models/baihe.js, buildBaihe): the lotus field and its sluice, the barn
   with its Tiny hole, the mango tunnel, the wind chimes, the raised street with the cart at the stairs
   and its steam vent, the water-and-fire spring, the two boxes, the seam anchors and the three dogs'
   graphs. Every point, zone and part comes from the set's own data. */
import { buildBaihe } from "@/game/models/baihe.js";
import { applyNight, fitSunShadow } from "@/game/models/scenery.js";
import { setupStoryLook, createBox, createCan } from "@/game/models/kit.js";
import { refreshGrid } from "@/game/ai/gridGraph.js";
import { addBoxCollider, occludersFor, gridsFor, graphFor } from "./setKit.js";

const flat = (THREE, mat) => new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);

export function buildBaiheSet(THREE, renderer, scene, level) {
  const set = buildBaihe(THREE);
  scene.add(set.root);

  // the heights come first: everything below asks the floor for a height
  level.floors = set.floors;
  level.ramps = set.ramps;

  const lights = setupStoryLook(THREE, renderer, scene, set.look);
  applyNight(THREE, scene, set.look);
  fitSunShadow(lights.sun, set.size[0] / 2, set.size[1] / 2);

  addBoxCollider(set.colliders, level.boxProp);
  addBoxCollider(set.colliders, level.finishBox);

  const colliders = set.colliders.slice();
  const occluders = occludersFor(THREE, colliders, scene);

  const blockers = (name, on) => {
    const d = set.dyn[name];
    if (!d) return;
    const i = colliders.indexOf(d);
    if (on && i < 0) colliders.push(d);
    else if (!on && i >= 0) colliders.splice(i, 1);
  };
  // the cart sits at the foot of the stairs until the Giant shoves it
  blockers("cart", true);

  // the set's own [x, y, z] become the level's { x, z }
  const to2 = (a) => (a ? { x: a[0], z: a[2] } : null);
  const P = set.points;
  const points = Object.assign({}, level.points || {});
  for (const k in P) {
    const v = to2(P[k]);
    if (v) points[k] = v;
  }
  level.points = points;

  const { dogGrid, catGrid } = gridsFor(level, colliders);

  level.seamAnchors = (set.anchors || []).map((a) => ({
    id: a.id,
    position: { x: a.position[0], z: a.position[2] },
    forward: { x: a.forward[0], z: a.forward[2] },
    pairOptions: [a.pair],
    allowedForms: ["normal", "tiny"],
    landing: [a.landing[0], a.landing[1]],
    free: !!a.free,
  }));

  level.shadowZones = (set.zones.shadow || []).map((z) => ({ ...z, y: z.y0 }));
  level.lightZones = (set.zones.light || []).map((z) => ({ ...z, y: z.y0, on: true }));
  level.steamZones = set.zones.steam || [];
  level.waterZones = set.zones.water || [];
  level.hideZones = set.zones.hide || [];
  level.zones = set.zones;

  // the dark bands and the firelight, painted on the floor
  const darkMat = new THREE.MeshBasicMaterial({ color: "#0d141d", transparent: true, opacity: 0.4, depthWrite: false });
  for (const z of level.shadowZones) {
    const m = flat(THREE, darkMat);
    m.rotation.x = -Math.PI / 2;
    m.scale.set(z.maxX - z.minX, z.maxZ - z.minZ, 1);
    m.position.set((z.minX + z.maxX) / 2, z.y + 0.012, (z.minZ + z.maxZ) / 2);
    scene.add(m);
  }
  const lightMeshes = new Map();
  for (const g of level.lightZones) {
    const m = flat(THREE, new THREE.MeshBasicMaterial({ color: "#ffe6a8", transparent: true, opacity: 0.15, depthWrite: false }));
    m.rotation.x = -Math.PI / 2;
    m.scale.set(g.maxX - g.minX, g.maxZ - g.minZ, 1);
    m.position.set((g.minX + g.maxX) / 2, g.y + 0.016, (g.minZ + g.maxZ) / 2);
    scene.add(m);
    lightMeshes.set(g.id, m);
  }
  // a shadow may not cross the firelight while it burns
  const setLight = (id, on) => {
    for (const g of level.lightZones) if (g.id === id) g.on = !!on;
    const m = lightMeshes.get(id);
    if (m) m.visible = !!on;
  };

  // the two boxes: the field one and the creek one
  const box1 = createBox(THREE, {});
  box1.root.position.set(level.boxProp.x, 0, level.boxProp.z);
  box1.root.rotation.y = level.boxProp.yaw;
  scene.add(box1.root);
  const box2 = createBox(THREE, { finish: true });
  box2.root.position.set(level.finishBox.x, 0, level.finishBox.z);
  box2.root.rotation.y = level.finishBox.yaw;
  box2.setOpen(0);
  scene.add(box2.root);

  // the three cans, on the set's own points
  const cans = {};
  for (const id of ["canTiny", "canGiant", "canLiquid"]) {
    const at = P[id];
    const m = createCan(THREE, { label: "#c9733a" });
    m.position.set(at[0], at[1] + 0.02, at[2]);
    scene.add(m);
    cans[id] = m;
  }

  // the parts the flow drives
  const towelRail = set.parts.towelRail;
  const towelHome = towelRail && towelRail.towel ? towelRail.towel.position.y : 1.75;
  const setTowelDown = (k = 1) => {
    if (!towelRail || !towelRail.towel) return;
    towelRail.towel.position.y = towelHome - 1.5 * k;
    towelRail.towel.scale.y = 2.2 - 1.2 * k;
  };
  const setSluice = (k) => {
    if (set.parts.sluice && set.parts.sluice.setOpen) set.parts.sluice.setOpen(k);
  };
  const setSteam = (phase) => {
    if (set.parts.vent && set.parts.vent.setSteam) set.parts.vent.setSteam(phase);
  };
  const ringChime = (t) => {
    if (set.parts.chime && set.parts.chime.ring) set.parts.chime.ring(t);
  };
  const setCart = (k) => {
    set.parts.cart.setSlot(k);
    const a = set.parts.cart.aabb(k);
    const d = set.dyn.cart;
    d.minX = a.minX;
    d.maxX = a.maxX;
    d.minZ = a.minZ;
    d.maxZ = a.maxZ;
  };

  // the glow of the carried can
  const carry = new THREE.Mesh(
    new THREE.SphereGeometry(0.1, 14, 10),
    new THREE.MeshBasicMaterial({ color: "#ffd08a", transparent: true, opacity: 0, depthWrite: false }),
  );
  carry.visible = false;
  scene.add(carry);
  const setCarryGlow = (x, y, z, k) => {
    const v = Math.max(0, Math.min(1, k));
    carry.visible = v > 0.01;
    if (!carry.visible) return;
    carry.position.set(x, y, z);
    carry.scale.setScalar(0.6 + 0.6 * v);
    carry.material.opacity = 0.5 * v;
  };

  level.interactables = [
    { id: "canTiny", kind: "canTiny", x: points.canTiny.x, z: points.canTiny.z, radius: 1.2, promptKey: "prompt.can" },
    { id: "canGiant", kind: "canGiant", x: points.canGiant.x, z: points.canGiant.z, radius: 1.3, promptKey: "prompt.can" },
    { id: "canLiquid", kind: "canLiquid", x: points.canLiquid.x, z: points.canLiquid.z, radius: 1.2, promptKey: "prompt.can" },
    { id: "barnDoor", kind: "barnDoor", x: points.barnDoor.x, z: points.barnDoor.z, radius: 1.3, promptKey: "prompt.barnDoor" },
    { id: "sluice", kind: "sluice", x: points.sluiceUse.x, z: points.sluiceUse.z, radius: 1.3, promptKey: "prompt.sluice" },
    { id: "chime", kind: "chime", x: points.chimeUse.x, z: points.chimeUse.z, radius: 1.2, promptKey: "prompt.chime" },
    { id: "towel", kind: "towel", x: points.towelRope.x, z: points.towelRope.z, radius: 1.2, promptKey: "prompt.towel" },
    { id: "cartPush", kind: "cart", x: points.cartPush.x, z: points.cartPush.z, radius: 1.6, promptKey: "prompt.cart" },
    { id: "bowl", kind: "bowl", x: points.bowl.x, z: points.bowl.z, radius: 1.1, promptKey: "prompt.bowl" },
  ];

  level.nav = graphFor(dogGrid, set.patrols.ashou, P.ashouStart, level.boxProp);
  level.nav2 = graphFor(dogGrid, set.patrols.bibi, P.bibiStart, level.boxProp);
  level.nav3 = graphFor(dogGrid, set.patrols.paopao, P.paopaoStart, level.boxProp);

  const update = (t) => set.update(t);

  return {
    set,
    colliders,
    occluders,
    points,
    parts: set.parts,
    lights,
    blockers,
    setCart,
    setSluice,
    setSteam,
    ringChime,
    setTowelDown,
    setCarryGlow,
    setLight,
    cans,
    box1,
    box2,
    dogGrid,
    catGrid,
    update,
    refreshNav: () => refreshGrid(dogGrid, colliders),
  };
}