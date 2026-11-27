## 18 — Escape and endings

````
Add the Moon Deflation Escape, the endings and the extras. Don't change other levels.

LEVEL MAP CARD: escape  (44 x 9 tiles, 1 tile = 1 m. x = column (east), y = row (south). Tile (c,r) covers x c..c+1, y r..r+1. Positions below are in meters, so (2.5,5.5) is the center of tile column 2, row 5.)

     01234567890123456789012345678901234567890123
  0  ############################################
  1  ############################################
  2  #...~~~~~~~...~~~~~~~~...,,,,,,,,,,,,,c,,,,#
  3  #...~~~.~~~...~~~~~~~~...,,,L,,,,,,,,,H,,,,#
  4  #...~~~.~~~...~~~~~~~~...,,,L,,L,,,,,,H,,,,#
  5  #...~~~.~~~...~~~~~~~~...,,,,,,L,,,,,,H,,,,#
  6  #...~~~~~~~...~~~~~~~~...,,,,,,,,,,,,,H,,,,#
  7  ############################################
  8  ############################################

Tile legend:
  '#' = solid (blocks movement), height 3.2 m - looks like: wall
  '.' = floor
  '~' = soup/sea: falling in respawns you at the last safe spot - looks like: drawn as a prop
  ',' = floor
  'c' = gap: ONLY Mini Cat can pass under it, height 1 m, crawl gap under it 0.34 m - looks like: low furniture with a crawl gap underneath
  'L' = solid (blocks movement), height 0.55 m - looks like: counter/block
  'H' = solid (blocks movement), height 2.2 m - looks like: counter/block

Start: (2.5,4.5), camera facing east

Objects:
  - Moving toast "toast1" along (4.6,4.5) -> (6.4,4.5), speed 1.3, waits 1.6s at ends, radius 0.62 - the cat can stand on it
  - Moving plate "toast2" along (8.6,4.5) -> (10.4,4.5), speed 1.3, waits 1.6s at ends, radius 0.62 - the cat can stand on it
  - Moving sock "sockboat" along (14.6,4.5) -> (21.4,4.5), speed 2.3, waits 1.8s at ends, radius 0.7 - the cat can stand on it
  - Moving bus "bus" along (25.8,5.6) -> (33.6,5.6), speed 1.9, waits 2.2s at ends, radius 0.75 - the cat can HIDE inside it (parked when inactive)
  - Cat Seam stitch "E1a" at (36.5,4.5) pairs with "E1b"
  - Cat Seam stitch "E1b" at (40.4,4.5) pairs with "E1a"
  - Cardboard box "final" at (41.5,4.5) - FINISH box (bring the can here) - safe hiding spot
  - Trigger zone "z2" rect x 11-13.99, y 2-6.99 - checkpoint "seg2" at (12,4.5) - shows a hint
  - Trigger zone "z3" rect x 22-24.99, y 2-6.99 - checkpoint "seg3" at (23,4.5) - shows a hint
  - Trigger zone "z4" rect x 35-37.99, y 2-6.99 - checkpoint "seg4" at (36,4.5) - shows a hint
  - small can (+50 Wonder) at (23.5,2.6)

Dogs:
  - Sentry Shiba "last" starts at (33,2.6)
      patrol: (33,2.6)* -> (27,2.6)* -> (27,4.6) -> (33,4.4)
  (* = stop at that point and look around for a moment; after the last point the dog walks to the first point again (closed loop))

Level settings: maxAlert=0; startCan=true; final=true

Escape rules:
- Miru starts carrying The First Can of the Universe. A collapsing tin lid wall (with the Governor holding it up behind) starts 7 m west and advances 0.42 m/s. If it reaches 0.2 m from the cat, Miru is caught ("The lid's shadow closed in. The Governor shouts: 'I can't hold it much longer!'") and restarts from the latest segment checkpoint; the wall restarts 8 m behind that checkpoint.
- Segments with hints: 1 toast platforms over the soup; 2 "Segment 2: the sock boat. Wait for it to dock, then step on."; 3 "Segment 3: the last patrol dog. Hide in the Dream Bus or pass while it turns."; 4 "Last segment: draw a Cat Seam through the lid back to your original box!". Reaching the final box with the can starts the ending.

Endings (text cards; the "Continue" button advances):
- "Back in the original box: Miru pries open The First Can of the Universe." / "It isn't fish. It's a patch of sunlight, a warm blanket and a note: 'You can sleep safely here.'"
- If all 5 empty bowls were collected: "The Governor stands outside the box. All those empty bowls were the Bureau's. The Governor's stomach growls." with the buttons "Share a bite" → "You nudge the can a little closer." / "'Does this mean… I don't have to catch you?'" / "That night, cats and dogs shared a midnight snack on the moon." → Hidden ending title "Hidden Ending: Tonight, No Cats or Dogs", text "The next day the Bureau of Woof Order changed its sign: Bureau of Midnight Snacks."; or "Eat it yourself" → normal.
- Normal: "Miru kneads twice and falls asleep on the warm blanket." / "The camera pulls back: a stray cat dreaming in a cardboard box." / "A pair of human hands gently sets a real can beside the box." → "Normal Ending: The Best Can in the Universe" with "Some universes begin with a single can." and the collection counts, and a hint about the bowls if fewer than 5.
- Easter egg: after any ending, the title shows an "Empty can" button; poke it 9 times → "(can's view) 'Congratulations, you hired a cat to deliver yourself somewhere safe.' The empty can grows legs and runs away."
- Collectibles: each level's collectible, bowl and flavor are saved once and stay collected on replays; rewards are never given twice.

Check: finish the escape and see both endings (use ?cheat to give 5 bowls).
````
