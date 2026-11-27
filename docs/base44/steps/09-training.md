## 09 — Training level (Kitty Boot Camp)

附圖：`scene-training.png`

````
Add the Training level, opened from the title button "Training (Tutorial)". Reuse every system as-is; don't change them.

Special rules: all forms and Meow Throw are lent for this level only (never saved), seams are free, maxAlert is 1, and being caught returns you to the start of the current station. Look: a pastel pet-shop course (pink walls, baby-blue wainscot, honey wood floor, bunting, paw-print floor stickers), like scene-training.png. Each station has a colored sign: "① Moving & Boxes", "② Cat Seams", "③ Giant Cat", "④ Liquid Cat", "⑤ Shadow Cat", "⑥ Dogs & Tiptoe", "⑦ Meow Throw".

LEVEL MAP CARD: training  (55 x 10 tiles, 1 tile = 1 m. x = column (east), y = row (south). Tile (c,r) covers x c..c+1, y r..r+1. Positions below are in meters, so (2.5,5.5) is the center of tile column 2, row 5.)

     0123456789012345678901234567890123456789012345678901234
  0  #######################################################
  1  #######################################################
  2  #######.....C......########.......%..........#...C....#
  3  #.....#.....C.......#######.......%..........#...C....#
  4  #.....#.....C......#......#.......%..........#...C....#
  5  #.....c.....C.............#.......%...................#
  6  #.....#.....C......#......#.......%..........#........#
  7  #.....#.....C......#......#.......%..........#........#
  8  #######.....C......#......#.......%..........#........#
  9  #######################################################

Tile legend:
  '#' = solid (blocks movement), height 3.2 m - looks like: wall
  '.' = floor
  'C' = solid (blocks movement), height 1 m - looks like: counter/block
  '%' = light fence: only Shadow Cat passes, height 1.2 m, does NOT block sight - looks like: light fence
  'c' = gap: ONLY Mini Cat can pass under it, height 1 m, crawl gap under it 0.34 m - looks like: low furniture with a crawl gap underneath
Shadow areas (Shadow Cat can move here): x 31-38 y 2-9 (plus every light-fence tile)

Start: (2.5,5.5) hidden inside box "home", camera facing east

Objects:
  - Cardboard box "home" at (2.5,5.5) - safe hiding spot
  - Cat Seam stitch "T1a" at (11.4,5.5) pairs with "T1b"
  - Cat Seam stitch "T1b" at (13.6,5.5) pairs with "T1a"
  - Heavy push object "crate" (crate, height 1.3) moves between tiles (19,5) / (19,3) - Giant Cat only
  - small can (+50 Wonder) at (17.5,7.5)
  - Liquid pipe "tpipe" from (24.5,6.5) to (27.5,6.5)
  - Searchlight "tspot" mounted at (32.5,2.2), lit circle radius 1 sweeping (32.5,2.8) -> (32.5,7.6) every 7s (does not alert dogs)
  - Cardboard box "fbox" at (38.5,2.5) - safe hiding spot
  - Kickable toy ball at (39.5,6.5) (makes a noise where it stops)
  - Furball Decoy at (36.5,7.5)
  - MAIN CAN pedestal at (47.5,2.5), player stands at (47.5,3.45), hold 0.6s
  - Cardboard box "goal" at (47.5,7.5) - FINISH box (bring the can here) - safe hiding spot
  - small can (+50 Wonder) at (44.5,2.5)
  - Trigger zone "zB" rect x 7-11, y 2-8 - checkpoint "B" at (8,5.5) - shows a hint
  - Trigger zone "zC" rect x 13-18, y 2-8 - checkpoint "C" at (14.5,5.5) - shows a hint
  - Trigger zone "zD" rect x 20-25, y 4-8 - checkpoint "D" at (21,6) - shows a hint
  - Trigger zone "zE" rect x 27-33, y 2-8 - checkpoint "E" at (28.5,6.5) - shows a hint
  - Trigger zone "zF" rect x 38-44, y 2-8 - checkpoint "F" at (36.5,5.5) - shows a hint
  - Trigger zone "zG" rect x 43-44.99, y 2-8 - checkpoint "G" at (43.5,5.5) - shows a hint

Dogs:
  - Sentry Shiba "pup" starts at (41.5,3)
      patrol: (41.5,3)* -> (41.5,7.5)*
  - Armored Bulldog "bull" starts at (48.5,5.5) and stands guard facing 3.14 rad
      patrol: (48.5,5.5)
  (* = stop at that point and look around for a moment; after the last point the dog walks to the first point again (closed loop))

Level settings: maxAlert=1; coreR=99; cpTheft=[46.5,7.5]; free=true; tutorial=true; allForms=true

MEOW THROW (first used here): hold Space for more than 0.22 s to aim; a yellow target ring shows where the sound will land (along the camera direction, 2.5–11 m depending on camera pitch, stopping at tall walls). Release to throw: costs 8 Wonder, 3 s cooldown, makes a radius-8 noise at the target, and the dog goes there. A short tap of Space is still a normal meow.

Items: Furball Decoy (right-click or the Item button): it's thrown in the camera direction, runs 1.6 s, and dogs that see it go to inspect it and sniff it for 2 s.

Station hints (show the hint when entering each zone; also show the matching goal):
1. "Welcome to Kitty Boot Camp! Every ability is on loan here. Click (or press E) to leave the box." then "WASD to move, mouse to look. Space to meow. There's a hole in the east corner — press 2 for Mini Cat and crawl through."
2. "Station 2: Cat Seams. Stand by the glowing fishbone stitch and click (or press F), then click the stitch across the low cabinet."
3. "Station 3: Giant Cat (3). Giant pushes heavy things and presses plates, but it's loud. Push the big crate to the east."
4. "Station 4: Liquid Cat (4). Flow into pipes: walk to the pipe mouth and click."
5. "Station 5: Shadow Cat (5). Only works inside dark shadow areas and passes light fences. Light knocks you out of it — wait for the searchlight to pass."
6. "Station 6: Dogs. Dogs see a cone in front and hear footsteps. Hold Shift to tiptoe silently; hide in a box if seen. Kick the toy or meow to lure them."
7. "Station 7: Meow Throw. The Bulldog watches the door. From outside, hold Space, aim deep into the room (east) and release — it will go and check."
After taking the can: "Got it! The dogs will come to check the pedestal. Hop into the goal box to the south."
Finishing: story cards "Miru carries the Training Can back into the box.", "Inside is a sticker: 'Training complete! Tonight every can in the universe is waiting.'", "These forms were only lent to you. In the real adventure you unlock them one can at a time." Then the results with the buttons "Start the adventure" and "Back to title".

Check: complete all 8 stations without ?cheat and report each one.
````
