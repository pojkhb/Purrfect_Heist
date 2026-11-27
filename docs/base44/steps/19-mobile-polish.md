## 19 — Mobile, accessibility, polish

````
Polish without changing gameplay rules.

- Mobile (touch): pressing anywhere on the left 42% of the screen creates a floating joystick there (150 px; it maps to the same mx/my as WASD). Dragging on the right side turns the camera; a quick tap (<260 ms, <12 px) is Interact. Bottom-right buttons: a big round Interact (76 px, yolk), Meow (hold to aim Meow Throw), Tiptoe (toggle), Item (only when holding one), plus the form buttons. In landscape on phones, shrink the HUD. In portrait on phones, show "Turn your phone sideways" with a "Play in portrait anyway" button. On first run on a phone, default to Reduced effects.
- Doorway assist: when walking almost straight into a wall corner with an opening within 0.45 m to the side, nudge the cat into the opening.
- Tiptoe auto-peek: while tiptoeing and standing still facing a wall with exactly one open side, lean out to that side.
- Accessibility: dog states use shape + color; reduce flashes; reduce shake (shake x0.12); respect prefers-reduced-motion; the option "Show dog vision cones" draws each dog's cone on the floor (stopped by walls); "Goal hints" toggles the arrow and the hints.
- Performance: at most 6 point lights per level; Bloom only on emissive items (threshold 0.96, strength 0.28); if the average frame time stays above 40 ms for 4 s, switch on Reduced effects (no shadows, no bloom, a third of the particles) and save it.
- Practice areas: after each level's results, "Try your new power" opens the practice area with no dogs.

Check: play the Prologue on a phone-sized preview with touch only.
````
