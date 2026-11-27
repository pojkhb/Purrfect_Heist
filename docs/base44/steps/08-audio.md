## 08 — Music and sound

附檔：6 個配樂（`bgm_four_silent_feet`、`bgm_l1_kitchen`、`bgm_l2_laundry`、`bgm_l3_museum`、`bgm_l4_market`、`boss_forbidden_can_of_stars`）

````
Add audio. Don't change anything else.

Music (use my uploaded files; load each only when first needed; loop; crossfade over about 1 s when switching, never two at once; pause when the browser tab is hidden):
- bgm_four_silent_feet: title, Prologue, Training, Canned Moon outer area, endings
- bgm_l1_kitchen: Level 1
- bgm_l2_laundry: Level 2
- bgm_l3_museum: Level 3
- bgm_l4_market: Level 4
- boss_forbidden_can_of_stars: boss fight and escape
Volume: music 55% by default (slider), 72% of that while sneaking, 100% while chased or escaping, 45% while paused. Audio starts from the title buttons; if it fails, show "Retry audio". The game must be fully playable muted (M toggles mute).

Sound effects: synthesize all of them with the Web Audio API (no files): meow (two sawtooth chirps 620→880→520 Hz), Giant roar, purr (low rumble pulses), one transform sound per form (shrink: sine sweep down; grow: low boom; liquid: splash; shadow: soft whoosh; back: a little blip), soft footsteps (filtered noise), water steps, dog bark, suspicious "huh?" two-note, pounce growl, caught jingle, toy squeak, box hop, lever crank, seam open/close, seam crossing (rising sine), can pickup (three rising notes), unlock fanfare (C-E-G-C).

Sound captions option: when on, important sounds show a short caption with a direction arrow at the screen edge (e.g. "↗ pitter-patter…"), never an exact position.

Check:
1. The music changes with the level and never doubles.
2. Mute works.
3. Every action listed has a sound.
````
