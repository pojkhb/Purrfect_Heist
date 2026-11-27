## 05：告訴 Base44 怎麼使用這些模型（四個檔都建好之後送）

不用附圖。可以同時把 ```` 框裡的內容貼進 AI controls（常駐指示），讓它每一步都記得。

````
MODEL RULES (for every step from now on):
- All characters and props come ONLY from src/game/models/kit.js, miro.js, dogs.js and warden.js. Never build other character models and never edit these four files unless I ask. If a model file fails to load, show a simple placeholder, warn once in the console and keep the game running.
- Look: call setupStoryLook(THREE, renderer, scene) once (from kit.js). Scenery uses matte materials (kit(THREE).matte(color), kit(THREE).rbox(...)): warm wood, cream, teal shadows, amber lamp light. No glossy plastic.
- Every character root faces +Z with its feet on y = 0. Each frame: obj.root.position.set(x, 0, z); obj.root.rotation.y = Math.atan2(dirX, dirZ); obj.update(state, timeSeconds, dt).
- Collision uses simple capsules from the tuning table, never the meshes. Tails, ears and tools never block movement.

MIRO: const miro = createMiro(THREE, { canLabel: '#c9733a' });
  miro.update({ form: 'normal'|'tiny'|'giant'|'liquid'|'shadow', moving, run, sneak, carrying, lean,
    expression: 'neutral'|'happy'|'alert'|'scared'|'suspicious'|'sleepy', mouthOpen, cheekPuff,
    morph: seconds left of a 0.35 s timer started on every transform, seam: 0..1 during the 0.45 s seam entry, hidden: true inside a box }, t, dt)
  Sizes: normal about 0.50 m tall, tiny 0.15 m, giant 1.40 m (the model scales itself from state.form). The carried can floats in front of the chest by itself.

DOGS: const dog = createDog(THREE, 'ashou'|'bibi'|'paopao'|'lulu'|'baba');
  dog.update({ mode, moving, run, tape, alarm, lookYaw, towel, icon }, t, dt). Map the AI states like this:
  Patrol / Investigate / Return -> mode 'idle' with moving = true while walking.
  Suspicious -> mode 'suspicious' and icon '?' (the ears perk first, then the head tilts).
  Chase -> moving = true, run = true, icon '!'.
  Search -> mode 'sniff' (Bibi) or 'idle'.
  Tape (3 s seal) -> mode 'tape' and tape = progress 0..1 (grab the tape, stretch it, stick it).
  Stunned -> mode 'stun'; Recover -> mode 'recover' (shows the immunity shield).
  Towel over the eyes -> towel = true. Sleeping -> mode 'sleep'.
  Lulu: lookYaw = head angle in radians for the searchlight sweep (the ears turn first). Baba: mode 'alarm' with alarm = 0..1 (inhale, then whistle). Paopao: mode 'wipe' while mopping a seam anchor.
  Heights: Ashou 0.7 m, Bibi 0.5 m, Paopao 0.5 m, Lulu 0.9 m, Baba 0.6 m. dog.parts.sockets has tool, headLight and backpack groups.

WARDEN (boss): const boss = createWarden(THREE);
  boss.update({ mode, moving, sweep, shock, expression, unequipped, icon }, t, dt). About 2.2 m tall.
  Lunge: mode 'windup' during the 1.4 s warning, then 'lunge' while dashing. Tape seal: 'tape'. Searchlight sweep: 'searchlight'.
  Tail sweep: 'tailSweep' with sweep = 0..1 over 1.2 s. Sniff for the cat: 'sniff'. Order shockwave: 'shockwave' with shock = 0..1.
  Stunned: 'stunned'. After the fight: mode 'yield', unequipped = true. expression: 'stern' (default), 'confused', 'embarrassed', 'relieved'.

PROPS (kit.js): createBox(THREE, { finish }) -> { root, setOpen(0..1) }; createCan(THREE, { label: color }); createAnchor(THREE) -> { root, update(t, { active, discovered, sealed }) } for Cat Seam anchors; createTapeSeal(THREE); createTowel(THREE); createFishbone(THREE, color, scale).

Reply with a short confirmation only. Don't build anything yet.
````
