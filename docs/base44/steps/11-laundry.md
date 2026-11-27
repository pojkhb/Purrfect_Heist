## 11 — Level 2: The Undersea Universe in the Washing Machine

附圖：`scene-laundry.png`

````
Add Level 2. Reuse all systems; don't change them.

Look (scene-laundry.png): inside a washing machine as an undersea world: indigo water, milky bubbles drifting up, soft-purple sock reefs, tin drum walls, warm safety lamps, light shafts from above.
Reward: Liquid Cat. Can trouble: Smelly Can (every 7 s it puffs a scent ring; dogs check that spot; the cat leaves a scent trail that dogs with noses follow, and walking through water ('w') washes it away).

LEVEL MAP CARD: laundry  (22 x 21 tiles, 1 tile = 1 m. x = column (east), y = row (south). Tile (c,r) covers x c..c+1, y r..r+1. Positions below are in meters, so (2.5,5.5) is the center of tile column 2, row 5.)

     0123456789012345678901
  0  ######################
  1  #~~~~HHHHHH~~~~HHHHHH#
  2  #~~~~H....H~~~~H,,,,H#
  3  #~~~~H....H~~~~H,,,,H#
  4  #~~~~HHfHHH~~~~HH,HHH#
  5  #~~~~~....~~~~~.....~#
  6  #.........~~~~~.....~#
  7  #...~~~~~~~~~~~~~~~~~#
  8  #...~~~~~~..QQ~~~~..~#
  9  #...~~~~~~....~~~~..~#
 10  #...~~~~~~....~~~~..~#
 11  #...~~~~~~.~~~~~~~ww~#
 12  #~~~~.......ww......~#
 13  #~~~~.......ww......~#
 14  #~~~~.......ww......~#
 15  #~~~~~,~~~~~~~~~~~~~~#
 16  #####,,,,,H,,,,,######
 17  #####,,,,,H,,,,,######
 18  #####,,,,,H,,,,,######
 19  #####,,,,,H,,,,,######
 20  ######################

Tile legend:
  '#' = solid (blocks movement), height 3.2 m - looks like: wall
  '~' = soup/sea: falling in respawns you at the last safe spot - looks like: drawn as a prop
  'H' = solid (blocks movement), height 2.4 m - looks like: counter/block
  '.' = floor
  ',' = floor
  'f' = gap: ONLY Mini Cat can pass under it, height 2.4 m, crawl gap under it 0.3 m - looks like: low furniture with a crawl gap underneath
  'Q' = solid (blocks movement), height 1.1 m - looks like: counter/block
  'w' = shallow water (walkable, splashy, washes scent)

Start: (6.5,13.5) hidden inside box "home", camera facing north

