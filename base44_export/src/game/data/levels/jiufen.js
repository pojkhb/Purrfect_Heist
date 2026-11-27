/* Level: "Jiufen: First Bite" — the tutorial, 32 x 24 m over three heights.
   The set comes from models/jiufen.js (buildJiufen) through world/buildJiufenSet.js; this file holds
   what the game and the flow read: spawn, the two boxes, the eight checkpoints, the steps and the
   one dog. The floors, ramps, points, zones, anchors, pipes and interactables are written in by the
   builder from the model's own data. */

export const JIUFEN = {
  id: "jiufen",
  nameKey: "level.jiufen",
  set: true,
  flow: "jiufen",
  introKey: "jf.cap.intro",
  chapterKey: "results.chapter.jiufen",

  inner: { minX: -16, maxX: 16, minZ: -12, maxZ: 12 },
  spawn: { x: -12.2, z: 9.4, yaw: Math.PI },
  startYaw: Math.PI,
  far: 200,
  // the entrance box and the sea-view box the chapter ends at
  boxProp: { x: -13.2, z: 10.2, yaw: 0.35 },
  finishBox: { x: 12.0, z: 1.7, yaw: -0.35 },
  platform: null,
  ramp: null,

  // filled in by the builder before anything asks for a floor height
  floors: [],
  ramps: [],

  boxes: [],
  scenery: [],
  props: [],
  holes: [],

  // Ashou works the taro stall in zone 7 only
  dogs: ["ashou"],
  dogKeys: ["hud.ashou"],
  bowlIndex: 1,

  seamAnchors: [],
  // the tiny hole in the teahouse's east wall: the cat's grid needs this link to path through it
  crawlPortals: [{ a: { x: -0.62, z: 7.5 }, b: { x: 0.62, z: 7.5 } }],
  shadowZones: [],
  lightZones: [],
  interactables: [],

  points: {
    spawn: { x: -12.2, z: 9.4 },
    box: { x: -13.2, z: 10.2 },
    finishBox: { x: 12.0, z: 1.7 },
    CP1: { x: -12.2, z: 9.4 },
    CP2: { x: -6.3, z: 7.8 },
    CP3: { x: 1.4, z: 8.4 },
    CP4: { x: -13.0, z: 2.2 },
    CP5: { x: 6.0, z: 2.2 },
    CP6: { x: -12.6, z: -5.6 },
    CP7: { x: -5.0, z: -10.2 },
    CP8: { x: 9.4, z: 1.0 },
  },

  checkpoints: [
    { id: "CP1", on: "start" },
    { id: "CP2", on: "hole" },
    { id: "CP3", on: "cart" },
    { id: "CP4", on: "pipe" },
    { id: "CP5", on: "recover" },
    { id: "CP6", on: "shadow" },
    { id: "CP7", on: "seam" },
    { id: "CP8", on: "home" },
  ],

  steps: [
    { id: 0, objectiveKey: "jf.step0.objective", hintKey: "jf.step0.hint", captionKey: "jf.cap.move" },
    { id: 1, objectiveKey: "jf.step1.objective", hintKey: "jf.step1.hint", captionKey: "jf.cap.tiny" },
    { id: 2, objectiveKey: "jf.step2.objective", hintKey: "jf.step2.hint", captionKey: "jf.cap.hole" },
    { id: 3, objectiveKey: "jf.step3.objective", hintKey: "jf.step3.hint", captionKey: "jf.cap.giant" },
    { id: 4, objectiveKey: "jf.step4.objective", hintKey: "jf.step4.hint", captionKey: "jf.cap.liquid" },
    { id: 5, objectiveKey: "jf.step5.objective", hintKey: "jf.step5.hint", captionKey: "jf.cap.recover" },
    { id: 6, objectiveKey: "jf.step6.objective", hintKey: "jf.step6.hint", captionKey: "jf.cap.shadow" },
    { id: 7, objectiveKey: "jf.step7.objective", hintKey: "jf.step7.hint", captionKey: "jf.cap.seam" },
    { id: 8, objectiveKey: "jf.step8.objective", hintKey: "jf.step8.hint", captionKey: "jf.cap.stall" },
    { id: 9, objectiveKey: "jf.step9.objective", hintKey: "jf.step9.hint", captionKey: "jf.cap.home" },
  ],
};