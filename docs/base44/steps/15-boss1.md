## 15 — Boss: rules and phase 1

附圖：`model-boss.png`

````
Add the boss, the Moon Governor Wondel, and its phase 1. Use the boss arena values in the Canned Moon map card. Don't change other systems.

Look: use createGovernor(THREE) from src/game/models/dogs.js and call update({ mode, move, fishOnTail, frosted, sweeping, taping }, time, dt) every frame, where mode is the boss state. It cannot be hurt.

Start: when Miru enters the plaza, a "no-can dome" drops, the outer dogs stay outside, the outer stitches turn off and the inner stitches BA–BD turn on (already discovered). Music: the boss track. Hint: "The Moon Governor Wondel lowers the No-Can Dome! It can't be hurt — trick it into opening its three Moon Lid Locks." The HUD shows "Moon Lid Locks ●●● · Faults 0/3".

General rules:
- Every attack has a clear ground telegraph and a recovery window.
- Faults: being caught counts as a fault: a red flash, "Hit by the moon pounce! (Fault 1/3) Sent back to a safe spot.", Miru returns to Normal at the safe respawn spot with 2.8 s of protection. 3 faults: a "Three faults!" card, then restart the current phase (opened locks stay open).
- Standing within 1.75 m of the Governor for 0.85 s gets you pinned (a fault), with a growing red disc as the warning.
- Energy Nook (r 1.1): Wonder regenerates 3x inside; after 6 s the Governor stomps it (a red disc warning for 1.5 s) and knocks you out.
- Tape gun (from phase 1): every 20 s it may tape a used or discovered stitch shut for 14 s (1.5 s warning: the stitch flashes yellow; never two pairs at once).
- The "Longer boss telegraphs" option multiplies telegraphs and windows by 1.5.

Phase 1:
- Behavior: the Governor walks to keep about 5.5 m from where it last saw or heard Miru. Every 4–6 s it picks a move. If it saw the cat within the last 1.6 s it can POUNCE: it crouches for 1.35 s while a red arrow on the floor shows the exact dash line (it locks the target 0.35 s before launching), then dashes along that line at 13 m/s for the distance + 2.5 m. Hitting walls stuns it for 1.7 s.
- Solution: stand on the glowing lure line in front of the west reflector panel so it sees you, and dodge at the last moment (or slip through a seam). If its dash passes within 1.55 m of the reflector, it slams into it: stunned 5.5 s, the reflector turns, the hint "It hit the reflector! Moonlight broke the seal — pull the northwest Fishbone Lever while it's stunned!", flag "lever1ready". Pulling the lever (0.8 s hold) opens lock 1. If the stun ends first: "The seal closed again. Lure it into the reflector again — it costs nothing."
- After lock 1: "Lock 1 is open!" and phase 2 starts (a roar; remove the phase-1 lever and lure line).

Check:
1. The telegraph is always visible before a dash.
2. Luring it into the reflector works within a minute.
3. 3 faults restart the phase.
4. The pin and nook warnings are visible.
````
