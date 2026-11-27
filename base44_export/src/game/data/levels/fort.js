/* Level: "The Golden Fort" — the finale, 50 x 46 m: the moat ring, the three devices, the gate and the
   boss plaza inside. The set comes from models/fort.js (buildFort) through world/buildFortSet.js; this
   file holds what the game and the flow read: spawn, the entrance box, the checkpoints, the three
   dogs and the steps. Points, anchors, pipes and parts are written in by the builder. */

export const FORT = {
  id: "fort",
  nameKey: "level.fort",
  set: true,
  flow: "fort",
  introKey: "ft.cap.intro",
  chapterKey: "results.chapter.fort",

  inner: { minX: -25, maxX: 25, minZ: -23, maxZ: 23 },
  spawn: { x: 1.4, z: 20.0, yaw: Math.PI },
  startYaw: Math.PI,
  far: 220,
  boxProp: { x: 0, z: 20.6, yaw: 0.35 },
  finishBox: null,
  platform: null,
  ramp: null,

  floors: [],
  ramps: [],

  boxes: [],
  scenery: [],
  props: [],
  holes: [],

  dogs: ["ashou", "bibi", "lulu"],
  dogKeys: ["hud.ashou", "hud.bibi", "hud.lulu"],
  bowlIndex: 0,

  seamAnchors: [],
  crawlPortals: [],
  shadowZones: [],
  lightZones: [],
  interactables: [],

  points: {
    spawn: { x: 1.4, z: 20.0 },
    box: { x: 0, z: 20.6 },
    F0: { x: 1.4, z: 20.0 },
    F1: { x: 0, z: 7.4 },
  },

  checkpointPoints: ["F0", "cpWest", "cpNorth", "cpEast", "F1", "phase1", "phase2", "phase3"],

  checkpoints: [
    { id: "F0", on: "start" },
    { id: "cpWest", on: "west" },
    { id: "cpNorth", on: "north" },
    { id: "cpEast", on: "east" },
    { id: "F1", on: "gate" },
    { id: "phase1", on: "boss1" },
    { id: "phase2", on: "boss2" },
    { id: "phase3", on: "boss3" },
  ],

  // steps 1-3 count the devices (any order); their captions come from the device itself (fort.js deviceDone)
  steps: [
    { id: 0, objectiveKey: "ft.step0.objective", hintKey: "ft.step0.hint" },
    { id: 1, objectiveKey: "ft.step1.objective", hintKey: "ft.step1.hint" },
    { id: 2, objectiveKey: "ft.step2.objective", hintKey: "ft.step2.hint" },
    { id: 3, objectiveKey: "ft.step3.objective", hintKey: "ft.step3.hint" },
    { id: 4, objectiveKey: "ft.step4.objective", hintKey: "ft.step4.hint", captionKey: "ft.cap.p1" },
    { id: 5, objectiveKey: "ft.step5.objective", hintKey: "ft.step5.hint", captionKey: "ft.cap.p2" },
    { id: 6, objectiveKey: "ft.step6.objective", hintKey: "ft.step6.hint", captionKey: "ft.cap.p3" },
    { id: 7, objectiveKey: "ft.step7.objective", hintKey: "ft.step7.hint", captionKey: "ft.cap.vault" },
    { id: 8, objectiveKey: "ft.step8.objective", hintKey: "ft.step8.hint", captionKey: "ft.cap.choice" },
  ],
};