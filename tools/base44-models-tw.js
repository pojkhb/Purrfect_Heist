// 把 docs/base44/models_tw/*.js 包成要貼給 Base44 的訊息：docs/base44/models_tw/send/*.md
// 用法：node tools/base44-models-tw.js（模型程式碼改過之後重跑一次）
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..', 'docs', 'base44', 'models_tw'), out = path.join(dir, 'send');
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) if (f.endsWith('.md')) fs.unlinkSync(path.join(out, f));
const code = n => fs.readFileSync(path.join(dir, n + '.js'), 'utf8').replace(/\r\n/g, '\n').trimEnd();
const steps = [
  ['01-kit', ['kit'], '不用附圖。', 'It contains the shared helpers, the storybook look (renderer settings and lights) and the props (flavor can, cardboard box, fishbone mark, Cat Seam anchor, tape seal, towel). Make sure the npm package "three" is installed.'],
  ['02-miro', ['miro'], '附圖：`ref/miro.png`、`ref/miro-turnaround.png`、`ref/miro-forms.png`、`ref/miro-expressions.png`', 'It builds Miro the cat with all five forms (normal, tiny, giant, liquid, shadow), expressions and animation. It imports from ./kit.js. The attached images show how it must look.'],
  ['03-dogs', ['dogs'], '附圖：`ref/dogs-front.png`、`ref/dogs-side.png`、`ref/dogs-actions.png`', 'It builds the dogs of the Bureau of Woof Order: Ashou, Bibi, Paopao, Lulu and Baba, with their tools and actions. It imports from ./kit.js. The attached images show how they must look.'],
  ['04-warden', ['warden'], '附圖：`ref/warden.png`、`ref/warden-turnaround.png`、`ref/warden-moves.png`', 'It builds the boss, Warden Wondel. It imports from ./kit.js and ./dogs.js. The attached images show how it must look.'],
  ['06-scenery', ['scenery'], '附圖：`ref/scenery-arcade.png`、`ref/scenery-pieces-1.png`', 'It builds modular storybook set pieces (each with its own box colliders) for the levels, starting with the midnight arcade front of the tutorial: tiled floor, shop fronts with half-closed shutters, mosaic columns, ceiling with bulbs, bench, counter with a gap, can rack, stools, scooter, plants, the Taiwan map board, ramp, deck. It imports from ./kit.js. The attached images show how they must look.'],
  ['07-lukang', ['scenery_lukang', 'lukang'], '附圖：`ref/lukang-map.png`、`ref/lukang-overview.png`、`ref/lukang-street.png`、`ref/scenery-pieces-2.png`', 'scenery_lukang.js adds the Lukang set pieces to scenery.js (red-brick walls, a wall with a tiny hole, wooden doors, houses with tiled eaves, drying racks, bamboo sieves, stove, noodle-tea stall, wooden cart, door panel, bell, lanterns, towel rail, tape cart). lukang.js builds the whole 16 x 12 m Lukang level set from them, with colliders, Cat Seam anchors K1-K3, checkpoints and named points. The attached images show the result; lukang-map.png labels the important spots.']
];
for (const [id, names, pics, what] of steps) {
  const files = names.map(n => ({ n, c: code(n) })), size = Math.round(files.reduce((s, f) => s + f.c.length, 0) / 1000);
  const intro = files.length === 1
    ? `Create the file src/game/models/${names[0]}.js with EXACTLY the code below. Do not change, shorten, reformat or "improve" it. ${what} Don't build anything else yet. Reply only with "${names[0]}.js created", plus any import or syntax error you see.`
    : `Create these ${files.length} files in src/game/models/ with EXACTLY the code below: ${names.map(n => n + '.js').join(' and ')}. Do not change, shorten, reformat or "improve" them. ${what} Don't build anything else yet. Reply only with "${names.map(n => n + '.js').join(' and ')} created", plus any import or syntax error you see.`;
  const body = files.map(f => (files.length > 1 ? `FILE src/game/models/${f.n}.js\n\n` : '') + '```js\n' + f.c + '\n```').join('\n\n');
  fs.writeFileSync(path.join(out, id + '.md'), `## ${id}：${names.map(n => `src/game/models/${n}.js`).join('、')}（直接照抄）\n\n${pics}\n\n把下面 \`\`\`\` 框裡的英文整段貼給 Base44（約 ${size}KB）。\n\n\`\`\`\`\n${intro}\n\n${body}\n\`\`\`\`\n`);
}
fs.writeFileSync(path.join(out, '05-use-models.md'), `## 05：告訴 Base44 怎麼使用這些模型（四個檔都建好之後送）

不用附圖。可以同時把 \`\`\`\` 框裡的內容貼進 AI controls（常駐指示），讓它每一步都記得。

\`\`\`\`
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
\`\`\`\`
`);
console.log('written:', fs.readdirSync(out).join(' '));
