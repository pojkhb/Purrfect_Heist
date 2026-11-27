## 02 — HUD and messages

附圖：`hud-layout.png`

````
Add the on-screen interface (HUD), laid out like the attached hud-layout.png. Only add the HUD; don't change the room, the cat, the camera or the controls.

Style: rounded "sticker" cards (radius 14 px, a 3 px darker bottom shadow), font "Fredoka" from Google Fonts, colors: night #231a2e, panel #33263f, cream #fbeed6, ink #2b1b2e, tuna blue #7fd0e6, yolk #f6c453, alarm red #ef5d50, mint #8fc3b4.

Layout (a 10 px margin from the edges):
- Top-left cream chip: the current form icon (22 px), the form name ("Normal Cat"), a Wonder bar (74x10 px, tuna blue, turns red under 20) and the Wonder number.
- Top-center dark panel chip (fills the free width): the current goal text at 15 px, for example "Eat the last bite of the sardine can next to the box". A small yellow triangle arrow floats in the 3D view over the goal position (or at the screen edge if it's off-screen).
- Top-right: a status chip with a shape and text: mint circle "Unnoticed", yellow diamond "A dog is suspicious", red triangle "Being chased!". Beside it an alert chip that is HIDDEN when the alert level is 0. Then a pause button "II".
- Hint toast: ONE at a time, centered just below the top row, dark panel with a cream 2 px border, max width 640 px, 14 px text, max 2 lines, auto-hides after its duration (default 3.2 s). A new hint replaces the old one. A tutorial hint marked "once" only ever shows once per session.
- Interaction prompt: one small yolk-colored pill, bottom-center, 128 px above the bottom, 14 px text, like "Click / E  Hide in the box". Grey with the reason when the action isn't possible right now, for example "Too big to fit. Change back first." It has a thin red progress bar along the bottom for hold actions. It's hidden when there's nothing to do.
- Bottom-left key guide (desktop only, 12 px, semi-transparent panel), H toggles it: "WASD move · mouse look (click the game first)", "Left click / E interact", "Space meow", "Shift tiptoe", "Esc pause · H hide this".
- The middle of the screen stays clear; nothing permanent covers the cat.

Pause (Esc or the II button): a centered card with Resume and Back to Title buttons, music and SFX volume sliders, a camera sensitivity slider, and checkboxes: Mute, Sound captions, Reduce shake, Reduce flashes, Goal hints, Reduced effects. Save settings.

Check:
1. Only one toast is ever visible at a time.
2. The alert chip is hidden.
3. Esc pauses and resumes, and the mouse pointer unlocks while paused.
4. The center of the screen is clear.
5. Controls still work exactly as in Step 1.
````
