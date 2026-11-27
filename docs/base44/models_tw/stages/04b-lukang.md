## 第四階段 b：鹿港麵茶巷（規格書第 12 章）

**送這則之前，先在 Base44 的 Code 分頁建立兩個檔案（不扣點數）：**
1. `src/game/models/scenery_lukang.js`：內容是 `docs/base44/models_tw/scenery_lukang.js` 整份（Ctrl+A、Ctrl+C，貼上，存檔）。
2. `src/game/models/lukang.js`：內容是 `docs/base44/models_tw/lukang.js` 整份。

附圖：`ref/lukang-map.png`、`ref/lukang-overview.png`。把下面 ```` 框裡的英文整段貼給 Base44。

````
STAGE 4b — LEVEL "Lukang Noodle-Tea Lane" (spec chapter 12, P0). Build only this, then stop and report. Keep the tutorial working. Don't edit anything in src/game/models/.

FIRST, a fix for the tutorial too: the camera should only pull in for walls, shop fronts, columns, houses, doors and pieces taller than 1.2 m. Never for benches, counters, stools, tables, plants, crates, carts, the ceiling or lamps (the camera may pass through those; they are below or above its path).

I already added two model files myself: src/game/models/scenery_lukang.js and src/game/models/lukang.js. Read their header comments first. buildLukang(THREE) returns the whole 16 x 12 m set: root, colliders (world AABBs with clearance), dyn blockers, points, anchors K1-K3, patrol, lights, parts, look, update(t). lukang-map.png labels the spots.

LEVEL DATA (src/game/data/levels/lukang.js, validated at load like the tutorial):
- Geometry and colliders come from buildLukang. Look: setupStoryLook(THREE, renderer, scene, set.look), applyNight(THREE, scene), fitSunShadow(sun, 8, 6) (both from scenery.js); call set.update(t) every frame.
- dyn['backDoor.door'] blocks while the back door is locked. dyn['panel.panel'] blocks once the door panel has dropped.
- Anchors from set.anchors (use createAnchor for each; forward and landing given). Checkpoints L0 / L1 / L2 from set.points. Spawn at points.spawn, box at points.box (createBox).
- Navigation: build the waypoint graph from the free floor (for example a 0.5 m grid filtered by the colliders for the dog's radius, plus A*). Ashou never fits the narrow passage or the tiny holes. Patrol loop = set.patrol.
- Abilities in this level: Normal, Tiny, Cat Seam, meow. Giant is the reward and is NOT usable before the level is won.

FLOW:
1. Start at the box (L0). Caption "Footsteps... Ashou patrols the lane." The drying racks are cover.
2. Use K1 to reach the cabinet side, go Tiny through the tiny hole into the storeroom, E takes the fishbone latch (createLatch). Checkpoint L1. HUD shows a latch icon.
3. Lure Ashou: meow, or E at the bell (parts.bell.ring(t)) makes a sound (radius 7 m) that he investigates.
4. The back door: E with the latch, in Normal form ("Too small to lift the latch" if Tiny), opens it (parts.backDoor.setOpen eased over 0.6 s) and removes its blocker.
5. E at points.mainCan takes the flavor can (carrying = true). A broadcast caption: "The can is gone! Woof Order alert!" (alert level 2).
6. The burping can: every 12 s the can puffs up (2 s warning: the can swells and glows pink), then BURP: a sound event at Miro (radius 6 m) and a short puff of pink powder. Holding E for 1.5 s during the warning soothes it and delays the burp by 6 s, once per cycle.
7. The door panel: 3 s after the can is taken, parts.panel.setWarn(true, t) for 2 s, then it drops over the back door (parts.panel.setDrop eased 0 -> 1, then enable its blocker). Never drop it on Miro: if Miro is under it, wait.
8. Escape routes back to the box (all must stay possible): the yard tiny hole into the alley; K2 to the courtyard, then the gate; K3 to the south, then the narrow passage to the box; or simply luring Ashou around.
9. E at the box while carrying opens the can (see REWARD).

ASHOU AFTER THE THEFT (one dog only, no reinforcements):
- He first goes to the empty can stand and sniffs (CanMissing), then checks seam anchors where Miro was SEEN using a seam, or a seam he saw open.
- Sealing: only an anchor he knows about, only when he is not chasing. He walks to the anchor, mode 'tape' for 3 s (tape = progress), then it is sealed for 8 s (anchor update sealed: true, the pair can't be used or created). Getting caught, a towel, or Miro being seen interrupts it.
- Escape-route guard: before sealing, check that Miro still has a legal route to the box without that anchor; if not, cancel and investigate instead.
- The towel: E at points.towelRope drops the towel (parts.towelRail.towel). If Ashou's head is within 0.8 m of points.towelDrop, he gets the towel over his eyes for 3 s (towel = true, blind), then 6 s of immunity. One towel per checkpoint.

REWARD (the open-can transaction: only after a successful return with the can, granted once, never twice):
- Miro hops into the box, the can opens with a warm glow, and Miro grows Giant so the box sits on his head like a hat (fun moment), caption "You learned Giant!".
- Giant practice (still in Lukang): the wooden cart blocks the alley nook. As Giant, walk into the cart or press E at points.cartPush to shove it 1.2 m; behind it is a sticker (points.giantNook). Then the results screen.
- Giant tuning: collider radius 0.42, height 1.4, speed 1.5 m/s, wonder -15/s, camera 3.2 m. Growing tests the full collider like Tiny -> Normal.

CHECKPOINTS: L0 entrance, L1 latch taken, L2 courtyard safe spot after the theft (stores the can, the burp timer, Ashou's state, sealed anchors, door and panel state, all from the same moment).
COLLECTIBLES: the bowl in the courtyard window (parts.bowlWindow.bowl, "Empty bowl clue 2/4"), the sticker in the giant nook.

MENUS:
- The tutorial results screen gets "Next: Lukang Noodle-Tea Lane". The title screen gets a simple level list (Tutorial, Lukang). Saving comes later.
- Credits button on the title screen: "Made with Base44", "three.js — MIT License" with the full text of node_modules/three/LICENSE copied exactly, and "All characters, art and levels are original."

TESTING (keep it light to save credits): no big harness. Run the build and lint plus one short script that checks: every anchor pair is under 8 m with free landing points; with the panel down and any one K pair sealed, at least one route from the can to the box still exists (Tiny counts: the yard hole is always open); the burp warning and soothe timing. List everything else under "not run"; I will playtest.

Then reply with: 1) files changed, 2) what is playable, 3) tests run with results, 4) tests not run, 5) known issues. Don't start the next stage.
````
