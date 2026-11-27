# Base44 完整 Prompt v4（英文）：Purrfect Heist

> **v4 跟 v3 差在哪**（都是 11/16 實際打開 v3 生成的版本後找到的問題）
> - **毛皮**：v3 生成的貓身體整個不見，只剩眼睛和耳朵。原因是它把每層毛的編號存在 `geometry.userData`，`clone()` 會共用這個物件，最後每一層都變成最外層。v4 直接給一支驗證過的 `reference-fur.js`（在 Base44 用的 three.js r171 上實測過：身體看得到、毛一根根、臉不會被毛蓋住），並加上 `PH.debug.checkFur()` 自我檢查。
> - **房間**：v3 的序章是沒有天花板的空盒子，家具都是方塊。原因是原版每關的擺設（窗、燈、照片、時鐘、招牌…）沒有匯出。現在 `levels.json` 每關多了 `decor` 擺設清單，prompt 也說明每種牆面代號要做成什麼家具，室內關卡要有天花板，並加上 `PH.debug.props()` 檢查。
> - **錯誤**：鎖定滑鼠失敗要接住錯誤；主控台不能有錯誤或警告。
> - **不用一直打 continue**：測試通過就自動做下一步，做到它這一回合做不下為止。
> - WASD 那一節沒改（v3 實測全部正確）。
>
> **用法（開一個新的 Base44 專案）**
> 1. 先上傳這 10 個檔案：
>    - 配樂 6 個（在 `assets/`）：`bgm_four_silent_feet.mp4`、`bgm_l1_kitchen.mp4`、`bgm_l2_laundry.mp4`、`bgm_l3_museum.mp4`、`bgm_l4_market.mp4`、`boss_forbidden_can_of_stars.mp4`
>    - 參考資料 4 個（在 `docs/base44/`）：`levels.json`、`reference-models.js`、`reference-form-icons.js`、`reference-fur.js`
>    - Base44 如果不收 `.js`／`.json`，把副檔名改成 `.txt` 再傳。
> 2. 把「===== START =====」到「===== END =====」整段貼進去（約 4.7 萬字元；v3 約 3.9 萬字元，當時貼得進去）。
>    - Base44 如果說太長，就分兩次貼：第一次貼到「## 3. Story and loop」之前，最後加一行 `The second half of the spec comes in my next message. Do not start building yet.`；第二次貼剩下的部分。
> 3. 它停下來時會說做到第幾步，你回「continue」就好。
> 4. 每做完一兩步就按 Publish，把網址傳給我驗。
> 5. **不要上傳電影截圖、也不要在 prompt 寫電影名稱**：Base44 會直接照抄角色，比賽作品要原創。
> 6. 出問題時貼最下面對應的修正段落：修 WASD、修毛皮、修房間。

===== START =====

Build a 3D single-player stealth-puzzle browser game called **"Purrfect Heist: Seams of the Universe"**. **Every piece of text the player sees must be in English.** levels.json is already in English; use its strings as written.

I have uploaded reference files. Use them, don't reinvent them:
- **levels.json**: the exact level data:
  - tile maps, entities, dog routes, start positions and color palettes;
  - the original level-rule source code in `hooks`;
  - the original set dressing of every level in `decor` (section 1).

  Build every level from this data exactly.
- **reference-models.js**: the original Three.js code for Miru the cat, the dogs and the boss, plus the per-frame animation. Port the shapes, proportions, rigs and animation faithfully; replace the materials as described in section 11.
- **reference-fur.js**: tested shell-fur code for three.js r171. **Use it as is** for every furry part (section 11). Do not write your own fur shader.
- **reference-form-icons.js**: the SVG icons for the five form buttons.
- **Six music files** (see section 13).

## 0. Acceptance tests (run the ones that apply after every build step and report pass/fail for each)

1. **Controls self-test passes**: `PH.debug.testControls()` (section 2) prints a table and returns `true`. Paste its output in your report.
2. **WASD by hand**: W moves the cat away from the camera (up the screen), S toward the camera, A to screen-left, D to screen-right. This must hold:
   - at any camera angle (turn the camera 90° and 180° and try again);
   - while holding Shift (Tiptoe) and with Caps Lock on;
   - after clicking a HUD button, after opening and closing the pause menu, and after switching browser tabs and coming back (no stuck or dead keys).
3. **Mouse look**: moving the mouse right turns the view right. Arrow Left/Right also turn; Arrow Up/Down move forward/back.
4. **Leaving the start box** places the cat on free floor next to the box, and the cat can walk in every open direction.
5. **Alert is 0 at level start.** The alert chip is hidden until the main can is taken; the theft sets it to 1.
6. **At most one hint toast is visible at a time.** Nothing permanent covers the center of the screen where the cat is.
7. **Fur check passes**: `PH.debug.checkFur()` (from reference-fur.js) returns `true`. Every fur mesh has shellIndex from 0 to 1 and uses MeshPhysicalMaterial.
8. **Miru looks like an animated-movie pet** (section 11):
   - fluffy orange-and-cream fur with soft strands visible on the silhouette;
   - a fluffy curled tail;
   - big glossy eyes with eyelids that blink.

   Take screenshots from the **front**, the side and behind, and describe what you see. From the front, **both eyes, the nose and the mouth must be clearly visible, not covered by fur**. Do the same for each dog breed when dogs exist.
9. **The room is furnished**: `PH.debug.props()` lists what the current level built. It must report:
   - every `decor` call built (`decorBuilt === decorCalls`);
   - every tile model `m` (section 1) built as real furniture;
   - `ceiling: true` on indoor levels.

   In the Prologue, a screenshot must show the sofa, the tall cabinet with its dark crawl opening, the coffee table, the rug, the moonlit window, the photos, the clocks and the warm lamp, and no sky inside the room.
10. **The Prologue can be finished**: eat the sardine can → Mini Cat → crawl under the cabinet through the gap tiles → draw and cross a Cat Seam → kick the ball → take the map can → seam back to the window box → results screen.
11. **English only**: `document.body.innerText.match(/[㐀-鿿]/)` returns `null` on every screen.
12. **Clean console**: no errors, no warnings (for example "'sheen' is not a property of …") and no uncaught exceptions or promise rejections (for example from pointer lock).

## 1. Tech

- **Stack**: React app shell and **plain three.js** (npm `three`, r171 or newer). Do **not** use @react-three/fiber for the game view. One game engine object owns the renderer, the scene, the camera and the only requestAnimationFrame loop.
- **three.js pitfall**: `BufferGeometry.clone()` shares the same `userData` object with the original. Never store per-copy data in a cloned geometry's `userData`; write it into attributes, or assign a fresh object first. This exact bug made the whole cat invisible in the previous build.
- **React vs. engine**:
  - A single `<GameCanvas>` component creates the engine once in `useEffect(() => {...}, [])`.
  - The effect's cleanup removes every listener, cancels the frame loop and disposes the renderer.
  - Guard against React StrictMode mounting twice: there must never be two engines or two loops (two loops = double speed and jitter).
  - React renders only menus and the HUD. The engine pushes HUD snapshots to React at most 10 times per second. The engine never reads React state, and no game logic runs inside React renders.
