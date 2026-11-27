/* Builds "The Golden Fort" (models/fort.js): the night look, the camera occluders, the switchable
   blockers (the gate, the vault dome, the mirror panel and the cover crate), the three devices, the
   seam anchors, the pipes, the Warden and his lunge arrow, the aim ring, the hint marker and the
   three dogs' graphs. The interactables sit on the model's own points. */
import { buildFort } from "@/game/models/fort.js";
import { createWarden } from "@/game/models/warden.js";
import { applyNight, fitSunShadow } from "@/game/models/scenery.js";
import { setupStoryLook, createCan } from "@/game/models/kit.js";
import { refreshGrid } from "@/game/ai/gridGraph.js";
import { addBoxCollider, occludersFor, gridsFor, graphFor } from "./setKit.js";

// a point may arrive as [x, y, z] from the model or as { x, z } from the level data
// a point arrives as [x, y, z] from the model or as { x, z } from the level data
const to2 = (p) => (Array.isArray(p) ? { x: p[0], z: p[2] } : p && Number.isFinite(p.x) ? { x: p.x, z: p.z } : { x: 0, z: 0 });
// a landing arrives as [x, z] (two numbers), a point as [x, y, z]
const toXZ = (v) => (Array.isArray(v) ? { x: v[0], z: v[1] } : to2(v));

function arrowGeometry(THREE) {
  const g = new THREE.BufferGeometry();
  const v = [
    -0.09, 0, 0.02, 0.09, 0, 0.02, 0.09, 0, 0.86,
    -0.09, 0, 0.02, 0.09, 0, 0.86, -0.09, 0, 0.86,
    -0.3, 0, 0.8, 0.3, 0, 0.8, 0, 0, 1.0,
  ];
  g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
  g.computeVertexNormals();
  return g;
}

const flatRing = (THREE, inner, outer, color, opacity) => {
  const m = new THREE.Mesh(
    new THREE.RingGeometry(inner, outer, 26),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide }),
  );
  m.rotation.x = -Math.PI / 2;
  return m;
};

