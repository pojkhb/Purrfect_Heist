## 第七階段：九份燈影山城（規格書第 15 章）

**送之前：在 Code 分頁把 `docs/base44/models_tw/scenery_jiufen.js`、`docs/base44/models_tw/jiufen.js` 整份貼進同名的空檔，存檔。**

附圖：`ref/jiufen-map.png`、`ref/jiufen-overview.png`、`ref/jiufen-stairs.png`。把下面 ```` 框裡的英文整段貼給 Base44。

````
STAGE 7 — LEVEL "Jiufen Lantern Hill" (spec chapter 15). Build only this level, then stop and report. Keep earlier levels working. Don't edit anything in src/game/models/.

I added src/game/models/scenery_jiufen.js and src/game/models/jiufen.js myself. Read their headers. buildJiufen(THREE) returns a 22 x 16 m hill town with THREE heights: floors (y 0 / 1.2 / 2.4), ramps (stone stairs), colliders with real heights, zones (shadow bands, light zones, eaves), parts (curtain, teahouse) and patrols. jiufen-map.png labels every point.

HEIGHTS (new): ground height = the ramp under Miro if any, else the floor rect under him. Step height 0.25: a box whose top is less than 0.25 m above the feet never blocks. All actors (Miro, dogs, the camera target) use this. Dogs path-find across stairs (nav nodes get the floor height). Sight and sound use 3D positions. The camera never goes below the floor height under it and pulls in on the stairs instead of sinking. Your camera-occluder rule (starts below 1.6 m, reaches 1.2 m) is measured from the floor height under that body, not from 0, so walls on the upper terraces still pull the camera in. No jumping and no falling: parapets block the edges.

LEVEL DATA (src/game/data/levels/jiufen.js, same pattern as Shenkeng, reusing setKit.js, anchorGuard.js and the Shadow band code: anchors J1-J3 with their heights, checkpoints J0/J1/J2, look/applyNight/fitSunShadow(sun, 11, 8), set.update(t)).
Abilities when entering: Normal, Tiny, Giant, Liquid, Shadow, Cat Seam, meow. Reward: Meow Projection. The level never requires it.
Dogs: Lulu the bulb poodle with a searchlight (createDog 'lulu', patrols.lulu, upper level) and Ashou (patrols.ashou, the middle loop). At most these two.

SHADOW BANDS:
- As Shadow, Miro can only move inside zones.shadow bands of his level. A band part covered by an active zones.light is too bright: refuse entering it ("Too bright!") and turn Miro back to Normal if a light switches on over him.
- Demo at the start (band B0 by the entrance box, demoLight always on): caption "Strong light stops your shadow."
- The shade curtain (points.curtainCrank, Normal, E): lowers it over 1.5 s (parts.curtain.setDrop 0 -> 1). While down, 'curtainLight' is off, so band M1 is fully dark: a shadow shortcut from the west stairs to the centre stairs. Checkpoint J1. The normal stairs and platforms are always an alternative.
- Lulu's searchlight: her lamp is on 3 s, off 2 s (a fixed readable rhythm, the beam turns with lookYaw). The lit cone is a light zone, and she sees Miro inside it up to 7 m even in Shadow form. There is always at least one dark waiting spot she never sweeps (the end of band M1).

THE TEAHOUSE: the front door is shut from outside ("Closed for the night"). Ways in: the service hole on its east wall (Tiny or Liquid), or J2 (under the eaves <-> inside behind the window). From inside, E at points.teahouseDoorInside opens the door (parts.teahouse.setDoor eased, remove dyn['teahouse.door']).

THE CAN: a glowing can (no burps, no scent). While carried, dogs see Miro from 2 m farther. In Shadow form the glow shrinks to a small symbol and that bonus goes away, but Miro is still detectable. After the theft: caption "The taro-ball can is gone!"; Lulu now sweeps the old shadow bands (U1 under the eaves and M1) with her beam; Ashou: if he WITNESSED a full seam traversal (saw Miro go in and come out), he walks the real route to guard outside the known exit (never standing on the landing point). Changing the pair makes that knowledge useless.

FINISH: the level ends at the return-terrace box (points.finishBox, a second createBox on the lower east terrace), not at the entrance box. Routes: the normal stairs down, J3 (middle platform -> return terrace), or shadow shortcuts.

REWARD (once): in the finish box the can opens, the far teapot (points.teapotEcho) meows first, then Miro learns Meow Projection, caption "You learned Meow Projection!". Practice: hold Space (or long-press the Meow button) to aim, a target ring on the visible ground within 8 m; release to make a meow sound there (a SoundHeard at the target, not at Miro). Then the results screen.

BOWLS: the bowl on the teahouse window sill (parts.bowlWindow). Change the bowl counter everywhere to "Empty bowl clue x/5" (tutorial, Lukang, Anping, Shenkeng, Jiufen), stored across levels for now in memory. Shenkeng says 4/4 today; make it 4/5 and make the results line use the same count.
MENUS: Shenkeng results get "Next: Jiufen Lantern Hill"; add Jiufen to the level list.

TESTING (light): build and lint plus one short script: the ground height at the top and bottom of each stairs; band M1 is blocked by curtainLight until the curtain is down; a route from the can to the finish box exists without Meow Projection and with any one J pair sealed. Everything else "not run".

Then reply with: 1) files changed, 2) what is playable, 3) tests run with results, 4) tests not run, 5) known issues. Don't start the next level.
````
