## 第五階段：安平熱氣庭院（規格書第 13 章）

**送之前：在 Code 分頁打開 `src/game/models/scenery_anping.js` 和 `src/game/models/anping.js`（之前建的空檔），分別把 `docs/base44/models_tw/scenery_anping.js`、`docs/base44/models_tw/anping.js` 整份貼上存檔。**

附圖：`ref/anping-map.png`、`ref/anping-overview.png`、`ref/anping-steam.png`。把下面 ```` 框裡的英文整段貼給 Base44。

````
STAGE 5 — LEVEL "Anping Steam Courtyard" (spec chapter 13). Build only this level, then stop and report. Keep the tutorial and Lukang working. Don't edit anything in src/game/models/.

I added src/game/models/scenery_anping.js and src/game/models/anping.js myself. Read their header comments. buildAnping(THREE) returns the whole 18 x 14 m set like buildLukang, plus zones (steam, shade, bright, water), patrols for two dogs and parts (stove, cart, bellows). anping-map.png labels every point.

LEVEL DATA (src/game/data/levels/anping.js, validated at load, built the same way as Lukang by reusing your src/game/world/buildSet.js and src/game/ai/gridGraph.js: colliders, occluder rule, nav graph, anchors A1-A3, checkpoints A0/A1/A2 from points, look/applyNight/fitSunShadow(sun, 9, 7), set.update(t) every frame).
SMALL FIX FOR ALL LEVELS: a checkpoint respawns Miro at its map point (Lukang points.L1/L2, Anping points.A0/A1/A2, and so on), in Normal form, not where Miro happened to stand when it was saved. The bowl label is a running count out of 5 for the whole game ("Empty bowl clue x/5"; tutorial, Lukang, Anping, Shenkeng and Jiufen have one each).
Abilities when entering: Normal, Tiny, Giant, Cat Seam, meow. Reward: Liquid. The level never requires Liquid.
Dogs: Ashou (patrols.ashou) and Bibi the sniffer (createDog 'bibi', patrols.bibi). They don't share knowledge: each dog only knows what it saw, heard or smelled.

STEAM (stove in the north lane): cycle = 1 s warning (parts.stove.setSteam('warn')), 3 s on ('on'), 5 s cooldown ('off'). While 'on', zones.steam blocks every sight line that passes through it (dogs can't see in, out or across). When it ends, dogs only update from legal sight again (no remembered position).
- The bellows (points.bellows, under the cabinet, Tiny only): E starts the next steam burst right away (warning first). Usable during the cooldown only. parts.bellows.pump(t) while pressing.
- After the can is taken the rhythm changes to 1 s warning, 2.5 s on, 3.5 s off, with a caption "The steam is faster now!" and a small arrow over the stove.

FOOD CART (rail with two slots, state enum LEFT/RIGHT, no free physics):
- Giant pushes it: walk into its west end or press E at points.cartPush. It slides from LEFT to RIGHT in 1.2 s (parts.cart.setSlot eased 0 -> 1), and back the same way from its east end. The cart blocker is parts.cart.aabb(k) (update it while moving).
- Anchor A2a sits on the cart: it only works when the cart is exactly in slot RIGHT (use parts.cart.anchorAt(1)); otherwise it shows dim with "The cart must be in place".
- Checkpoint A1 when the cart first reaches RIGHT.

PAW PRINTS AND BIBI:
- After the can is taken, Miro leaves a paw print decal every 0.5 m (not while Liquid or inside the box). Prints last 20 s.
- Bibi follows prints: she sniffs (mode 'sniff') at the oldest print she finds and walks the trail forward at patrol speed. She never knows Miro's live position from prints.
- Walking through zones.water (the basins) washes the paws: no prints for 6 s, and the trail ends at the basin.
- Steam hides Miro from sight but not the prints.

THE CAN: the main can sits on the confiscation table (points.mainCan). It is a burping can like Lukang (same burp and soothe rules). Taking it: alert caption "The confiscated can is missing!", Ashou checks the table first, Bibi starts the trail.
Two-dog rule: never send both dogs to the same narrow doorway at the same time; at most one tight spot with both dogs near it.

ROUTES BACK TO THE BOX: through the confiscation room door into the steam lane and the gateway, or A3 to the side yard, or the eave corridor, then the basins or the courtyard. Escape-route guard and sealing rules are the same as Lukang (Ashou seals anchors he saw used).

REWARD (open-can transaction, once): Miro opens the can in the box and turns into Liquid (jelly), caption "You learned Liquid!". Liquid practice: E at points.teapotEntry as Liquid -> 0.8 s flow -> out at points.teapotExit. Then the results screen.
Liquid tuning: wonder -6/s, speed 1.4 m/s, collider radius 0.2 height 0.12, it can only use flow points (no free flowing through walls).

COLLECTIBLE: the bowl under the eaves (parts.bowlWindow, the third of five bowls).
MENUS: Lukang results get "Next: Anping Steam Courtyard"; add Anping to the level list.

TESTING (light): build and lint plus one short script: the cart slot and A2a stay in sync; a sight line through the steam zone is blocked only while 'on'; prints stop after the water zone; a route from the can to the box exists with any one A pair sealed. Everything else "not run".

Then reply with: 1) files changed, 2) what is playable, 3) tests run with results, 4) tests not run, 5) known issues. Don't start the next level.
````
