## 10 — Level 1: The Sneezing Kitchen

附圖：`scene-kitchen.png`

````
Add Level 1. Reuse all systems; don't change them.

Look (scene-kitchen.png): a fairytale kitchen at night: a mint-teal shadowed room with honey-gold lamp light, a round cream retro fridge with two "nostril" vents and the main can glowing in a niche, a wooden table with a white tablecloth (Mini crawls under it), a ceramic sink, a towel rack, cookie jars, hanging pans, a wooden beam ceiling, and a fishbone rug by the start box.
Reward: Giant Cat (on finishing). Can trouble: Burping Can (every 9 s the carried can burps a radius-8 noise, with a 1.8 s warning; standing still for 1 s during the warning soothes it and delays it; the HUD shows "Burp in 5" / "About to burp! Stand still to soothe it").

LEVEL MAP CARD: kitchen  (18 x 19 tiles, 1 tile = 1 m. x = column (east), y = row (south). Tile (c,r) covers x c..c+1, y r..r+1. Positions below are in meters, so (2.5,5.5) is the center of tile column 2, row 5.)

     012345678901234567
  0  ##################
  1  #HPHCCCCCCCKKCCCC#
  2  #................#
  3  #CCC.............#
  4  #..j...TTTT...R..#
  5  #..C...TTTT......#
  6  #CCC...TTTT......#
  7  #............L...#
  8  #.....L..........#
  9  ######...........#
 10  #.............CCC#
 11  #................#
 12  #.............C..#
 13  ##,###############
 14  #,,,C,,~~,,,,#####
 15  #,,,,,,~~,,,,#####
 16  #,,,C,,,,,,,,#####
 17  #,,,C,,~~,,,,#####
 18  ##################

Tile legend:
  '#' = solid (blocks movement), height 3.2 m - looks like: wall
  'H' = solid (blocks movement), height 2.2 m - looks like: drawn as a prop
  'P' = solid (blocks movement), height 0.3 m - looks like: drawn as a prop
  'C' = solid (blocks movement), height 1 m - looks like: kitchen counter
  'K' = solid (blocks movement), height 1 m - looks like: drawn as a prop
  '.' = floor
  'j' = gap: ONLY Mini Cat can pass under it, height 1 m, crawl gap under it 0.62 m - looks like: low furniture with a crawl gap underneath
  'T' = gap: ONLY Mini Cat can pass under it, height 0.62 m, crawl gap under it 0.5 m - looks like: drawn as a prop
  'R' = solid (blocks movement), height 1.5 m, does NOT block sight - looks like: towel rack
  'L' = solid (blocks movement), height 0.55 m - looks like: basket
  ',' = floor
  '~' = soup/sea: falling in respawns you at the last safe spot - looks like: drawn as a prop

Start: (2.5,11.5) hidden inside box "home", camera facing east

Objects:
  - Cardboard box "home" at (2.5,11.5) - FINISH box (bring the can here) - safe hiding spot
  - Cat Seam stitch "K1a" at (8.5,7.4) pairs with "K1b"
  - Cat Seam stitch "K1b" at (4.5,4.5) pairs with "K1a"
  - Cat Seam stitch "K2a" at (4.4,2.5) pairs with "K2b"
  - Cat Seam stitch "K2b" at (11.5,2.5) pairs with "K2a"
  - Cat Seam stitch "K3a" at (10.5,11.5) pairs with "K3b"
  - Cat Seam stitch "K3b" at (3.5,10.5) pairs with "K3a"
  - key item at (1.5,4.5) (sets flag "hasHandle")
  - Switch "crank" (crank) at (3.5,2.4), hold 2.2s sets flag "crank" needs flag "hasHandle"
  - MAIN CAN pedestal at (2.5,1.5), player stands at (2.5,2.45), hold 0.8s needs flag "crank"
  - Towel to swat down at (14.5,4.5), drops on (14.5,5.7) (stuns a dog under it)
  - Knock-off object (makes a noise) at (8.5,1.5), lands at (8.5,2.6)
  - Knock-off object (makes a noise) at (15.5,1.5), lands at (15.5,2.6)
  - Kickable toy ball at (9.5,9.5) (makes a noise where it stops)
  - small can (+50 Wonder) at (16.5,2.5)
  - empty bowl (hidden-ending clue) at (12.5,12.5)
  - hidden collectible at (15.5,12.5)
  - Heavy push object "bread" (bread, height 0.7) moves between tiles (14,11) / (16,11) - Giant Cat only
  - Moving plate "plate1" along (5.5,2.5) -> (5.5,4.5), speed 1.3, waits 2.4s at ends, radius 0.62 - the cat can stand on it only after flag "theft"
  - Moving toast "plate2" along (10.5,8.5) -> (10.5,10.4), speed 1.3, waits 2.4s at ends, radius 0.62 - the cat can stand on it only after flag "theft"
  - Moving saucer "plate3" along (7.5,8.5) -> (7.5,9.45), speed 1, waits 2.6s at ends, radius 0.62 - the cat can stand on it only after flag "theft"
  - Gate "lid" (lid) on tiles (6,10) (6,12): open, closes when flag "lockdown"
  - Gate "mug" (mug) on tiles (6,11): open, closes when flag "lockdown" (when closed it becomes a Mini-only gap)
  - Dog entry door "edoor" at (16.95,7.5)
  - Gate "pgate" (door) on tiles (2,13): closed until flag "practice"
  - Heavy push object "bread2" (bread, height 0.7) moves between tiles (4,15) / (6,15) - Giant Cat only
  - Pressure plate "spoon" at (6,16.9) radius 1 - pressed by giant form sets flag "spoon"
  - Gate "sbridge" (spoon) on tiles (7,16) (8,16): closed until flag "spoon" (it is a bridge: when "closed" the tiles become soup/sea)
  - Practice-area exit to next level at (11.5,15.5)