export function buildFortSet(THREE, renderer, scene, level) {
  const set = buildFort(THREE);
  scene.add(set.root);

  level.floors = [];
  level.ramps = [];

  const lights = setupStoryLook(THREE, renderer, scene, set.look);
  applyNight(THREE, scene, set.look);
  fitSunShadow(lights.sun, set.size[0] / 2, set.size[1] / 2);

  addBoxCollider(set.colliders, level.boxProp);

  const colliders = set.colliders.slice();
  const blockers = (name, on) => {
    const d = set.dyn[name];
    if (!d) return;
    for (const c of Array.isArray(d) ? d : [d]) {
      const i = colliders.indexOf(c);
      if (on && i < 0) colliders.push(c);
      else if (!on && i >= 0) colliders.splice(i, 1);
    }
  };

  // the fort starts shut: the gate, the vault dome, the mirror over the control box, the cover crate
  blockers("gate.gate", true);
  blockers("vaultDoor.door", true);
  blockers("partition", true);
  blockers("cover", true);

  const occluders = occludersFor(THREE, colliders, scene);
  const { dogGrid, catGrid } = gridsFor(level, colliders);

  const P = set.points || {};
  const points = Object.assign({}, level.points || {});
  for (const k in P) if (Array.isArray(P[k])) points[k] = to2(P[k]);
  // the stall's counter is the snack spot; if a later piece file replaced the stall's points, use its stand
  if (!points.energyC1) points.energyC1 = { x: -22.4, z: 15 };
  if (!points.energyC2) points.energyC2 = { x: 21.8, z: 15.2 };
  level.points = points;

  level.pipes = (set.pipes || []).filter((p) => p && p.a && p.b).map((p) => ({
    id: p.id,
    a: { ...to2(p.a), yaw: Math.PI / 2 },
    b: { ...to2(p.b), yaw: -Math.PI / 2 },
  }));

  level.seamAnchors = (set.anchors || []).map((a) => {
    const land = toXZ(a.landing);
    return {
      id: a.id,
      position: to2(a.position),
      forward: to2(a.forward),
      pairOptions: [a.pair],
      allowedForms: ["normal", "tiny"],
      landing: [land.x, land.z],
    };
  });

  level.shadowZones = (set.zones.shadow || []).map((z) => ({ ...z, y: z.y0 }));
  level.lightZones = (set.zones.light || []).map((z) => ({ ...z, y: z.y0, on: false }));

  // phase 3: the dark path from the band to the pedal, lit until the side lever swaps the light
  level.shadowZones.push({ id: "sealPath", minX: -4.6, maxX: -0.8, minZ: -10.8, maxZ: -8.2, y0: 0, y1: 2 });
  level.lightZones.push({ id: "sealLamp", minX: -4.6, maxX: -0.8, minZ: -10.8, maxZ: -8.2, y0: 0, y1: 2, on: true });

  const lightMeshes = new Map();
  for (const g of level.lightZones) {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({ color: "#ffe6a8", transparent: true, opacity: 0.18, depthWrite: false }),
    );
    m.rotation.x = -Math.PI / 2;
    m.scale.set(g.maxX - g.minX, g.maxZ - g.minZ, 1);
    m.position.set((g.minX + g.maxX) / 2, 0.016, (g.minZ + g.maxZ) / 2);
    m.visible = !!g.on;
    scene.add(m);
    lightMeshes.set(g.id, m);
  }
  const setLight = (id, on) => {
    for (const g of level.lightZones) if (g.id === id) g.on = !!on;
    const m = lightMeshes.get(id);
    if (m) m.visible = !!on;
  };

  // the Warden: invisible until the plaza cutscene
  const warden = createWarden(THREE);
  warden.root.visible = false;
  scene.add(warden.root);
  const bossState = { mode: "idle", expression: "stern", moving: false };
  const boss = {
    root: warden.root,
    state: bossState,
    x: 0,
    z: 0,
    yaw: 0,
    visible: false,
    place(x, z, yaw) {
      boss.x = x;
      boss.z = z;
      if (yaw != null) boss.yaw = yaw;
      warden.root.position.set(x, 0, z);
      warden.root.rotation.y = boss.yaw;
    },
    setVisible(v) {
      boss.visible = !!v;
      warden.root.visible = !!v;
    },
    model: warden,
    // his pose and face follow the fight's state (the fight calls his lunge "charge")
    animate(dt, t) {
      pose.mode = bossState.mode === "charge" ? "lunge" : bossState.mode;
      pose.expression = bossState.expression;
      pose.moving = bossState.mode === "charge";
      warden.update(pose, t, dt);
    },
  };
  const pose = { mode: "idle", expression: "stern", moving: false };
  let lastT = null;

  const arrow = new THREE.Mesh(
    arrowGeometry(THREE),
    new THREE.MeshBasicMaterial({ color: "#ffb066", transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide }),
  );
  arrow.visible = false;
  scene.add(arrow);
  const setArrow = (x, z, yaw, len, on) => {
    arrow.visible = !!on && len > 0.1;
    if (!arrow.visible) return;
    arrow.position.set(x, 0.02, z);
    arrow.rotation.y = yaw;
    arrow.scale.set(1, 1, len);
  };

  // the mirror panel and the cover crate: mesh and blocker move together
  const setPartition = (k) => {
    set.parts.partitionSet(k);
    const a = set.parts.partitionAabb(k);
    const d = set.dyn.partition;
    d.minX = a.minX;
    d.maxX = a.maxX;
    d.minZ = a.minZ;
    d.maxZ = a.maxZ;
  };
  const setCover = (k) => {
    set.parts.cover.setSlot(k);
    const a = set.parts.cover.aabb(k);
    const d = set.dyn.cover;
    d.minX = a.minX;
    d.maxX = a.maxX;
    d.minZ = a.minZ;
    d.maxZ = a.maxZ;
  };

  const setGate = (k) => {
    if (set.parts.gate) set.parts.gate.setOpen(k);
    blockers("gate.gate", k < 0.9);
  };
  const setVault = (k) => {
    if (set.parts.vaultDoor) set.parts.vaultDoor.setOpen(k);
    blockers("vaultDoor.door", k < 0.9);
  };
  const setLock = (i, open) => {
    if (set.parts.vaultDoor) set.parts.vaultDoor.setLock(i, open);
  };

  // the bubble a Liquid rides a pipe in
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

  // the aim ring and the ping of a thrown meow
  const aim = new THREE.Group();
  const aimMat = new THREE.MeshBasicMaterial({ color: "#ffd9a6", transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide });
  const aimRing = new THREE.Mesh(new THREE.RingGeometry(0.17, 0.23, 26), aimMat);
  aimRing.rotation.x = -Math.PI / 2;
  const aimDot = new THREE.Mesh(new THREE.CircleGeometry(0.045, 14), aimMat);
  aimDot.rotation.x = -Math.PI / 2;
  aim.add(aimRing, aimDot);
  aim.visible = false;
  scene.add(aim);
  const setAim = (x, y, z, on) => {
    aim.visible = !!on;
    if (on) aim.position.set(x, y + 0.03, z);
  };
  const pingMesh = flatRing(THREE, 0.2, 0.26, "#ffd9a6", 0.9);
  pingMesh.visible = false;
  scene.add(pingMesh);
  const ping = {
    t: 1,
    at(x, y, z) {
      this.t = 0;
      pingMesh.position.set(x, y + 0.03, z);
      pingMesh.visible = true;
    },
  };

  // the hint marker the first time a mechanism is explained
  const marker = flatRing(THREE, 0.34, 0.42, "#ffc46b", 0.7);
  marker.visible = false;
  scene.add(marker);
  const setMarker = (x, z, on) => {
    marker.visible = !!on;
    if (on) marker.position.set(x, 0.02, z);
  };

  level.interactables = [
    { id: "m2Hatch", kind: "hatch", x: points.m2Hatch.x, z: points.m2Hatch.z, radius: 1.2, promptKey: "prompt.m2" },
    { id: "m3Pipe", kind: "pipe", pipeId: "m3pipe", end: "a", x: points.m3PipeA.x, z: points.m3PipeA.z, radius: 1.1, promptKey: "prompt.m3Pipe" },
    { id: "m3Use", kind: "console3d", x: points.m3Use.x, z: points.m3Use.z, radius: 1.2, promptKey: "prompt.m3" },
    { id: "energyC1", kind: "energy", x: points.energyC1.x, z: points.energyC1.z, radius: 1.4, promptKey: "prompt.energy" },
    { id: "energyC2", kind: "energy", x: points.energyC2.x, z: points.energyC2.z, radius: 1.4, promptKey: "prompt.energy" },
    { id: "towelRope", kind: "towel", x: points.towelRope.x, z: points.towelRope.z, radius: 1.2, promptKey: "prompt.towel" },
    { id: "chimeUse", kind: "chime", x: points.chimeUse.x, z: points.chimeUse.z, radius: 1.2, promptKey: "prompt.chime" },
    { id: "coverPush", kind: "cover", x: points.coverPush.x, z: points.coverPush.z, radius: 1.6, promptKey: "prompt.cover" },
    { id: "partition", kind: "partition", x: points.partitionA.x - 0.7, z: points.partitionA.z - 1.0, radius: 1.5, promptKey: "prompt.partition" },
    { id: "controlHatch", kind: "control", x: points.controlHatch.x, z: points.controlHatch.z, radius: 1.3, promptKey: "prompt.controlHatch" },
    { id: "fanPipe", kind: "pipe", pipeId: "fanPipe", end: "a", x: points.pipeOut.x, z: points.pipeOut.z, radius: 1.1, promptKey: "prompt.fanPipe" },
    { id: "fanUse", kind: "fan", x: points.fanUse.x, z: points.fanUse.z, radius: 1.2, promptKey: "prompt.fan" },
    { id: "confL", kind: "conf", x: points.confL.x, z: points.confL.z, radius: 1.2, promptKey: "prompt.conf" },
    { id: "confR", kind: "conf", x: points.confR.x, z: points.confR.z, radius: 1.2, promptKey: "prompt.conf" },
    { id: "console2", kind: "console2", x: points.console2.x, z: points.console2.z, radius: 1.3, promptKey: "prompt.console" },
    { id: "sideLever", kind: "lever", x: points.sideLever.x, z: points.sideLever.z, radius: 1.2, promptKey: "prompt.lever" },
    { id: "pedal", kind: "pedal", x: points.pedal.x, z: points.pedal.z, radius: 1.2, promptKey: "prompt.pedal" },
    { id: "console3", kind: "console3", x: points.console3.x, z: points.console3.z, radius: 1.3, promptKey: "prompt.console" },
    { id: "finalLever", kind: "finalLever", x: points.finalLever.x, z: points.finalLever.z, radius: 1.2, promptKey: "prompt.finalLever" },
    { id: "mainCan", kind: "mainCan", x: points.vaultFront.x, z: points.vaultFront.z, radius: 1.7, promptKey: "prompt.mainCan" },
  ];

  level.nav = graphFor(dogGrid, set.patrols.ashou, P.ashouStart, level.boxProp);
  level.nav2 = graphFor(dogGrid, set.patrols.bibi, P.bibiStart, level.boxProp);
  level.nav3 = graphFor(dogGrid, set.patrols.lulu, P.luluStart, level.boxProp);

  // the last can under the dome, and the towel over the west path
  const mainCan = createCan(THREE, { label: "#c9733a" });
  mainCan.position.set(points.mainCan.x, 0.9, points.mainCan.z);
  scene.add(mainCan);
  const cans = { mainCan };
  const towelRail = set.parts.towelRail;
  const towelHome = towelRail && towelRail.towel ? towelRail.towel.position.y : 1.6;
  const setTowelDown = (k = 1) => {
    if (!towelRail || !towelRail.towel) return;
    towelRail.towel.position.y = towelHome - 1.5 * k;
    towelRail.towel.scale.y = 2.2 - 1.2 * k;
  };

  const update = (t) => {
    set.update(t);
    const dt = lastT == null ? 1 / 60 : Math.min(0.1, Math.max(0, t - lastT));
    lastT = t;
    if (boss.visible) boss.animate(dt, t);
    if (ping.t < 1) {
      ping.t = Math.min(1, ping.t + 0.05);
      pingMesh.scale.setScalar(1 + ping.t * 3.2);
      pingMesh.material.opacity = 0.9 * (1 - ping.t);
      if (ping.t >= 1) pingMesh.visible = false;
    }
    if (marker.visible) marker.material.opacity = 0.45 + Math.sin(t * 3) * 0.2;
  };

  return {
    set,
    colliders,
    occluders,
    points,
    parts: set.parts,
    lights,
    blockers,
    boss,
    setArrow,
    setAim,
    setMarker,
    ping,
    setBubble,
    setGate,
    setVault,
    setLock,
    setPartition,
    setCover,
    setLight,
    cans,
    setTowelDown,
    dogGrid,
    catGrid,
    update,
    refreshNav: () => refreshGrid(dogGrid, colliders),
  };
}