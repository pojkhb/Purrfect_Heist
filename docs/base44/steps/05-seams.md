## 05 — Cat Seams

````
Add Cat Seams, the core mechanic. Don't change anything else.

- Stitches: every "Cat Seam stitch" in the map card. Each uses createStitch(THREE) from kit.js (call its update(time) every frame). A stitch is invisible until discovered: within 4.8 m with line of sight (6 m in the Prologue and Training). On discovery: a blip sound, a "Fishbone stitch" floating label and a once-only hint "Found a fishbone stitch! Stand next to it and click to start a seam, then click the other stitch."
- Drawing: within 3.4 m of a discovered stitch, Interact (or F) starts drawing, with the nearest stitch pre-selected as the start (highlighted yellow). While drawing:
  - time runs at 0.3x for at most 2 real seconds, and the mouse pointer is free (a crosshair);
  - an arched stitched line previews from the start stitch to the stitch under the pointer, mint if valid and coral #E77863 with small crosses if invalid;
  - the pointer snaps to a candidate stitch within 56 px (110 px in the Prologue and Training);
  - clicking the partner stitch (or pressing E for the suggested partner) creates the seam;
  - clicking empty space, right-clicking or pressing Esc cancels.
  The prompt pill reads "Click the other stitch · click empty space to cancel".
- Rules: costs 20 Wonder (free in the Prologue and Training), the stitches must be partners and at most 8 m apart, it builds in 0.6 s, lasts 12 s of game time, allows 2 crossings, and only one seam exists at a time. Invalid attempts show the reason in a toast and cost nothing.
- Open seam: an upright deep-purple fabric tear (1.2 m tall) with cross-stitched mint edges at both stitches, opening like a zipper. A small HUD chip shows "Cat Seam 8.4 s · 2 left".
- Crossing: at a seam mouth, Interact "Slip into the seam": Miru shrinks into it (0.32 s) and pops out at the other end with 0.5 s of protection. Each crossing plays the next note of a C-major scale.
- Liquid and Shadow can't draw seams ("This form can't claw a seam open. Change back first.").

Check:
1. In the Prologue, the "P1a" stitch is discovered from the area behind the sofa.
2. Draw P1a→P1b and cross it.
3. Clicking empty space cancels without spending Wonder.
4. The seam closes after 12 s or 2 crossings.
5. P2a↔P2b leads to the window box.
````
