## 第八階段 a：最終章（潛入＋BOSS 第一階段）（規格書第 16.1～16.3 章）

**送之前：在 Code 分頁把 `docs/base44/models_tw/scenery_vault.js`、`docs/base44/models_tw/vault.js` 整份貼進同名的空檔，存檔。**

附圖：`ref/vault-map.png`、`ref/vault-overview.png`、`ref/warden-moves.png`。把下面 ```` 框裡的英文整段貼給 Base44。

````
STAGE 8a — FINALE "The Moving Night-Snack Vault City": infiltration + boss framework + boss phase 1 (spec chapter 16.1-16.3). Build only this, then stop and report. Keep earlier levels working. Don't edit anything in src/game/models/.

I added src/game/models/scenery_vault.js and src/game/models/vault.js myself. Read their headers. buildVault(THREE) returns the 26 x 22 m city: colliders, dyn blockers (some are arrays), ring (the plaza rail), zones, pipes, points, anchors A-D and parts (gates, power box, lift, cage, partition, control box, consoles, levers, pedal, light rigs, confiscation boxes, fan, bridge, vault door). vault-map.png labels every point. The boss model is createWarden from src/game/models/warden.js (its modes are in MODEL RULES).

LEVEL (src/game/data/levels/finale.js, same pattern as Jiufen, reusing setKit.js, anchorGuard.js, the pipe ride and the Meow Projection aim; the city is flat (one floor at y 0). Look/applyNight/fitSunShadow(sun, 13, 11)). Also rename src/game/juifen.js to src/game/jiufen.js (typo) and fix its imports. All abilities are unlocked (Normal, Tiny, Giant, Liquid, Shadow, Cat Seam, Meow Projection). No can is carried before the boss. One seam pair at a time, as always.

INFILTRATION (four outside devices, their own ids, never reset by the boss fight):
1. Tiny into the power box hatch (points.powerHatch, E): parts.power.setOn(true), the city gate opens (parts.gate1.setOpen eased, remove dyn['gate1.gate']).
2. Liquid through the duct (pipes 'duct': ductA -> ductB, same rules as the Shenkeng pipes), then E at points.gateSwitch: gate 2 opens.
3. The guard (Ashou, points.guardStart) waits by the lift. Lure him with Meow Projection (for example to points.lureSpot); normal dog AI.
4. Giant on the lift pad, E at points.liftButton: parts.lift.setRaise 0 -> 1, then a controlled 1.5 s ride over the rail to points.liftLanding (camera follows). Checkpoint F1 there.
5. Cutscene (skippable): the Warden (createWarden) stands at points.bossStart, the cage drops (parts.cage.setDown 0 -> 1), caption: "You can't bring chaos back to the streets." Phase 1 starts.

BOSS RULES (all phases):
- The goal is to open three vault locks, not to hurt the boss. HUD: three lock icons, the current task, and 3 tries (paw icons).
- A capture / hit costs one try: Miro respawns at the phase's safe point (points.phase1/2/3) with 2 s protection. Losing the third try restarts the current phase with 3 tries; finished phases stay finished (parts.vaultDoor.setLock(i, true) stays on).
- Each new mechanism gets a short skippable camera hint + caption the first time.
- The move picker uses a table per phase and progress, never fully random, never the same unbeatable move twice in a row. At most one main attack plus one low-intensity movement threat at a time. No minions.
- Sealing: the boss can seal one discovered anchor for 8 s (move 'tape'), never all; before sealing check that a seam pair or a walkway still reaches the current task.
- Boss moves (warden modes): Lunge: mode 'windup' 1.4 s with a ground arrow, locks the target position at launch, then 'lunge' in a straight line (no turning), stops at walls. Tape seal: tool raised + the anchor blinks 3 s. (Phase 2-3 moves come in the next stage.)
- Assist mode (setting, default off): every action window lasts 8 s instead of 5 s.

PHASE 1 "Even a lockdown has holes" (lunge + tape only):
1. The partition starts at slot A covering the control box (parts.partitionSet(0), blocker parts.partitionAabb(k)). Giant pushes it (walk into it / E at its east face) to the guide slot B in 1.2 s, revealing the control box.
2. Back to Normal, Miro shows himself; the Warden confirms the position and winds up a lunge.
3. Miro sidesteps or uses a seam. If the lunge path hits the partition's east face while it sits in slot B, the Warden crashes: mode 'stunned' for 5 s (stars), a window.
4. During the window, Tiny into the control box hatch (points.controlHatch, E): lock 1 opens (parts.vaultDoor.setLock(0, true)), caption "Lock 1 open!". Checkpoint at points.phase2.
- If the window is missed, lure him again; the partition stays usable (it never breaks). Crashing into walls gives nothing.
- Expression: 'stern' normally, 'confused' when stunned.

AFTER PHASE 1: stop and report. (Phases 2-3, the vault, the evacuation and the endings come in stage 8b.) Add "Finale" to the level list (unlocked after Jiufen).

TESTING (light): build and lint plus one short script: the infiltration devices open the right blockers in order; a lunge locks its target at launch; a crash only stuns when the partition is in slot B; three failures restart phase 1 with 3 tries. Everything else "not run".

Then reply with: 1) files changed, 2) what is playable, 3) tests run with results, 4) tests not run, 5) known issues.
````
