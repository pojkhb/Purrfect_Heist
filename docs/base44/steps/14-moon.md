## 14 — The Canned Moon (outer area)

附圖：`scene-moon.png`

````
Add the final level's outer area. The boss comes in the next steps. Reuse all systems.

Look (scene-moon.png): a giant tin can on the moon at night: matte silver-lilac tin walls, cream flagstone floor, butter-yellow trims, an indigo starry sky with a big blue planet, stardust, a central round arena behind a rim wall. Keep the arena center free of light shafts so boss telegraphs stay readable.

LEVEL MAP CARD: moon  (31 x 27 tiles, 1 tile = 1 m. x = column (east), y = row (south). Tile (c,r) covers x c..c+1, y r..r+1. Positions below are in meters, so (2.5,5.5) is the center of tile column 2, row 5.)

     0123456789012345678901234567890
  0  ###############################
  1  #HHHHHH......HHHHHH......HHHHH#
  2  #H....H......HHHHHH......H...H#
  3  #H....H......MMMMM.......H...H#
  4  #H....H....MMJJP,,MM.....H...H#
  5  #H....H..MM,%,J,,,,,MM...H...H#
  6  #HHcHHH.MM,,,%,,,,,,,MM..HHHHH#
  7  #.......M,,,,,,,,,,,,,M.......#
  8  #......M,,,,,,,,,,,,,,,M......#
  9  #......M,,,LL,,,,,,LL,,M......#
 10  #.....M,,,,,,,,,,,,,,,,,M.....#
 11  #.....M,,,,,,,,,,,,,,JJJM.....#
 12  #.....M,,,,,,,,o,,,,,J,JM.....#
 13  #.....M,,,,,,,,,,,,,,JJJM.....#
 14  #.....M,,,,,,,,,,,,,,,,,M.....#
 15  #CC.CcCM,,,,,,,,,,,,,,,M%%%%%c#
 16  #......M,,,LL,,,,,,cc,,M......#
 17  #.......M,,,,,,,,,,,,,M.......#
 18  #.......MM,,,,,,,,,,,MM.......#
 19  #........MM,,,,,,,,,MM........#
 20  #..........MM,,,,,MM..........#
 21  #............MM..M............#
 22  #.............................#
 23  #.............................#
 24  #.............................#
 25  #.............................#
 26  ###############################

Tile legend:
  '#' = solid (blocks movement), height 3.2 m - looks like: wall
  'H' = solid (blocks movement), height 2.4 m - looks like: counter/block
  '.' = floor
  'M' = solid (blocks movement), height 2.6 m - looks like: moon rim wall
  'J' = solid (blocks movement), height 1.3 m - looks like: counter/block
  'P' = solid (blocks movement), height 0.9 m - looks like: counter/block
  ',' = floor
  '%' = light fence: only Shadow Cat passes, height 1.2 m, does NOT block sight - looks like: light fence
  'c' = gap: ONLY Mini Cat can pass under it, height 1 m, crawl gap under it 0.34 m - looks like: low furniture with a crawl gap underneath
  'L' = solid (blocks movement), height 0.55 m - looks like: counter/block
  'o' = solid (blocks movement), height 3 m - looks like: pillar
  'C' = solid (blocks movement), height 1 m - looks like: counter/block
Shadow areas (Shadow Cat can move here): x 10-14 y 5-9; x 24-30 y 13-18 (plus every light-fence tile)

Start: (11.5,24.5) hidden inside box "home", camera facing north

