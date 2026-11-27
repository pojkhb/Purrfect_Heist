/* Ashou's waypoint graph: hand-placed floor points for a 0.22 m dog.
   Edges are not listed — nav.js connects any two nodes whose straight line is clear. */
export const NAV = {
  nodes: [
    { x: 4.45, z: -1.2 }, // 0  side room, behind the inner wall (start)
    { x: 4.45, z: 2.6 }, // 1  side room, by the doorway
    { x: 2.3, z: 2.4 }, // 2  main room, east of the bench
    { x: -1.4, z: 2.4 }, // 3  south of the cardboard box
    { x: -4.2, z: 0.6 }, // 4  west wall
    { x: -2.1, z: -2.3 }, // 5  gap between platform and counter
    { x: 1.5, z: -2.6 }, // 6  east of the counter
    { x: 4.0, z: 2.9 }, // 7  doorway
    { x: 4.4, z: -3.2 }, // 8  side room, north corner
    { x: 2.3, z: 0.6 }, // 9  west of the wall tunnel
    { x: 2.15, z: -1.2 }, // 10 middle east
    { x: -0.6, z: 0.2 }, // 11 middle
    { x: -2.0, z: 1.6 }, // 12 middle west
    { x: 1.9, z: 0.4 }, // 13 east of the box
    { x: 2.6, z: -3.5 }, // 14 north east
    { x: -2.1, z: -3.5 }, // 15 north gap
    { x: 0.0, z: 0.6 }, // 16 centre
    { x: -3.4, z: 2.6 }, // 17 south west
    { x: 0.9, z: 0.75 }, // 18 the box approach spot
    { x: -3.6, z: -1.55 }, // 19 foot of the ramp
    { x: -3.6, z: -2.35 }, // 20 top of the ramp
    { x: -3.6, z: -3.35 }, // 21 on the platform
    { x: -4.15, z: -3.55 }, // 22 platform corner
  ],
  start: { x: 4.45, z: -1.2, yaw: 0 },
  patrol: [1, 2, 3, 4, 5, 6],
  boxSpot: 18,
};