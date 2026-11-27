## 07 — Full Prologue, menus, saving

````
Finish the Prologue and add the menus and saving. Don't change gameplay already accepted.

Prologue goals, shown in the goal bar in this order:
1. "Eat the last bite of the sardine can next to the box"
2. (if inside the starting nook) "Press 2 to become Mini Cat and crawl under the cabinet"
3. (behind the sofa) "Stand by the sofa-leg stitch and click it, then click the cupboard-side stitch"
4. "Kick the toy ball to lure the Shiba away, then take the Practice Map Can"
5. (carrying the can, behind the window) "Hop into the window box with the map can"
6. otherwise "Draw a seam from behind the coffee table back to the window box"

Hints:
- When the first seam opens: "The seam is open! Walk to its mouth and click to slip through. Seams are free in the Prologue."
- When the cat first walks east of x 6 before the theft: "The Shiba guards the map can. Kick the toy ball to send it to check the noise."
- The Prologue never punishes: being caught just returns you to the latest checkpoint.

Title screen (over the slowly rotating Prologue room): big title "Purrfect Heist", subtitle "Seams of the Universe" and the line "Tonight, the whole universe is my can." Buttons: "Start" (it says "Continue" once any level is cleared), "Training (Tutorial)", "Select Level" and "Settings". Starting also starts the audio.

Level Select: a list of levels in order: Training (always open), Prologue, Level 1 The Sneezing Kitchen, Level 2 The Undersea Universe in the Washing Machine, Level 3 The Museum Where Dreaming Is Forbidden, Level 4 The Sky Market Where Rain Falls Upward, Final: The Canned Moon. Locked until the previous one is cleared; cleared ones show ✓ and the best time. A footer line shows counts: "Collectibles 0/5 · Empty bowls 0/5 · Hidden flavors 0/2".

Saving: progress (unlocked forms and abilities, cleared levels, best times, collectibles, bowls, flavors, settings, and the current level for Continue) is saved to a Base44 entity "PlayerProgress" when the player is signed in, otherwise to localStorage. Playing never requires sign-in. Settings has "Clear progress", which needs a second click to confirm.

Check: play the Prologue from the title screen to the results without ?cheat and list each step: eat → Mini → crawl → seam → toy → can → seam back → box → results → back to title shows "Continue".
````
