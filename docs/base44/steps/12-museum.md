## 12 — Level 3: The Museum Where Dreaming Is Forbidden

附圖：`scene-museum.png`

````
Add Level 3. Reuse all systems; don't change them.

Look (scene-museum.png): a dreamy night museum: deep teal walls, old wood floor, brass trims, amber display cases, purple dream sparkles, vines along the wall tops, "No Dreaming" signs.
Reward: Shadow Cat. Can trouble: Moonlight Can (while carried and not hidden, the cat is visible 1.35x farther).

LEVEL MAP CARD: museum  (22 x 21 tiles, 1 tile = 1 m. x = column (east), y = row (south). Tile (c,r) covers x c..c+1, y r..r+1. Positions below are in meters, so (2.5,5.5) is the center of tile column 2, row 5.)

     0123456789012345678901
  0  ######################
  1  ########...P.......###
  2  ########...........###
  3  ########...........###
  4  ########.#########.###
  5  #...............L....#
  6  #...............L....#
  7  #...............L....#
  8  #....................#
  9  ########.#########.###
 10  #,,,,#,,,,##,,,,,,,,,#
 11  #,,,,#,,,,##,,,,,,,,,#
 12  #,,,,#,,,,##,,,,,,,,,#
 13  ##,#################,#
 14  #,,,,,,,,,,,,,,,,,,,,#
 15  #,,,,,,,,,,,,,,,,,,,,#
 16  #####,################
 17  #,,,,,,%,,,,,#########
 18  #,,,,,,%,,,,,#########
 19  #,,,,,,%,,,,,#########
 20  ######################

Tile legend:
  '#' = solid (blocks movement), height 3.2 m - looks like: wall
  '.' = floor
  'P' = solid (blocks movement), height 0.8 m - looks like: counter/block
  'L' = solid (blocks movement), height 0.55 m - looks like: counter/block
  ',' = floor
  '%' = light fence: only Shadow Cat passes, height 1.2 m, does NOT block sight - looks like: light fence
Shadow areas (Shadow Cat can move here): x 4-11 y 17-20 (plus every light-fence tile)

Start: (2.5,11.5) hidden inside box "home", camera facing east

Objects:
  - Cardboard box "home" at (2.5,11.5) - FINISH box (bring the can here) - safe hiding spot
  - Cat Seam stitch "M1a" at (4.4,10.5) pairs with "M1b"
  - Cat Seam stitch "M1b" at (6.6,10.5) pairs with "M1a"
  - Cat Seam stitch "M2a" at (6.5,5.5) pairs with "M2b"
  - Cat Seam stitch "M2b" at (13.4,5.5) pairs with "M2a"
  - Cat Seam stitch "M3a" at (15.4,5.5) pairs with "M3b"
  - Cat Seam stitch "M3b" at (17.6,7.5) pairs with "M3a"
  - Liquid pipe "pipeA" from (4.5,11.5) to (6.5,11.5)
  - Liquid pipe "pipeC" from (13.5,8.5) to (13.5,10.5)
  - Switch "sponge" (lever) at (7.5,12.4), hold 1.2s sets flag "sponge"
  - Gate "gSponge" (sponge) on tiles (8,9): closed until flag "sponge", closes when flag "lockdown"
  - Gate "gW" (shutter) on tiles (8,4): closed until flag "theft"
  - Gate "gE" (shutter) on tiles (18,4): open, closes when flag "lockdown"
  - Gate "turn" (rail) on tiles (16,8): open, closes when flag "lockdown" (dogs can walk through)
  - Gate "pA" (panel) on tiles (14,5) (14,7): opens periodically (period 5s, open from 0 to 2.5s, only after flag "lockdown")
  - Gate "pB" (panel) on tiles (14,6): opens periodically (period 5s, open from 2.5 to 5s, only after flag "lockdown")
  - Gate "pC" (panel) on tiles (14,8): opens periodically (period 5s, open from 2.5 to 5s, only after flag "lockdown")
  - Shy Door trigger zone x 17-19.99, y 7-8.99: cat AND camera facing away for 2s opens door tiles (18,9) (flag "shy")
  - Gate "gShy" (shydoor) on tiles (18,9): closed until flag "shy"
  - Gate "gBack" (door) on tiles (2,13): closed until flag "backdoor"
  - Trigger zone "zBack" rect x 1-3.99, y 14-15.99 sets flag "backdoor" - shows a hint
  - Searchlight "spot1" mounted at (18.6,2.5), lit circle radius 1.25 sweeping (9.5,2.5) -> (17.3,2.5) every 8s off after flag "lockdown"
  - Searchlight "spot2" mounted at (10.3,5.2), lit circle radius 2 sweeping (10,7) -> (10.6,7) every 4s only after flag "lockdown"
  - Heavy push object "board" (board, height 1.9) moves between tiles (14,3) / (14,2) - any form except Mini/Liquid/Shadow
  - MAIN CAN pedestal at (11.5,1.5), player stands at (11.5,2.45), hold 0.8s
  - Moving bus "bus" along (3.5,7.5) -> (13.2,7.5), speed 1.7, waits 3s at ends, radius 0.75 - the cat can HIDE inside it only after flag "lockdown" (parked when inactive)
  - Walking potted plant (hiding spot) at (5.5,5.5)
  - Walking potted plant (hiding spot) at (10.5,8.5)
  - Walking potted plant (hiding spot) at (19.5,8.5)
  - Walking potted plant (hiding spot) at (15.5,8.5)
  - Furball Decoy at (3.5,5.5)
  - Fish Sticker at (12.5,11.5)
  - small can (+50 Wonder) at (17.5,1.5)
  - hidden collectible at (1.5,8.5)
  - empty bowl (hidden-ending clue) at (19.5,11.5)
  - Dog entry door "wdoor" at (1.05,6.5)
  - Gate "pgate" (door) on tiles (5,16): closed until flag "practice"
  - Practice-area exit to next level at (11.5,18.5)