- **Do not use**:
  - physics engines (cannon, rapier, ammo);
  - OrbitControls, PointerLockControls, FirstPersonControls, drei's KeyboardControls.
  - The cat moves only by the grid rules below; library controls fight the follow camera and steal keys.
- **Game logic** runs on a 2D tile grid, 1 tile = 1 m.
  - Coordinates: grid x = east, grid y = south. In 3D, world x = grid x, world z = grid y, world y = up.
  - Collision is a circle (the form's radius) against tiles, resolved on x and y separately so the cat slides along walls.
  - Dogs' line of sight is a ray march blocked by tile heights. Pathfinding is BFS on the grid.
- **Levels**:
  - Each level is pure data from levels.json.
  - The `hooks` strings are the original JavaScript rule functions (`update`, `objective`, `onFlag`, `onTheft`, `init`, …). Port their logic.
- **Saving**: when the user is logged in, save to a Base44 entity `PlayerProgress`; otherwise save to localStorage. Saved data: unlocked abilities, cleared levels, best times, collectibles, empty bowls, hidden flavors, settings.
- **Frame loop**:
  - Use requestAnimationFrame with dt in **seconds**, capped at 0.05.
  - Wrap the game update in try/catch so one error never freezes the game.

### levels.json format

- `map`: rows of tile characters.
- `ops`: how the map was built, as [char, x0, y0, x1, y1] inclusive rectangles, or [char, 'o', cx, cy, r] for circles. `map` is already the result.
- `legend` overrides `tileLegend` for that level. Tile fields:
  - `k` kind: `floor` | `solid` | `gap` (only Mini Cat passes) | `pipe` (only Liquid passes) | `water` (walkable, splashy) | `hazard` (soup/sea: falling in respawns you at the last safe spot) | `shade` (light fence: only Shadow Cat passes)
  - `h` height, which blocks sight and the camera
  - `lo` bottom gap height
  - `see:1` does not block sight
  - `m` model hint
- `shade`: rectangles of shadow tiles where Shadow Cat may exist.
- `start`: spawn position; if it has `box`, the cat starts hidden in that box.
- `pal` / `mood`: colors and lights per level.
- `dogs`: id, kind, x, y, and `route` (points [x, y, waitFlag]).
  - `route2` is used after the theft or lockdown.
  - `at` = spawns only when that flag or event happens (`lockdown`, `reinforce`, `p3`).
  - `post` = stands guard facing `face` (radians).
  - `lurk` = hidden until released by a hook.
  - `door` = enters through that door.
- `ents`: entity types:

  | Type | Meaning |
  |---|---|
  | `box` | Hiding box. `finish` = bring the can here to win; `safe` = can't be searched. |
  | `anchor` | Cat Seam stitch. `pair` = partner id. `on` / `off` = only usable when that flag is set / unset. `found0` = already discovered. `follow` = moves with a push object. |
  | `ped` | The main can's pedestal. `need` = flag required; `tickets` = tickets required; `fx`/`fy` = where to stand; `hold` = seconds to hold. Taking it is the theft. |
  | `sw` | Switch. `flag` = set when used; `need` = flag required (`needMsg` explains); `show` = only visible when flag set; `form` = required form; `any` = Liquid can use it; `hold` = seconds; `repeat` = reusable; `fn` = calls that hook. |
  | `push` | Heavy object moving between `slots`. `form: 'giant'` = Giant only. `flags` = flag set at a given slot. |
  | `plate` | Pressure plate. `form` = form required (Giant by default); `by: 'dog'` = a dog must step on it. Sets `flag`. |
  | `pipe` | Liquid pipe from `a` to `b` (optionally `via` points). `show` / `need` like `sw`. |
  | `gate` | Tiles that are closed or open. Closed if `base`; `open` = opens when that flag is set; `close` = closes when that flag is set; `cycle` = opens periodically. `k` = what the tile becomes when closed (solid by default; `hazard` for bridges). `dp` = dogs can pass. |
  | `zone` | Rectangle trigger. Can set `flag`, show `say`, call `fn`, or set checkpoint `cp` [name, x, y]. `need` / `not` = flag conditions. |
  | `light` | Searchlight. `mx`/`my` = source; `pts` = the lit point sweeps between two points over `period`; `r` = radius; `blink` = on/off timing; `on`/`off` = flags. Lit cats are reported to dogs. Lit Shadow Cats are forced back to normal. |
  | `mover` | Moving platform or bus along `pts`. `speed`, `wait`; `hide` = you can hide inside; `park` = present even when inactive. |
  | `item` | Pickup. Kinds: `smallcan` (+50 Wonder), `furball`, `sticker`, `fish`, `ticket`, `key`, `collect` (collectible), `bowl` (empty bowl), `flavor` (hidden flavor). |
  | `toy` | Kickable ball; makes a noise where it stops. |
  | `knock` | Object you knock off a counter; makes a noise. |
  | `towel` | Drops on a dog and stuns it. |
  | `soap` | Chasing dogs slip on it. |
  | `bell` | Rings unless you tiptoe. |
  | `wind` | Bubble gust that carries Mini Cat. |
  | `plant` | Walking plant you can hide in. |
  | `shy` | Shy Door: opens when you stand in its zone with both the cat and the camera facing away from it for 2 s. |
  | `door` | Dog entry door. |
  | `chute` | One-way slide. |
  | `exit` | In the practice area after clearing a level: go to the next level. |

### Tile models (`m`): build each as real furniture, never a plain textured box

The tile's footprint and height stay exactly as in the data (collision is unchanged). Only the look changes.

| `m` | Build it as |
|---|---|
| `wall` | Plaster wall with a 0.9 m wooden wainscot, a cream chair rail and a dark wood top trim. Color and texture from `pal`. |
| `block` | A piece of furniture that fits the level: bookcase, dresser, crate stack, display plinth… Rounded edges, a contrasting top, drawer or shelf details on tall ones. |
| `gapblock` | A cabinet on short legs with a **dark arched crawl opening** at the bottom (height `lo`): a cream rim, paw scratches on the floor and a small tuft of cat fur. Mini Cat crawls through here, so the opening must read clearly from the cat's eye level. |
| `sofa` | Fabric sofa: seat, backrest, two armrests, cream cushions, short wooden feet. |
| `table` | Coffee or dining table: top plus legs. The cat sees under it. |
| `counter` | Kitchen cabinets with a counter top. Doors only on the sides facing a walkway, slightly crooked, with fishbone handles. |
| `rack` | Towel rack: two wooden posts and a rail. |
| `basket` | Woven basket of vegetables. |
| `fence` | Light fence: glowing vertical bars between gold rails (only Shadow Cat passes). |
| `cloudwall` | A wall of soft cloud puffs (sky market). |
| `rim` | The tin rim of a giant can, with a gold band (Canned Moon). |
| `pillar` | Round column with a base and a capital. |
| `water` | Shallow water surface with soft ripples. |
| `none` | Nothing visible (open edge). |

**Ceilings**: indoor levels (Training, Prologue, Kitchen, Laundry, Museum) get a ceiling at the top of the walls, so the night sky is never visible inside a room.
- The ceiling does not cast shadows, and the key light still reaches the floor.
- Outdoor levels (Market, Moon, Escape) keep their sky.

### `decor`: the original set dressing of each level

`decor` is the original JavaScript function `function (B, L) { … }` that dressed the level: windows, lamps, photos, clocks, rugs, signs, plants, beams, particles. Run its logic with your own implementation of the kit `B` below.

- **Coordinates**: x = grid x (east), y = height in metres, z = grid y (south). `ry` = rotation around the vertical axis (radians). Colors are hex strings.
- **Build quality**: treat each call as "a prop of this kind, this size, here" and build it as a finished movie-quality prop: rounded edges and PBR materials, never a raw primitive. Keep the positions and sizes.
- **No collision**: decorations never add collision or block walkways.

| Call | Prop |
|---|---|
| `box(w,h,d,c,x,y,z,rx,ry,rz)`, `rbox(w,h,d,radius,c,x,y,z,ry)` | box / rounded box centred at x,y,z |
| `ball(rx,ry,rz,c,x,y,z)` | ellipsoid with those radii |
| `cyl(r,h,c,x,y,z,rx,ry,rz)`, `cone(…)`, `torus(R,r,c,x,y,z,rx,ry)` | cylinder / cone / torus |
| `grp(x,y,z)` | empty group to build a prop in |
| `lantern(x,y,z,c)` | glowing lantern with a soft point light |
| `light(c,intensity,dist,x,y,z)` | point light (max 6 per level in total) |
| `glowBall(x,y,z,r,c)` | emissive orb |
| `shaft(x,z,r,h,c)`, `shaftAt(x,y0,z,r,h,c,opacity)` | soft volumetric light shaft (window light) with a soft floor spot and dust |
| `motes(cx,cz,w,d,h,n,c,mode,y0)` | floating particles in a box; `mode` `'dust'` drifts, `'rise'` floats up |
| `photo(x,y,z,ry)`, `clock(x,y,z,ry)` | framed photo / wall clock hanging on a wall |
| `rug(x,z,r,c1,c2)` | round two-color rug |
| `cloth(x,z,w,d,kind,c,ry)` | flat floor mat with a pattern `kind` |
| `sign(text,x,y,z,ry,w,h,bg,fg)` | signboard with that English text |
| `bunting(x0,z0,x1,z1,y)` | string of small flags between two points |
| `vine(x0,z0,x1,z1,y,seed)`, `herb(x,y,z,s,pot)`, `hanger(x,y,z,len)`, `tree(x,z,s,c)` | vine along a wall top / potted herb / hanging plant / tree |
| `beam(x0,z0,x1,z1,y)` | wooden ceiling beam |
| `cloud(x,y,z,s)`, `bubble(x,y,z,r)`, `rock(x,z,s,c)`, `stars(cx,cz,n)`, `rain(cx,cz,w,d)` | cloud / bubble / rock / sky stars / upward rain |
| `governor(x,z)` | the boss model as scenery |
| `mat(c,kind)` | textured material; `kind` = `wood`, `weave`, `plaster`, `tin` |

A few decor functions also use engine internals. Provide equivalents:

| Internal | Meaning |
|---|---|
| `PH.GFX.h` | Low-level helpers with the same meanings as in reference-models.js (`bx`, `bl`, `cy`, `cn`, `rb`, `gp`, `flat`, `add`, `fishMesh`, `M`, `MB`, `MT`, `T3` = THREE) |
| `PH.GFX.cur.add(obj)` | Add an object to the level's scene group |
| `PH.GFX.anim.push(fn)` | Per-frame callback `fn(t)` |
| `PH.L.theft` | Whether the main can was taken |
| `PH.opt.flash` | The "reduce flashes" setting |
| `L.gx.front`, `L.gx.gov`, `L.T.front` | The collapsing lid and the Governor in the Escape, and the lid's current x |

Write `PH.debug.props()` that returns `{ level, decorCalls, decorBuilt, tileModels: { sofa: n, … }, ceiling }` for the current level.

## 2. Input and movement (the most fragile part: follow this exactly)

Previous AI-built versions of this game had broken WASD. These are the causes. Avoid every one:

| Bug | Rule |
|---|---|
| Checking `e.key === 'w'` breaks when Shift (Tiptoe!) or Caps Lock is held, because `e.key` becomes `'W'`. Holding Shift then releasing W can also leave W stuck. | Use **`e.code`** (`KeyW`, `KeyA`, `KeyS`, `KeyD`, `ShiftLeft`, …) everywhere. Never use `e.key`, `keyCode` or `keypress` for game controls. |
| Listening on the canvas or a div that never has keyboard focus. | Listen on `window`, in the capture phase. |
| Keys stored in React state: stale closures, a re-render per key press, loops restarted by effects. | Keys live in a plain module-level `Set`, read by the engine every frame. |
| Keys stuck after Alt-Tab, switching tabs, opening the pause menu or exiting pointer lock. | Clear all keys on `blur`, on `visibilitychange` (hidden), when any menu opens and when pointer lock is lost. Window blur also pauses the game. |
| Movement relative to the cat's facing (tank controls), or signs flipped so A/D or W/S are swapped. | Movement is **camera-relative** with the exact formula below, using the same `yaw` that places the camera. |
| The cat moves correctly but its model faces sideways or backwards. | The reference models face local **+X**. Set `group.rotation.y = -face`, where `face = atan2(vy, vx)` in grid coordinates. |
| Space scrolls the page or re-clicks the last focused button. | `preventDefault` Space, Tab and the arrow keys (keydown and keyup) during play. HUD buttons use `tabIndex={-1}` and `onPointerDown={e => e.preventDefault()}` so they never take focus. |
| Inside the Base44 preview the game is in an iframe. Keys go to the editor until the game is clicked. | When play starts and `document.hasFocus()` is false, show a small "Click to play" overlay. On click, focus the canvas (`tabIndex=0`) and request pointer lock. Pointer lock may be refused inside an iframe: catch the error and fall back to click-drag look. **Movement must never depend on pointer lock.** |
| dt in milliseconds, or speed multiplied by dt twice, makes the cat look frozen or teleport. | dt is in seconds (capped 0.05). Velocity × dt is applied exactly once. |
| Spawning inside a solid tile makes every direction blocked. | After loading a level or leaving a box, if the cat overlaps a wall, move it to the nearest free floor tile. |

**Input module (use as is):**

```js
// src/game/input.js: create once; keys never go into React state
const held = new Set();     // KeyboardEvent.code values currently down
const tapped = new Set();   // codes pressed since last frame (auto-repeat ignored)
const BLOCK = new Set(['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);

function typing(e) {
  const t = e.target;
  return !!t && (t.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName));
}
function onKeyDown(e) {
  if (typing(e)) return;
  if (BLOCK.has(e.code)) e.preventDefault();
  if (!e.repeat) tapped.add(e.code);
  held.add(e.code);
}
function onKeyUp(e) {
  held.delete(e.code);
  if (e.key === 'Meta') held.clear();   // macOS drops keyups while Cmd is held
  if (BLOCK.has(e.code) && !typing(e)) e.preventDefault();
}
export function clearInput() { held.clear(); tapped.clear(); }
export function installInput(onBlur) {
  const blur = () => { clearInput(); onBlur && onBlur(); };
  const vis = () => { if (document.hidden) blur(); };
  window.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('keyup', onKeyUp, true);
  window.addEventListener('blur', blur);
  document.addEventListener('visibilitychange', vis);
  return () => {
    window.removeEventListener('keydown', onKeyDown, true);
    window.removeEventListener('keyup', onKeyUp, true);
    window.removeEventListener('blur', blur);
    document.removeEventListener('visibilitychange', vis);
  };
}
export const isDown = (code) => held.has(code);
export function wasTapped(code) { const t = tapped.has(code); tapped.delete(code); return t; }
export function endFrame() { tapped.clear(); }
// mx: right +1 / left -1; my: forward +1 / back -1
export function moveAxes() {
  const mx = (isDown('KeyD') ? 1 : 0) - (isDown('KeyA') ? 1 : 0);
  const my = (isDown('KeyW') || isDown('ArrowUp') ? 1 : 0) - (isDown('KeyS') || isDown('ArrowDown') ? 1 : 0);
  return { mx, my };
}
```

Use `isDown` for held actions (movement, Shift = Tiptoe, holding E, holding Space to aim), and `wasTapped` for one-shot actions (E, F, Q, 1–5, Space tap, H, M, Esc/P). Call `endFrame()` at the end of every frame.

**Pointer lock (it may be refused; never let it throw):**

```js
export function tryPointerLock(canvas) {
  if (!canvas.requestPointerLock || document.pointerLockElement === canvas) return;
  try {
    const p = canvas.requestPointerLock();
    if (p && p.catch) p.catch(() => {});      // refused inside iframes or headless: fall back to drag-to-look
  } catch (e) { /* same fallback */ }
}
```

**Movement and camera (same yaw for both):**

```js
// grid: x = east, y = south; world: x = grid x, y = up, z = grid y
const { mx, my } = joystick.active ? joystick : moveAxes();
if (isDown('ArrowLeft')) state.yaw -= TURN_SPEED * dt;
if (isDown('ArrowRight')) state.yaw += TURN_SPEED * dt;
const fx = Math.cos(state.yaw), fy = Math.sin(state.yaw);   // camera forward on the ground
let dx = fx * my - fy * mx, dy = fy * my + fx * mx;          // camera-relative direction
const len = Math.hypot(dx, dy); if (len > 1) { dx /= len; dy /= len; }
// accelerate velocity toward (dx, dy) * formSpeed * (tiptoe ? 0.5 : 1); collide x, then y
// face = atan2(vy, vx), turned smoothly toward the velocity; cat.rotation.y = -face

// camera behind the cat, looking along forward (dist/height per form from levels.json forms.*.cam)
camera.position.set(cat.x - fx * dist, camHeight, cat.y - fy * dist);
camera.lookAt(cat.x + fx * lead, lookHeight, cat.y + fy * lead);

// mouse: moving right turns the view right
state.yaw += e.movementX * sensitivity;
```

Form speeds (m/s): Normal 3.7, Mini 2.7, Giant 2.4, Liquid 3.0, Shadow 4.0; Tiptoe halves speed. Values are in levels.json `forms`.

**Built-in controls self-test: `PH.debug.testControls()`**

Write this function. It must also run automatically when the URL contains `?selftest`.

1. **Setup**: load the Training level, place the cat on open floor away from walls, and freeze the dogs.
2. **Direction checks**: for each yaw in [0, π/2, π, −π/2, 0.8] and each key W/A/S/D:
   - Update the camera.
   - Read the **real three.js camera**: forward `f` = `camera.getWorldDirection()` with y set to 0, normalized; right `r` = `f × camera.up`.
   - Dispatch `new KeyboardEvent('keydown', { code })` on `window`.
   - Step the simulation 30 frames of 1/60 s, then dispatch the keyup.
   - Measure the displacement `d`. It must be longer than 0.3 m, and:
     - W: `dot(d, f) > 0.8·|d|`
     - S: `dot(d, f) < −0.8·|d|`
     - D: `dot(d, r) > 0.8·|d|`
     - A: `dot(d, r) < −0.8·|d|`
   - The model's world-space local +X axis points along `d` (dot > 0.8).
3. **Shift and Caps Lock**: repeat W with `{ code: 'KeyW', key: 'W', shiftKey: true }` plus a held ShiftLeft. It must move forward at half speed.
4. **No stuck keys**: after each keyup, 30 more frames move the cat less than 0.05 m.
5. **Blur clears keys**: hold D, dispatch a `blur` event on `window`, step 30 frames. The cat must not move.
6. **Mouse look**: feed a mouse movement with `movementX = +50`. The new camera forward must have turned toward the old right vector.
7. **Report**: print a pass/fail table to the console and return `true` or `false`. On failure, show a red "CONTROLS SELF-TEST FAILED" banner in the game.

## 3. Story and loop

The hero is **Miru**, a cream-and-orange stray kitten dreaming in a cardboard box. In the dream the universe is made of cans, guarded by the **Bureau of Woof Order**.

**Every level follows the same loop:** leave the box → sneak in → steal the main can → escape → return to the finish box and open the can → unlock a new ability → try it in the practice area → continue to the next level.

The cat never attacks; it hides, distracts, detours and uses its forms.

## 4. Miru

### Forms

Keys 1–5 select directly; Q cycles through unlocked forms. Use the stats from `forms` in levels.json.

| Form | Notes |
|---|---|
| Normal | Regains Wonder (10/sec) |
| Mini | Fits through `gap` tiles; spotted at 0.6× distance |
| Giant | Pushes heavy objects and presses plates; meow becomes a roar that scares dogs; loud and very visible |
| Liquid | Flows through pipes |
| Shadow | Only inside shade tiles; passes light fences; invisible to dogs; forced back to normal by light; can't use switches or carry cans |

**Wonder** (the energy meter):
- Max 100. You can't transform below 8, and at 0 the cat reverts to Normal.
- If there's no room to transform, refuse and say why.
- Transform feedback: a squash-and-stretch pop, a puff of fur particles and a small form icon pop-up (no larger than 72 px, at most 0.8 s, never stacking with a toast).

### Actions

- **Tiptoe** (Shift): half speed, silent; auto-peeks around corners when stopped.
- **Meow** (tap Space): radius-7 sound that dogs come to check.
- **Meow Throw** (unlocked by level 4): hold Space to aim, release to throw the sound up to 11 m ahead. 8 Wonder, 3 s cooldown. Next to an open seam, the sound comes out of the far end.
- **Interact**: left click, E or tap. Exactly one contextual action is offered at a time, as a small pill at the bottom center; if it's unavailable, it's grey with the reason.
  - Priority: the finish box while carrying the can beats "put the can down".
- **Hiding**: boxes (you only see out through a slit), walking plants, the Dream Bus.
- **Purr**: hold Interact near an unsuspecting dog to put it to sleep.
- **Items** (right click, one at a time):
  - Furball Decoy: runs off and lures dogs.
  - Fish Sticker: stuck on a dog from behind, it spins until dizzy.
  - Dried Fish: a fake scent.
- **Put the can down**: hold Interact while standing still; the can works as bait.

## 5. Cat Seams

- **Stitches**: discover a fishbone stitch within 4.8 m with line of sight.
- **Drawing**: tap Interact (or F) within 3.4 m of a stitch to start (the nearest is pre-selected), then tap its partner.
  - While drawing, the game slows to 0.3× for at most 2 real seconds. The seam's own timer runs on game time, so slow motion doesn't eat it.
  - Tapping empty space or right-clicking cancels.
- **Rules**: 20 Wonder (free in the Prologue and Training), max 8 m apart, 0.6 s to build, lasts 12 s, 2 crossings, one seam at a time.
- **Invalid attempts** explain why and cost nothing.
- **Crossing**: tap at the seam's mouth to get pulled through with a short grace period.
- **Dogs and seams**: dogs never know a seam's far end. Some dogs tape seams shut (25 s); the Mop Dog wipes stitches (unusable for 20 s).
- **Extreme Slip**: crossing with a dog within 1.9 m.

## 6. Dogs: Bureau of Woof Order

**States**: patrol → suspicious (yellow "?" diamond; a suspicion meter fills) → investigate the noise or scent spot → chase (red "!" triangle) → pounce (0.4 s wind-up) → search the last seen spot → return.

- Dogs know only what they see (a cone blocked by walls), hear, smell, or are told. **Never give them the cat's true position.**
- **Getting caught**: a funny line plus the reason, then respawn at the latest checkpoint with solved puzzles kept.
- **Breeds**:

  | Breed | Behavior |
  |---|---|
  | Sentry Shiba | Standard patrol |
  | Officer Sniffs | Tracks scent |
  | Officer Big-Ears | Hears twice as far |
  | Lamp Poodle | Its searchlight reveals the cat |
  | Captain Snooze | Sleeps until noise wakes it |
  | Alarm Corgi | Barks for reinforcements |
  | Armored Bulldog | Stands guard and turns slowly; stickers don't stick |
  | Sleepwalker | Blind; follows its route; only sound diverts it |
  | Mop Dog | Wipes seams |

  Use sight values from the reference: Shiba 7, Sniffs 5, Big-Ears 5.5, Poodle 8.5, Snooze 6, Corgi 6.5, Bulldog 6, Mop 3.5.
- **Alert levels** (hidden at 0):
  1. Commotion (on theft)
  2. Lockdown (once the can is far from its pedestal; some gates close)
  3. Reinforcements (after a chase lasts more than 7 s)
  4. Exit Search

## 7. Can Troubles (after the theft)

- **Burping Can**: burps every 9 s. Stand still for 1 s during the 1.8 s warning to soothe it.
- **Smelly Can**: releases scent every 7 s; walking through water washes the trail.
- **Moonlight Can**: you can be seen 1.35× farther.
- **Sleepwalking Can**: wanders when put down.

## 8. Levels (all data in levels.json, order: training → prologue → kitchen → laundry → museum → market → moon → escape)

- **Training: Kitty Boot Camp**
  - Opened from the title screen; always available.
  - Lends all forms and Meow Throw for this level only (`allForms`; not saved). Seams are free; getting caught returns you to the current station.
  - Stations: box and moving → Mini through a hole → seam across a low cabinet → Giant pushes a crate → Liquid through a pipe → Shadow through a light fence under a sweeping light → tiptoe past a Shiba (box, toy, furball) → Meow Throw lures an Armored Bulldog away from the door → steal the Training Can → goal box.
  - Each station's zone shows a short instruction and sets a checkpoint.
- **Prologue: The 3 A.M. Crime Scene** (living room): the steps from acceptance test 10. No penalties.
- **Level 1: The Sneezing Kitchen**
  - Reward: Giant. Trouble: Burping.
  - Before the theft: Mini Cat crawls through the cookie-jar tunnel for the Fishbone Handle; turn the handle between the fridge's sneezes.
  - After the theft: the floor becomes soup; ride the floating plates or use seams. A pot lid seals the hallway, leaving a Mini-only mug path.
  - Practice: Giant pushes bread and presses a spoon bridge.
- **Level 2: The Undersea Universe in the Washing Machine**
  - Reward: Liquid. Trouble: Smelly.
  - Hazards: sock boats, bubble wind, soap, and the washer's noise cycle.
  - Route to the can: Giant pushes the detergent bottle → seam to the control room → dryer switch builds the sock bridge → Mini goes through the filter to the vault.
  - After the theft: the spin stage changes every 30 s.
  - Practice: Liquid flows through the teapot.
- **Level 3: The Museum Where Dreaming Is Forbidden**
  - Reward: Shadow. Trouble: Moonlight.
  - Route to the can: Liquid turns off the sponge barrier → hide in plants from the Lamp Poodle → push the light-blocking board while the searchlight is away → take the can.
  - After the theft: Dream Bus, cycling gates, the Shy Door.
  - Practice: Shadow through a light fence.
- **Level 4: The Sky Market Where Rain Falls Upward**
  - Reward: Meow Throw. Trouble: Sleepwalking.
  - Collect three Fishbone Tickets, one per side path: Giant scale, Shadowfish Path, Mini cash drawer with coin bells.
  - After the theft: stalls fold every 5 s; reach the ferry box.
  - Practice: throw a meow at the teapot to lower the gangplank.
- **Final: The Canned Moon**: power three outer devices (Mini gear room, Liquid coolant pipe, Giant press), lure the gate dog away, enter the boss plaza.
- **Moon Deflation Escape**: carry The First Can of the Universe east ahead of the collapsing lid (0.42 m/s). Four segments: toast platforms, sock boat, Dream Bus past the last dog, then a seam into the original box.

## 9. Boss: Moon Governor Wondel

The Governor can't be hurt. **Trick it into opening its three Moon Lid Locks.**

**General rules:**
- Every attack has a ground telegraph and a recovery window.
- **Faults**: a catch is a fault and returns you to a safe spot with 2.8 s of protection. Three faults restart the phase; opened locks stay open.
- **Energy Nook**: Wonder regenerates faster inside, but after 6 s the Governor stomps you out.
- **Tape gun**: it tapes used outer seam stitches, with a 1.5 s warning, never two pairs at once.

**Phase 1:**
1. Stand on the lure line in front of the west reflector.
2. The Governor crouches for 1.35 s, then dashes along a red arrow. Dodge.
3. It hits the reflector and is stunned for 5.5 s.
4. Pull the northwest lever.

A failed attempt costs nothing.

**Phase 2:**
- New attacks:
  - **Searchlight Sweep**: quarters light up one after another; lit areas reveal you and block Shadow.
  - **Tail Swipe**: an arc; step out of it or hide behind low cover.
- How to beat it:
  1. Meow Throw near the projector to turn its head.
  2. As Shadow, go around behind it and stick the fish shadow on its tail.
  3. It chases its tail; press the ring-path switch.
  4. It runs a fixed ring and lights three pedals.
  5. It's dizzy for 7.5 s; pull the northeast lever.

**Phase 3:**
- New attacks: **Sniff Search** (checks old locations only) and **Shockwave** (red sectors in sequence; stand in green ones). A minion Shiba joins.
- How to beat it:
  1. Mini unlocks the cooling-room door.
  2. Liquid flows through the pipe to the pump. A cold zone (blue circle) appears for 20 s.
  3. A meow near or into the cold zone makes the Governor **walk straight into it**. It must not stop at a distance.
  4. Its helmet frosts over: blind for 7.5 s.
  5. Meow from the far side of the central latch. It blind-pounces at the sound, and if the sound is roughly behind the latch, the pounce auto-aims at the latch.
  6. It hits the latch and the shell cracks.
  7. Giant presses the south press, then pull the last lever.
- **Must not soft-lock:**
  - A missed blind pounce returns to the frozen state while frost remains.
  - Frost always melts over time in every state.
  - Starting a new phase removes the previous phase's devices.

**After all three locks open:** the Governor says "…Actually, I'm hungry too." Take the can and go to the Escape.

## 10. Endings and extras

- **Normal ending**: the can holds sunlight, a warm blanket and "You can sleep safely here." It was a stray kitten dreaming; human hands place a real can by the box.
- **Hidden ending**: with all five empty bowls, "Share a bite" with the Governor. Cats and dogs share a midnight snack, and the Bureau becomes the "Bureau of Midnight Snacks".
- **Results**: time, times spotted, times caught, falls, forms used, seams, Extreme Slips, plus a title (Cosmic Invisible Cat, Extreme Seam Artist, Soggy Cat, Walking Purist, Bureau Regular, Form Collector).
- **Easter egg**: after the ending, poke the empty can on the title screen nine times.
- No rewards twice.

## 11. Art style: animated-feature pet movie (IMPORTANT, replaces any toon or vinyl-toy look)

**The goal**: every frame should look like a still from a big-studio 3D animated movie about pets in a city apartment.
- **Fur**: soft and fluffy, the kind you want to touch.
- **Bodies**: chunky, rounded animals with big expressive eyes and eyelids that act.
- **Light**: warm cinematic light with a glowing rim on the fur.
- **Materials**: rich but believable wood, knit, fabric, ceramic and metal.
- **Depth**: soft depth haze.

This is a general visual style only. All characters, names and designs must be original; do not copy any existing film or franchise.

### Renderer

- **Output**: `outputColorSpace = SRGBColorSpace`, `toneMapping = ACESFilmicToneMapping` (exposure ≈ 1.0), physically based lights.
- **Image-based light**: generate an environment with `PMREMGenerator` from `RoomEnvironment` and set it as `scene.environment` (intensity tuned per level). It gives soft fill and reflections on glossy things.
- **Shadows**:
  - One shadow-casting directional key light, `PCFSoftShadowMap`. Map size: 2048 on desktop, 1024 on mobile.
  - Every character also gets a soft radial contact-shadow decal under its feet so it feels grounded.
- **Post-processing** (desktop; off in Reduced Effects):
  - Subtle ambient occlusion (small radius).
  - Bloom only on emissive things (threshold 0.9, strength ≈ 0.35).
  - A soft vignette and a gentle grade: warm highlights, slightly teal shadows.
  - Depth of field only on the title screen, story cards and results, **never during gameplay**.

### Fur (the most important part)

**Use reference-fur.js exactly.** It was tested on three.js r171: the body is always visible, strands show on the silhouette and the face stays clear.

- **Every furry part**:
  - Geometry: `new THREE.Mesh(buildFurGeometry(baseGeometry, furShells(quality), maskFn), makeFurMaterial({...}))`.
  - Quality: `furShells('high')` = 16 shells on desktop, `'mobile'` = 8, `'low'` = 1 (base only) in Reduced Effects.
- **Heads**: always pass a face mask, `faceMask(new THREE.Vector3(1, 0, 0), 38)`. The models face local +X. The mask removes fur around the eyes, nose and mouth so they are never buried.
- **Face features**: place eyes, nose, muzzle and mouth on the head surface; the eyes should bulge slightly out of it.
- **Spring lag**: every frame, call `setFurLag(mesh, localVelocity)` so the tips trail behind movement.
- **Debug**: expose `PH.debug.checkFur = () => checkFur(scene)`.
- **Never**:
  - write your own fur shader;
  - discard the base layer;
  - store per-shell data in `userData`;
  - use MeshStandardMaterial for fur (it has no sheen).
- **Shading**: sheen is built into the material. Add a warm rim/back light in the scene so backlit fur glows. No black outlines; the rim light and the fluffy silhouette separate characters from the background.
- **Fur settings** (`makeFurMaterial` options):

  | Part | color | root | tip | length | density |
  |---|---|---|---|---|---|
  | Miru body, head, ears, tail | #E9964F | #C97B3E | #FFD9AE | 0.045 (tail 0.06) | 140 |
  | Miru chest bib, muzzle, paws | #FFF1DC | #E6CFB0 | #FFFFFF | 0.04 | 150 |
  | Shiba | #E8954F | #B96D31 | #FFD6A8 | 0.045 | 140 |
  | Corgi | #EFA862 | #C08344 | #FFE0B8 | 0.04 | 140 |
  | Lamp Poodle (curly) | #F7F2EC | #D3C9BD | #FFFFFF | 0.085 | 70 |
  | Officer Sniffs, Big-Ears, Captain Snooze | breed color | darker | lighter | 0.04 | 140 |
  | Armored Bulldog (velvet) | #9AA0B4 | #6E7488 | #CFD5E4 | 0.015 | 180 |
  | Mop Dog's mop (yarn) | #EDE6DA | #BDB3A3 | #FFFFFF | 0.1 | 35 |
  | Governor (plush) | #C9CCD8 | #8F94A6 | #F4F2FF | 0.05 | 120 |

### Faces and acting

- **Proportions**: port reference-models.js, then make the characters chunkier and rounder: head ~1.35×, round belly, short legs, big paws. Squash and stretch on landing and transforming.
- **Eyes**:
  - Sclera, a colored iris with a radial procedural pattern, and a big pupil.
  - A separate cornea dome on top (MeshPhysicalMaterial, roughness 0, clearcoat 1, nearly transparent) that catches the environment highlights.
  - A painted catchlight so the eyes always sparkle.
  - Miru's iris is warm amber-green; dogs have brown irises.
- **Eyelids**: furry upper and lower lids on every character.
  - Blink every 3–6 s.
  - Lids react to state:

    | State | Face |
    |---|---|
    | Dog patrol | Half-lidded and bored |
    | Dog suspicious | One brow up, narrowed eyes |
    | Dog chasing | Wide-eyed, mouth open |
    | Dog asleep | Eyes closed |
    | Miru sneaking | Determined squint |
    | Miru surprised | Wide eyes |

  - Dogs also have expressive fur brows.
- **Mouths**: simple shapes, a pink tongue for panting dogs, and a small "w" mouth for Miru.

### Colors

- **Miru**: warm orange #E9964F, cream #FFF1DC, darker stripes #C97B3E, pink nose #F49AAE.
- **Dogs**:
  - Shiba: #E8954F with a cream chest.
  - Poodle: white with lavender accents.
  - Bulldog: blue-grey #9AA0B4.
  - Corgi: #EFA862 with white.
- **Accessories** (original designs):
  - A mint knitted patrol cap with ear holes and a fluffy pom-pom. The knit has a stitch normal map and sheen.
  - A brushed-metal fishbone badge (metalness 1, roughness 0.35).
  - A fabric collar with a tag.
  - A hand lantern with warm glass.
  - Oversized tape rolls.

### Environments: a pet's-eye miniature world

- **Scale and props**:
  - The camera is low; furniture feels huge.
  - Every level gets real furniture and props from its theme, never an empty box room.
  - Build every tile model (`m`) and every `decor` call as described in section 1. Indoor levels have ceilings.
  - Add a few extra small props of your own on top (books, slippers, mugs, cushions) where they don't block walkways.
  - Decorations never block walkways and add no collision.
- **Materials** are PBR with procedural canvas textures (albedo + roughness, and a normal map where cheap):
  - warm wood floor planks with grain and a slight sheen;
  - painted plaster walls;
  - woven fabric sofas and rugs (sheen);
  - glossy ceramic, brushed copper pots, glass.
- **Details**:
  - Rounded edges on everything (RoundedBoxGeometry, radius ≥ 0.04).
  - Small storytelling details: crumbs, a sock, scuffs, sticky notes.
- **Light**:
  - A warm golden key light (low angle, like evening sun or a lamp through a window).
  - Cool fill from the environment.
  - A strong warm back/rim light behind the characters.
  - Practical lamps are emissive meshes. Use at most 6 point lights per level.
  - Background: soft out-of-focus bokeh discs (sprites) and light fog, to layer the depth.
- **Per-level looks** (keep the hues from levels.json `pal`):

  | Level | Look |
  |---|---|
  | Training | Bright daytime playroom with soft mats. |
  | Prologue | Night living room: warm table lamp plus blue moonlight through the window. |
  | Kitchen | Morning sun, cream and butter yellow, copper pots, mint tiles. After the theft, the soup glows orange and a soft red alarm pulses. |
  | Laundry | Periwinkle underwater light with animated caustics on the floor, rising bubbles. |
  | Museum | Teal moonlight, amber display lights, polished floors with reflections. |
  | Market | Sunset peach and lemon; the upward rain streaks catch the light. |
  | Moon and Escape | Silvery tin, cream moonlight, starry indigo sky. |

- **Readability rules (gameplay beats beauty)**:
  - Dog vision cones are soft gradient decals on the floor, always readable.
  - Stitches, seams, the main can and usable objects glow softly.
  - The cat is never lost in darkness: keep a minimum fill light.
  - Night levels are moody but never murky.
- **Particles**: dust motes in light beams, bubbles, petals, stardust, fur puffs on transforms.

### Cat Seam visuals

| State | Look |
|---|---|
| Stitch | A floating cream fishbone (spine, 3 ribs, tail fin) bobbing over a slowly rotating mint (#86E0C2) dashed ring |
| Preview | An arched line of real-looking thread stitches; coral-red crosses when invalid |
| Open seam | An upright tear in dream fabric (deep purple velvet with a starry inside), cross-stitched edges, opening like a zipper |
| Taped | An X of glossy tape with a "no entry" sign |

### Camera and performance

- **Camera**: third-person behind the cat; distance and height per form (levels.json `forms.*.cam`). Walls push it in; fade the cat if the camera gets too close.
- **Performance**:
  - Target 60 fps on a mid-range laptop at 1080p, with fewer than 300 draw calls.
  - When the frame rate drops, reduce in this order: fur shells, then AO, then shadow size, then switch to Reduced Effects.

## 12. UI

**Style:**
- Rounded sticker-style cards with a 3 px bottom shadow.
- Font: "Fredoka" (Google Fonts).
- Colors: night #231a2e, panel #33263f, cream #fbeed6, tuna #7fd0e6, yolk #f6c453, alarm #ef5d50, mint #8fc3b4.

**HUD:**
- **Top-left**: form icon, form name and the Wonder bar.
- **Top-center**: the goal bar (18 px) plus a small yellow arrow pointing toward the goal.
- **Top-right**: status pill ("Unnoticed" / "A dog is suspicious" / "Being chased!" with a circle, diamond or triangle shape), the alert chip (hidden at 0) and the pause button.
- **Situational chips**: Tiptoeing, seam time and uses, can-trouble countdown, item, tickets, boss locks and faults.
- HUD buttons never take keyboard focus (section 2).

**Messages:**
- **Hint toast**: only one at a time, max 2 lines, 15 px, max width 560 px, just under the goal bar. A new one replaces the old; each tutorial hint shows only once.
- **Interaction prompt**: one 15 px pill at the bottom center, hidden when there's nothing to do.
- **Sound captions**: a direction arrow at the screen edge only.
- The center of the screen stays clear.

**Form buttons** (bottom-right, desktop and mobile):
- Use the icons from reference-form-icons.js. The Liquid icon is a cat melted into a puddle.
- Show only unlocked forms, with the hotkey number in a corner.
- The current form's button floats and bobs; forms unusable right now are dimmed.

**Mobile:**
- Left half: floating joystick. Right half: drag to look, tap to interact.
- Buttons: Interact (big round), Meow, Tiptoe, Item, plus the forms.
- In portrait, ask the player to rotate the phone.

**Key guide:** bottom-left, grows as abilities unlock; H hides it.

**Menus:**
- **Title**: Start/Continue, Training (Tutorial), Select Level, Settings.
- **Level Select**: Training always open; the rest unlock in order, with ✓, best time and collectible counts.
- **Pause**:
  - Sliders: music volume, sound-effects volume, camera sensitivity.
  - Toggles: mute, captions, reduce shake, reduce flashes, goal hints, reduced effects, show dog vision cones, longer boss telegraphs.
  - Buttons: back to checkpoint, restart level, back to title, clear progress (needs two clicks).
  - Opening any menu clears held keys.
- **Other screens**: caught, story cards (tap for the next line), results, endings.

## 13. Audio

- Start audio from the Start button; offer "Retry Audio" if it fails. The game must be playable muted.
- **Music**: load each track only when needed, crossfade between tracks (never stack two) and pause in background tabs.

  | Where | File |
  |---|---|
  | Prologue, Training, outer Moon, endings | bgm_four_silent_feet.mp4 |
  | Level 1 | bgm_l1_kitchen.mp4 |
  | Level 2 | bgm_l2_laundry.mp4 |
  | Level 3 | bgm_l3_museum.mp4 |
  | Level 4 | bgm_l4_market.mp4 |
  | Boss and escape | boss_forbidden_can_of_stars.mp4 |

- **Sound effects**: synthesize them all with Web Audio: meows, roar, purr, a sound per transform, footsteps, splashes, barks, suspicion, pounce, burp, bells, pushing, levers, seam open/close, grabbing the can, an unlock chord. Seam actions play the next note of a scale.

## 14. Accessibility and feel

- Dog states use shape plus color.
- Options to reduce flashes and shake; respect the system's reduced-motion setting.
- Doorway assist: nudge the cat into openings it almost hits head-on.
- Always explain why an action isn't possible.
- Switch to reduced effects automatically when the frame rate is low.
- Console debug: `PH.debug.state()`, `PH.debug.testControls()`, `PH.debug.checkFur()`, `PH.debug.props()`; `PH.cheat = true` unlocks all forms.

## Build steps

**Work mode**:
- Go through the steps in order **without waiting for me**. After each step, run its tests.
- If a test fails, fix it before moving on. Never skip a failing test.
- When you can't continue in this turn, stop and report:
  - the step you are on;
  - each test with pass/fail and the self-test outputs;
  - what comes next.

  I will reply "continue".

1. **Core**:
   - the engine shell (section 1);
   - the input module and movement exactly as in section 2;
   - `PH.debug.testControls()` and the follow camera;
   - the Prologue map from levels.json with simple grey materials;
   - HUD and toast rules, saving.

   Pass tests 1–6, 11 and 12. **Do not start the art until the controls test passes.**
2. **Look**:
   - the movie-style renderer;
   - Miru with reference-fur.js, the face mask, eyes and eyelids (section 11);
   - the Prologue's tile models, `decor`, ceiling and lighting.

   Pass tests 7, 8 and 9, then run tests 1 and 12 again.
3. **Abilities**: forms, Wonder, form buttons, interaction system, boxes and plants, pickups, then the Cat Seam system. Pass test 10.
4. **Dogs**: ported models with fur, face masks and expressions; perception, state machine, catching, checkpoints, alert levels, can troubles. Run tests 7 and 8 for every breed.
5. **Levels**: the Training level, then Levels 1–4 with their tile models, `decor`, practice areas and music. Play each level's critical path yourself and run test 9 in each.
6. **Finale**: the Canned Moon, the three boss phases (including the no-soft-lock rules), the Escape, endings, collectibles and the easter egg.
7. **Polish**: particles, mobile controls, accessibility options, performance fallbacks. Run every test one last time.

===== END =====

---

## 修 WASD 用（WASD 還是壞掉時，整段貼給 Base44）

```
WASD movement is broken. Fix it by following section 2 of the spec exactly:
1. Replace all keyboard handling with the input.js module from section 2: window listeners in the capture phase, e.code only (never e.key or keyCode), keys in a module-level Set (never React state), cleared on blur, visibilitychange and when any menu opens.
2. Make sure only one engine and one requestAnimationFrame loop exist (React StrictMode mounts effects twice; the cleanup must cancel the loop and remove listeners).
3. Use the camera-relative formula from section 2 with the same yaw that places the camera; the model faces local +X, so rotation.y = -atan2(vy, vx).
4. HUD buttons must not take focus (tabIndex -1, preventDefault on pointerdown). Show "Click to play" when document.hasFocus() is false. Movement must not depend on pointer lock.
5. Remove OrbitControls, PointerLockControls, KeyboardControls and any physics engine from the cat's movement.
Then run PH.debug.testControls(), paste the full table, and fix until every row passes. Also check by hand with Shift held and with Caps Lock on.
```

## 修毛皮用（貓或狗身體不見、臉被毛蓋住、看起來像塑膠時貼）

```
The fur is wrong. Replace your fur code with reference-fur.js exactly (section 11):
1. Build every furry part with buildFurGeometry(baseGeometry, furShells(quality), maskFn) and makeFurMaterial({...}) using the settings table in section 11. Do not write your own fur shader, never store per-shell data in geometry.userData (clone() shares it), never use MeshStandardMaterial for fur.
2. Every head gets faceMask(new THREE.Vector3(1, 0, 0), 38) so the eyes, nose and mouth are never covered.
3. Expose PH.debug.checkFur = () => checkFur(scene) and make it return true.
4. Take screenshots of Miru from the front, the side and behind. From the front both eyes, the nose and the mouth must be clearly visible. Describe what you see and fix until it matches section 11.
```

## 修房間用（房間空空的、看得到天空、家具都是方塊時貼）

```
The rooms are empty boxes. Follow section 1 ("Tile models" and "decor") and section 11 ("Environments"):
1. Build every tile model m (wall, block, gapblock, sofa, table, counter, rack, basket, fence, cloudwall, rim, pillar, water) as the furniture described in the table, never as a plain textured box. Keep the collision exactly as it is.
2. Run every level's decor function with your own implementation of the B kit, and build each call as a finished prop at that position and size.
3. Indoor levels get a ceiling at wall height that does not cast shadows; no sky inside rooms.
4. Make PH.debug.props() report decorCalls, decorBuilt, tileModels and ceiling, and make decorBuilt equal decorCalls.
5. Take a screenshot of the Prologue from the start box and list the props you can see.
```
