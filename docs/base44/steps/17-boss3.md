## 17 — Boss phase 3 (must not soft-lock)

````
Add boss phase 3. Don't change phases 1–2.

On start: the Governor's shield lights up and a minion Sentry Shiba patrols inside the arena.

New moves:
- Sniff Search (when it hasn't seen the cat): 1.2 s telegraph of a pink mark, then it walks to an OLD position (the last noise within 8 s, or where the cat was 2.5 s ago).
- Order Shockwave (every third move): the arena is split into 6 sectors. Red sectors (0, 2, 4, then 1, 3, 5) hit in sequence after a 1.7 s / 1.9 s telegraph; standing in a red sector = a fault. Green sectors are safe.

Solution (the goal bar walks the player through it):
1. Mini Cat: crawl through the southeast side passage and press the cooling-room door button ("p3door").
2. Liquid Cat: flow through the pipe into the pump room and turn on the coolant pump (repeatable). "Coolant pump on! A cold zone (blue circle) appears on the east side. Meow next to it, or throw a meow into it — the Governor will walk straight in." The cold zone lasts 20 s, then the pump needs 5 s to recharge.
3. IMPORTANT: while the cold zone is active and a sound happens within (cold radius + 3.2 m) of its center, the Governor walks DIRECTLY to the sound (no 5.5 m stand-off, speed 2.4) so it really enters the zone.
4. Inside the zone: its helmet frosts over and it's blind for 7.5 s ("The Governor's helmet is frosted — it can't see! Stand on the far side of the central latch and meow."). It ignores sight and only reacts to non-footstep sounds.
5. Meow from the far side of the central latch: it blind-pounces at the sound after a 1.0 s telegraph. Auto-aim: if the sound is within 0.8 rad of the direction to the latch and not closer than the latch, aim the pounce at the latch center. If the dash passes within 1.65 m of the latch, it hits it: stunned 6.5 s, and the lock shell breaks.
6. Giant presses the south Can-Opener Press. With both the shell broken and the press done, the last lever rises; pulling it opens lock 3.

NO SOFT-LOCK RULES (the previous build got stuck here):
- If the blind pounce misses the latch (ends its dash or hits a wall) while frost time remains, go back to the frozen state ("Missed! It's still frosted — stand on the far side of the latch and meow again."). It needs a new sound after the miss.
- Frost time counts down in EVERY state, not just while frozen. When it reaches 0 the Governor can see again ("The frost melted. Turn the coolant pump on again.").
- Restarting the phase after 3 faults resets the cold zone, the frost and the minion.

After all 3 locks: "All three Moon Lid Locks are open! Pick up The First Can of the Universe from the north altar." The Governor sits down. Taking the can → story cards: "All three locks are open. Miru hugs The First Can of the Universe.", "The Moon Governor takes off its helmet and says quietly: '…Actually, I'm hungry too.'", "WHOOSH — the Canned Moon starts to deflate!", "The Governor props up the collapsing lid with its back: 'Run! Your box is that way!'" → the Escape.

Check:
1. Simulate it: pump on → meow by the zone → it freezes; meow off-axis → it misses → it's still frozen; meow behind the latch → it hits.
2. After the frost melts it can see again.
3. No state where it stays blind forever.
````