Dogs:
  - Lamp Poodle "poodle" starts at (19,6.5)
      patrol: (19,6.5)* -> (17.5,8.5) -> (15,8.3) -> (9.5,6.5)* -> (4.5,6.5)* -> (9.5,6.5) -> (15,8.3) -> (17.5,8.5)
      patrol after theft/lockdown: (19,6)* -> (17.5,6.2) -> (19.5,7.6)*
  - Sentry Shiba "guard" starts at (1.5,6.5) (only appears on event "lockdown" through door "wdoor")
      patrol: (3.5,6.5)* -> (9,5.6) -> (12.5,8.3)* -> (7.5,5.5)
  (* = stop at that point and look around for a moment; after the last point the dog walks to the first point again (closed loop))

Level settings: reward="shadow"; trouble="glow"; coreR=99; cpTheft=[11.5,2.6]

Rules:
- Liquid flows through the maintenance pipe; the "sponge" switch turns off the sponge barrier.
- The Lamp Poodle's head lamp is a searchlight: lit cats are reported. Walking plants are hiding spots (moving inside one while watched gets you noticed).
- Searchlight "spot1" sweeps the exhibit hall; push the light-blocking board while the light is on the far side, then take the Midnight Squid Can in its shadow.
- On theft: "The dreams wake up! The west shutter opens. Ride the Dream Bus past the searchlights and slip through the exam-paper gates while they flip." The lockdown starts at once: the cycling panel gates alternate every 2.5 s, the Dream Bus drives back and forth (you can hide inside), and a guard Shiba comes in through the west door.
- Shy Door: stand in its zone with BOTH the cat and the camera facing away from the door (south) for 2 s → it opens for 8 s with "The Shy Door quietly opened while you weren't looking." If you look at it, it doesn't open ("The Shy Door won't open while you're watching. Turn your back (and the camera) to it.").
- Practice: "Stand in the shadows, become Shadow (5) and pass the light fence" to the exit vent.
- Opening cards: "Miru opens the Midnight Squid Can.", "Its shadow stretches and walks off on its own.", "Miru grabs it — and gets pulled into the floor.", "Unlocked: Shadow Cat (5). Moves only through connected shadows; bright light pushes it out; it can't touch switches."

Check: play to the results and through the practice exit.
````
