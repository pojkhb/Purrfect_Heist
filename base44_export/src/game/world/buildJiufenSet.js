/* Builds "Jiufen: First Bite" (models/jiufen.js): the three heights and the stair ramps, the night
   look, the camera occluders, the two boxes, the moving cart and crate, the shadow bands and the
   lamps that cut them, the pipes, the carried-can glow and the dog's graph. The interactables sit on
   the model's own points. */
import { buildJiufen } from "@/game/models/jiufen.js";
import { applyNight, fitSunShadow } from "@/game/models/scenery.js";
import { setupStoryLook, createBox, createCan } from "@/game/models/kit.js";
import { refreshGrid } from "@/game/ai/gridGraph.js";
import { addBoxCollider, occludersFor, gridsFor, graphFor, canProps } from "./setKit.js";

const flat = (THREE, mat) => new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);

export function buildJiufenSet(THREE, renderer, scene, level) {
  const set = buildJiufen(THREE);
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
  blockers("cart", true);
  blockers("crate", true);

  const { dogGrid, catGrid } = gridsFor(level, colliders);

  const P = set.points;
  const to2 = (a) => (a ? { x: a[0], z: a[2] } : null);
  const points = Object.assign({}, level.points || {});
  for (const k in P) {
    const v = to2(P[k]);
    if (v) points[k] = v;
  }
  level.points = points;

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
  // the flow runs the lamps: a band is walkable only while its lamp is off
  const setLight = (id, on) => {
    for (const g of level.lightZones) if (g.id === id) g.on = !!on;
    const m = lightMeshes.get(id);
    if (m) m.visible = !!on;
  };
  const setAllLights = (on) => level.lightZones.forEach((g) => setLight(g.id, on));

  // the cart and the crate the Giant shoves: mesh and blocker travel together
  const mover = (name, setSlot) => (k) => {
    setSlot(k);
    const a = set.parts[name].aabb(k);
    const d = set.dyn[name];
    d.minX = a.minX;
    d.maxX = a.maxX;
    d.minZ = a.minZ;
    d.maxZ = a.maxZ;
  };
  const setCart = mover("cart", (k) => set.parts.cart.setSlot(k));
  const setCrate = mover("crate", (k) => set.parts.crate.setSlot(k));

  // the bubble a Liquid rides the pipe in
  const bubble = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 16, 12),
    new THREE.MeshBasicMaterial({ color: "#9fd8e6", transparent: true, opacity: 0.5, depthWrite: false }),
  );
  bubble.visible = false;
  scene.add(bubble);
  const setBubble = (x, y, z, on) => {
    bubble.visible = !!on;
    if (on) bubble.position.set(x, y + 0.1, z);
  };

  // the can on the cabinet shelf, and the four taste cans
  const props = canProps(THREE, scene, P.mainCan, "#c9733a");
  const cans = { mainCan: props.can };
  for (const [id, at] of [
    ["canTiny", P.canTiny],
    ["canGiant", P.canGiant],
    ["canLiquid", P.canLiquid],
    ["canShadow", P.canShadow],
  ]) {
    const m = createCan(THREE, { label: "#c9733a" });
    m.position.set(at[0], at[1] + 0.02, at[2]);
    scene.add(m);
    cans[id] = m;
  }
  level.zones = set.zones;

  // the sea-view box the chapter ends at
  const finishBox = createBox(THREE, { finish: true });
  finishBox.root.position.set(level.finishBox.x, 0, level.finishBox.z);
  finishBox.root.rotation.y = level.finishBox.yaw;
  finishBox.setOpen(0);
  scene.add(finishBox.root);

  level.interactables = [
    { id: "sign", kind: "sign", x: points.sign.x, z: points.sign.z, radius: 1.4, promptKey: "prompt.sign" },
    { id: "canTiny", kind: "canTiny", x: points.canTiny.x, z: points.canTiny.z, radius: 1.2, promptKey: "prompt.can" },
    { id: "canGiant", kind: "canGiant", x: points.canGiant.x, z: points.canGiant.z, radius: 1.2, promptKey: "prompt.can" },
    { id: "canLiquid", kind: "canLiquid", x: points.canLiquid.x, z: points.canLiquid.z, radius: 1.2, promptKey: "prompt.can" },
    { id: "canShadow", kind: "canShadow", x: points.canShadow.x, z: points.canShadow.z, radius: 1.2, promptKey: "prompt.can" },
    { id: "drain", kind: "pipe", pipeId: "P1", end: "a", x: points.drain.x, z: points.drain.z, radius: 1.2, promptKey: "prompt.drain" },
    { id: "cartPush", kind: "cart", x: points.cartPush.x, z: points.cartPush.z, radius: 1.5, promptKey: "prompt.cart" },
    { id: "potLid", kind: "pot", x: points.potLid.x, z: points.potLid.z, radius: 1.1, promptKey: "prompt.pot" },
    { id: "mainCan", kind: "mainCan", x: points.mainCan.x, z: points.mainCan.z, radius: 1.4, promptKey: "prompt.mainCan" },
    { id: "bowl", kind: "bowl", x: points.bowl.x, z: points.bowl.z, radius: 1.1, promptKey: "prompt.bowl" },
    { id: "finishBox", kind: "finish", x: level.finishBox.x, z: level.finishBox.z, radius: 1.2, promptKey: "prompt.box" },
  ];

  level.pipes = (set.pipes || []).map((p) => ({
    id: p.id,
    a: { ...to2(p.a), yaw: Math.PI / 2 },
    b: { ...to2(p.b), yaw: -Math.PI / 2 },
  }));

  level.nav = graphFor(dogGrid, set.patrols.ashou, P.ashouStart, level.boxProp);

  const swing = set.parts.swing;
  const laneLamp = set.parts.laneLamp;

  const update = (t) => {
    set.update(t);
    props.update();
    if (finishBox && finishBox.setOpen) finishBox.setOpen(0);
  };

  return {
    set,
    colliders,
    occluders,
    points,
    parts: set.parts,
    lights,
    blockers,
    setCart,
    setCrate,
    setLight,
    setAllLights,
    setBubble,
    swing,
    laneLamp,
    cans,
    can: props.can,
    glow: props.glow,
    puff: props.puff,
    setCanWarn: props.setWarn,
    finishBox,
    dogGrid,
    catGrid,
    update,
    refreshNav: () => refreshGrid(dogGrid, colliders),
  };
}