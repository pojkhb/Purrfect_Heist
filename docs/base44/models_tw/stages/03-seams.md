## 第三階段：貓縫（規格書第 21 章 stage 3）

不用附圖。把下面 ```` 框裡的英文整段貼給 Base44。

````
STAGE 3 — CAT SEAMS (spec chapter 21, stage 3). Build only this stage, then stop and report. Keep stages 1 and 2 working.

FIRST, stage-2 fixes:
- Add nav graph nodes on the ramp and the platform so Ashou can follow Miro up there (no more unreachable spot).
- Fire the first footstep as soon as Miro starts walking, then every 0.45 s.
- Badge: '?' for suspicious and investigating, '...' for searching, '!' for chasing.

WHAT A CAT SEAM IS: Miro claws open a dreamy stitched tear between two fixed anchors and can slip through it. Anchors are fixed in the level; the player picks a legal pair.

ADD TO tuning.js: seam cost 20 wonder, creation 0.6 s, max distance 8 m (straight world distance; walls between are allowed), only one active pair, a pair closes after 2 passes or 12 s, traversal 0.45 s, re-entry lock 0.4 s after arriving, start anchor must be within 1.5 m of Miro, use radius 0.6 m, discovery range 6 m, "dog near exit" warning radius 1.5 m.

ANCHOR DATA (in the room data, validated at load: unique ids, pair references exist, each landing point fits the normal AND tiny collider; log a clear console error for bad data):
{ id, position, forward (exit facing), pairOptions: [ids], allowedForms: ['normal','tiny'], landing: [x, z] }
Place them in the test room:
- A behind the bench <-> B beside the counter.
- C on the platform <-> D just outside the cardboard box.
- E in the main room by the inner wall <-> F in the side room, about 2.5 m apart through the wall.
- G in a far corner, paired with A but more than 8 m away (tests "Too far").
- H paired with E, with a heavy crate standing on its landing point (tests "Exit blocked").
Use createAnchor(THREE) from kit.js for each one.

DISCOVERY: an anchor becomes discovered (permanently for this level) when it is within 6 m of Miro and a ray from Miro's head reaches it. Undiscovered anchors look dim; discovered ones glow. The seam UI only lists discovered anchors.

SEAM MODE (mode priority: pause > seam mode > normal movement):
- R toggles seam mode. In seam mode Miro does not move, time keeps running, discovered anchors get a soft outline and hovering one highlights it.
- Left-click a start anchor (within 1.5 m of Miro), then left-click an end anchor. Left-drag on empty space still orbits the camera. Right-click or Esc cancels seam mode (Esc does NOT open pause while in seam mode).
- Preview from start to end: a dotted arc, the cost "20", an arrow, and a small exit preview window (about 220 x 130 px) rendered from the exit anchor looking along its forward.
- Invalid pairs show a red arc and the reason, and cost nothing: "Too far (9.2 m / 8 m)", "Not enough wonder (20 needed)", "Exit blocked", "Not discovered", "These can't connect". If a dog is within 1.5 m of the exit, show "Dog near the exit!" in yellow but still allow it.
- Confirm (click the end again, or press E): 0.6 s of clawing. Miro cannot move; Esc, right-click or getting caught cancels it with no cost.
- Success is one atomic transaction: spend 20 (the very first seam in this room is free), activate the pair, replace the old pair. If someone is mid-traversal in the old pair, queue the replacement until the traversal finishes.

USING A SEAM:
- Within 0.6 m of an active anchor, E enters (the nearest interactable wins if the box is also close).
- 0.45 s traversal: miro seam goes 0 -> 1, Miro disappears, then reappears at the other anchor's landing point facing its forward, playing seam 1 -> 0. The camera eases to behind Miro. One use is spent. 0.4 s re-entry lock.
- The pair closes when uses reach 0, after 12 s, or when replaced. The anchors stay and can be paired again later.
- HUD while a pair is open: "Seam: 2 uses, 9 s".

RACES (each fixed tick follows: input -> mode -> movement/collision -> perception -> AI -> interactions -> captures and seam transactions):
- Capture and seam entry on the same tick: the capture wins, unless the traversal was already committed; once committed, capture checks wait until Miro is at the exit.
- Expiry (12 s) during a committed traversal: finish the traversal first, then close. Miro can never be left between anchors.

DOGS AND SEAMS: if Ashou sees Miro enter a seam, he only knows the entry anchor. He goes to the entry, sniffs for 2 s, then searches near it. He never goes to the exit unless he sees Miro there. Dogs never use seams.

CAPTURE: getting caught cancels any seam creation and closes the active pair. Discovered anchors stay discovered. Respawn energy is 100.

TOUCH: a Seam button toggles seam mode. Tap the start anchor, then the end anchor (or drag from start to end); Confirm and Cancel buttons appear. A finger that starts on an anchor draws the seam; a finger that starts elsewhere on the right half looks around. They never swap jobs mid-drag.

DEBUG PANEL: anchors list (discovered / active / reason last refused), active pair, uses, time left, queued replacement, a button "Discover all anchors".

DONE WHEN (test these and report honestly):
1. Too far, not enough wonder, undiscovered, blocked exit and non-pair each show the right reason and cost nothing.
2. Creating a new pair while Miro is mid-traversal: the traversal finishes, then the replacement happens.
3. The H exit is refused; a dog standing at an exit only shows the warning.
4. Entering at the exact moment the pair expires gives one clear result, never stuck between anchors.
5. Capture on the same tick as entry: capture wins unless already committed.
6. Every landing point fits both forms; Miro never ends inside a wall after a traversal.
7. Ashou sees Miro enter at E: he goes to E, not F.
8. Seam mode clicks never rotate the camera, and Esc in seam mode cancels only the seam mode.
9. On touch, joystick + look + seam taps work together without stealing each other.
10. Ashou can now follow Miro up the ramp onto the platform.

Then reply with: 1) files changed, 2) what is playable, 3) tests run with results, 4) tests not run, 5) known issues. Don't start stage 4 (the full Lukang level).
````
