## 04 — Interactions, boxes, the can, finishing a level

````
Add interactions and the basic level loop. Don't change controls, camera, forms or HUD layout.

Interact = left mouse button (while the pointer is locked), E, or the prompt. Exactly one "best" action is offered: the nearest valid one, with this priority: finish box while carrying the can > take the can > switch > seam > box/plant > item > put the can down.

- Cardboard boxes: use createBox(THREE, { safe, finish }) from kit.js (its root goes at the box position). Main can: createCan(THREE, color) on a small pedestal. Carried can: pass carrying: true to miru.update.
  - "Hide in the box" puts Miru inside: Miru becomes invisible to dogs and the camera moves into the box, showing a horizontal peek slit (brown cardboard covers the top and bottom ~21% of the screen). Holding W lifts the lid to see more (and makes Miru easier to spot).
  - Interact again: "Leave the box". Miru appears on the nearest free floor 0.75 m in front of the box.
  - Giant, Liquid and Shadow can't hide; the prompt explains why.
- Levels may start with Miru inside a box (the Prologue does: box "home").
- Switches: hold Interact for the switch's hold time (progress bar in the prompt). For example, the Prologue's sardine can "oldcan": "Eat the last bite of the sardine can" sets flag "ate", which permanently unlocks Mini Cat (saved) with the hint "Unlocked: Mini Cat! Press 2 (or Q) to shrink and crawl under the cabinet."
- Main can pedestal: the can model on a rounded stand with a soft glow. Hold Interact for "Take the Practice Map Can". Miru now carries it on her back.
- Finish box: carrying the can, "Hop into the box and open the can" ends the level: story cards ("Miru pries open the Practice Map Can — inside is a map that draws its own way.", "It only shows the way; it doesn't unlock a new power.", "The map shows a kitchen, and a glowing can.") then the Results card (time, times spotted, times caught, forms used, seams drawn, and a title such as "Cosmic Invisible Cat" if never spotted) with buttons "Next level" and "Back to title".
- Kickable toy ball: "Kick the toy" sends it rolling in the camera's direction; when it stops it squeaks and makes a radius 7.5 m noise (dogs come to check it in Step 6).
- Put the can down: only while standing still, hold Interact 0.6 s. Pick it up again with Interact.

Check:
1. The level starts hidden in the box, and leaving puts Miru on free floor.
2. Eating the sardine unlocks Mini, and the Mini button appears.
3. Mini crawls under the cabinet row of 'c' tiles.
4. Take the can and bring it to the "window" box, which shows the cards and then the results. (Use ?cheat=1 to walk there if seams aren't built yet.)
5. "Put the can down" never steals the prompt at the finish box.
````
