## 第四階段 a：教學關「紙箱宵夜站」（規格書第 11 章）

**先送 `send/06-scenery.md`（建立 scenery.js），等它回「scenery.js created」再送這則。**

附圖：`ref/scenery-arcade.png`（教學站要長這樣）。把下面 ```` 框裡的英文整段貼給 Base44。

````
STAGE 4a — TUTORIAL LEVEL "Cardboard Box Snack Stop" (spec chapter 11). Build only this, then stop and report. Keep stages 1-3 working.

FIRST, fixes:
- The seam exit preview must NOT create a second WebGL context (tablets refuse it). Render it with the main renderer: setViewport + setScissor + setScissorTest into a corner, then restore.
- Put every player-facing text string in src/game/data/localization.js (English only for now; a language switch comes later).
- Keep the current test room as a debug-only level "sandbox", reachable from a button in the debug panel.

LEVEL DATA: make the tutorial a typed level in src/game/data/levels/tutorial.js (id 'tutorial', spawn, anchors, interactables, patrol, checkpoints), built from the current room: 10 x 8 m, a fictional arcade front at midnight (not a real station). Validate it at load like the anchors.
- Layout: north = a map wall and the practice-can rack; middle = the long bench (cover) and a toy ball; south = the spawn box with the tutorial can beside it, and the counter with the gap under it; east = the doorway where Ashou starts behind cover.
- Anchors: T-A behind the bench <-> T-B beside the counter; T-C beside the can rack <-> T-D just outside the box. Remove the test-only anchors, the crate and the side-room pair from this level.
- Collectible: an empty bowl behind the bench (E to pick up, "Empty bowl clue 1/4"). Easy to see, easy to skip.

LOOK: dress the tutorial with src/game/models/scenery.js (piece + place, see its header). The attached image shows the target. Keep your validated room colliders; use each piece as the visual for the graybox it replaces, at the same size, and add the colliders of any new decoration to the room data (never put decoration on a walkable path, a hole, a landing point or the patrol route).
- floor style 'tile'; north wall = three shopFront pieces (signs '宵夜|#2F4A6B|#f6e7c8', '紙箱站|#9c3b2a|#f6e7c8', '豆花|#3E6E8E|#f6e7c8') with the mapBoard on the middle one; south edge = a row of column pieces; ceiling over the room; 3 bulb pieces (light: 2.5, at most 4 point lights in the level).
- counter piece for the counter (gap 0.22), bench piece, canRack piece for the practice-can rack, doorway piece (indigo curtain) for the east door, ramp + deck pieces for the ramp and platform, createToyBall for the toy ball.
- A few stools, crates, plants and scooters along the walls as decoration.
- Use plain matte walls (plasterWall) for any other wall, including the inner wall with the tunnel.

TUTORIAL STATE MACHINE (stepId in level data; a step advances only when its objective is done, never on a timer; the objective text sits top-left, a one-line hint under it):
0 "Look around and follow the paw prints." Done after walking 2 m and turning the camera (mouse drag or touch look).
1 "Eat the tutorial can." E at the can beside the box: Miro happy + cheekPuff, caption "You learned Tiny! Press Q or 2." Tiny is unlocked for good (failing later never removes it). Checkpoint T1. Until now only Normal exists and the form HUD is hidden.
2 "Go Tiny and slip under the counter." Paw prints lead to the gap. Done when Miro comes out on the far side as Tiny.
3 "Open a Cat Seam: press R, pick T-A, then T-B, then step through." The seam HUD and the R hint appear only now. This first seam is free. Ashou only walks far away by the door in this step and cannot catch Miro. Done after one traversal.
4 "Ashou is coming. Hide under the counter as Tiny." Ashou walks to the counter and pokes his nose under it (mode 'sniff', 3 s), caption "Sniff... sniff...". Normal perception rules apply: if he really sees Miro he chases, and a capture sends Miro back to T1 to repeat this step. Done when he leaves without seeing Miro.
5 "Push the toy ball to lure Ashou away, then take the practice can." E next to the ball rolls it 2 m; when it stops it makes a sound (radius 6 m) and Ashou investigates that spot. E at the rack takes the can: carrying = true, checkpoint T2. Taking it raises the alert to level 1 "Stir": Ashou checks the empty rack, then investigates sounds. No sealing in this level.
6 "Bring the can back to the box." E at the box while carrying: Miro hops in, the can opens with a warm glow, and a hand-drawn Taiwan map unfolds: "Map unlocked!" Then the results screen.

CHECKPOINTS: T0 spawn, T1 learned Tiny, T2 holding the practice can. A checkpoint snapshot stores Miro's position, form, energy, step, carried can, collected bowl, discovered anchors and Ashou's state. A capture restores the latest snapshot exactly (2 s protection, no leftover chase).

RESULTS SCREEN: time, times spotted, captures, seams used, bowls found, a fun title (for example "Quiet Paws" for zero captures). Buttons: Replay, Back to title. Small footer: "The magic flavor cans are fictional. Real pets should eat pet-safe food."

TITLE SCREEN: Start now begins the tutorial. Add a short opening caption: "Midnight. The night-snack lights are fading... Miro is hungry."

CAPTIONS: every important sound also shows a caption, so the level can be finished with the sound off.

TESTING (keep it light this time to save credits): do NOT write a big test harness. Run the build and lint, plus one short script that walks the state machine through steps 0-6 by calling its objective handlers and checks the T1/T2 snapshot restore. List everything else under "not run"; I will playtest it myself.

Then reply with: 1) files changed, 2) what is playable, 3) tests run with results, 4) tests not run, 5) known issues. Don't start stage 4b (Lukang).
````
