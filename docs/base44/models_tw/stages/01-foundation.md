## 第一階段：基礎（規格書第 21 章 stage 1）

不用附圖。把下面 ```` 框裡的英文整段貼給 Base44。

````
STAGE 1 — FOUNDATION (spec chapter 21, stage 1). Build only this stage, then stop and report.

TECH (keep for every stage):
- React only for pages, menus and the HUD. The game itself is plain three.js in src/game/ (no @react-three/fiber). Never put per-frame positions in React state; the HUD reads a snapshot about 10 times a second.
- Fixed simulation step of 1/60 s, rendering with requestAnimationFrame. Clamp dt to 0.1 s, at most 5 sub-steps per frame. Pause the game when the tab is hidden.
- All numbers live in src/game/data/tuning.js. No magic numbers in other files.
- All on-screen text in English. Free to play, no login, no external APIs.
- Keep the /models test page.

TUNING (src/game/data/tuning.js):
- Colliders (vertical capsules, used instead of the meshes for everything): normal radius 0.17, height 0.50; tiny radius 0.06, height 0.16.
- Speed: normal 2.2 m/s, sneak (hold Shift) 1.1 m/s, tiny 1.65 m/s. Turn smoothly toward the move direction.
- Wonder energy: max 100. Normal +10/s, tiny -3/s. Not counted while paused.
- Transform pop: 0.35 s (pass it to miro.update as morph).
- Camera distance: normal 2.3 m, tiny 1.2 m (giant 3.2 m later), changing smoothly.

TEST ROOM (route /, after a title screen "Purrfect Heist: Midnight Bites of Taiwan" with a Start button):
A 10 x 8 m storybook arcade-front room: graybox shapes with the matte materials from kit.js, warm lamp light, outer walls, a long bench and a wooden counter. Miro spawns next to a cardboard box (createBox).
- Counter hole: the counter has a 0.22 m high gap underneath, 0.6 m deep. Only tiny fits.
- Wall hole: a tunnel 1.5 m long, 0.22 m high and 0.3 m wide through an inner wall into a small side room. Only tiny fits.
- A ramp up to a 0.4 m platform (this game has no jumping).
- Paw-print decals on the floor leading to the holes.
- Store the holes as data: each hole has two safe points just outside its ends where a normal cat fits.

COLLISION:
- Walls and props are boxes with an optional clearance (empty height under them). The cat passes under a box only if its collider height is less than the clearance.
- Circle-vs-box on the floor plane, sliding along walls. Use sub-steps so the tiny cat never passes through thin walls. The cat never sinks into the floor and never ends up inside a wall.

FORMS (normal and tiny are both unlocked in this stage):
- Q cycles the unlocked forms; 1 = normal, 2 = tiny.
- Before growing, test the full target collider. If there is no room: stay tiny, show "Not enough room to grow" for 1.5 s, use expression 'scared' for 0.4 s, and spend nothing.
- If energy reaches 0 while tiny: grow if there is room; if not, move the cat smoothly (0.5 s) along the hole to the nearer safe point, then grow. Never move it through a wall.

CAMERA:
- Low third-person camera behind Miro, looking slightly down. Hold the left mouse button and drag to orbit; no pointer lock, and the cursor hides only while dragging. Pitch stays between about 5 and 45 degrees down; never a top-down map view.
- Near walls: pull the camera in (sphere cast or several rays) and lift it a little, so it never goes inside the cat, a wall or the floor.

INPUT:
- Keyboard uses e.code (KeyW, KeyA, KeyS, KeyD, ShiftLeft, KeyQ, Digit1, Digit2, Escape). W moves away from the camera, S toward it, A to the screen's left, D to the screen's right. Clear all held keys on window blur and on visibilitychange, so the cat never keeps walking by itself.
- Esc opens a pause menu (Resume, Restart).
- Touch / tablet: the left half of the screen is a virtual joystick for moving; dragging on the right half looks around; buttons on the right: Form and Sneak. Each finger keeps its job until it lifts.

MIRO:
- Use createMiro from src/game/models/miro.js. Every frame: update({ form, moving, sneak, morph, expression }), with expression 'alert' near a hole entrance, otherwise 'neutral'.
- Only the capsule collides; the tail and ears never block movement.

HUD (small, bottom-left): current form icon and name, the wonder energy bar and one hint line. Only show unlocked things.
Debug panel (toggle with the Backquote key, off by default): FPS, position, form, energy, collider, and a button that sets energy to 5.

DONE WHEN (test these and report honestly):
1. WASD directions are correct from every camera angle, and the cat stops when keys are released or the window loses focus.
2. Walking into walls at any angle never passes through and never gets stuck.
3. Normal cannot enter either hole; tiny goes through both.
4. Pressing Q or 1 inside a hole is refused with the message, and no energy is spent.
5. Running out of energy inside the tunnel moves the cat to the nearer safe point and turns it normal.
6. The camera never goes through walls or into the cat.
7. The touch joystick and the look drag work at the same time.

Then reply with: 1) files changed, 2) what is playable, 3) tests run with results, 4) tests not run, 5) known issues. Don't start stage 2 (the dog).
````
