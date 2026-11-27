## 13 — Level 4: The Sky Market Where Rain Falls Upward

附圖：`scene-market.png`

````
Add Level 4. Reuse all systems; don't change them.

Look (scene-market.png): a fairytale market on clouds at sunset: peach sky, mint and cream stall awnings, bunting, paper lanterns, a clock tower, rain drops falling UPWARD, floating clouds, drifting petals.
Reward: Meow Throw (already built in Training; now it's unlocked for real). Can trouble: Sleepwalking Can (put down, it wanders up to 2.6 m from where it was placed).

LEVEL MAP CARD: market  (24 x 21 tiles, 1 tile = 1 m. x = column (east), y = row (south). Tile (c,r) covers x c..c+1, y r..r+1. Positions below are in meters, so (2.5,5.5) is the center of tile column 2, row 5.)

     012345678901234567890123
  0  ########################
  1  ########...PP...########
  2  ########........########
  3  #,,,####........########
  4  #,,,####........########
  5  ##,#######c..###########
  6  #......###c..####...%..#
  7  #......#........#...%..#
  8  #...............#...%..#
  9  #...................%..#
 10  #......#............%..#
 11  #......#........#...%..#
 12  ########........#...%..#
 13  #......#.##..##.########
 14  #........#,,,,#........#
 15  #.cccc.###,,,,###......#
 16  #.c,,c.###,,,,###..,,,,#
 17  #.c,,c.,,#,,,,###..,,,,#
 18  #.cccc.##########..,,,,#
 19  #......#################
 20  ########################

Tile legend:
  '#' = solid (blocks movement), height 1.5 m - looks like: cloud wall
  '.' = floor
  'P' = solid (blocks movement), height 0.9 m - looks like: counter/block
  ',' = floor
  'c' = gap: ONLY Mini Cat can pass under it, height 0.9 m, crawl gap under it 0.32 m - looks like: low furniture with a crawl gap underneath
  '%' = light fence: only Shadow Cat passes, height 1.2 m, does NOT block sight - looks like: light fence
Shadow areas (Shadow Cat can move here): x 18-23 y 6-13 (plus every light-fence tile)

Start: (11.5,16.5) hidden inside box "home", camera facing north

Objects:
  - Cardboard box "home" at (11.5,16.5) - safe hiding spot
  - Cardboard box "ferry" at (21.5,17.5) - FINISH box (bring the can here) - safe hiding spot
  - Cat Seam stitch "S1a" at (5.5,14.5) pairs with "S1b"
  - Cat Seam stitch "S1b" at (8.5,9.5) pairs with "S1a"
  - Cat Seam stitch "S2a" at (5.5,6.5) pairs with "S2b" usable only when flag "scale"
  - Cat Seam stitch "S2b" at (8.5,3.5) pairs with "S2a"
  - Cat Seam stitch "S3a" at (21.5,11.5) pairs with "S3b"
  - Cat Seam stitch "S3b" at (18.5,15.5) pairs with "S3a"
  - Fishbone Ticket at (2.5,3.5)
  - Fishbone Ticket at (21.5,7.5)
  - Fishbone Ticket at (3.5,16.5)
  - Pressure plate "scale" at (4,9) radius 1 - pressed by giant form sets flag "scale"
  - Gate "gAlcove" (stall) on tiles (2,5): closed until flag "scale"
  - MAIN CAN pedestal at (12,1.5), player stands at (12,2.45), hold 1s - needs 3 tickets
  - Coin bell at (3.5,15.5) (rings unless tiptoeing)
  - Coin bell at (2.5,17.5) (rings unless tiptoeing)
  - Coin bell at (5.5,16.5) (rings unless tiptoeing)
  - Coin bell at (4.5,18.5) (rings unless tiptoeing)
  - Searchlight "lampA" mounted at (19.5,6.2), lit circle radius 1.9 at (19.4,7.6) - blinks 3s on / 3s off
  - Searchlight "lampB" mounted at (19.5,12.6), lit circle radius 1.9 at (19.4,10.6) - blinks 3s on / 3s off
  - Gate "st1" (stall) on tiles (9,8) (10,8): closed until flag "fold1"
  - Gate "st2" (stall) on tiles (13,8) (14,8): closed until flag "fold2"
  - Gate "st3" (stall) on tiles (9,11) (10,11): closed until flag "fold3"
  - Gate "st4" (stall) on tiles (13,11) (14,11): closed until flag "fold4"
  - Gate "barA" (tape) on tiles (8,10) (9,10) (10,10): opens periodically (period 15s, open from 0 to 5s, only after flag "lockdown")
  - Gate "barB" (tape) on tiles (11,10) (12,10): opens periodically (period 15s, open from 5 to 10s, only after flag "lockdown")
  - Gate "barC" (tape) on tiles (13,10) (14,10) (15,10): opens periodically (period 15s, open from 10 to 15s, only after flag "lockdown")
  - Gate "gDock" (rail) on tiles (16,14): closed until flag "theft"
  - Pressure plate "dogplate" at (1.5,19.4) radius 0.8 - pressed by a DOG walking on it sets flag "stash"
  - Gate "gStash" (stall) on tiles (7,17): closed until flag "stash"
  - hidden collectible at (8.5,17.5)
  - Furball Decoy at (8.5,7.5)
  - Fish Sticker at (1.5,10.5)
  - Dried Fish at (17.5,12.5)
  - small can (+50 Wonder) at (8.5,1.5)
  - hidden flavor can at (15.5,1.5)
  - empty bowl (hidden-ending clue) at (22.5,12.5)
  - Dog entry door "sdoor" at (8.02,11.5)
  - Practice-area exit to next level at (22.5,15.5) needs flag "teapot"

Dogs:
  - Alarm Corgi "corgi" starts at (9,9.3)
      patrol: (9,9.3)* -> (14.5,9.3)* -> (14.5,7.5) -> (9,7.5)
      patrol after theft/lockdown: (15.3,12.4)* -> (13,12.3)*
  - Armored Bulldog "bull" starts at (12,5.7) and stands guard facing 1.57 rad
      patrol: (12,5.7)
  - Lamp Poodle "poodle" starts at (18.5,7)
      patrol: (18.5,7)* -> (18.5,11.5)*
  - Sleepwalker "walker" starts at (1.5,13.6)
      patrol: (1.5,13.6) -> (6,13.6)
  - Sentry Shiba "sealer" starts at (8.5,11.5) (only appears on event "lockdown" through door "sdoor")
      patrol: (9,11.6)* -> (12,9) -> (14.5,11.6)* -> (12,7.5)
  (* = stop at that point and look around for a moment; after the last point the dog walks to the first point again (closed loop))

Level settings: reward="echo"; trouble="walk"; coreR=99; cpTheft=[12,3]; exitRoute=[[18.5,14.6,1],[17.6,17,1]]

Rules:
- You need 3 Fishbone Tickets to trade at the exchange (the pedestal needs tickets=3). The HUD shows "Tickets 1/3". The goal bar always points to the nearest missing ticket: Giant presses the scale (opens the alcove and enables stitch S2a); Shadow walks the Shadowfish Path past blinking lamps (3 s on / 3 s off); Mini crawls into the cash drawer, and tiptoeing avoids the coin bells (a bell rings a radius 6.5 noise). With 3 tickets: a checkpoint and "Three tickets! Trade them at the exchange to the north. The Armored Bulldog guards the main road."
- The Sleepwalker walks with its eyes closed and only changes course for sounds; if it steps on the plate in the corner, the secret compartment opens (a collectible).
- On theft: "Got the Echo Flying-Fish Can and a stamped pass! The pier only checks the pass." Lockdown: every 5 s one stall folds up (caption "A stall folded up") and the barrier tapes rise in turns (15 s cycle); the corgi guards the exit.
- Practice: "Hold Space, aim at the teapot on the pier and release" → "The teapot meowed for you. The gangplank lowered." → exit to the Canned Moon.
- Opening cards: "Miru opens the Echo Flying-Fish Can and opens its mouth — no sound.", "A distant teapot suddenly goes 'meow', startling its own lid.", "Unlocked: Meow Throw (hold Space to aim, release to throw; a tap is still a normal meow). Next to an open seam, the sound comes out of the far end first."

Check: play to the results and through the practice exit.
````
