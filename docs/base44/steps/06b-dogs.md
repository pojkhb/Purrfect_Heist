## 06b — Dogs

附圖：`model-dogs.png`

````
Add the dogs of the Bureau of Woof Order. Don't change controls, camera, forms, seams or HUD layout.

LOOK: use createDog(THREE, kind) from src/game/models/dogs.js (kinds: shiba, nose, ear, poodle, captain, corgi, bulldog, sleepwalk, mop). Every frame: dog.root.position.set(x, 0, y); dog.root.rotation.y = -dogHeading; dog.update({ moving, sleeping, crouch (the pounce wind-up), barking, icon: '?' when suspicious, '!' when chasing, otherwise null }, time, dt). The model already draws the "?" and "!" icons. Don't build any other dog model.

PERCEPTION (dogs never know the cat's true position; only what they see, hear, smell or are told):
- Sight: a cone in front (half-angle 0.68 rad for the Shiba; range 7 m × the form's visibility; within 1.3 m they notice in any direction). Line of sight is blocked by any tile taller than 0.5 m (1.5 m for Giant). A cat hidden in a box is invisible unless the lid is lifted and the dog is within 4.2 m. Shadow form is invisible.
- Hearing: noises have a radius (meow 7, footsteps per form, toy 7.5, Giant roar 9). A dog inside the radius goes to investigate the noise's position, not the cat.
- Suspicion meter: fills faster when the cat is close and in the middle of the cone. At 0.35 → "suspicious" (yellow "?" diamond over the head, it stops and stares). At 1.0 → "chase" (red "!" triangle).

STATES: patrol (walk the route; * points = stop 1.5 s and look around) → suspicious → investigate (walk to the noise or last-seen spot and look around for 2.6 s) → chase (run at the cat's last seen position, re-seeing it updates it) → pounce (within 1.75 m: crouch 0.4 s as a warning, then dash 0.28 s at 9 m/s) → search (look around the last seen spot for 4 s) → return to patrol. If it hits during the pounce, the cat is caught.
Speeds (patrol / investigate / chase): Shiba 1.75 / 2.6 / 3.85.

CAUGHT: show a card "Caught!" with a funny line (e.g. "The Shiba carries Miru off with a 'just doing my job' face.") and the reason ("It saw you clearly and the pounce landed."), and a "Try again" button. Respawn at the latest checkpoint (the level start, a zone checkpoint, or the theft checkpoint). Solved switches and unlocked forms stay. Dogs restart at the patrol point farthest from the cat. The cat gets 2.6 s of protection.

DISTRACTIONS: kicking the toy ball or meowing (Space: radius 7 noise, 1.2 s cooldown, a "Meow~" floating text) makes dogs investigate. Purr: hold Interact within 3.3 m of a calm dog (patrolling, not suspicious) for about 1.7 s and it falls asleep for 8 s (the prompt shows "Purr to make the dog sleepy" with a progress bar).

ALERT LEVELS (the HUD chip; hidden at 0): 1 "Commotion" when the main can is taken; 2 "Lockdown" when the can is carried far from its pedestal (dogs switch to "patrol after theft" routes, gates marked "closes when lockdown" close after 3 s); 3 "Reinforcements" if a chase lasts more than 7 s at level 2 (dogs marked "appears on reinforce" come in); it drops back to 2 after 6 quiet seconds. A level's maxAlert caps it (the Prologue's cap is 1).

PROLOGUE DOG: the Shiba "shiba" stays hidden until Miru first reaches the area behind the sofa (y < 5 and x < 5). Then it walks in with the caption "pitter-patter…" and the hint "A dog is coming! The sofa blocks its view. Draw a Cat Seam from the fishbone stitch."

Check:
1. The Shiba follows its patrol and pauses at the * points.
2. Standing in its cone, the "?" appears, then the "!", and it catches the cat after a visible crouch.
3. Hiding in the box during a chase: it searches and gives up.
4. The toy ball and meows lure it to the noise spot.
5. The alert chip stays hidden until the can is taken.
````
