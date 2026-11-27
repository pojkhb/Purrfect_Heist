# 新版三關：給 Base44 的訊息

照順序做，一次一步。

## 第一步：送這則（只建三個空檔，很便宜）

````
Create these empty files, each containing only the line // placeholder : src/game/models/scenery_tw.js, src/game/models/baihe.js, src/game/models/fort.js. Don't import them anywhere, don't run any checks, do nothing else.
````

## 第二步：在 Code 分頁貼四個檔（不花點數）

每個檔都是 Ctrl+A 全選、貼上、存檔：

| Base44 裡的檔案 | 貼上這個檔的全部內容 |
|---|---|
| `src/game/models/scenery_tw.js`（新的空檔） | `docs/base44/models_tw/scenery_tw.js` |
| `src/game/models/baihe.js`（新的空檔） | `docs/base44/models_tw/baihe.js` |
| `src/game/models/fort.js`（新的空檔） | `docs/base44/models_tw/fort.js` |
| `src/game/models/jiufen.js`（舊的，整份蓋掉） | `docs/base44/models_tw/jiufen.js` |

## 第三步：送這則（大改，一次做完）

附圖：`ref/v2-jf_map.png`、`ref/v2-bh_map.png`、`ref/v2-ft_map.png`。

````
BIG CHANGE: THE GAME IS NOW THREE LEVELS. Keep every shared system, replace the levels, then stop and report.
LANGUAGE: everything the player sees is English (buttons, captions, HUD, menus). New strings go in localization.js.
Don't edit anything in src/game/models/ (I paste those files myself).

NEW MODEL FILES (already pasted; read their header comments first). Each builder returns the same kind of set object as before: root, colliders, dyn, zones, pipes, points, anchors, patrols, lights, parts, look, size, update(t); Jiufen and Baihe also have floors/ramps; "merged" is only a count.
- src/game/models/scenery_tw.js: shared pieces (the builders import it themselves).
- src/game/models/jiufen.js: REPLACED. buildJiufen(THREE) is now the TUTORIAL "Jiufen: First Bite" (32 x 24 m, three heights).
- src/game/models/baihe.js: buildBaihe(THREE), "Baihe: Lotus Dream" (48 x 36 m, one raised street).
- src/game/models/fort.js: buildFort(THREE), "The Golden Fort", the finale (50 x 46 m). Its boss-arena names match the old vault (partitionSet/partitionAabb, control1, fan, confL/confR, console2, rigW/rigE, sideLever, pedal, console3, finalLever, vaultDoor), so reuse the boss code.

1) LEVEL LIST: Jiufen (tutorial), then Baihe, then The Golden Fort. Remove the old tutorial (midnight arcade), Lukang, Anping, Shenkeng, the old Jiufen and the vault finale from the level list and delete their level data and flow files. Keep every shared system they introduced: forms, dog AI and modes, sealing and the escape-route guard, paw prints and water washing, seams, pipes, shadow bands, floors/ramps/step height, the camera occluder rule, checkpoints, results, touch controls, pause menu, credits. Old model files may stay unused. If the free-roam night market demo exists, keep it.
2) SIZES: every set is centred on 0, 0. Grids, walkable bounds, camera limits and fitSunShadow(sun, size[0] / 2, size[1] / 2) come from set.size. Use applyNight(THREE, scene, set.look). Camera far plane at least 150.
3) ABILITY PROGRESSION:
- Tutorial: Miro tastes all four forms. Each ability can in the tutorial unlocks its form at once, for this level only. Cat Seam and meow are learned here and kept.
- After the tutorial results only Normal, Cat Seam and meow remain. Last caption: "The taste fades... find the real cans in Baihe."
- Baihe: C1 = Tiny can, C2 = Giant can, C3 = Liquid can. Carry a can (one at a time) back to a box (points.boxB1 or points.boxB2) and open it there: that form is unlocked for good (the open-can transaction, once). When all three are open, Shadow unlocks too ("Your shadow wakes up!") and the level is won.
- Finale: everything is unlocked.
4) TUTORIAL "Jiufen: First Bite": follow the jiufen.js header zone by zone. One dog (Ashou), only in zone 7; zones 1-6 are safe. Checkpoints CP1..CP8 (respawn at the point). Each zone shows a short caption the first time.
  1 "Move, look around, press E to read the sign" (points.sign).
  2 Tiny can (points.canTiny), then "Squeeze through the tiny hole." Growing inside zones.tinyHole: "Can't stretch here, meow!"
  3 Giant can (points.canGiant): louder footsteps and more wonder drain. Push the cart (walk into its west end or E at points.cartPush): parts.cart.setSlot 0 -> 1 over 1.2 s, blocker parts.cart.aabb(k). The stairs open.
  4' Liquid can (points.canLiquid). The teahouse back door says "Locked." Flow into the drain (pipes P1).
  4 Out of the pipe. Liquid turns back to Normal only inside zones.recovery ("Stand in the ring to change back").
  5 Shadow can (points.canShadow). As Shadow follow the eave band (zones.shadow 'eave') under the two low rails across the gap. The swinging lantern lights zones.light 'swing' on a cycle (2.5 s on, 2.5 s off; parts.swing.setLit). A lit Shadow turns Normal. Normal on the ledge (zones.fall): "Oops!" and back to CP6, never a capture.
  6 Seam S1a <-> S1b through the tea-crate wall (anchors have free: true: the first seam costs no wonder).
  7 Ashou patrols around the taro stall. Baskets (zones.hide) hide Miro unless Ashou is within 1 m and facing him. E at points.potLid makes a noise (radius 7). E at points.mainCan takes the taro can (carrying). After the theft Ashou guards points.ashouGuard, facing laneG.
  8 Choose a lane down: laneT (Tiny under the counter), laneL (Liquid: pipes P2), laneS (Shadow under the rail, band zones.shadow 'laneS', lamp zones.light 'laneLight' 2 s on / 3 s off with parts.laneLamp.setLit), laneG (Giant pushes parts.crate 0 -> 1 over 1.2 s, blocker parts.crate.aabb(k)). E at points.finishBox with the can: results.
  Bowl 1 of 2: parts.bowlWindow.bowl.
