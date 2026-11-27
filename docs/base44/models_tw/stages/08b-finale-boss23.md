## 第八階段 b：最終章（BOSS 第二、三階段＋拿罐＋撤離＋結局）（規格書第 16.4～17 章）

不用貼檔。附圖：`ref/vault-map.png`、`ref/warden-moves.png`。把下面 ```` 框裡的英文整段貼給 Base44。

````
STAGE 8b — FINALE: boss phases 2 and 3, the vault, the evacuation and the endings (spec chapters 16.4-17). Build only this, then stop and report. Keep everything else working. Don't edit anything in src/game/models/.

NEW BOSS MOVES (warden modes):
- Sniff for the cat: mode 'sniff' + an investigate marker; he goes to the latest cat SOUND or SCENT event position, never to Miro's live position.
- Searchlight: mode 'searchlight', 1 s warning, then a light band sweeps the ground. It cuts shadow bands like a light zone; a Normal cat is only found by real sight.
- Tail sweep: mode 'tailSweep' with sweep 0 -> 1 over 1.2 s (tail raised, an arc drawn on the ground first); being inside the arc when it fires = one try lost. Walking out of the arc is enough (no jumping).
- Order shockwave (optional, at most once per phase 3 cycle): mode 'shockwave', 1.4 s sector warning, the marked sectors hit in order; standing in a safe sector is enough. No jump rings, no QTE.

PHASE 2 "The scent system can blame the wrong one" (sniff + fewer lunges):
1. The east inner pipe opens (pipes 'fanPipe': pipeOut -> pipeIn into the fan room). As Liquid, flow in.
2. In the fan room, Normal, E at points.fanUse toggles the outlet LEFT/RIGHT (parts.fan.setDir 0/1, setSpin(true)). LEFT sends a fake scent to the north box (confL), RIGHT to the south box (confR); small symbols drift along the path.
3. The Warden goes to check that box (parts.confL/confR.setOpen 0 -> 1): behind it a sensor line lights up (setSensor(true)) and console C2 is usable for 5 s (8 s in assist mode): parts.console2.setActive(true).
4. Miro reaches console C2 (points.console2) with the other seam pair or the walkway, E: lock 2 opens. Never teleport onto the boss.
- A wrong direction can be set again; the decoy scent regenerates (nothing is used up). The pipe exit is a safe spot; dangers are previewed before arrival.

PHASE 3 "Turn order into sharing" (searchlight + some tail sweeps):
1. The two light rigs are on (parts.rigW/rigE.setOn(true), zones.light). Console C3 is north.
2. Project a meow to the marked area (points.meowTarget, a ring on the floor): the Warden turns his head and light toward it. If he can see the real Miro he ignores fake sounds; break line of sight first.
3. While his light points away, Shadow Miro follows the shadow band (zones.shadow P3a, P3b) to behind console C3.
4. Normal again, E at the side lever (points.sideLever, parts.sideLever.setLever 1): this arms the pedal; stepping on the pedal (points.pedal) latches it (parts.pedal.setDown(1, true)) — no need to keep standing on it.
5. The Warden seals the exit he knows about; Miro switches to the other seam pair or the walkway to the final lever (points.finalLever, E): lock 3 opens.
- Windows: 5 s standard, 8 s in assist mode. A failure always returns to a redoable state; never leave two blocked routes.

THE VAULT AND THE CAN: when all three locks are open the Warden stops attacking (mode 'yield', expression 'embarrassed'), the cage lifts, the vault door opens (parts.vaultDoor.setOpen eased, remove its blocker). E at points.mainCan takes the last can. The Warden asks: "Why does every can have someone waiting to eat together?" If all 5 bowls were found, show the choice "Share a bite" / "Keep going" (stored). Both continue to the same calm evacuation.

EVACUATION (its own checkpoint at points.evacStart; failing here never replays the boss):
- The ring gate in the north-east opens (parts.evacGate.setOpen, remove the dyn.evacGate array). The Warden takes off his gear (unequipped: true, expression 'relieved') and holds up a tilting rack near the vault (just animation).
- The east lane has four short memory zones (zones.memory Z1-Z4: narrow alley, steam corridor with parts.stove steam on a slow cycle, wind path with flags, lantern terrace with a shadow band). Each shows its name once. Only learned abilities; no new skills; no harsh countdown: each change starts when Miro reaches it.
- The bridge planks fold away one by one AFTER Miro has crossed (parts.bridge.setOut 0 -> 1 behind him, then enable dyn.bridge). E at points.finalBox: results + ending.

ENDINGS (spec chapter 17, skippable, captions):
- Normal: the last can holds a patch of sunlight and a warm blanket; the dream streets light up one by one; Miro wakes in the cardboard box and two hands set down a real pet-safe can. Caption: "Some journeys are about finding someone to eat with."
- Share (only if chosen): the Warden takes off his uniform and shields the box from the wind; caption "The Night Snack Order is founded."
- Then the final results: total time, times spotted, captures, seams, bowls, a title. Footer: "The magic flavor cans are fictional. Real pets should eat pet-safe food."

TESTING (light): build and lint plus one short script: each phase's window opens only after its trigger; locks stay open after a phase restart; the bridge only folds behind Miro; the share choice appears only with 5 bowls. Everything else "not run".

Then reply with: 1) files changed, 2) what is playable, 3) tests run with results, 4) tests not run, 5) known issues.
````
