## 第六階段：深坑氣味迷局（規格書第 14 章）

**送之前：在 Code 分頁把 `docs/base44/models_tw/scenery_shenkeng.js`、`docs/base44/models_tw/shenkeng.js` 整份貼進同名的空檔，存檔。**

附圖：`ref/shenkeng-map.png`、`ref/shenkeng-overview.png`、`ref/shenkeng-valve.png`。把下面 ```` 框裡的英文整段貼給 Base44。

````
STAGE 6 — LEVEL "Shenkeng Scent Maze" (spec chapter 14). Build only this level, then stop and report. Keep earlier levels working. Don't edit anything in src/game/models/.

I added src/game/models/scenery_shenkeng.js and src/game/models/shenkeng.js myself. Read their headers. buildShenkeng(THREE) returns the 20 x 14 m set like the other levels, plus zones (windW, windE, under, water), scent (event graph points), pipes (P1, P2), patrols for two dogs and parts (valve, fan, barrel, flagsW, flagsE). shenkeng-map.png labels every point.

LEVEL DATA (src/game/data/levels/shenkeng.js, same pattern as Anping, reusing src/game/world/setKit.js, the dogs array and your sealing/escape-route code (share it instead of copying it a third time): colliders, occluders, nav graph, anchors S1-S3, checkpoints S0/S1/S2, look/applyNight/fitSunShadow(sun, 10, 7), set.update(t)).
Abilities when entering: Normal, Tiny, Giant, Liquid, Cat Seam, meow. Reward: Shadow. The level never requires Shadow.
Dogs: Bibi the sniffer (patrols.bibi) and Paopao the mop dog (createDog 'paopao', patrols.paopao). No shared knowledge.

LIQUID PIPES (P1: box side <-> closed side yard, P2: can corner <-> valve room):
- As Liquid, E at a pipe end -> a controlled 1.2 s traversal (Miro hidden, a small bubble icon moves along a hidden line) -> out at the other end, facing away from the wall, camera restored behind Miro.
- Check before entering that Miro has enough wonder to finish (no going below 0 inside). Captures can't happen during the traversal. A dog standing at the exit only shows a warning.

WIND AND SCENT (event graph, no fluid simulation):
- The fan in the side yard (points.fanSwitch, Normal form, E) turns the wind on or off (parts.fan.setSpin, parts.flagsW/flagsE.setWind show it).
- The wind valve in the valve room (points.valveLever, Normal, E) switches LEFT/RIGHT (parts.valve.setLever 0/1): LEFT sends scent to the west decoy, RIGHT to the east decoy. The valve is hidden behind the big barrel until Giant pushes it (points.barrelPush, E or walking into it as Giant): parts.barrel.setSlot 0 -> 1 over 1.2 s, blocker = parts.barrel.aabb(k).
- Scent pulse: a ScentClue at a position (a soft swirl icon on the ground). With the fan ON it travels source -> scent.windNode -> the chosen decoy over 2 s and lands there; with the fan OFF it lands at the source. Only Bibi reads scent: she investigates where the clue LANDED, never Miro's live position.
- Opening demo: at the start, one scripted scent pulse from a tofu crate drifts to a decoy and Bibi goes there, caption "Bibi follows the smell, not you. The wind decides where it goes."
- Checkpoint S1 when the valve is first set after the barrel moved.

THE CAN: the main can under the exhaust hood (points.mainCan). This is a scent can, not a burping can: every 10 s it pulses (2 s warning: the can glows and a swirl grows), and the pulse becomes a ScentClue at Miro's position (then the wind rules above). No burps in this level.
After the theft: caption "The tofu can is gone!", Bibi checks the hood corner first.

PAOPAO THE MOP DOG: she only cleans anchors that a dog has discovered and that aren't in use. Before cleaning: a mop sound and a mop icon for 1.5 s, then mode 'wipe' for 3 s at the anchor, then that anchor is closed for 8 s. While she wipes she looks down (she can't see Miro), so Miro can slip past. She never cleans every anchor at once.

ROUTES BACK: S3 to the exit side alley by the box; P2 into the valve room, then S2 into the side yard, then P1 to the box; or the bridges over the canal (the canal itself blocks walking). If the scent sends both dogs to the exit area, the P1 route still reaches the box.

REWARD (once): opening the can makes Miro's shadow stand up first, then Miro becomes Shadow, caption "You learned Shadow!". Shadow practice: a short dark band on the floor near the box (add a 'shadow band' data zone from points.box towards points.S0, 3 m long): as Shadow, Miro can only move inside shadow bands; leaving a band turns him back to Normal. Then the results screen.
Shadow tuning: wonder -8/s, speed 1.8 m/s, flat (collider height 0.05), seen only from 2 m.

COLLECTIBLE: the bowl behind the tofu stall (parts.bowlWindow, "Empty bowl clue 4/4").
MENUS: Anping results get "Next: Shenkeng Scent Maze"; add Shenkeng to the level list.

TESTING (light): build and lint plus one short script: with the fan ON and the valve RIGHT a pulse lands at decoyE; with the fan OFF it lands at the source; the pipe refuses entry with too little wonder; Bibi's investigate target is the landing point. Everything else "not run".

Then reply with: 1) files changed, 2) what is playable, 3) tests run with results, 4) tests not run, 5) known issues. Don't start the next level.
````