Dogs:
  - Sentry Shiba "shiba" starts at (12,2.5)
      patrol: (5,2.5) -> (12,2.5)* -> (15.5,3) -> (15.5,8)* -> (12.5,8.8) -> (8,8.8)* -> (5,7.5)
      patrol after theft/lockdown: (5,5) -> (8.5,8.6)* -> (13.5,8.5) -> (13.5,3.5)* -> (8,2.4)
  - Alarm Corgi "corgi" starts at (16.4,7.5) (only appears on event "reinforce" through door "edoor")
      patrol: (15.5,7.5) -> (13.5,9)* -> (13.5,3.5)*
  (* = stop at that point and look around for a moment; after the last point the dog walks to the first point again (closed loop))

Level settings: reward="giant"; trouble="burp"; coreR=3.2; cpTheft=[6.6,3.5]

Rules:
- The fridge sneezes every 5.2 s (the first after 4 s, with the caption "ha… ha…" 1 s before) until the crank is turned. A sneeze blows the cat east out of the area x 1–5.2, y 2–3 and cancels holding the crank. Hint: "The fridge's sneezes blow you away. Turn the handle between two sneezes."
- The Fishbone Handle (key item) is behind the cookie-jar tunnel ('j' gap tile, Mini only); picking it up sets flag "hasHandle" and a checkpoint. The crank needs the handle and a 2.2 s hold, and sets "crank", which unlocks the pedestal.
- After the theft: every floor tile in rows 1–12 and columns 1–16 turns into soup EXCEPT these island rectangles (x0,y0,x1,y1): (1,2,4,2) (6,3,11,7) (10,2,13,2) (9,11,12,12) (7,10,7,12) and the safe area (1,10,6,12) (1,13,16,17). The soup surface rises and turns an orange stew color; the plates/toast/saucer platforms start floating along their paths. Dogs row pot-lid boats on the soup at 0.6x speed. The level's ambient light slowly shifts to coral #E77863 and pulses gently; an alarm lamp over the east door blinks. Hint: "The floor turned into soup! Ride the plates, or use the K3 seam to the exit hallway. The mug handle by the door only fits Mini Cat."
- Swat the towel onto a dog below to stun it for 5.5 s; knock the spice jar or ladle off the counter to make noise.
- Practice area (after the results, "Try your new power"): the practice gate opens, dogs leave, and the goals are "Become Giant (3) and push the bread", then "Press the spoon as Giant", then "Cross the spoon bridge into the washing machine" (the exit to Level 2).
- Story cards on opening the can: "Miru pries open the Puffy Tuna Can. The whiskers grow first.", "Then the whole cat — the box stretches into a hat.", "'Now, problems aren't always bigger than you.'", "Unlocked: Giant Cat (3). Pushes heavy things and presses switches, but it's loud and easy to spot."

Check: play to the results and through the practice exit, and report each step.
````
