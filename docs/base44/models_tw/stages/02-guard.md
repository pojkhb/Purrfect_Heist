## 第二階段：守衛（規格書第 21 章 stage 2）

不用附圖。把下面 ```` 框裡的英文整段貼給 Base44。

````
STAGE 2 — ONE GUARD DOG (spec chapter 21, stage 2). Build only this stage, then stop and report. Keep everything from stage 1 working.

FIRST, three small stage-1 fixes:
- Camera: replace the single centre ray with several rays (centre plus 4 offset by 0.12 m) and use the shortest hit, so corners never clip.
- Touch joystick: draw a visible base ring and a knob that follows the finger.
- Stepping off the 0.4 m platform: ease the drop over about 0.2 s instead of snapping.

ADD TO tuning.js:
- Dog: collider radius 0.22, patrol 1.25 m/s, chase 2.7 m/s, turn rate 6 rad/s.
- Sight: range 7 m, horizontal field of view 90 degrees total, eye height 0.55 m. Time to confirm the cat: 0.9 s (1.4 s if the cat is tiny). Suspicion drains at half that rate when unseen.
- Lose sight: after 0.7 s go to the last seen position; search there for 6 s; then return to patrol.
- Sounds: normal walking makes a footstep sound every 0.45 s, radius 2.0 m. Sneaking and tiny make no footsteps. Space = meow, radius 6 m, cooldown 1.5 s.
- Capture distance 0.45 m (between the two capsule edges plus a little). Respawn protection 2 s.

THE DOG (Ashou):
- const dog = createDog(THREE, 'ashou'). Drive it with the DOGS mapping in MODEL RULES.
- Starts behind cover near the doorway. Patrols a loop of 4 to 6 waypoints around the room, pausing 1 s at each.
- Navigation: a waypoint graph with A* inside the room. The dog never walks through the counter, the bench, walls, the counter gap or the tunnel. If a path fails it searches or waits; it never teleports.
- A faint vision cone on the floor in front of the dog: soft cream when calm, yellow when suspicious, red when chasing. It is cut off where walls block the view.

PERCEPTION (check every fixed tick, never use the cat's live position unless it is actually seen):
- The dog sees the cat only if the cat is within range and inside the field of view AND a ray from the dog's eyes reaches the cat's chest or head point. Rays test the same boxes as collision, in 3D: a box with a clearance blocks only between its clearance and its top. Hidden in the box = never seen.
- AI states: Patrol -> Suspicious -> Investigate -> Chase -> Search -> Return.
  Suspicious: the cat is seen but not yet confirmed. The dog stops, turns its head toward the cat, icon '?'. The suspicion bar fills.
  Investigate: walk to the position of the last clue (a glimpse or a heard sound), mode 'sniff' for 2 s there.
  Chase: confirmed. Run after the cat, icon '!'. The last seen position updates only while the cat is visible.
  Search: walk to the last seen position, then look around nearby points for 6 s.
  Return: walk back to the nearest patrol waypoint.
- Sounds: the dog investigates the position where the sound happened, not where the cat is now. A meow while being chased does not make the dog forget the cat.

HIDING IN THE BOX:
- E near the cardboard box (within 0.7 m) hides Miro inside (miro hidden = true, box lids close a bit). E again climbs out. The camera moves to a fixed low view peeking out of the box opening.
- If the dog saw Miro enter, it walks to the box, sniffs it for 3 s (mode 'sniff', icon '?'), then gives up and searches nearby. It cannot catch Miro inside the box.

CAPTURE AND RETRY:
- In Chase, if the dog reaches capture distance: Miro is caught. A soft bubble wraps Miro for 0.6 s, the screen fades, the message "Caught! Back to the box." shows.
- Respawn at the checkpoint (for now the spawn next to the box) with 2 s of protection (Miro blinks, the dog cannot see or catch it). The dog resets to its patrol start and forgets everything. Nothing else is lost.

MIRO REACTIONS: expression 'alert' while the dog is suspicious of Miro, 'scared' during a chase, 'neutral' otherwise. Space = meow: mouthOpen for 0.4 s.

HUD: add a small dog-state badge (Calm / ? / !) and the suspicion bar above the dog's head while it is filling. Captions at the bottom: "Footsteps nearby..." when the dog is within 4 m but not visible, "Sniffing..." while it sniffs near Miro. No exact enemy positions through walls.
Debug panel: add the dog state, suspicion value, last seen position, current path and capture count, and a button "Freeze dog".

DONE WHEN (test these and report honestly):
1. Walking behind a wall near the dog without making sound never triggers sight.
2. Standing in view for less than 0.9 s and hiding makes the dog investigate the glimpse position, not follow the cat.
3. Meowing and then moving away: the dog goes to where the meow happened.
4. Tiny under the counter is not seen by a dog standing beside the counter.
5. Hiding in the box during a chase: the dog sniffs the box, gives up and searches.
6. Getting caught 5 times in a row always respawns at the box with protection, the dog back at its start and no leftover chase.
7. The dog never walks through furniture or into the holes, and never teleports.

Then reply with: 1) files changed, 2) what is playable, 3) tests run with results, 4) tests not run, 5) known issues. Don't start stage 3 (Cat Seams).
````
