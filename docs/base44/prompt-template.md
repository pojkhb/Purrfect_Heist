# Base44 Prompt 套組 v4（英文，一步一步送）

> **一次只送一個檔案。** 每一步都是 `docs/base44/steps/` 裡的一個檔案，照編號送：先看檔案最上面的中文說明（要附哪些圖），再把 ```` 框裡的英文整段複製貼進 Base44。
> 這份總表和 steps 資料夾都是 `node tools/base44-maps.js` 從 `docs/base44/prompt-template.md` 自動產生的，要改請改範本。
>
> **v4 跟 v3 差在哪：**
> - 角色和道具的 3D 模型由我們寫好程式碼（`docs/base44/models/`），讓 Base44 直接放進專案，不再讓它自己捏。
> - 材質是光滑的軟膠公仔質感加深色描邊，不用毛茸茸的效果。
> - 程式碼分成三個檔，各自在要用到的那一步送：01a、01b、06a。
>
> **使用方法**
> 1. 開一個新的 Base44 專案。
> 2. 送 `00-standing.md`。可以的話貼進 AI controls（常駐指示）；找不到就當第一則訊息。
> 3. 照編號一次送一個檔案。它做完、自己玩過、Check 都 PASS，才送下一個。沒過就用 `99-fix-template.md`。
> 4. 參考圖在 `docs/base44/ref/`，每步檔案最上面寫了要附哪幾張。
> 5. 配樂：Base44 官方列的音檔格式是 MP3/WAV。之前 mp4 傳成功過，如果被拒絕，要先轉成 mp3。

---

<!--STEP 00-standing-->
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

---

<!--STEP 00b-plan-->
## 00b — Plan（用 Plan mode 或 Discuss mode 送，先不要做）

````
I want to build a cute 3D stealth-puzzle browser game called "Purrfect Heist: Seams of the Universe". Please don't build anything yet. Read this, ask me any questions, and propose a build plan that follows my steps.

Who and why: for casual players who like cozy, funny stealth games. Short levels, forgiving checkpoints, lots of hints.

The game: Miru, a cream-and-orange stray kitten, dreams that the universe is made of cans guarded by the dogs of the "Bureau of Woof Order". In every level Miru leaves a cardboard box, sneaks past dogs, steals the level's main can, escapes and returns to a finish box to open it. Each can unlocks a new cat form (Mini, Giant, Liquid, Shadow) or ability (Meow Throw). Miru never fights; it hides, distracts and uses its forms and "Cat Seams" (fabric tears that link two points).

Look: a toy-like pet cartoon: bobble-head animals, huge shiny eyes, candy-pastel colors, smooth glossy soft-vinyl characters with a dark outline (no fur). I will give you ready-made model code for the characters and props in the next steps.

Important:
- This message is planning only. Don't create any files, not even placeholder models or notes.
- Don't ask me to upload code files. This chat can't take .js files, so I will paste each model file as plain text in its own message.
- This game is for the Base44 x Nitro Web Game Contest, so it must be free to play with no sign-in.

I will send these build steps one at a time:
1a/1b my model files (kit.js, miru.js): copy them exactly
1c room + cat + camera + movement
2 HUD and messages
3 cat forms
4 interactions, boxes, the can and finishing a level
5 Cat Seams
6a my dog model file (dogs.js), 6b dog behavior
7 the full Prologue, menus and saving
8 music and sound
9 Training level
10 Level 1, then a temporary shortcut straight to the final level (Levels 2–4 come later)
14 Canned Moon outer area
15 the boss, phase 1 (phases 2–3 come later)
18 escape and endings, then a temporary shortcut from boss phase 1 to the ending
19 mobile and polish

Each step comes with exact numbers and a map. Reply with a short plan (at most 15 lines) and confirm the tech choices (React + three.js, a 2D tile grid for logic, 3D only for drawing). Ask questions only if something is really unclear.
````

---

<!--STEP 01a-model-kit-->
## 01a — 模型檔 1/3：kit.js（直接照抄）

不用附圖。

````
Create the file src/game/models/kit.js with EXACTLY the code below. Do not change, shorten, reformat or "improve" it. It contains the shared helpers, the renderer and lighting setup, and the props (can, cardboard box, fishbone, Cat Seam stitch). Make sure the npm package "three" is installed. Don't build anything else yet. Reply only with "kit.js created", plus any import or syntax error you see.

```js
@@CODE:kit@@
```
````

---

<!--STEP 01b-model-miru-->
## 01b — 模型檔 2/3：miru.js（直接照抄）

附圖：`model-miru.png`、`model-forms.png`（讓它知道成品長怎樣）

````
Create the file src/game/models/miru.js with EXACTLY the code below. Do not change it. It builds Miru the cat with all five forms and her animation; the attached images show how it should look. It imports from ./kit.js. Don't build anything else yet. Reply only with "miru.js created", plus any error.

```js
@@CODE:miru@@
```
````

---

<!--STEP 01c-room-->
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
@@MAP:prologue@@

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

---

<!--STEP 02-hud-->
## 02 — HUD and messages

附圖：`hud-layout.png`

````
Add the on-screen interface (HUD), laid out like the attached hud-layout.png. Only add the HUD; don't change the room, the cat, the camera or the controls.

Style: rounded "sticker" cards (radius 14 px, a 3 px darker bottom shadow), font "Fredoka" from Google Fonts, colors: night #231a2e, panel #33263f, cream #fbeed6, ink #2b1b2e, tuna blue #7fd0e6, yolk #f6c453, alarm red #ef5d50, mint #8fc3b4.