Objects:
  - Cardboard box "home" at (6.5,13.5) - FINISH box (bring the can here) - safe hiding spot
  - Cat Seam stitch "W1a" at (10.4,9.5) pairs with "W1b"
  - Cat Seam stitch "W1b" at (3.4,9.5) pairs with "W1a"
  - Cat Seam stitch "W2a" at (19.5,10.5) pairs with "W2b" usable only when flag "bottle" (moves with push object "bottle")
  - Cat Seam stitch "W2b" at (15.5,6.5) pairs with "W2a"
  - Cat Seam stitch "W3a" at (9.4,5.5) pairs with "W3b"
  - Cat Seam stitch "W3b" at (8.5,12.5) pairs with "W3a"
  - Heavy push object "bottle" (bottle, height 1.3) moves between tiles (15,13) / (18,13) / (18,10) - Giant Cat only - at slot 2 sets flag "bottle"
  - Switch "dry" (lever) at (17.5,2.4), hold 1.5s sets flag "bridge"
  - Gate "sockbridge" (socks) on tiles (4,6) (5,6): closed until flag "bridge", closes when flag "stage2" (it is a bridge: when "closed" the tiles become soup/sea)
  - Gate "plank" (plank) on tiles (10,11): open, closes when flag "stage3" (it is a bridge: when "closed" the tiles become soup/sea)
  - Slide at (19.5,6.5) to (19.5,8.6)
  - MAIN CAN pedestal at (8.5,2.5), player stands at (8.5,2.5), hold 0.8s
  - Moving sock "sockboat" along (9.4,9.5) -> (4.6,9.5), speed 1.5, waits 2.4s at ends, radius 0.62 - the cat can stand on it
  - Moving lidboat "lidboat" along (7.5,7.5) -> (8.5,8.5) -> (9.4,8.5), speed 1.3, waits 2.2s at ends, radius 0.62 - the cat can stand on it only after flag "stage2"
  - Moving toast "plankboat" along (10.5,11.5) -> (8.5,11.5), speed 1.1, waits 2.6s at ends, radius 0.62 - the cat can stand on it only after flag "stage3"
  - Bubble gust from (13.5,9.5) to (18.5,8.6) (carries Mini Cat), blows 3s every 7s
  - Soap at (11.5,10.5) (chasing dogs slip into the basket at (11.5,9.2))
  - Kickable toy ball at (16.5,13.6) (makes a noise where it stops)
  - Fish Sticker at (2.5,6.5)
  - Dried Fish at (15.5,5.5)
  - small can (+50 Wonder) at (19.5,2.5)
  - empty bowl (hidden-ending clue) at (1.5,7.5)
  - hidden collectible at (1.5,11.5)
  - Dog entry door "d1" at (19.95,13.5)
  - Gate "pgate" (plank) on tiles (6,15): closed until flag "practice" (it is a bridge: when "closed" the tiles become soup/sea)
  - Liquid pipe "teapot" from (9.5,17.5) to (11.5,17.5)
  - Practice-area exit to next level at (14.5,17.5)

Dogs:
  - Officer Sniffs "nosey" starts at (18.5,9)
      patrol: (18.5,9)* -> (18.5,13.4) -> (15,12.6)* -> (18.5,13.4)
      patrol after theft/lockdown: (10.5,13) -> (10.5,9.5)* -> (7.5,13)* -> (15.5,13.4)
  - Captain Snooze "captain" starts at (2.5,10.5)
      patrol: (2.5,10.5)
  - Mop Dog "mop" starts at (19.4,13.5) (only appears on event "lockdown" through door "d1")
      patrol: (15.5,13.5) -> (8.5,13.5)* -> (10.5,9.5)*
  (* = stop at that point and look around for a moment; after the last point the dog walks to the first point again (closed loop))

Level settings: reward="liquid"; trouble="scent"; coreR=3.4; cpTheft=[6.6,5.5]; ambient={"period":11,"on":6}

Rules:
- Washer noise: every 11 s, for 6 s, "Washer running: sounds are muffled" (noise radii x0.4 except burps and Meow Throw), with a warning chip 1.5 s before.
- Push the detergent bottle as Giant along its rail (3 slots). At slot 3 it sets "bottle", and the stitch on the bottle can now reach the stitch outside the control room. A checkpoint is set.
- The dryer switch (1.5 s hold) sets "bridge": the sock bridge appears and leads to the vault. Only Mini fits through the vault filter ('f').
- Bubble gust: every 7 s it blows for 3 s from (13.5,9.5) to (18.5,8.6) and carries Mini Cat across.
- Soap: chasing dogs slip into the basket (stunned 4.5 s); the cat slips on it too unless Liquid or Shadow.
- Captain Snooze sleeps at its post and wakes on noise.
- After the theft, every 30 s the spin cycle advances ("rumble…" 4 s before): stage 2 removes the sock bridge and starts the pot-lid boat; stage 3 removes the plank and starts the plank boat. The Mop Dog comes in at lockdown and wipes seams.
- Practice: "Become Liquid (4), flow into the teapot and out of the spout", then "Flow down the drain pipe" (the exit).
- Opening cards: "Miru opens the Molten Salmon Can.", "The paws stay put while the body slides into the bowl, tail hanging over the rim.", "Unlocked: Liquid Cat (4). Flows into marked pipes and narrow openings. Sponges soak it up."

Check: play to the results and through the practice exit.
````
