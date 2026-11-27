/* Level: "Baihe: Lotus Dream" — the second chapter, 48 x 36 m, one raised street.
   The set is built by models/baihe.js (buildBaihe) through world/buildBaiheSet.js; this file holds what
   the game and the flow read: spawn, the two boxes, the three dogs, the checkpoints and the steps.
   Points, zones, anchors, pipes and interactables are written in by the builder from the set's data. */

export const BAIHE = {
  id: "baihe",
  nameKey: "level.baihe",
  set: true,
  flow: "baihe",
  introKey: "bh.cap.intro",
  chapterKey: "results.chapter.baihe",

  inner: { minX: -24, maxX: 24, minZ: -18, maxZ: 18 },
  spawn: { x: -18.8, z: 14.4, yaw: Math.PI },
  startYaw: Math.PI,
  far: 200,
  // the start yard's box and the creek box: either one opens a can
  boxProp: { x: -20.0, z: 15.2, yaw: 0.35 },
  finishBox: { x: 19.5, z: 14.4, yaw: -0.35 },
  platform: null,
  ramp: null,

  // filled in by the builder before anything asks for a floor height
  floors: [],
  ramps: [],

  boxes: [],
  scenery: [],
  props: [],
  holes: [],

  // ashou watches the lane, bibi follows the paw prints, paopao mops the seams
  dogs: ["ashou", "bibi", "paopao"],
  dogKeys: ["hud.ashou", "hud.bibi", "hud.paopao"],
  bowlIndex: 2,

  seamAnchors: [],
  // the Tiny hole in the barn's east wall: the cat's grid needs this link to path through it
  crawlPortals: [],
  shadowZones: [],
  lightZones: [],
  interactables: [],

  points: {
    spawn: { x: -18.8, z: 14.4 },
    boxB1: { x: -20.0, z: 15.2 },
    boxB2: { x: 19.5, z: 14.4 },
    cpStart: { x: -18.8, z: 14.4 },
  },

  // every one of these is saved the first time Miro stands on it
  checkpointPoints: ["cpStart", "cpVillage", "cpField", "cpTunnel", "cpStreet", "cpDeck", "cpB2"],

  checkpoints: [
    { id: "cpStart", on: "start" },
    { id: "cpVillage", on: "village" },
    { id: "cpField", on: "field" },
    { id: "cpTunnel", on: "tunnel" },
    { id: "cpStreet", on: "street" },
    { id: "cpDeck", on: "deck" },
    { id: "cpB2", on: "box" },
  ],

  steps: [
    { id: 0, objectiveKey: "bh.step0.objective", hintKey: "bh.step0.hint", captionKey: "bh.cap.intro2" },
    { id: 1, objectiveKey: "bh.step1.objective", hintKey: "bh.step1.hint", captionKey: "bh.cap.c1" },
    { id: 2, objectiveKey: "bh.step2.objective", hintKey: "bh.step2.hint", captionKey: "bh.cap.c2" },
    { id: 3, objectiveKey: "bh.step3.objective", hintKey: "bh.step3.hint", captionKey: "bh.cap.c3" },
    { id: 4, objectiveKey: "bh.step4.objective", hintKey: "bh.step4.hint", captionKey: "bh.cap.shadow" },
  ],
};