Layout (a 10 px margin from the edges):
- Top-left cream chip: the current form icon (22 px), the form name ("Normal Cat"), a Wonder bar (74x10 px, tuna blue, turns red under 20) and the Wonder number.
- Top-center dark panel chip (fills the free width): the current goal text at 15 px, for example "Eat the last bite of the sardine can next to the box". A small yellow triangle arrow floats in the 3D view over the goal position (or at the screen edge if it's off-screen).
- Top-right: a status chip with a shape and text: mint circle "Unnoticed", yellow diamond "A dog is suspicious", red triangle "Being chased!". Beside it an alert chip that is HIDDEN when the alert level is 0. Then a pause button "II".
- Hint toast: ONE at a time, centered just below the top row, dark panel with a cream 2 px border, max width 640 px, 14 px text, max 2 lines, auto-hides after its duration (default 3.2 s). A new hint replaces the old one. A tutorial hint marked "once" only ever shows once per session.
- Interaction prompt: one small yolk-colored pill, bottom-center, 128 px above the bottom, 14 px text, like "Click / E  Hide in the box". Grey with the reason when the action isn't possible right now, for example "Too big to fit. Change back first." It has a thin red progress bar along the bottom for hold actions. It's hidden when there's nothing to do.
- Bottom-left key guide (desktop only, 12 px, semi-transparent panel), H toggles it: "WASD move · mouse look (click the game first)", "Left click / E interact", "Space meow", "Shift tiptoe", "Esc pause · H hide this".
- The middle of the screen stays clear; nothing permanent covers the cat.

Pause (Esc or the II button): a centered card with Resume and Back to Title buttons, music and SFX volume sliders, a camera sensitivity slider, and checkboxes: Mute, Sound captions, Reduce shake, Reduce flashes, Goal hints, Reduced effects. Save settings.

Check:
1. Only one toast is ever visible at a time.
2. The alert chip is hidden.
3. Esc pauses and resumes, and the mouse pointer unlocks while paused.
4. The center of the screen is clear.
5. Controls still work exactly as in Step 1.
````

---

<!--STEP 03-forms-->
## 03 — Cat forms

附圖：`form-icons.png`、`model-forms.png`

````
Add Miru's five forms and the Wonder meter. Don't change the controls, the camera, the room or the HUD layout.

Forms (keys 1–5 select directly; Q cycles through unlocked forms; only unlocked forms are usable):
| form | radius | speed m/s | footstep noise radius | Wonder drain/s | visible to dogs | scale | camera distance / height |
| Normal | 0.30 | 3.7 | 2.2 | regains 10/s | 1.0x | 1 | 2.3 / 0.95 |
| Mini | 0.13 | 2.7 | 0 | 3 | 0.6x | 0.32 | 1.05 / 0.30 |
| Giant | 0.62 | 2.4 | 5 | 15 | 1.4x | 2.7 | 4.4 / 2.4 |
| Liquid | 0.28 | 3.0 | 0 | 6 | 0.75x | – | 2.1 / 0.85 |
| Shadow | 0.26 | 4.0 | 0 | 8 | invisible | – | 2.3 / 1.0 |

Rules:
- Wonder max 100. You can't transform into a non-Normal form below 8 Wonder; at 0 the cat changes back to Normal with the hint "Out of Wonder. Back to Normal Cat."
- If the new form doesn't fit where you stand, find the nearest spot within 0.8 m that fits; if there is none, refuse with "Too cramped to become Giant Cat here."
- Mini passes 'c' and 'T' gap tiles. Giant is loud: each step makes noise and shakes the camera slightly.
- The look of every form is already in miru.js: pass state.form to miru.update(...). Also pass state.morph = the seconds left of a 0.35 s timer that starts on every transform (it makes the squash-and-stretch pop).
- Shadow can only be entered and used on shadow tiles (none in the Prologue). Light forces it back to Normal.
- Transform effect: on top of the pop, add a puff of particles and a small pop-up of the form icon plus its name in the upper middle of the screen (72 px icon, fades out within 0.9 s; it doesn't count as a toast).

Form buttons (bottom-right, desktop and mobile): one 58x62 px sticker button per unlocked form, using the icons in the attached form-icons.png (Normal: orange cat face; Mini: small face with sparkles; Giant: big face with red corner arrows; Liquid: a cat melted into a puddle with drips and a curled tail; Shadow: a dark-purple cat silhouette with golden eyes). The hotkey number goes in the top-left corner and the short name under the icon. The current form's button is tuna blue, raised 4 px and bobbing gently (the Liquid one squishes). Forms you can't switch to right now are dimmed with a grey filter.

For testing only: make all forms unlocked when the URL has ?cheat=1.

Check:
1. Keys 1–5 and Q switch forms (with ?cheat=1) and the HUD chip updates.
2. Wonder drains and regenerates as specified.
3. Mini fits through the 'c' tiles; Normal doesn't.
4. Giant can't transform inside the crawl gap.
5. The buttons look like form-icons.png.
````

---

<!--STEP 04-interactions-->
## 04 — Interactions, boxes, the can, finishing a level

````
Add interactions and the basic level loop. Don't change controls, camera, forms or HUD layout.

Interact = left mouse button (while the pointer is locked), E, or the prompt. Exactly one "best" action is offered: the nearest valid one, with this priority: finish box while carrying the can > take the can > switch > seam > box/plant > item > put the can down.

- Cardboard boxes: use createBox(THREE, { safe, finish }) from kit.js (its root goes at the box position). Main can: createCan(THREE, color) on a small pedestal. Carried can: pass carrying: true to miru.update.
  - "Hide in the box" puts Miru inside: Miru becomes invisible to dogs and the camera moves into the box, showing a horizontal peek slit (brown cardboard covers the top and bottom ~21% of the screen). Holding W lifts the lid to see more (and makes Miru easier to spot).
  - Interact again: "Leave the box". Miru appears on the nearest free floor 0.75 m in front of the box.
  - Giant, Liquid and Shadow can't hide; the prompt explains why.
- Levels may start with Miru inside a box (the Prologue does: box "home").
- Switches: hold Interact for the switch's hold time (progress bar in the prompt). For example, the Prologue's sardine can "oldcan": "Eat the last bite of the sardine can" sets flag "ate", which permanently unlocks Mini Cat (saved) with the hint "Unlocked: Mini Cat! Press 2 (or Q) to shrink and crawl under the cabinet."
- Main can pedestal: the can model on a rounded stand with a soft glow. Hold Interact for "Take the Practice Map Can". Miru now carries it on her back.
- Finish box: carrying the can, "Hop into the box and open the can" ends the level: story cards ("Miru pries open the Practice Map Can — inside is a map that draws its own way.", "It only shows the way; it doesn't unlock a new power.", "The map shows a kitchen, and a glowing can.") then the Results card (time, times spotted, times caught, forms used, seams drawn, and a title such as "Cosmic Invisible Cat" if never spotted) with buttons "Next level" and "Back to title".
- Kickable toy ball: "Kick the toy" sends it rolling in the camera's direction; when it stops it squeaks and makes a radius 7.5 m noise (dogs come to check it in Step 6).
- Put the can down: only while standing still, hold Interact 0.6 s. Pick it up again with Interact.

Check:
1. The level starts hidden in the box, and leaving puts Miru on free floor.
2. Eating the sardine unlocks Mini, and the Mini button appears.
3. Mini crawls under the cabinet row of 'c' tiles.
4. Take the can and bring it to the "window" box, which shows the cards and then the results. (Use ?cheat=1 to walk there if seams aren't built yet.)
5. "Put the can down" never steals the prompt at the finish box.
````

---

<!--STEP 05-seams-->
## 05 — Cat Seams

````
Add Cat Seams, the core mechanic. Don't change anything else.

- Stitches: every "Cat Seam stitch" in the map card. Each uses createStitch(THREE) from kit.js (call its update(time) every frame). A stitch is invisible until discovered: within 4.8 m with line of sight (6 m in the Prologue and Training). On discovery: a blip sound, a "Fishbone stitch" floating label and a once-only hint "Found a fishbone stitch! Stand next to it and click to start a seam, then click the other stitch."
- Drawing: within 3.4 m of a discovered stitch, Interact (or F) starts drawing, with the nearest stitch pre-selected as the start (highlighted yellow). While drawing:
  - time runs at 0.3x for at most 2 real seconds, and the mouse pointer is free (a crosshair);
  - an arched stitched line previews from the start stitch to the stitch under the pointer, mint if valid and coral #E77863 with small crosses if invalid;
  - the pointer snaps to a candidate stitch within 56 px (110 px in the Prologue and Training);
  - clicking the partner stitch (or pressing E for the suggested partner) creates the seam;
  - clicking empty space, right-clicking or pressing Esc cancels.
  The prompt pill reads "Click the other stitch · click empty space to cancel".
- Rules: costs 20 Wonder (free in the Prologue and Training), the stitches must be partners and at most 8 m apart, it builds in 0.6 s, lasts 12 s of game time, allows 2 crossings, and only one seam exists at a time. Invalid attempts show the reason in a toast and cost nothing.
- Open seam: an upright deep-purple fabric tear (1.2 m tall) with cross-stitched mint edges at both stitches, opening like a zipper. A small HUD chip shows "Cat Seam 8.4 s · 2 left".
- Crossing: at a seam mouth, Interact "Slip into the seam": Miru shrinks into it (0.32 s) and pops out at the other end with 0.5 s of protection. Each crossing plays the next note of a C-major scale.
- Liquid and Shadow can't draw seams ("This form can't claw a seam open. Change back first.").

Check:
1. In the Prologue, the "P1a" stitch is discovered from the area behind the sofa.
2. Draw P1a→P1b and cross it.
3. Clicking empty space cancels without spending Wonder.
4. The seam closes after 12 s or 2 crossings.
5. P2a↔P2b leads to the window box.
````

---

<!--STEP 06a-model-dogs-->
## 06a — 模型檔 3/3：dogs.js（直接照抄）

附圖：`model-dogs.png`、`model-dog-breeds.png`、`model-boss.png`

````
Create the file src/game/models/dogs.js with EXACTLY the code below. Do not change it. It builds the nine dog breeds and the boss, the Moon Governor; the attached images show how they should look. It imports from ./kit.js. Don't build anything else yet. Reply only with "dogs.js created", plus any error.

```js
@@CODE:dogs@@
```
````

---

<!--STEP 06b-dogs-->
## 06b — Dogs

附圖：`model-dogs.png`

````
Add the dogs of the Bureau of Woof Order. Don't change controls, camera, forms, seams or HUD layout.

LOOK: use createDog(THREE, kind) from src/game/models/dogs.js (kinds: shiba, nose, ear, poodle, captain, corgi, bulldog, sleepwalk, mop). Every frame: dog.root.position.set(x, 0, y); dog.root.rotation.y = -dogHeading; dog.update({ moving, sleeping, crouch (the pounce wind-up), barking, icon: '?' when suspicious, '!' when chasing, otherwise null }, time, dt). The model already draws the "?" and "!" icons. Don't build any other dog model.

PERCEPTION (dogs never know the cat's true position; only what they see, hear, smell or are told):
- Sight: a cone in front (half-angle 0.68 rad for the Shiba; range 7 m × the form's visibility; within 1.3 m they notice in any direction). Line of sight is blocked by any tile taller than 0.5 m (1.5 m for Giant). A cat hidden in a box is invisible unless the lid is lifted and the dog is within 4.2 m. Shadow form is invisible.
- Hearing: noises have a radius (meow 7, footsteps per form, toy 7.5, Giant roar 9). A dog inside the radius goes to investigate the noise's position, not the cat.
- Suspicion meter: fills faster when the cat is close and in the middle of the cone. At 0.35 → "suspicious" (yellow "?" diamond over the head, it stops and stares). At 1.0 → "chase" (red "!" triangle).

STATES: patrol (walk the route; * points = stop 1.5 s and look around) → suspicious → investigate (walk to the noise or last-seen spot and look around for 2.6 s) → chase (run at the cat's last seen position, re-seeing it updates it) → pounce (within 1.75 m: crouch 0.4 s as a warning, then dash 0.28 s at 9 m/s) → search (look around the last seen spot for 4 s) → return to patrol. If it hits during the pounce, the cat is caught.
Speeds (patrol / investigate / chase): Shiba 1.75 / 2.6 / 3.85.

CAUGHT: show a card "Caught!" with a funny line (e.g. "The Shiba carries Miru off with a 'just doing my job' face.") and the reason ("It saw you clearly and the pounce landed."), and a "Try again" button. Respawn at the latest checkpoint (the level start, a zone checkpoint, or the theft checkpoint). Solved switches and unlocked forms stay. Dogs restart at the patrol point farthest from the cat. The cat gets 2.6 s of protection.

DISTRACTIONS: kicking the toy ball or meowing (Space: radius 7 noise, 1.2 s cooldown, a "Meow~" floating text) makes dogs investigate. Purr: hold Interact within 3.3 m of a calm dog (patrolling, not suspicious) for about 1.7 s and it falls asleep for 8 s (the prompt shows "Purr to make the dog sleepy" with a progress bar).

ALERT LEVELS (the HUD chip; hidden at 0): 1 "Commotion" when the main can is taken; 2 "Lockdown" when the can is carried far from its pedestal (dogs switch to "patrol after theft" routes, gates marked "closes when lockdown" close after 3 s); 3 "Reinforcements" if a chase lasts more than 7 s at level 2 (dogs marked "appears on reinforce" come in); it drops back to 2 after 6 quiet seconds. A level's maxAlert caps it (the Prologue's cap is 1).

PROLOGUE DOG: the Shiba "shiba" stays hidden until Miru first reaches the area behind the sofa (y < 5 and x < 5). Then it walks in with the caption "pitter-patter…" and the hint "A dog is coming! The sofa blocks its view. Draw a Cat Seam from the fishbone stitch."

Check:
1. The Shiba follows its patrol and pauses at the * points.
2. Standing in its cone, the "?" appears, then the "!", and it catches the cat after a visible crouch.
3. Hiding in the box during a chase: it searches and gives up.
4. The toy ball and meows lure it to the noise spot.
5. The alert chip stays hidden until the can is taken.
````

---

<!--STEP 07-prologue-menus-->
## 07 — Full Prologue, menus, saving

````
Finish the Prologue and add the menus and saving. Don't change gameplay already accepted.

Prologue goals, shown in the goal bar in this order:
1. "Eat the last bite of the sardine can next to the box"
2. (if inside the starting nook) "Press 2 to become Mini Cat and crawl under the cabinet"
3. (behind the sofa) "Stand by the sofa-leg stitch and click it, then click the cupboard-side stitch"
4. "Kick the toy ball to lure the Shiba away, then take the Practice Map Can"
5. (carrying the can, behind the window) "Hop into the window box with the map can"
6. otherwise "Draw a seam from behind the coffee table back to the window box"

Hints:
- When the first seam opens: "The seam is open! Walk to its mouth and click to slip through. Seams are free in the Prologue."
- When the cat first walks east of x 6 before the theft: "The Shiba guards the map can. Kick the toy ball to send it to check the noise."
- The Prologue never punishes: being caught just returns you to the latest checkpoint.

Title screen (over the slowly rotating Prologue room): big title "Purrfect Heist", subtitle "Seams of the Universe" and the line "Tonight, the whole universe is my can." Buttons: "Start" (it says "Continue" once any level is cleared), "Training (Tutorial)", "Select Level" and "Settings". Starting also starts the audio.

Level Select: a list of levels in order: Training (always open), Prologue, Level 1 The Sneezing Kitchen, Level 2 The Undersea Universe in the Washing Machine, Level 3 The Museum Where Dreaming Is Forbidden, Level 4 The Sky Market Where Rain Falls Upward, Final: The Canned Moon. Locked until the previous one is cleared; cleared ones show ✓ and the best time. A footer line shows counts: "Collectibles 0/5 · Empty bowls 0/5 · Hidden flavors 0/2".

Saving: progress (unlocked forms and abilities, cleared levels, best times, collectibles, bowls, flavors, settings, and the current level for Continue) is saved to a Base44 entity "PlayerProgress" when the player is signed in, otherwise to localStorage. Playing never requires sign-in. Settings has "Clear progress", which needs a second click to confirm.

Check: play the Prologue from the title screen to the results without ?cheat and list each step: eat → Mini → crawl → seam → toy → can → seam back → box → results → back to title shows "Continue".
````

---

<!--STEP 08-audio-->
## 08 — Music and sound

附檔：6 個配樂（`bgm_four_silent_feet`、`bgm_l1_kitchen`、`bgm_l2_laundry`、`bgm_l3_museum`、`bgm_l4_market`、`boss_forbidden_can_of_stars`）

````
Add audio. Don't change anything else.

Music (use my uploaded files; load each only when first needed; loop; crossfade over about 1 s when switching, never two at once; pause when the browser tab is hidden):
- bgm_four_silent_feet: title, Prologue, Training, Canned Moon outer area, endings
- bgm_l1_kitchen: Level 1
- bgm_l2_laundry: Level 2
- bgm_l3_museum: Level 3
- bgm_l4_market: Level 4
- boss_forbidden_can_of_stars: boss fight and escape
Volume: music 55% by default (slider), 72% of that while sneaking, 100% while chased or escaping, 45% while paused. Audio starts from the title buttons; if it fails, show "Retry audio". The game must be fully playable muted (M toggles mute).

Sound effects: synthesize all of them with the Web Audio API (no files): meow (two sawtooth chirps 620→880→520 Hz), Giant roar, purr (low rumble pulses), one transform sound per form (shrink: sine sweep down; grow: low boom; liquid: splash; shadow: soft whoosh; back: a little blip), soft footsteps (filtered noise), water steps, dog bark, suspicious "huh?" two-note, pounce growl, caught jingle, toy squeak, box hop, lever crank, seam open/close, seam crossing (rising sine), can pickup (three rising notes), unlock fanfare (C-E-G-C).

Sound captions option: when on, important sounds show a short caption with a direction arrow at the screen edge (e.g. "↗ pitter-patter…"), never an exact position.

Check:
1. The music changes with the level and never doubles.
2. Mute works.
3. Every action listed has a sound.
````

---

<!--STEP 09-training-->
## 09 — Training level (Kitty Boot Camp)

附圖：`scene-training.png`

````
Add the Training level, opened from the title button "Training (Tutorial)". Reuse every system as-is; don't change them.

Special rules: all forms and Meow Throw are lent for this level only (never saved), seams are free, maxAlert is 1, and being caught returns you to the start of the current station. Look: a pastel pet-shop course (pink walls, baby-blue wainscot, honey wood floor, bunting, paw-print floor stickers), like scene-training.png. Each station has a colored sign: "① Moving & Boxes", "② Cat Seams", "③ Giant Cat", "④ Liquid Cat", "⑤ Shadow Cat", "⑥ Dogs & Tiptoe", "⑦ Meow Throw".

@@MAP:training@@

MEOW THROW (first used here): hold Space for more than 0.22 s to aim; a yellow target ring shows where the sound will land (along the camera direction, 2.5–11 m depending on camera pitch, stopping at tall walls). Release to throw: costs 8 Wonder, 3 s cooldown, makes a radius-8 noise at the target, and the dog goes there. A short tap of Space is still a normal meow.

Items: Furball Decoy (right-click or the Item button): it's thrown in the camera direction, runs 1.6 s, and dogs that see it go to inspect it and sniff it for 2 s.

Station hints (show the hint when entering each zone; also show the matching goal):
1. "Welcome to Kitty Boot Camp! Every ability is on loan here. Click (or press E) to leave the box." then "WASD to move, mouse to look. Space to meow. There's a hole in the east corner — press 2 for Mini Cat and crawl through."
2. "Station 2: Cat Seams. Stand by the glowing fishbone stitch and click (or press F), then click the stitch across the low cabinet."
3. "Station 3: Giant Cat (3). Giant pushes heavy things and presses plates, but it's loud. Push the big crate to the east."
4. "Station 4: Liquid Cat (4). Flow into pipes: walk to the pipe mouth and click."
5. "Station 5: Shadow Cat (5). Only works inside dark shadow areas and passes light fences. Light knocks you out of it — wait for the searchlight to pass."
6. "Station 6: Dogs. Dogs see a cone in front and hear footsteps. Hold Shift to tiptoe silently; hide in a box if seen. Kick the toy or meow to lure them."
7. "Station 7: Meow Throw. The Bulldog watches the door. From outside, hold Space, aim deep into the room (east) and release — it will go and check."
After taking the can: "Got it! The dogs will come to check the pedestal. Hop into the goal box to the south."
Finishing: story cards "Miru carries the Training Can back into the box.", "Inside is a sticker: 'Training complete! Tonight every can in the universe is waiting.'", "These forms were only lent to you. In the real adventure you unlock them one can at a time." Then the results with the buttons "Start the adventure" and "Back to title".

Check: complete all 8 stations without ?cheat and report each one.
````

---

<!--STEP 10-kitchen-->
## 10 — Level 1: The Sneezing Kitchen

附圖：`scene-kitchen.png`

````
Add Level 1. Reuse all systems; don't change them.

Look (scene-kitchen.png): a fairytale kitchen at night: a mint-teal shadowed room with honey-gold lamp light, a round cream retro fridge with two "nostril" vents and the main can glowing in a niche, a wooden table with a white tablecloth (Mini crawls under it), a ceramic sink, a towel rack, cookie jars, hanging pans, a wooden beam ceiling, and a fishbone rug by the start box.
Reward: Giant Cat (on finishing). Can trouble: Burping Can (every 9 s the carried can burps a radius-8 noise, with a 1.8 s warning; standing still for 1 s during the warning soothes it and delays it; the HUD shows "Burp in 5" / "About to burp! Stand still to soothe it").

@@MAP:kitchen@@

Rules:
- The fridge sneezes every 5.2 s (the first after 4 s, with the caption "ha… ha…" 1 s before) until the crank is turned. A sneeze blows the cat east out of the area x 1–5.2, y 2–3 and cancels holding the crank. Hint: "The fridge's sneezes blow you away. Turn the handle between two sneezes."
- The Fishbone Handle (key item) is behind the cookie-jar tunnel ('j' gap tile, Mini only); picking it up sets flag "hasHandle" and a checkpoint. The crank needs the handle and a 2.2 s hold, and sets "crank", which unlocks the pedestal.
- After the theft: every floor tile in rows 1–12 and columns 1–16 turns into soup EXCEPT these island rectangles (x0,y0,x1,y1): (1,2,4,2) (6,3,11,7) (10,2,13,2) (9,11,12,12) (7,10,7,12) and the safe area (1,10,6,12) (1,13,16,17). The soup surface rises and turns an orange stew color; the plates/toast/saucer platforms start floating along their paths. Dogs row pot-lid boats on the soup at 0.6x speed. The level's ambient light slowly shifts to coral #E77863 and pulses gently; an alarm lamp over the east door blinks. Hint: "The floor turned into soup! Ride the plates, or use the K3 seam to the exit hallway. The mug handle by the door only fits Mini Cat."
- Swat the towel onto a dog below to stun it for 5.5 s; knock the spice jar or ladle off the counter to make noise.
- Practice area (after the results, "Try your new power"): the practice gate opens, dogs leave, and the goals are "Become Giant (3) and push the bread", then "Press the spoon as Giant", then "Cross the spoon bridge into the washing machine" (the exit to Level 2).
- Story cards on opening the can: "Miru pries open the Puffy Tuna Can. The whiskers grow first.", "Then the whole cat — the box stretches into a hat.", "'Now, problems aren't always bigger than you.'", "Unlocked: Giant Cat (3). Pushes heavy things and presses switches, but it's loud and easy to spot."

Check: play to the results and through the practice exit, and report each step.
````

---

<!--STEP 11-laundry-->
## 11 — Level 2: The Undersea Universe in the Washing Machine

附圖：`scene-laundry.png`

````
Add Level 2. Reuse all systems; don't change them.

Look (scene-laundry.png): inside a washing machine as an undersea world: indigo water, milky bubbles drifting up, soft-purple sock reefs, tin drum walls, warm safety lamps, light shafts from above.
Reward: Liquid Cat. Can trouble: Smelly Can (every 7 s it puffs a scent ring; dogs check that spot; the cat leaves a scent trail that dogs with noses follow, and walking through water ('w') washes it away).

@@MAP:laundry@@

Rules:
- Washer noise: every 11 s, for 6 s, "Washer running: sounds are muffled" (noise radii x0.4 except burps and Meow Throw), with a warning chip 1.5 s before.
- Push the detergent bottle as Giant along its rail (3 slots). At slot 3 it sets "bottle", and the stitch on the bottle can now reach the stitch outside the control room. A checkpoint is set.
- The dryer switch (1.5 s hold) sets "bridge": the sock bridge appears and leads to the vault. Only Mini fits through the vault filter ('f').
- Bubble gust: every 7 s it blows for 3 s from (13.5,9.5) to (18.5,8.6) and carries Mini Cat across.
- Soap: chasing dogs slip into the basket (stunned 4.5 s); the cat slips on it too unless Liquid or Shadow.
- Captain Snooze sleeps at its post and wakes on noise.
- After the theft, every 30 s the spin cycle advances ("rumble…" 4 s before): stage 2 removes the sock bridge and starts the pot-lid boat; stage 3 removes the plank and starts the plank boat. The Mop Dog comes in at lockdown and wipes seams.
- Practice: "Become Liquid (4), flow into the teapot and out of the spout", then "Flow down the drain pipe" (the exit).
- Opening cards: "Miru opens the Molten Salmon Can.", "The paws stay put while the body slides into the bowl, tail hanging over the rim.", "Unlocked: Liquid Cat (4). Flows into marked pipes and narrow openings. Sponges soak it up."

Check: play to the results and through the practice exit.
````

---

<!--STEP 12-museum-->
## 12 — Level 3: The Museum Where Dreaming Is Forbidden

附圖：`scene-museum.png`

````
Add Level 3. Reuse all systems; don't change them.

Look (scene-museum.png): a dreamy night museum: deep teal walls, old wood floor, brass trims, amber display cases, purple dream sparkles, vines along the wall tops, "No Dreaming" signs.
Reward: Shadow Cat. Can trouble: Moonlight Can (while carried and not hidden, the cat is visible 1.35x farther).

@@MAP:museum@@

Rules:
- Liquid flows through the maintenance pipe; the "sponge" switch turns off the sponge barrier.
- The Lamp Poodle's head lamp is a searchlight: lit cats are reported. Walking plants are hiding spots (moving inside one while watched gets you noticed).
- Searchlight "spot1" sweeps the exhibit hall; push the light-blocking board while the light is on the far side, then take the Midnight Squid Can in its shadow.
- On theft: "The dreams wake up! The west shutter opens. Ride the Dream Bus past the searchlights and slip through the exam-paper gates while they flip." The lockdown starts at once: the cycling panel gates alternate every 2.5 s, the Dream Bus drives back and forth (you can hide inside), and a guard Shiba comes in through the west door.
- Shy Door: stand in its zone with BOTH the cat and the camera facing away from the door (south) for 2 s → it opens for 8 s with "The Shy Door quietly opened while you weren't looking." If you look at it, it doesn't open ("The Shy Door won't open while you're watching. Turn your back (and the camera) to it.").
- Practice: "Stand in the shadows, become Shadow (5) and pass the light fence" to the exit vent.
- Opening cards: "Miru opens the Midnight Squid Can.", "Its shadow stretches and walks off on its own.", "Miru grabs it — and gets pulled into the floor.", "Unlocked: Shadow Cat (5). Moves only through connected shadows; bright light pushes it out; it can't touch switches."

Check: play to the results and through the practice exit.
````

---

<!--STEP 13-market-->
## 13 — Level 4: The Sky Market Where Rain Falls Upward

附圖：`scene-market.png`

````
Add Level 4. Reuse all systems; don't change them.

Look (scene-market.png): a fairytale market on clouds at sunset: peach sky, mint and cream stall awnings, bunting, paper lanterns, a clock tower, rain drops falling UPWARD, floating clouds, drifting petals.
Reward: Meow Throw (already built in Training; now it's unlocked for real). Can trouble: Sleepwalking Can (put down, it wanders up to 2.6 m from where it was placed).

@@MAP:market@@

Rules:
- You need 3 Fishbone Tickets to trade at the exchange (the pedestal needs tickets=3). The HUD shows "Tickets 1/3". The goal bar always points to the nearest missing ticket: Giant presses the scale (opens the alcove and enables stitch S2a); Shadow walks the Shadowfish Path past blinking lamps (3 s on / 3 s off); Mini crawls into the cash drawer, and tiptoeing avoids the coin bells (a bell rings a radius 6.5 noise). With 3 tickets: a checkpoint and "Three tickets! Trade them at the exchange to the north. The Armored Bulldog guards the main road."
- The Sleepwalker walks with its eyes closed and only changes course for sounds; if it steps on the plate in the corner, the secret compartment opens (a collectible).
- On theft: "Got the Echo Flying-Fish Can and a stamped pass! The pier only checks the pass." Lockdown: every 5 s one stall folds up (caption "A stall folded up") and the barrier tapes rise in turns (15 s cycle); the corgi guards the exit.
- Practice: "Hold Space, aim at the teapot on the pier and release" → "The teapot meowed for you. The gangplank lowered." → exit to the Canned Moon.
- Opening cards: "Miru opens the Echo Flying-Fish Can and opens its mouth — no sound.", "A distant teapot suddenly goes 'meow', startling its own lid.", "Unlocked: Meow Throw (hold Space to aim, release to throw; a tap is still a normal meow). Next to an open seam, the sound comes out of the far end first."

Check: play to the results and through the practice exit.
````

---

<!--STEP 10b-mvp-shortcut-->
## 10b — 比賽版捷徑 1/2：第一關直接接月球關（第 10 步做完才送）

不用附圖。這則讓遊戲先跳過第 2～4 關。以後有時間補第 2～4 關時，要先請它拿掉這個捷徑。

````
Temporary shortcut so the whole game is playable before the contest deadline. Levels 2–4 come later. Don't change gameplay already accepted.

- Level order for now: Training, Prologue, Level 1 The Sneezing Kitchen, then Final: The Canned Moon. Level 1's practice exit and its results screen lead to the Canned Moon, and clearing Level 1 unlocks it in Level Select.
- Levels 2–4 stay in the Level Select list, greyed out with the label "Coming soon", and can't be opened.
- The first time the Canned Moon starts, permanently unlock Mini, Giant, Liquid and Shadow Cat and the Meow Throw, and show the card "The moonlight lends you every power!".
- The Level Select footer counts and the hidden-ending bowl check only count levels that can be played right now.
- Keep all of this shortcut in one place in the code, marked "MVP shortcut", so it can be removed later.

Check: from a fresh save (no ?cheat), clear Training, the Prologue and Level 1; the Final opens, the card appears once, and all five forms work there.
````

---

<!--STEP 14-moon-->
## 14 — The Canned Moon (outer area)

附圖：`scene-moon.png`

````
Add the final level's outer area. The boss comes in the next steps. Reuse all systems.

Look (scene-moon.png): a giant tin can on the moon at night: matte silver-lilac tin walls, cream flagstone floor, butter-yellow trims, an indigo starry sky with a big blue planet, stardust, a central round arena behind a rim wall. Keep the arena center free of light shafts so boss telegraphs stay readable.

@@MAP:moon@@

Rules:
- Power three outer devices: the Gear Room (Mini fits through the 'c' seams and pushes the stuck gear: 1.5 s hold, flag "gear"), the Coolant Pipe Room (Liquid flows through the pipe, then turns the valve, flag "cool"), and the Can-Opener Press (Giant presses the plate, flag "press"; reaching it from the east needs Shadow through the light fence, or a Giant push of the label curtain). Each shows a hint. When all three are done: "All three devices are running! The south gate of the boss plaza is open. Lure the gate Bulldog away with a sound.", flag "devices", a checkpoint.
- The goal bar lists "Outer devices 1/3" and points to the nearest unfinished one.
- Entering the plaza zone with "devices" set starts the boss (next step). For now, show a placeholder hint "The Moon Governor awaits…".

Check: power all three devices, open the south gate and enter the plaza.
````

---

<!--STEP 15-boss1-->
## 15 — Boss: rules and phase 1

附圖：`model-boss.png`

````
Add the boss, the Moon Governor Wondel, and its phase 1. Use the boss arena values in the Canned Moon map card. Don't change other systems.

Look: use createGovernor(THREE) from src/game/models/dogs.js and call update({ mode, move, fishOnTail, frosted, sweeping, taping }, time, dt) every frame, where mode is the boss state. It cannot be hurt.

Start: when Miru enters the plaza, a "no-can dome" drops, the outer dogs stay outside, the outer stitches turn off and the inner stitches BA–BD turn on (already discovered). Music: the boss track. Hint: "The Moon Governor Wondel lowers the No-Can Dome! It can't be hurt — trick it into opening its three Moon Lid Locks." The HUD shows "Moon Lid Locks ●●● · Faults 0/3".

General rules:
- Every attack has a clear ground telegraph and a recovery window.
- Faults: being caught counts as a fault: a red flash, "Hit by the moon pounce! (Fault 1/3) Sent back to a safe spot.", Miru returns to Normal at the safe respawn spot with 2.8 s of protection. 3 faults: a "Three faults!" card, then restart the current phase (opened locks stay open).
- Standing within 1.75 m of the Governor for 0.85 s gets you pinned (a fault), with a growing red disc as the warning.
- Energy Nook (r 1.1): Wonder regenerates 3x inside; after 6 s the Governor stomps it (a red disc warning for 1.5 s) and knocks you out.
- Tape gun (from phase 1): every 20 s it may tape a used or discovered stitch shut for 14 s (1.5 s warning: the stitch flashes yellow; never two pairs at once).
- The "Longer boss telegraphs" option multiplies telegraphs and windows by 1.5.

Phase 1:
- Behavior: the Governor walks to keep about 5.5 m from where it last saw or heard Miru. Every 4–6 s it picks a move. If it saw the cat within the last 1.6 s it can POUNCE: it crouches for 1.35 s while a red arrow on the floor shows the exact dash line (it locks the target 0.35 s before launching), then dashes along that line at 13 m/s for the distance + 2.5 m. Hitting walls stuns it for 1.7 s.
- Solution: stand on the glowing lure line in front of the west reflector panel so it sees you, and dodge at the last moment (or slip through a seam). If its dash passes within 1.55 m of the reflector, it slams into it: stunned 5.5 s, the reflector turns, the hint "It hit the reflector! Moonlight broke the seal — pull the northwest Fishbone Lever while it's stunned!", flag "lever1ready". Pulling the lever (0.8 s hold) opens lock 1. If the stun ends first: "The seal closed again. Lure it into the reflector again — it costs nothing."
- After lock 1: "Lock 1 is open!" and phase 2 starts (a roar; remove the phase-1 lever and lure line).

Check:
1. The telegraph is always visible before a dash.
2. Luring it into the reflector works within a minute.
3. 3 faults restart the phase.
4. The pin and nook warnings are visible.
````

---

<!--STEP 16-boss2-->
## 16 — Boss phase 2

````
Add boss phase 2. Don't change phase 1 or other systems.

New moves (picked when they make sense):
- Searchlight Sweep: the arena is split into 4 quarters. 1.3 s telegraph (all quarters faintly lit), then the quarters light up one after another for 1.5 s each. A lit cat (not hidden by a wall) is revealed ("Caught in the searchlight — your position is exposed!"), and Shadow can't exist in a lit quarter.
- Tail Swipe (when the cat is within 5.6 m and seen): 1.25 s telegraph of a red arc (radius 5.4 m, ±1.2 rad toward the cat), then a swipe: in the arc and in line of sight = a fault. Step out of the arc or hide behind low cover.

Solution:
1. The fish-shadow projector is behind the Governor's start, reachable only by Shadow along the shadow band (west-northwest).
2. Use Meow Throw near the projector so the Governor turns its head toward it (it must be within 9 m of the projector and facing within 1.35 rad of it).
3. Then use the projector (1 s hold): "A fish shadow is on its tail! It's chasing its own tail. Leave the projector and press the ring-path switch in the southwest." It spins for 13 s.
4. While it spins, press the ring-path switch (0.6 s hold): it runs one fixed lap of the ring path (radius 5 m around the center) at 5.6 m/s, lighting three pedals in order (each lights up and plays a note). Standing on the ring when it passes = a fault.
5. After the lap it's dizzy for 7.5 s: "All three pedals are full of moonlight! It's dizzy — pull the northeast lever." The lever opens lock 2.
6. If the time runs out, the projector recharges in 5–6 s and you can retry.

After lock 2, phase 3 starts: remove the phase-2 projector, path switch and lever. They must NOT be usable in phase 3.

Check: the full phase-2 solution works, and none of the phase-2 devices remain in phase 3.
````

---

<!--STEP 17-boss3-->
## 17 — Boss phase 3 (must not soft-lock)

````
Add boss phase 3. Don't change phases 1–2.

On start: the Governor's shield lights up and a minion Sentry Shiba patrols inside the arena.

New moves:
- Sniff Search (when it hasn't seen the cat): 1.2 s telegraph of a pink mark, then it walks to an OLD position (the last noise within 8 s, or where the cat was 2.5 s ago).
- Order Shockwave (every third move): the arena is split into 6 sectors. Red sectors (0, 2, 4, then 1, 3, 5) hit in sequence after a 1.7 s / 1.9 s telegraph; standing in a red sector = a fault. Green sectors are safe.

Solution (the goal bar walks the player through it):
1. Mini Cat: crawl through the southeast side passage and press the cooling-room door button ("p3door").
2. Liquid Cat: flow through the pipe into the pump room and turn on the coolant pump (repeatable). "Coolant pump on! A cold zone (blue circle) appears on the east side. Meow next to it, or throw a meow into it — the Governor will walk straight in." The cold zone lasts 20 s, then the pump needs 5 s to recharge.
3. IMPORTANT: while the cold zone is active and a sound happens within (cold radius + 3.2 m) of its center, the Governor walks DIRECTLY to the sound (no 5.5 m stand-off, speed 2.4) so it really enters the zone.
4. Inside the zone: its helmet frosts over and it's blind for 7.5 s ("The Governor's helmet is frosted — it can't see! Stand on the far side of the central latch and meow."). It ignores sight and only reacts to non-footstep sounds.
5. Meow from the far side of the central latch: it blind-pounces at the sound after a 1.0 s telegraph. Auto-aim: if the sound is within 0.8 rad of the direction to the latch and not closer than the latch, aim the pounce at the latch center. If the dash passes within 1.65 m of the latch, it hits it: stunned 6.5 s, and the lock shell breaks.
6. Giant presses the south Can-Opener Press. With both the shell broken and the press done, the last lever rises; pulling it opens lock 3.

NO SOFT-LOCK RULES (the previous build got stuck here):
- If the blind pounce misses the latch (ends its dash or hits a wall) while frost time remains, go back to the frozen state ("Missed! It's still frosted — stand on the far side of the latch and meow again."). It needs a new sound after the miss.
- Frost time counts down in EVERY state, not just while frozen. When it reaches 0 the Governor can see again ("The frost melted. Turn the coolant pump on again.").
- Restarting the phase after 3 faults resets the cold zone, the frost and the minion.

After all 3 locks: "All three Moon Lid Locks are open! Pick up The First Can of the Universe from the north altar." The Governor sits down. Taking the can → story cards: "All three locks are open. Miru hugs The First Can of the Universe.", "The Moon Governor takes off its helmet and says quietly: '…Actually, I'm hungry too.'", "WHOOSH — the Canned Moon starts to deflate!", "The Governor props up the collapsing lid with its back: 'Run! Your box is that way!'" → the Escape.

Check:
1. Simulate it: pump on → meow by the zone → it freezes; meow off-axis → it misses → it's still frozen; meow behind the latch → it hits.
2. After the frost melts it can see again.
3. No state where it stays blind forever.
````

---

<!--STEP 18-escape-endings-->
## 18 — Escape and endings

````
Add the Moon Deflation Escape, the endings and the extras. Don't change other levels.

@@MAP:escape@@

Escape rules:
- Miru starts carrying The First Can of the Universe. A collapsing tin lid wall (with the Governor holding it up behind) starts 7 m west and advances 0.42 m/s. If it reaches 0.2 m from the cat, Miru is caught ("The lid's shadow closed in. The Governor shouts: 'I can't hold it much longer!'") and restarts from the latest segment checkpoint; the wall restarts 8 m behind that checkpoint.
- Segments with hints: 1 toast platforms over the soup; 2 "Segment 2: the sock boat. Wait for it to dock, then step on."; 3 "Segment 3: the last patrol dog. Hide in the Dream Bus or pass while it turns."; 4 "Last segment: draw a Cat Seam through the lid back to your original box!". Reaching the final box with the can starts the ending.

Endings (text cards; the "Continue" button advances):
- "Back in the original box: Miru pries open The First Can of the Universe." / "It isn't fish. It's a patch of sunlight, a warm blanket and a note: 'You can sleep safely here.'"
- If all 5 empty bowls were collected: "The Governor stands outside the box. All those empty bowls were the Bureau's. The Governor's stomach growls." with the buttons "Share a bite" → "You nudge the can a little closer." / "'Does this mean… I don't have to catch you?'" / "That night, cats and dogs shared a midnight snack on the moon." → Hidden ending title "Hidden Ending: Tonight, No Cats or Dogs", text "The next day the Bureau of Woof Order changed its sign: Bureau of Midnight Snacks."; or "Eat it yourself" → normal.
- Normal: "Miru kneads twice and falls asleep on the warm blanket." / "The camera pulls back: a stray cat dreaming in a cardboard box." / "A pair of human hands gently sets a real can beside the box." → "Normal Ending: The Best Can in the Universe" with "Some universes begin with a single can." and the collection counts, and a hint about the bowls if fewer than 5.
- Easter egg: after any ending, the title shows an "Empty can" button; poke it 9 times → "(can's view) 'Congratulations, you hired a cat to deliver yourself somewhere safe.' The empty can grows legs and runs away."
- Collectibles: each level's collectible, bowl and flavor are saved once and stay collected on replays; rewards are never given twice.

Check: finish the escape and see both endings (use ?cheat to give 5 bowls).
````

---

<!--STEP 18b-mvp-shortcut-->
## 18b — 比賽版捷徑 2/2：BOSS 打完第一階段就結束（第 18 步做完才送）

不用附圖。以後有時間補 BOSS 第二、三階段（第 16、17 步）時，要先請它拿掉這個捷徑。

````
Temporary shortcut: for now the boss has only phase 1 (phases 2 and 3 come later). Don't change gameplay already accepted.

- When lock 1 opens, don't start phase 2. Instead open all three Moon Lid Locks at once (set flags lock1, lock2, lock3 and "locks3"), show the hint "All three Moon Lid Locks are open! Pick up The First Can of the Universe from the north altar.", and the Governor sits down and stops attacking.
- The main can pedestal at (15.5,4.5) now works. Taking the can shows these story cards: "All three locks are open. Miru hugs The First Can of the Universe.", "The Moon Governor takes off its helmet and says quietly: '…Actually, I'm hungry too.'", "WHOOSH — the Canned Moon starts to deflate!", "The Governor props up the collapsing lid with its back: 'Run! Your box is that way!'". Then the Escape starts.
- Keep all of this shortcut in one place in the code, marked "MVP shortcut", so it can be removed later.

Check: from the Canned Moon, beat phase 1, take the can, finish the Escape and reach an ending. Then play the whole game once from a fresh save without ?cheat: Training → Prologue → Level 1 → Canned Moon → boss → Escape → ending, and list anything that blocked you.
````

---

<!--STEP 19-mobile-polish-->
## 19 — Mobile, accessibility, polish

````
Polish without changing gameplay rules.

- Mobile (touch): pressing anywhere on the left 42% of the screen creates a floating joystick there (150 px; it maps to the same mx/my as WASD). Dragging on the right side turns the camera; a quick tap (<260 ms, <12 px) is Interact. Bottom-right buttons: a big round Interact (76 px, yolk), Meow (hold to aim Meow Throw), Tiptoe (toggle), Item (only when holding one), plus the form buttons. In landscape on phones, shrink the HUD. In portrait on phones, show "Turn your phone sideways" with a "Play in portrait anyway" button. On first run on a phone, default to Reduced effects.
- Doorway assist: when walking almost straight into a wall corner with an opening within 0.45 m to the side, nudge the cat into the opening.
- Tiptoe auto-peek: while tiptoeing and standing still facing a wall with exactly one open side, lean out to that side.
- Accessibility: dog states use shape + color; reduce flashes; reduce shake (shake x0.12); respect prefers-reduced-motion; the option "Show dog vision cones" draws each dog's cone on the floor (stopped by walls); "Goal hints" toggles the arrow and the hints.
- Performance: at most 6 point lights per level; Bloom only on emissive items (threshold 0.96, strength 0.28); if the average frame time stays above 40 ms for 4 s, switch on Reduced effects (no shadows, no bloom, a third of the particles) and save it.
- Practice areas: after each level's results, "Try your new power" opens the practice area with no dogs.

Check: play the Prologue on a phone-sized preview with touch only.
````

---

<!--STEP 99-fix-template-->
## 99 — 修 bug 範本（照這個格式寫，最有效）

````
Bug: [what happens], when [exact steps], in [level / place].
Expected: [what should happen].
Find out why and fix it, then tell me what was wrong. Only change [the system involved]. Don't change controls, camera, art style or any other level. Test it in the preview and report PASS/FAIL.
````

範例：
````
Bug: holding D moves Miru toward the left of the screen, in every level, right after leaving the start box.
Expected: D moves Miru to the right side of the screen and A to the left; W moves away from the camera.
Find out why and fix it, then tell me what was wrong. Only change the movement input code. Don't change the camera, art style or levels. Test it in the preview and report PASS/FAIL.
````

## 改外觀範本

````
Keep the layout and gameplay exactly as they are and only change the styling of [the thing]: [exact change, for example "Miru's eyes should be about 35% of the face height with a big white highlight, like the attached miru-front.png"].
````