Objects:
  - Cardboard box "home" at (11.5,24.5) - safe hiding spot
  - Cat Seam stitch "L1a" at (7.5,19.5) pairs with "L1b" disabled when flag "bossOn"
  - Cat Seam stitch "L1b" at (4.5,14.3) pairs with "L1a" disabled when flag "bossOn"
  - Cat Seam stitch "L2a" at (12.4,1.5) pairs with "L2b" disabled when flag "bossOn"
  - Cat Seam stitch "L2b" at (19.6,1.5) pairs with "L2a" disabled when flag "bossOn"
  - Cat Seam stitch "L3a" at (23.5,22.5) pairs with "L3b" disabled when flag "bossOn"
  - Cat Seam stitch "L3b" at (17.6,22.6) pairs with "L3a" disabled when flag "bossOn"
  - Cat Seam stitch "BA" at (9.5,16.5) pairs with "BB" usable only when flag "bossOn" (already discovered)
  - Cat Seam stitch "BB" at (9.5,8.5) pairs with "BA" usable only when flag "bossOn" (already discovered)
  - Cat Seam stitch "BC" at (21.5,16.5) pairs with "BD" usable only when flag "bossOn" (already discovered)
  - Cat Seam stitch "BD" at (21.5,8.5) pairs with "BC" usable only when flag "bossOn" (already discovered)
  - Heavy push object "label" (label, height 1.6) moves between tiles (3,15) / (3,13) - Giant Cat only
  - Switch "gear" (gear) at (3.5,3.5), hold 1.5s sets flag "gear" - needs mini form
  - Liquid pipe "cpipe" from (25.5,7.5) to (26.5,4.5)
  - Switch "cool" (valve) at (27.5,3.5), hold 1.2s sets flag "cool" - Liquid can use it
  - Pressure plate "press" at (25.5,21.5) radius 1 - pressed by giant form sets flag "press"
  - Gate "agate" (gate) on tiles (15,21) (16,21): closed until flag "devices", closes when flag "bossOn"
  - Searchlight "elamp" mounted at (27,12.4), lit circle radius 1.7 sweeping (26.5,13.9) -> (26.5,16.4) every 7s off after flag "bossOn"
  - Trigger zone "zBoss" rect x 13-18, y 18.6-20.9 - triggers rule "startBoss" needs flag "devices" not when flag "bossOn"
  - MAIN CAN pedestal at (15.5,4.5), player stands at (15.5,5.5), hold 1s needs flag "locks3"
  - Switch "lever1" (lever) at (11.5,6.6), hold 0.8s sets flag "lock1" needs flag "lever1ready" only visible when flag "p1"
  - Switch "proj" (proj) at (13.5,5.5), hold 1s only visible when flag "p2" - reusable - triggers rule "bossProj"
  - Switch "pathsw" (button) at (11.5,18.5), hold 0.6s needs flag "fish" only visible when flag "p2" - reusable - triggers rule "bossPath"
  - Switch "lever2" (lever) at (19.5,6.6), hold 0.8s sets flag "lock2" needs flag "lever2ready" only visible when flag "p2"
  - Switch "p3door" (button) at (20,16.5), hold 0.8s sets flag "p3door" only visible when flag "p3" - needs mini form
  - Liquid pipe "p3pipe" from (20.5,14.5) to (22.5,12.5) only visible when flag "p3" blocked until flag "p3door"
  - Switch "pump" (valve) at (22.5,12.5), hold 0.8s only visible when flag "p3" - Liquid can use it - reusable - triggers rule "bossPump"
  - Pressure plate "p3press" at (18,18) radius 1 - pressed by giant form sets flag "p3press" active only after flag "p3"
  - Switch "lever3" (lever) at (15.5,19.6), hold 0.8s sets flag "lock3" needs flag "lever3ready" only visible when flag "p3press"
  - small can (+50 Wonder) at (27.5,24.5)
  - small can (+50 Wonder) at (1.5,8.5)
  - empty bowl (hidden-ending clue) at (1.5,24.5)
  - hidden flavor can at (28.5,8.5)
  - Furball Decoy at (9.5,24.5)
  - Fish Sticker at (20.5,24.5)

Dogs:
  - Armored Bulldog "gatedog" starts at (15.5,23.1) and stands guard facing 1.57 rad
      patrol: (15.5,23.1)
  - Sentry Shiba "shiba" starts at (3.5,17.5)
      patrol: (3.5,17.5)* -> (3.5,22.5) -> (8.5,23.5)* -> (3.5,22.5)
  - Officer Big-Ears "bigear" starts at (3,9)
      patrol: (3,9)* -> (3,13) -> (8.5,4.5)* -> (10.5,1.6)* -> (8.5,4.5)
  - Lamp Poodle "poodle" starts at (26.5,8.5)
      patrol: (26.5,8.5)* -> (26.5,13.2)*
  - Sentry Shiba "minion" starts at (15.5,8.5) (only appears on event "p3")
      patrol: (11.5,11.5)* -> (13.5,8)* -> (18,8)*
  (* = stop at that point and look around for a moment; after the last point the dog walks to the first point again (closed loop))

Boss arena: center (15.5,12.5), radius 8.3, reflector (8.6,12.5), projector (13.5,5.5), central latch (15.5,12.5), cold zone (19.5,12.5) r 2.1, ring path radius 5, energy nook (10,14) r 1.1, boss start (15.5,9.5), safe respawn (14.5,19.2), outer seam stitches BA, BB, BC, BD

Level settings: maxAlert=0

Rules:
- Power three outer devices: the Gear Room (Mini fits through the 'c' seams and pushes the stuck gear: 1.5 s hold, flag "gear"), the Coolant Pipe Room (Liquid flows through the pipe, then turns the valve, flag "cool"), and the Can-Opener Press (Giant presses the plate, flag "press"; reaching it from the east needs Shadow through the light fence, or a Giant push of the label curtain). Each shows a hint. When all three are done: "All three devices are running! The south gate of the boss plaza is open. Lure the gate Bulldog away with a sound.", flag "devices", a checkpoint.
- The goal bar lists "Outer devices 1/3" and points to the nearest unfinished one.
- Entering the plaza zone with "devices" set starts the boss (next step). For now, show a placeholder hint "The Moon Governor awaits…".

Check: power all three devices, open the south gate and enter the plaza.
````
