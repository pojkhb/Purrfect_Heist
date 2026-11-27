## 01c — Room, Miru, camera, movement

附圖：`model-miru.png`、`scene-prologue.png`

````
Build only the first playable piece: the Prologue living room with Miru walking around. No dogs, no HUD, no menus yet.

TECH: plain three.js, not @react-three/fiber (don't install it). One React component owns a single <canvas>; in useEffect it creates the WebGLRenderer, the scene, the camera and the requestAnimationFrame game loop, handles resizing, and disposes everything on unmount. React draws only menus and the HUD on top of the canvas. Game state lives in plain JS objects, not React state, so the loop never re-renders React every frame.

LOOK:
- Renderer and lights: call setupRenderer(THREE, renderer), set scene.environment = makeStudioEnvironment(THREE, renderer), and call addCuteLights(THREE, scene) (all from src/game/models/kit.js). Point the sun's shadow camera at the room. Nothing may be washed out to white.
- Miru: const miru = createMiru(THREE) from src/game/models/miru.js. Every frame: miru.root.position.set(x, 0, y); miru.root.rotation.y = -heading; miru.update({ form: 'normal', moving, sneak: false, alert: false, suspicious: false, carrying: false }, time, dt). Don't build any other cat model.
- Room: a cozy living room at 3 a.m.:
  - Materials: smooth matte (MeshStandardMaterial, roughness 0.6–0.85), soft pastel colors, rounded furniture built with kit(THREE).rbox(...). No fur, no noisy textures.
  - Colors: warm cream walls (#e9cfa0) with terracotta trim (#d98a5c), and a honey wood floor in a soft two-tone checker (#d9b88a / #e6c99c).
  - Light: an indigo night sky through the window, a soft blue moonlight shaft from the window, and a warm hanging lamp (one point light).
  - Furniture follows the map below: the 'S' row is a sofa, 'H' is a tall cabinet, 'c' tiles are low furniture with a dark arched crawl gap underneath, 'C' is a sideboard, 'T' is a coffee table (Mini Cat crawls under it later) and 'L' is a low stool.
  - Add a rug, photo frames and a wall clock. Decorations never block walkable tiles.

MAP (use exactly; every tile is 1 m):
LEVEL MAP CARD: prologue  (14 x 10 tiles, 1 tile = 1 m. x = column (east), y = row (south). Tile (c,r) covers x c..c+1, y r..r+1. Positions below are in meters, so (2.5,5.5) is the center of tile column 2, row 5.)

     01234567890123
  0  ##############
  1  #....H.....###
  2  #....H.....###
  3  #SSSSS.....###
  4  #....L..TT.###
  5  #ccccC.....#.#
  6  #....C.....#.#
  7  #....C.......#
  8  #....C.....#.#
  9  ##############

Tile legend:
  '#' = solid (blocks movement), height 3.2 m - looks like: wall
  '.' = floor
  'H' = solid (blocks movement), height 2.2 m - looks like: counter/block
  'S' = solid (blocks movement), height 0.95 m - looks like: sofa
  'L' = solid (blocks movement), height 0.55 m - looks like: counter/block
  'T' = gap: ONLY Mini Cat can pass under it, height 0.62 m, crawl gap under it 0.5 m - looks like: table (Mini crawls under)
  'c' = gap: ONLY Mini Cat can pass under it, height 1 m, crawl gap under it 0.34 m - looks like: low furniture with a crawl gap underneath
  'C' = solid (blocks movement), height 1 m - looks like: counter/block

Start: (1.5,7.5) hidden inside box "home", camera facing east

Objects:
  - Cardboard box "home" at (1.5,7.5) - safe hiding spot
  - Cardboard box "window" at (1.5,1.5) - FINISH box (bring the can here) - safe hiding spot
  - Switch "oldcan" (oldcan) at (3.4,7.5), hold 0.8s sets flag "ate" - Liquid can use it
  - Cat Seam stitch "P1a" at (4.4,4.5) pairs with "P1b"
  - Cat Seam stitch "P1b" at (6.4,5.5) pairs with "P1a"
  - Cat Seam stitch "P2a" at (8.5,3.6) pairs with "P2b"
  - Cat Seam stitch "P2b" at (3.5,1.5) pairs with "P2a"
  - MAIN CAN pedestal at (9.5,1.45), player stands at (9.5,1.45), hold 0.5s
  - Kickable toy ball at (7.5,6.5) (makes a noise where it stops)
  - hidden collectible at (7.5,1.35)

Dogs:
  - Sentry Shiba "shiba" starts at (12.5,5.5) (hidden until released by the level rule)
      patrol: (10,6.5) -> (9.5,2.8)* -> (7,2.8)* -> (9.5,2.8) -> (10,5)*
      patrol after theft/lockdown: (6.6,1.6)* -> (6.6,6.5)* -> (9.5,6.5)
  (* = stop at that point and look around for a moment; after the last point the dog walks to the first point again (closed loop))

Level settings: maxAlert=1; free=true; tutorial=true

CAMERA AND CONTROLS (this was wrong in a previous attempt, so follow it exactly and test it):
- Third-person camera 2.3 m behind and 0.95 m above Miru, looking at a point 0.5 m above Miru. It follows smoothly. Walls push the camera closer instead of letting it go through. If the camera ends up closer than 0.45 m to the cat, hide the cat model.
- yaw = the camera's heading on the floor. forward = (cos yaw, sin yaw) in grid coordinates (x east, y south). right = (-sin yaw, cos yaw).
- Input: W = +forward, S = -forward, D = +right, A = -right. Movement direction = forward*my + right*mx, normalized. Speed 3.7 m/s with quick acceleration.
- The cat turns to face its movement direction.
- Mouse: click the game to lock the pointer. Moving the mouse right increases yaw (view turns right); moving it up looks up a little (pitch clamped -0.45..0.55). Left and right arrow keys also turn.
- Collision: the cat is a circle of radius 0.30 against tiles; it slides along walls. 'c' and 'T' tiles block Normal Cat.
- Start: Miru stands at the start position facing east, with the camera facing east. (The box comes in step 04.)

Check (test each in the preview and report PASS/FAIL):
1. Hold W: Miru moves away from the camera, into the screen. Hold D: Miru moves to the right side of the screen. Hold A: left. Hold S: toward the camera.
2. Move the mouse right: the view turns right.
3. Miru can't walk through walls, the sofa or the crawl-gap furniture.
4. Screenshot from behind and from the side: Miru looks like model-miru.png (orange and cream, a big head, big glossy eyes, an outline, no fur).
5. No console errors.
````