5) BAIHE "Lotus Dream": follow the baihe.js header.
  Dogs: ashou (sight; tapes seams he saw used), bibi (sniff; follows paw prints while Miro carries a can), paopao (mop; wipes discovered seams).
  Interactions:
  - I1 cart at the foot of the hill stairs (Giant, parts.cart, like the tutorial).
  - I2 sluice (E at points.sluiceUse): parts.sluice.setOpen 0 -> 1; zones.water 'dike' washes prints while open; it closes after 20 s.
  - I3 wind chimes (E at points.chimeUse): parts.chime.ring(t), a sound with radius 8.
  - I4 the barn's Tiny hole (points.barnHole <-> barnHoleIn).
  - I5 and S2 seam pairs.
  - I6 steam vent: parts.vent.setSteam cycles warn 1 s, on 3 s, off 4 s; zones.steam blocks sight like the old steam.
  - I7 towel rail (points.towelRope / towelDrop, like before).
  The firelight zones.light 'fire' cuts shadow bands. Checkpoints cpStart, cpVillage, cpField, cpTunnel, cpStreet, cpDeck, cpB2 are saved when Miro first reaches each one. Bowl 2 of 2: parts.bowlWindow.bowl.
6) THE GOLDEN FORT: follow the fort.js header.
  Outside, three devices open the gate:
  - M1: Giant stands on points.m1Pad for 1 s; parts.m1.setDown 0 -> 1.
  - M2: Tiny presses E at points.m2Hatch; parts.m2.setOn(true).
  - M3: Liquid goes through pipes 'm3pipe', then Normal presses E at points.m3Use; parts.m3.setActive(true), setDir(1).
  When all three are done: parts.gate.setOpen eased, remove dyn 'gate.gate', and Lulu starts patrols.lulu.
  More outside:
  - Energy snacks: E at points.energyC1 / energyC2 refills wonder (once per checkpoint).
  - I1 towel, I2 chimes, I3 cover crate (Giant pushes parts.cover 0 -> 1).
  - Dogs: ashou (west), bibi (north and east).
  - Checkpoints: F0, cpWest, cpNorth, cpEast, F1 (just inside the gate).
  Inside: the boss rules and phases 1-3 carry over with this set's points.
  - Phase 1: the mirror panel is the old partition, plus the control hatch. On unlock: "The mirror catches the moonlight. Lock 1 open!"
  - Phase 2: the fan nook (pipe fanPipe), confL / confR, console2.
  - Phase 3: rigs, bands, side lever, pedal, console3, final lever.
  - Checkpoints phase1 / phase2 / phase3.
  After the three locks: parts.vaultDoor.setOpen eased, remove dyn 'vaultDoor.door'. E at points.mainCan takes the last can, then the Warden's question. If both bowls were found, offer "Share a bite" / "Keep going". Then the ending (there is no evacuation any more) and the final results.
TESTING (light, to save credits): build and lint plus one script. It checks that each set builds, plus:
- Tutorial: Tiny reaches points.tinyHoleE, and Normal cannot reach points.CP3.
- Baihe: Tiny reaches points.barnHoleIn, and points.stairsTop is unreachable while the cart blocks the stairs.
- Fort: points.gateInside is unreachable while the gate is closed.
Everything else "not run"; I will play it.
Then reply with: 1) files changed and removed, 2) what is playable, 3) tests run with results, 4) known issues.
````
