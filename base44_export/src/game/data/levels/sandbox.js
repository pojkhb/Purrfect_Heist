/* Debug-only level: the stage 1-3 test room (10 x 8 m arcade front), kept exactly as it was.
   Reachable from the debug panel button, never from the title screen. */
import { NAV } from "@/game/data/nav.js";

const WALL_H = 2.6;

const PLATFORM = { minX: -4.6, maxX: -2.6, minZ: -4.0, maxZ: -2.6, height: 0.4 };
// the ramp runs 2 cm proud of the platform top, so a body with a radius can clear the platform's side
const RAMP = { minX: -4.2, maxX: -3.0, minZ: -2.6, maxZ: -1.2, height: 0.42 };

export const SANDBOX = {
  id: "sandbox",
  nameKey: "level.sandbox",
  inner: { minX: -5, maxX: 5, minZ: -4, maxZ: 4 },
  wallHeight: WALL_H,
  spawn: { x: 0, z: 0.9, yaw: Math.PI },
  startYaw: Math.PI,
  boxProp: { x: 0.9, z: 1.5, yaw: 0.35 },
  platform: PLATFORM,
  ramp: RAMP,

  colors: {
    floor: "#c9a97e",
    wall: "#e6d5b8",
    platform: "#b5844f",
    counter: "#8a5a34",
    bench: "#a9784c",
    tunnel: "#a3947e",
    box: "#c99a63",
    crate: "#8b6a45",
    rack: "#9c6b40",
    paw: "#7a5a3e",
  },

  boxes: [
    // outer walls
    { id: "wall-n", kind: "wall", minX: -5.3, maxX: 5.3, minZ: -4.3, maxZ: -4.0, y0: 0, y1: WALL_H },
    { id: "wall-s", kind: "wall", minX: -5.3, maxX: 5.3, minZ: 4.0, maxZ: 4.3, y0: 0, y1: WALL_H },
    { id: "wall-w", kind: "wall", minX: -5.3, maxX: -5.0, minZ: -4.0, maxZ: 4.0, y0: 0, y1: WALL_H },
    { id: "wall-e", kind: "wall", minX: 5.0, maxX: 5.3, minZ: -4.0, maxZ: 4.0, y0: 0, y1: WALL_H },

    // ramp platform (walk up the ramp, no jumping)
    { id: "platform", kind: "platform", minX: PLATFORM.minX, maxX: PLATFORM.maxX, minZ: PLATFORM.minZ, maxZ: PLATFORM.maxZ, y0: 0, y1: PLATFORM.height },

    // long bench along the front wall
    { id: "bench", kind: "bench", minX: -2.0, maxX: 2.0, minZ: 3.3, maxZ: 3.9, y0: 0, y1: 0.45 },

    // counter with a 0.22 m high gap underneath, 0.6 m deep — only tiny fits
    { id: "counter", kind: "counter", minX: -1.6, maxX: 1.0, minZ: -3.7, maxZ: -3.1, y0: 0.22, y1: 0.85 },

    // inner wall with a 1.5 m long, 0.22 m high, 0.3 m wide tunnel into the side room
    { id: "inner-a", kind: "wall", minX: 3.2, maxX: 3.5, minZ: -4.0, maxZ: -0.3, y0: 0, y1: 2.4 },
    { id: "inner-b", kind: "wall", minX: 3.2, maxX: 3.5, minZ: 0.0, maxZ: 0.6, y0: 0, y1: 2.4 },
    { id: "inner-top", kind: "wall", minX: 3.2, maxX: 3.5, minZ: -0.3, maxZ: 0.0, y0: 0.35, y1: 2.4 },
    { id: "tunnel-roof", kind: "tunnel", minX: 2.55, maxX: 4.05, minZ: -0.42, maxZ: 0.12, y0: 0.22, y1: 0.35 },
    { id: "tunnel-side-a", kind: "tunnel", minX: 2.55, maxX: 4.05, minZ: -0.42, maxZ: -0.3, y0: 0, y1: 0.35 },
    { id: "tunnel-side-b", kind: "tunnel", minX: 2.55, maxX: 4.05, minZ: 0.0, maxZ: 0.12, y0: 0, y1: 0.35 },

    // cardboard box prop next to the spawn
    { id: "box-prop", kind: "box", minX: 0.48, maxX: 1.32, minZ: 1.08, maxZ: 1.92, y0: 0, y1: 0.5 },

    // heavy crate standing on anchor H's landing point (dynamic: it is a prop, not level geometry,
    // so the load-time anchor check ignores it and the runtime exit check refuses H)
    { id: "crate-h", kind: "crate", minX: -4.55, maxX: -4.05, minZ: 2.05, maxZ: 2.55, y0: 0, y1: 0.6, dynamic: true },
  ],

  /* Cat Seam anchors. position = the tear (y comes from the floor under it),
     forward = the way Miro faces when he arrives, landing = [x, z] where he appears. */
  seamAnchors: [
    { id: "A", position: { x: -3.2, z: 2.85 }, forward: { x: 0, z: -1 }, pairOptions: ["B", "G"], allowedForms: ["normal", "tiny"], landing: [-3.2, 2.5] },
    { id: "B", position: { x: 1.55, z: -3.35 }, forward: { x: 0, z: 1 }, pairOptions: ["A"], allowedForms: ["normal", "tiny"], landing: [1.35, -3.4] },
    { id: "C", position: { x: -3.55, z: -3.35 }, forward: { x: 0, z: 1 }, pairOptions: ["D"], allowedForms: ["normal", "tiny"], landing: [-3.6, -3.15] },
    { id: "D", position: { x: 0.12, z: 1.5 }, forward: { x: -1, z: 0 }, pairOptions: ["C"], allowedForms: ["normal", "tiny"], landing: [-0.4, 1.5] },
    { id: "E", position: { x: 2.2, z: -1.6 }, forward: { x: -1, z: 0 }, pairOptions: ["F", "H"], allowedForms: ["normal", "tiny"], landing: [2.2, -1.35] },
    { id: "F", position: { x: 4.7, z: -1.6 }, forward: { x: -1, z: 0 }, pairOptions: ["E"], allowedForms: ["normal", "tiny"], landing: [4.4, -1.4] },
    { id: "G", position: { x: 4.5, z: -3.45 }, forward: { x: 0, z: 1 }, pairOptions: ["A"], allowedForms: ["normal", "tiny"], landing: [4.5, -3.5] },
    { id: "H", position: { x: -4.5, z: 1.5 }, forward: { x: 1, z: 0 }, pairOptions: ["E"], allowedForms: ["normal", "tiny"], landing: [-4.3, 2.3] },
  ],

  /* Each hole: the inner rectangle the cat must be inside, the clearance height,
     and two safe points just outside its ends where a normal cat fits. */
  holes: [
    {
      id: "counter",
      height: 0.22,
      inner: { minX: -1.55, maxX: 0.95, minZ: -3.7, maxZ: -3.1 },
      safePoints: [
        { x: -1.95, z: -3.4 },
        { x: 1.35, z: -3.4 },
      ],
    },
    {
      id: "tunnel",
      height: 0.22,
      inner: { minX: 2.55, maxX: 4.05, minZ: -0.3, maxZ: 0.0 },
      safePoints: [
        { x: 2.25, z: -0.15 },
        { x: 4.35, z: -0.15 },
      ],
    },
  ],

  // paw-print trails on the floor leading to both holes
  pawPaths: [
    [
      { x: 0.1, z: 0.4 },
      { x: 0.35, z: -0.2 },
      { x: 0.6, z: -0.8 },
      { x: 0.85, z: -1.4 },
      { x: 1.1, z: -2.0 },
      { x: 1.25, z: -2.6 },
      { x: 1.35, z: -3.0 },
    ],
    [
      { x: 1.6, z: -3.0 },
      { x: 1.85, z: -2.4 },
      { x: 2.0, z: -1.8 },
      { x: 2.1, z: -1.2 },
      { x: 2.15, z: -0.7 },
      { x: 2.2, z: -0.3 },
    ],
  ],

  lamps: [
    { x: 0.4, z: -2.4, y: 2.2 },
    { x: 4.2, z: -2.0, y: 2.2 },
  ],

  props: [],
  interactables: [],
  spots: {},
  steps: null,
  checkpoints: [],

  nav: {
    nodes: NAV.nodes,
    start: NAV.start,
    patrol: NAV.patrol,
    boxSpot: NAV.boxSpot,
    guard: null,
  },
};