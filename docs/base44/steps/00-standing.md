## 00 — Standing instructions（貼到 AI controls，或當第一則訊息）

````
Project rules for every change:
- This is a 3D browser game built with React (menus and HUD only) + plain three.js (npm package "three"). Don't use @react-three/fiber: one React component owns a single <canvas> and runs the renderer, scene, camera and game loop itself.
- All player-facing text is in English.
- The game is free to play: it must run without signing in, without payment and without any login wall, on desktop and mobile browsers.
- Game logic runs on a 2D tile grid (1 tile = 1 meter; grid x = east, grid y = south). In 3D: world x = grid x, world z = grid y, world y = up. Never change this convention.
- Once a step is accepted, do not change its controls, camera, art style or rules unless I ask. When adding something new, do not remove or rewrite existing features.
- Characters and props (Miru, the dogs, the boss, cans, boxes and seam stitches) come ONLY from my model files: src/game/models/kit.js, miru.js and dogs.js. Never replace them with your own models, and never edit those files unless I ask.
- Materials: smooth glossy soft-vinyl characters and smooth matte scenery. No fur, no fuzzy or hairy shaders, no noisy or grainy textures.
- Match the attached reference images for how scenes look.
- After each change, play it yourself in the preview and report every "Check" item as PASS or FAIL. Don't report something as working unless you tested it.
````
