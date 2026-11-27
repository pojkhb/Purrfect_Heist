/* The game: renderer, active level, Miro, fixed-step loop, pause and the HUD snapshot. */
import * as THREE from "three";
import { TUNING } from "@/game/data/tuning.js";
import { t } from "@/game/data/localization.js";
import { getLevel, getLevelId, setLevel, DEFAULT_LEVEL } from "@/game/data/levels/index.js";
import { validateLevel } from "@/game/data/levels/validate.js";
import { loadModels } from "@/game/loadModels.js";
import { buildRoom } from "@/game/world/buildRoom.js";
import { buildProps } from "@/game/world/buildProps.js";
import { buildScenery } from "@/game/world/buildScenery.js";
import { buildSet } from "@/game/world/buildSet.js";
import { Player } from "@/game/player.js";
import { Input } from "@/game/core/input.js";
import { CameraRig } from "@/game/core/cameraRig.js";
import { Dog } from "@/game/dog.js";
import { buildGraph } from "@/game/ai/nav.js";
import { Seams } from "@/game/seams.js";
import { Jiufen } from "@/game/jiufen.js";
import { Baihe } from "@/game/baihe.js";
import { Fort } from "@/game/fort.js";
import { bowlCount } from "@/game/bowls.js";
import { dressMiro, DEFAULT_LOOK } from "@/game/models/cosmetics.js";
import { getLook } from "@/game/save.js";
import { audio } from "@/game/audio.js";
import { GoalMarker } from "@/game/goalMarker.js";
import { Minimap } from "@/game/minimap.js";
import { groundHeightAt } from "@/game/world/ground.js";
import { moveCircle } from "@/game/core/collision.js";
import { Friends } from "@/game/friends.js";
import { Fishbone } from "@/game/fishbone.js";
import { boneLevel } from "@/game/save.js";

const UP = new THREE.Vector3(0, 1, 0);

// the day: 0..1 of the clock -> k (0 night .. 1 day) and the warm dawn/dusk glow
function dayCurve(t) {
  const sm = (u) => u * u * (3 - 2 * u);
  if (t < 0.3) return { k: 0, tint: 0 };
  if (t < 0.4) {
    const u = (t - 0.3) / 0.1;
    return { k: sm(u), tint: Math.sin(u * Math.PI) };
  }
  if (t < 0.85) return { k: 1, tint: 0 };
  if (t < 0.95) {
    const u = (t - 0.85) / 0.1;
    return { k: 1 - sm(u), tint: Math.sin(u * Math.PI) };
  }
  return { k: 0, tint: 0 };
}

// the number key of each form (the HUD's key prompts)
const FORM_KEY = { normal: "1", tiny: "2", giant: "3", liquid: "4", shadow: "5" };

const FORM_SFX = { tiny: "shrink", giant: "grow", liquid: "splash", shadow: "shade", normal: "back" };
const LEVEL_MUSIC = { jiufen: "jiufen", baihe: "baihe", fort: "fort", market: "market", penghu: "penghu", sandbox: "jiufen" };

function placeholderCat(THREE) {
  const root = new THREE.Group();
  const fur = new THREE.MeshStandardMaterial({ color: "#f1dfc0", roughness: 0.9, metalness: 0 });
  const dark = new THREE.MeshStandardMaterial({ color: "#d99556", roughness: 0.9, metalness: 0 });
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.22, 6, 12), fur);
  body.rotation.z = Math.PI / 2;
  body.position.set(0, 0.24, 0);
  body.castShadow = true;
  root.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), fur);
  head.position.set(0.22, 0.36, 0);
  head.castShadow = true;
  root.add(head);
  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.08, 10), dark);
    ear.position.set(0.2, 0.45, s * 0.05);
    root.add(ear);
  });
  return { root, update() {} };
}

function placeholderDog(THREE) {
  const root = new THREE.Group();
  const fur = new THREE.MeshStandardMaterial({ color: "#b9824f", roughness: 0.9, metalness: 0 });
  const vest = new THREE.MeshStandardMaterial({ color: "#5e8584", roughness: 0.9, metalness: 0 });
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.26, 6, 12), fur);
  body.rotation.x = Math.PI / 2;
  body.position.set(0, 0.34, 0);
  body.castShadow = true;
  root.add(body);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.18, 14), vest);
  band.rotation.x = Math.PI / 2;
  band.position.set(0, 0.34, 0);
  root.add(band);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 12), fur);
  head.position.set(0, 0.5, 0.26);
  head.castShadow = true;
  root.add(head);
  [
    [0.07, 0.1],
    [-0.07, 0.1],
    [0.07, -0.12],
    [-0.07, -0.12],
  ].forEach(([x, z]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.22, 8), fur);
    leg.position.set(x, 0.11, z);
    root.add(leg);
  });
  return { root, update() {} };
}

export class Game {
  constructor(host, opts = {}) {
    this.host = host;
    this.opts = opts;
    // assist mode: the boss's action windows last 8 s instead of 5 s
    this.assist = !!opts.assist;
    this.running = false;
    this.paused = true;
    this.hidden = false;
    this.fps = 0;
    this.accum = 0;
    this.raf = 0;
    this.time = 0;
    this.tick = 0;
    this.barkT = 0;
    this.boxGlowOn = false;
    this.lastDogState = "patrol";
    this.setWorld = null;
    this.introMsg = "";
    this.introMsgT = 0;
    // a short line from the friends or the fishbone (shown like a caption)
    this.noteMsg = "";
    this.noteT = 0;
    // a boss intro in progress (the world holds still meanwhile) and the bosses already introduced this run
    this.cine = null;
    this.cineSeen = new Set();
    this.cineRay = new THREE.Raycaster();
    this.loop = this.loop.bind(this);
    this.onVisibility = this.onVisibility.bind(this);
    this.onSeamMove = (e) => this.seams && this.seams.pointerMove(e.clientX, e.clientY);
    this.onSeamUp = (e) => this.seams && this.seams.pointerUp(e.clientX, e.clientY, e.pointerId);
  }

  async init() {
    const models = await loadModels();
    this.kit = models.kit;
    const K = this.kit ? this.kit.kit(THREE) : null;
    const level = setLevel(this.opts.levelId || DEFAULT_LEVEL);
    this.level = level;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.style.display = "block";
    renderer.domElement.style.touchAction = "none";
    this.host.appendChild(renderer.domElement);
    this.renderer = renderer;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#2a2320");
    this.scene = scene;

    this.camera = new THREE.PerspectiveCamera(
      TUNING.camera.fov,
      1,
      TUNING.camera.near,
      // a set with far hills and a moon asks for a longer view (the free-roam market does)
      level.far || TUNING.camera.far,
    );

    if (level.set) {
      // a model set brings its own night look and lights (world/buildSet.js)
    } else if (this.kit) {
      this.kit.setupStoryLook(THREE, renderer, scene);
    } else {
      const hemi = new THREE.HemisphereLight("#ffe8c8", "#7fa49c", 1.1);
      const sun = new THREE.DirectionalLight("#ffd9a6", 1.8);
      sun.position.set(5, 9, 6);
      sun.castShadow = true;
      scene.add(hemi, sun);
      renderer.shadowMap.enabled = true;
    }

    if (level.set) {
      this.setWorld = buildSet(THREE, renderer, scene, level);
      this.colliders = this.setWorld.colliders;
      this.cameraMeshes = this.setWorld.occluders;
    } else {
      const room = buildRoom(THREE, K, level);
      scene.add(room.group);
      this.colliders = room.colliders;
      this.cameraMeshes = room.cameraMeshes;
    }

    // one load-time check of everything the level data promises (the free-roam demo promises nothing)
    this.freeRoam = !!level.freeRoam;
    this.levelCheck = this.freeRoam
      ? { errors: [], anchors: level.seamAnchors || [] }
      : validateLevel(level, this.colliders);

    this.boxProp = null;
    if (K && level.boxProp) {
      const box = this.kit.createBox(THREE, {});
      box.root.position.set(level.boxProp.x, 0, level.boxProp.z);
      box.root.rotation.y = level.boxProp.yaw;
      box.setOpen(0);
      scene.add(box.root);
      this.boxProp = box;
    }

    this.props = buildProps(THREE, level);
    if (this.props.group) scene.add(this.props.group);

    // the level's storybook dressing: the boxes stay the colliders, these pieces are the look
    this.dressing = buildScenery(THREE, level);
    if (this.dressing.group.children.length) scene.add(this.dressing.group);
    for (const m of this.dressing.occluders) this.cameraMeshes.push(m);

    this.miro = models.miro ? models.miro.createMiro(THREE, { canLabel: "#c9733a" }) : placeholderCat(THREE);
    scene.add(this.miro.root);
    this.heroLight = new THREE.PointLight("#ffdcb0", 1.1, 2.8, 2);
    scene.add(this.heroLight);
    this.dayT = 0;
    this.dayK = 0;
    // Miru's Closet: the saved outfit rides on the model (purely cosmetic, no hitbox change)
    this.dress = null;
    if (models.miro && this.miro.parts) {
      try {
        this.dress = dressMiro(THREE, this.miro, getLook() || DEFAULT_LOOK);
      } catch (e) {
        console.warn("[game] outfit failed — Miru goes without", e);
      }
    }

    this.player = new Player(this.miro, this.colliders);
    if (this.freeRoam) this.unlockForms();
    this.rig = new CameraRig(THREE, this.camera);
    this.goalMarker = new GoalMarker(THREE, scene, this.host);
    this.minimap = new Minimap(this.host, this.colliders, level.floors);
    this.rig.update(0.016, this.player.pos.x, this.player.feet, this.player.pos.z, this.player.form, { dx: 0, dy: 0 }, this.cameraMeshes);

    // the dogs: each has its own waypoint graph, vision cone and suspicion bar
    const navOf = (nav) => ({
      nodes: (nav && nav.nodes) || [],
      adj: (nav && nav.adj) || buildGraph((nav && nav.nodes) || [], this.colliders),
      start: nav && nav.start,
      patrol: (nav && nav.patrol) || [],
      boxSpot: nav && nav.boxSpot,
    });
    this.graphs = [navOf(level.nav), level.nav2 ? navOf(level.nav2) : null, level.nav3 ? navOf(level.nav3) : null];
    this.graph = this.graphs[0];
    const kinds = level.dogs || ["ashou"];
    this.dogs = kinds.map((kind, i) => {
      const model = models.dogs ? models.dogs.createDog(THREE, kind) : placeholderDog(THREE);
      scene.add(model.root);
      const d = new Dog(THREE, model, this.colliders, this.graphs[i] || this.graph, kind);
      scene.add(d.cone.mesh, d.bar.group);
      return d;
    });
    this.dog = this.dogs[0];
    this.lastDogStates = this.dogs.map(() => "patrol");

    // the soft bubble that wraps Miro when he is caught
    this.bubble = new THREE.Mesh(
      new THREE.SphereGeometry(1, 20, 14),
      new THREE.MeshBasicMaterial({ color: "#f8e7c8", transparent: true, opacity: 0.34, depthWrite: false }),
    );
    this.bubble.visible = false;
    scene.add(this.bubble);
    this.captures = 0;
    this.catchTimer = 0;
    this.catchMsg = 0;
    this.fade = 0;
    // one officer answers a sound, so two of them never crowd the same doorway
    this.player.onSound = (x, z, radius, y) => {
      for (const d of this.dogs) {
        if ((d.guardPost && !d.guardWatch) || d.state === "chase" || d.state === "tape") continue;
        if (Math.hypot(x - d.x, z - d.z) > radius) continue;
        d.hearSound(x, z, radius, y);
        break;
      }
    };

    const bp = level.boxProp;
    this.peekFrom = bp
      ? { x: bp.x + TUNING.hide.peekOffset.x, y: TUNING.hide.peekOffset.y, z: bp.z + TUNING.hide.peekOffset.z }
      : null;
    this.peekAt = bp
      ? { x: bp.x + TUNING.hide.peekLook.x, y: TUNING.hide.peekLook.y, z: bp.z + TUNING.hide.peekLook.z }
      : null;

    // Cat Seams: anchors from the level (validated once), the preview and the controller
    this.seams = new Seams(THREE, this.kit, {
      anchors: this.levelCheck.anchors || [],
      colliders: this.colliders,
      scene,
      camera: this.camera,
      host: this.host,
      renderer: this.renderer,
      player: this.player,
      rig: this.rig,
    });
    this.seams.dog = this.dog;

    // this map's cat friend (their errand and their street game) and Miru's fishbone
    this.friends = new Friends(THREE, scene, level.id, this.colliders);
    this.bone = new Fishbone(THREE, scene);
    this.bone.setLevel(boneLevel());
    // under the sea (Penghu) Miru wears a glass diving bubble over the head
    if (level.underwater && this.miro.parts && this.miro.parts.head) {
      const helm = new THREE.Mesh(
        new THREE.SphereGeometry(0.205, 28, 20),
        new THREE.MeshPhysicalMaterial({ color: "#dff6ff", transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0, depthWrite: false }),
      );
      helm.position.set(0.02, 0.0, 0);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.022, 10, 28), new THREE.MeshStandardMaterial({ color: "#f2c14e", roughness: 0.45, metalness: 0.4 }));
      ring.position.set(-0.02, -0.12, 0);
      ring.rotation.set(Math.PI / 2, 0, 0.35);
      this.miro.parts.head.add(helm, ring);
    }

    // a warm glow inside the box when the map opens
    this.boxGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.46, 18, 12),
      new THREE.MeshBasicMaterial({ color: "#ffcf73", transparent: true, opacity: 0, depthWrite: false }),
    );
    this.boxGlow.visible = false;
    if (bp) this.boxGlow.position.set(bp.x, 0.3, bp.z);
    scene.add(this.boxGlow);

    const Flow = level.flow === "baihe" ? Baihe : level.flow === "fort" ? Fort : level.flow === "jiufen" ? Jiufen : null;
    this.tutorial = level.steps && Flow ? new Flow(level) : null;
    if (this.tutorial) this.tutorial.reset(this);

    this.input = new Input(this.host);
    this.input.attach();
    this.input.pointerFilter = (x, y, button, id) =>
      this.seams ? this.seams.pointerDown(x, y, button, id) : false;
    window.addEventListener("pointermove", this.onSeamMove);
    window.addEventListener("pointerup", this.onSeamUp);
    window.addEventListener("pointercancel", this.onSeamUp);

    const size = () => {
      const w = this.host.clientWidth || 800;
      const h = this.host.clientHeight || 600;
      renderer.setSize(w, h);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      if (this.minimap) this.setUiScale(this.uiScale);
    };
    size();
    this.resizeObserver = new ResizeObserver(size);
    this.resizeObserver.observe(this.host);

    scene.updateMatrixWorld(true);
    document.addEventListener("visibilitychange", this.onVisibility);
    this.clock = new THREE.Clock();
    this.raf = requestAnimationFrame(this.loop);
    return this;
  }

  onVisibility() {
    this.hidden = document.hidden;
    if (this.hidden && this.input) this.input.clearAll();
  }

  // free roam: nothing to earn and no wonder to spend, so every form the demo offers is open
  unlockForms() {
    const p = this.player;
    p.canTiny = true;
    p.canGiant = true;
    p.canLiquid = false;
    p.canShadow = false;
    p.energy = TUNING.energy.max;
  }

  start() {
    this.running = true;
    this.paused = false;
    this.accum = 0;
    if (this.clock) this.clock.getDelta();
    if (this.tutorial) this.tutorial.say(t(this.level.introKey || "intro.caption"), 4.5);
    else if (this.level.introKey) {
      this.introMsg = t(this.level.introKey);
      this.introMsgT = 4.5;
    }
  }

  setPaused(v) {
    this.paused = !!v;
    this.accum = 0;
    if (this.input) this.input.clearAll();
    if (this.clock) this.clock.getDelta();
  }

  restart() {
    this.endCine(false);
    this.cineSeen.clear();
    this.player.reset();
    if (this.freeRoam) this.unlockForms();
    this.rig.reset();
    for (const d of this.dogs || []) d.reset();
    if (this.seams) this.seams.reset();
    if (this.friends) this.friends.reset();
    if (this.bone) {
      this.bone.reset();
      this.bone.setLevel(boneLevel());
    }
    this.noteMsg = "";
    this.noteT = 0;
    if (this.tutorial) this.tutorial.reset(this);
    this.captures = 0;
    this.catchTimer = 0;
    this.catchMsg = 0;
    this.barkT = 0;
    this.fade = 0;
    this.setBoxGlow(false);
    if (this.bubble) this.bubble.visible = false;
    this.accum = 0;
    if (this.input) this.input.clearAll();
  }

  // music and sound follow what happens: the place (and the boss), forms, meows, pick-ups, dogs, captures
  stepAudio(active) {
    // only while playing: on the title (and while paused) the screen around the game picks the music
    if (!this.running || !active) return;
    const p = this.player;
    const f = this.tutorial;
    const results = !!(f && f.results);
    // a boss fight plays its own music; a chase plays the chase music (and holds it a few seconds after)
    const bar = !results && f && f.bossBar ? f.bossBar() : null;
    const now = typeof performance !== "undefined" ? performance.now() : 0;
    if ((this.dogs || []).some((d) => d.state === "chase")) this._chaseUntil = now + TUNING.miniBoss.chaseHold * 1000;
    const chaseMusic = now < (this._chaseUntil || 0);
    audio.music(
      results
        ? "title"
        : bar
          ? bar.big
            ? "boss"
            : "miniboss"
          : chaseMusic
            ? "chase"
            : LEVEL_MUSIC[this.level.id] || "jiufen",
    );
    const a = this._aud || (this._aud = { form: p.form, forms: -1, seams: f ? f.seams : 0 });
    if (p.form !== a.form) audio.sfx(FORM_SFX[p.form] || "back");
    a.form = p.form;
    const meow = p.meowT > 0;
    if (meow && !a.meow) audio.sfx(p.form === "giant" ? "roar" : "meow");
    a.meow = meow;
    if (p.caught && !a.caught) audio.sfx("caught");
    a.caught = p.caught;
    const carry = !!(f && f.carrying);
    if (carry && !a.carry) audio.sfx("take");
    a.carry = carry;
    const forms = (p.canTiny ? 1 : 0) + (p.canGiant ? 1 : 0) + (p.canLiquid ? 1 : 0) + (p.canShadow ? 1 : 0);
    if (a.forms >= 0 && forms > a.forms) audio.sfx("unlock");
    a.forms = forms;
    const seams = f ? f.seams : 0;
    if (seams > a.seams) audio.sfx("warp");
    a.seams = seams;
    const chase = (this.dogs || []).some((d) => d.state === "chase");
    const sus = (this.dogs || []).some((d) => d.state === "suspicious");
    if (chase && !a.chase) audio.sfx("bark");
    else if (sus && !a.sus && !chase) audio.sfx("sus");
    a.chase = chase;
    a.sus = sus;
    if (results && !a.results) audio.sfx("choir");
    a.results = results;
    audio.intensity(chase ? 1 : sus ? 0.5 : 0);
  }

  // the Closet changed the outfit: dress the cat in the running game too
  setLook(look) {
    if (this.dress) this.dress.set(look || DEFAULT_LOOK);
  }

  setBoxGlow(value) {
    this.boxGlowOn = !!value;
    if (!this.boxGlow) return;
    this.boxGlow.visible = !!value;
    this.boxGlow.material.opacity = value ? 0.2 : 0;
  }

  freezeDog(value) {
    for (const d of this.dogs || []) d.frozen = !!value;
  }

  catchMiro() {
    const p = this.player;
    this.captures += 1;
    this.catchTimer = TUNING.catch.bubble;
    this.catchMsg = TUNING.catch.messageTime;
    p.caught = true;
    if (this.seams) this.seams.onCapture();
    this.bubble.visible = true;
    this.bubble.position.set(p.pos.x, p.feet + 0.22, p.pos.z);
    this.bubble.scale.setScalar(0.12);
  }

  respawn() {
    this.catchTimer = 0;
    this.bubble.visible = false;
    if (this.tutorial) {
      this.tutorial.onCapture(this);
      return;
    }
    this.player.reset();
    this.player.protect = TUNING.dog.respawnProtection;
    for (const d of this.dogs || []) d.reset();
  }

  dogLabelKey(dog = this.dog) {
    const st = dog ? dog.state : "patrol";
    if (st === "chase") return "chase";
    if (st === "search" || st === "trail") return "search";
    if (st === "suspicious" || st === "investigate") return "suspicious";
    return "calm";
  }

  caption() {
    if (this.catchMsg > 0) return t("caption.caught");
    // a pick-up or a fishbone line is news: it shows over the opening line
    if (this.noteT > 0) return this.noteMsg;
    if (this.introMsgT > 0) return this.introMsg;
    if (!this.dogs.length) return "";
    if (this.tutorial && this.tutorial.msgT > 0) return this.tutorial.msg;
    if (this.barkT > 0) return t("caption.bark");
    if (this.seams && this.seams.msgT > 0) return this.seams.msg;
    const p = this.player;
    let d = this.dog;
    let dist = Math.hypot(d.x - p.pos.x, d.z - p.pos.z);
    for (const o of this.dogs) {
      const g = Math.hypot(o.x - p.pos.x, o.z - p.pos.z);
      if (g < dist) {
        d = o;
        dist = g;
      }
    }
    if (d.sniffing && dist < 3) return t("caption.sniff");
    if (!d.seen && dist < 4) return t("caption.footsteps");
    return "";
  }

  setEnergy(v) {
    this.player.energy = Math.max(0, Math.min(TUNING.energy.max, v));
  }

  cycleForm() {
    if (this.input) this.input.pressAction("cycle");
  }

  setSneak(on) {
    if (this.input) this.input.setButtonSneak(on);
  }

  // the touch Run (held) and Use (tapped) buttons
  setRun(on) {
    if (this.input) this.input.setButtonRun(on);
  }

  // a touch screen: the goal arrow keeps clear of the button column on the right
  setTouch(on) {
    this.touch = !!on;
  }

  pressUse() {
    if (this.input) this.input.pressAction("hide");
  }

  pressAttack() {
    if (this.input) this.input.pressAttack();
  }

  // the touch meow button: held aims, released fires (the flow decides where the sound lands)
  setMeowButton(on) {
    if (this.input) this.input.setButtonMeow(on);
  }

  meow() {
    if (this.input) this.input.pressAction("meow");
  }

  getSnapshot() {
    const p = this.player;
    const c = p.collider;
    const tut = this.tutorial;
    return {
      levelId: getLevelId(),
      form: p.form,
      formName: t(`hud.form.${p.form}`),
      formsKnown: { tiny: !!p.canTiny, giant: !!p.canGiant, liquid: !!p.canLiquid, shadow: !!p.canShadow },
      hp: tut ? tut.hp : 0,
      maxHp: tut ? tut.maxHp : 0,
      bossBar: tut && tut.bossBar ? tut.bossBar() : null,
      cine: this.cineSnapshot(),
      keys: this.keyPrompts(),
      mouseLocked: !!(this.input && (this.input.locked || this.input.lockFailed)),
      clock: this.clockText(),
      mapPx: this.minimap ? Math.round(168 * this.minimap.scale) : 0,
      daytime: this.dayK > 0.5,
      energy: p.energy,
      maxEnergy: TUNING.energy.max,
      // the bottom-left line is the keyboard keys unless Miru has something to say
      hintKeys: !p.message,
      hint:
        p.message ||
        (this.tutorial && !this.tutorial.seamAllowed()
          ? t("hud.hint.basic")
          : this.freeRoam
            ? t("hud.hint.free")
            : this.bone && this.bone.level > 0 && this.tutorial && this.tutorial.attackTargets
              ? t("hud.hint.fight")
              : t("hud.hint.default")),
      hasDogs: this.dogs.length > 0,
      alert: !!p.message,
      fps: Math.round(this.fps),
      x: p.pos.x,
      z: p.pos.z,
      feet: p.feet,
      radius: c.radius,
      height: c.height,
      paused: this.paused,
      hidden: p.hidden,
      dogState: this.dog ? this.dog.state : "patrol",
      dogLabel: t(`hud.${this.dogLabelKey()}`),
      bibiLabel: this.dogs[1] ? t(`hud.${this.dogLabelKey(this.dogs[1])}`) : "",
      paopaoLabel: this.dogs[2] ? t(`hud.${this.dogLabelKey(this.dogs[2])}`) : "",
      dogKey: (this.level.dogKeys && this.level.dogKeys[0]) || "hud.ashou",
      dog2Key: (this.level.dogKeys && this.level.dogKeys[1]) || "hud.bibi",
      dog3Key: (this.level.dogKeys && this.level.dogKeys[2]) || "hud.paopao",
      steamOn: !!(this.tutorial && this.tutorial.steam && this.tutorial.steam.phase === "on"),
      suspicion: this.dog ? this.dog.suspicion : 0,
      lastSeen: this.dog ? this.dog.lastSeen : null,
      path: this.dog ? this.dog.pathPreview() : null,
      captures: this.captures,
      frozen: this.dog ? this.dog.frozen : false,
      caption: this.caption(),
      fade: this.fade,
      caught: this.catchMsg > 0,
      seamMode: this.seams ? this.seams.mode === "select" : false,
      seamClawing: !!(this.seams && this.seams.creating),
      seamCreating: this.seams ? this.seams.creatingProgress : 0,
      seamCheck: this.seams ? this.seams.check : null,
      seamStart: this.seams ? this.seams.startId : null,
      seamEnd: this.seams ? this.seams.endId : null,
      seamFree: this.seams ? this.seams.free : true,
      seamPair:
        this.seams && this.seams.pair
          ? { uses: this.seams.pair.uses, time: this.seams.pair.time }
          : null,
      seamAnchors: this.seams ? this.seams.anchorInfo() : [],
      seamRefusal: this.seams ? this.seams.lastRefusal : "",
      seamQueued:
        this.seams && this.seams.queued ? `${this.seams.queued.aId}-${this.seams.queued.bId}` : "",
      seamTraversal: this.seams && this.seams.traversal ? this.seams.traversal.phase : "",
      objective: tut ? tut.objective() : "",
      objectiveHint: tut ? tut.hint() : "",
      objectiveStep: tut ? tut.step : -1,
      objectiveCount: tut ? tut.steps.length : 0,
      alertLabel: tut ? tut.alertLabel() : "",
      prompt: tut ? tut.prompt(p.pos) : "",
      tinyUnlocked: tut ? tut.tinyUnlocked : true,
      running: !!p.running,
      tired: !!p.tired,
      seamAllowed: tut ? tut.seamAllowed() : true,
      results: tut ? tut.results : null,
      mapT: tut ? tut.mapT : 0,
      carried: p.carrying,
      hasLatch: !!(this.tutorial && this.tutorial.hasLatch),
      canWarn: !!(this.tutorial && this.tutorial.burp && this.tutorial.burp.phase === "warn"),
      giant: p.form === "giant",
      boss: tut && tut.bossInfo ? tut.bossInfo() : null,
      assist: this.assist,
      bowls: bowlCount(),
      choice: tut && tut.choice ? tut.choice : null,
      ending: tut && tut.ending ? tut.ending : null,
      spotted: tut ? tut.spotted : 0,
      seamsUsed: tut ? tut.seams : 0,
      levelTime: tut ? tut.time : 0,
      // the fishbone (0 = none yet) and whether this map has something to hit with it
      bone: this.bone ? this.bone.level : 0,
      canAttack: !!(this.bone && this.bone.level > 0 && this.tutorial && this.tutorial.attackTargets),
      friend:
        this.friends && this.friends.active
          ? {
              name: this.friends.name(),
              found: this.friends.found(),
              need: this.friends.need(),
              helped: this.friends.helped,
              talked: this.friends.talked,
            }
          : null,
    };
  }

  /* One fixed tick: input -> mode -> movement -> perception -> AI -> interactions -> captures and seam transactions. */
  step(dt) {
    const p = this.player;
    this.tick += 1;
    this.time += dt;

    // 1. input and mode (R toggles seam mode, everything else waits for the interaction phase)
    const queued = this.input.consumeActions();
    const rest = [];
    for (const a of queued) {
      if (a === "seam") this.toggleSeamMode();
      else if (a === "map") {
        if (this.minimap) this.minimap.toggle();
      } else rest.push(a);
    }

    // 2. movement and collision (seam mode, clawing and traversing all hold Miro still)
    p.locked = this.seams.busy() || !!p.scripted;
    const px = p.pos.x;
    const pz = p.pos.z;
    p.update(dt, this.input, this.rig.yaw);
    // free roam: curiosity never runs out, so a form never collapses on its own
    if (this.freeRoam) p.energy = TUNING.energy.max;
    this.stepCurrents(dt);
    if (this.tutorial && !p.hidden && !p.locked) {
      const moved = Math.hypot(p.pos.x - px, p.pos.z - pz);
      if (moved > 1e-4) this.tutorial.onWalk(moved);
    }

    // 3. perception and 4. AI
    // how fast and which way Miru moves: a dog reads it to cut corners and to guess where she went
    // (a jump of more than a run, a pipe, a seam or a respawn, is no motion at all)
    let vx = (p.pos.x - px) / Math.max(dt, 1e-3);
    let vz = (p.pos.z - pz) / Math.max(dt, 1e-3);
    if (Math.hypot(vx, vz) > 6) {
      vx = 0;
      vz = 0;
    }
    const cat = {
      x: p.pos.x,
      z: p.pos.z,
      feet: p.feet,
      height: p.collider.height,
      form: p.form,
      // a form may shorten how far it is noticed (Shadow); a carried can makes him stand out
      sightRange: (p.collider.sightRange || TUNING.dog.sightRange) + (p.sightBonus || 0),
      hidden: p.hidden || p.protect > 0 || p.seam > 0.5 || p.pipeHide || p.basketHide,
      inBox: p.hidden,
      vx,
      vz,
    };
    let chase = false;
    let suspicious = false;
    this.dogs.forEach((d, i) => {
      d.update(dt, cat, this.time);
      if (d.state === "chase") {
        chase = true;
        if (this.lastDogStates[i] !== "chase") {
          this.barkT = 1.6;
          if (this.tutorial) this.tutorial.onSpotted();
          this.callPack(d, cat);
        }
      } else if (d.state === "suspicious") suspicious = true;
      this.lastDogStates[i] = d.state;
    });
    if (this.dog) this.lastDogState = this.dog.state;
    p.threat = chase ? "chase" : suspicious ? "suspicious" : null;

    // 5. interactions: the seam traversal in flight, then E and the other actions
    const wasTraversing = !!(this.seams.traversal && this.seams.traversal.phase === "in");
    this.seams.stepTraversal(dt);
    if (wasTraversing && !this.seams.traversal && this.tutorial) this.tutorial.onSeamTraversal(this);
    this.handleActions(rest);
    // a chapter may read the meow button while it is held (Meow Projection)
    if (this.tutorial && this.tutorial.stepAim) this.tutorial.stepAim(dt, this, this.input.meowHeld);

    // 6. captures and the seam transactions
    this.stepCapture(dt, cat);
    this.seams.update(dt, this.time);
    // the friend of this map, the things they lost, and the fishbone in flight
    if (this.friends && this.friends.active) {
      const said = this.friends.update(dt, this.time, p);
      if (said) {
        this.note(said, 2.8);
        audio.sfx("take");
      }
    }
    if (this.bone) {
      const hits = this.bone.update(dt, this.time, p, this.attackTargets());
      if (hits.length) audio.sfx("whack");
    }
    if (this.noteT > 0) this.noteT = Math.max(0, this.noteT - dt);
    if (this.tutorial) this.tutorial.update(dt, this);
    if (this.tutorial && this.tutorial.hold) this.tutorial.hold(dt, this);

    if (this.catchMsg > 0) this.catchMsg = Math.max(0, this.catchMsg - dt);
    if (this.introMsgT > 0) this.introMsgT = Math.max(0, this.introMsgT - dt);
    if (this.barkT > 0) this.barkT = Math.max(0, this.barkT - dt);
    this.fade += ((this.catchTimer > 0 ? 1 : 0) - this.fade) * Math.min(1, dt * TUNING.catch.fadeSpeed);

    if (this.boxProp) this.boxProp.setOpen(p.hidden ? TUNING.hide.lidClosed : 0);
    if (this.boxGlowOn && this.boxGlow) this.boxGlow.material.opacity = 0.2 + Math.sin(this.time * 4) * 0.08;
    if (this.dressing) for (const u of this.dressing.updaters) u(this.time);
    if (this.setWorld) this.setWorld.update(this.time);
  }

  // Penghu's sea currents: a lane on the floor that carries Miru along (walls still stop her)
  stepCurrents(dt) {
    const list = this.setWorld && this.setWorld.currents;
    const p = this.player;
    if (!list || !list.length || p.hidden || p.caught || p.scripted || p.seam > 0) return;
    const c = list.find((r) => p.pos.x >= r.minX && p.pos.x <= r.maxX && p.pos.z >= r.minZ && p.pos.z <= r.maxZ);
    if (c) {
      const col = p.collider;
      moveCircle(p.pos, c.dx * c.speed * dt, c.dz * c.speed * dt, col.radius, this.colliders, p.feet, col.height);
      if (!this._inCurrent) this.note(t("penghu.current"), 1.6);
    }
    this._inCurrent = !!c;
  }

  // a dog that starts a chase barks: the others close by come to look where Miru was seen
  callPack(from, cat) {
    for (const o of this.dogs) {
      if (o === from || Math.hypot(o.x - from.x, o.z - from.z) > TUNING.dog.packRadius) continue;
      o.hearBark(cat.x, cat.z);
    }
  }

  handleActions(list) {
    const p = this.player;
    for (const a of list) {
      if (this.seams.mode === "select" && a === "hide") {
        this.seams.confirm();
        continue;
      }
      if (this.seams.busy()) continue;
      if (a === "attack") {
        this.attack();
        continue;
      }
      if (a === "hide") {
        this.interact();
        continue;
      }
      // a chapter that projects the meow owns the button while it is learning it
      if (a === "meow" && this.tutorial && this.tutorial.onMeow && this.tutorial.onMeow(this)) continue;
      p.act(a);
    }
  }

  // a short line under the scene (the friends, the fishbone)
  note(text, seconds) {
    this.noteMsg = text;
    this.noteT = seconds || 2.4;
  }

  // what the fishbone may hit here (the Golden Fort's flow lists the Warden and the dogs)
  attackTargets() {
    return this.tutorial && this.tutorial.attackTargets ? this.tutorial.attackTargets(this) : [];
  }

  // F / a captured click / the touch Attack button
  attack() {
    if (!this.bone || this.player.caught) return;
    const why = this.bone.attack(this.player, this.attackTargets());
    if (!why) audio.sfx("swish");
    else if (why === "none") this.note(t("bone.none"), 2.8);
    else if (why === "form") this.note(t("bone.form"), 2);
  }

  // E by the friend: the talk window opens (GameView pauses the game while it is up)
  openFriend() {
    if (!this.friends || !this.friends.active) return false;
    const info = this.friends.talk();
    audio.sfx("click");
    if (this.opts.onFriend) this.opts.onFriend(info);
    return true;
  }

  // the friend's game was won: one more link on the fishbone (the first win only)
  friendWin() {
    if (!this.friends || !this.friends.active) return null;
    const r = this.friends.win();
    if (this.bone) this.bone.setLevel(r.level);
    if (r.first) {
      audio.sfx("unlock");
      this.note(t(r.level >= 5 ? "bone.gold" : "bone.up", { n: r.level }), 3.4);
    }
    return r;
  }

  // E: the friend (when they are nearer than the chapter's own thing), the tutorial's interactables,
  // then the nearest of the box and a live seam anchor.
  interact() {
    const p = this.player;
    if (p.caught || p.seam > 0) return;
    if (!p.hidden && this.friends && this.friends.active && this.friends.near(p.pos)) {
      const it = this.tutorial && this.tutorial.nearest ? this.tutorial.nearest(p.pos) : null;
      if (!it || Math.hypot(it.x - p.pos.x, it.z - p.pos.z) > this.friends.dist(p.pos)) {
        this.openFriend();
        return;
      }
    }
    if (this.tutorial && this.tutorial.interact(this)) {
      audio.sfx("click");
      return;
    }
    if (p.hidden) {
      p.toggleHide();
      return;
    }
    const box = getLevel().boxProp;
    const boxDist = box ? Math.hypot(p.pos.x - box.x, p.pos.z - box.z) : Infinity;
    const use = this.seams.nearestUsable();
    if (use && (!(boxDist <= TUNING.hide.range) || use.dist < boxDist)) {
      const entry = this.seams.beginEntry(this.tick);
      // Ashou only ever learns the entry anchor
      if (entry && this.dog && this.dog.seen) this.dog.startInvestigate({ x: entry.x, z: entry.z, kind: "seam" });
      return;
    }
    if (boxDist <= TUNING.hide.range) p.toggleHide();
  }

  stepCapture(dt, cat) {
    const p = this.player;
    if (this.catchTimer > 0) {
      this.catchTimer = Math.max(0, this.catchTimer - dt);
      const k = 1 - this.catchTimer / TUNING.catch.bubble;
      this.bubble.scale.setScalar(0.12 + TUNING.catch.bubbleSize * k);
      if (this.catchTimer === 0) this.respawn();
      return;
    }
    const tr = this.seams.traversal;
    // committed on an earlier tick: capture checks wait until Miro is at the exit
    if (tr && tr.phase === "out" && tr.tick !== this.tick) return;
    if (cat.hidden || p.protect > 0 || p.caught) return;
    const catcher = this.dogs.find(
      (d) =>
        d.state === "chase" &&
        Math.hypot(d.x - p.pos.x, d.z - p.pos.z) <= TUNING.dog.captureDistance,
    );
    if (!catcher) return;
    // entered on this very tick: the capture wins
    if (tr && tr.phase === "out") this.seams.abortEntry();
    this.catchMiro();
  }

  toggleSeamMode() {
    if (!this.seams) return;
    // the tutorial keeps seam mode for the one step that teaches it
    if (this.tutorial && !this.tutorial.seamAllowed()) {
      this.tutorial.say(t("hud.hint.seamQuiet"), 1.6);
      return;
    }
    // R: one press by a seam mark claws it open and goes through (no picking, Miru is never frozen)
    if (this.seams.busy() && !this.seams.creating && !this.seams.traversal) {
      this.seams.cancel();
      return;
    }
    this.seams.quick();
  }

  // the HUD's key prompts: what E does here, the form this spot wants, a seam to claw
  /* ---------------- a boss walks on ---------------- */
  // The world holds still while the camera swings in on the boss's face, a signboard names them, and it swings back.
  // o: { id, head (the head's Object3D), avoid (a held tool to keep out of the shot), x, z, yaw, big, face(yaw),
  //      animate(dt, time, t), onEnd(game) }.
  // Once per boss per run (a checkpoint never replays it); false when it does not play.
  startBossIntro(o) {
    if (this.cine || !this.running || !o || !o.head || this.cineSeen.has(o.id)) return false;
    this.cineSeen.add(o.id);
    const C = TUNING.bossIntro;
    const p = this.player;
    // the boss turns to Miru; the camera stands between them, a little to one side
    let ux = p.pos.x - o.x;
    let uz = p.pos.z - o.z;
    const ul = Math.hypot(ux, uz);
    if (ul < 0.3) {
      ux = Math.sin(o.yaw || 0);
      uz = Math.cos(o.yaw || 0);
    } else {
      ux /= ul;
      uz /= ul;
    }
    if (o.face) o.face(Math.atan2(ux, uz));
    o.head.updateWorldMatrix(true, false);
    const face = o.head.getWorldPosition(new THREE.Vector3());
    const size = Math.max(0.3, face.y - groundHeightAt(o.x, o.z));
    const far = Math.min(C.distMax, Math.max(C.distMin, size * C.distPerHeight));
    const lift = (o.big ? -0.2 : 0.08) * size;
    let toolAt = null;
    if (o.avoid) {
      o.avoid.updateWorldMatrix(true, false);
      toolAt = o.avoid.getWorldPosition(new THREE.Vector3());
    }
    let best = null;
    for (const side of [1, -1]) {
      const dir = new THREE.Vector3(ux * 0.92 - uz * side * 0.4, lift / far, uz * 0.92 + ux * side * 0.4).normalize();
      let d = far;
      if (this.cameraMeshes && this.cameraMeshes.length) {
        this.cineRay.set(face, dir);
        this.cineRay.far = far + 0.2;
        const hit = this.cineRay.intersectObjects(this.cameraMeshes, false)[0];
        if (hit) d = Math.max(0.45, hit.distance - 0.2);
      }
      // the clearer side wins; when both are clear, the side away from the boss's tool
      const gap = toolAt ? face.clone().addScaledVector(dir, d).distanceTo(toolAt) : 0;
      if (!best || d > best.d + 0.05 || (Math.abs(d - best.d) <= 0.05 && gap > best.gap)) best = { d, dir, gap };
    }
    const pos = face.clone().addScaledVector(best.dir, best.d);
    pos.y = Math.max(pos.y, groundHeightAt(pos.x, pos.z) + 0.15);
    // the boss sits right of centre: the signboard takes the left
    const right = new THREE.Vector3().crossVectors(face.clone().sub(pos).normalize(), UP).normalize();
    const look = face.clone().addScaledVector(right, -best.d * C.offCentre);
    // Miru steps out of the shot when she stands in it
    let hidCat = false;
    const root = this.miro && this.miro.root;
    if (root && root.visible) {
      const cat = new THREE.Vector3(p.pos.x, p.feet + 0.3, p.pos.z);
      const seg = face.clone().sub(pos);
      const k = Math.max(0, Math.min(1, cat.clone().sub(pos).dot(seg) / seg.lengthSq()));
      if (pos.clone().addScaledVector(seg, k).distanceTo(cat) < 0.55) {
        root.visible = false;
        hidCat = true;
      }
    }
    const key = `boss.cine.${o.id}`;
    const cam = pos.clone();
    this.cine = {
      id: o.id,
      t: 0,
      k: 0,
      dur: o.big ? C.bigTime : C.time,
      big: !!o.big,
      name: t(key),
      title: t(`${key}.sub`),
      quote: t(`${key}.quote`),
      face,
      pos,
      cam,
      rig: { pos: cam, look, k: 0 },
      hidCat,
      animate: o.animate,
      onEnd: o.onEnd,
    };
    audio.sfx("boss");
    return true;
  }

  // E (or any action key) or a click skips to the swing back
  skipBossIntro() {
    const c = this.cine;
    if (c && c.t < c.dur - TUNING.bossIntro.blendOut) c.t = c.dur - c.k * TUNING.bossIntro.blendOut;
  }

  stepCine(dt) {
    const c = this.cine;
    const C = TUNING.bossIntro;
    if (this.input && this.input.consumeActions().some((a) => a !== "map")) this.skipBossIntro();
    c.t += dt;
    c.k = Math.max(0, Math.min(1, c.t / C.blendIn, (c.dur - c.t) / C.blendOut));
    // a slow push-in while it holds
    const hold = Math.max(0, Math.min(1, (c.t - C.blendIn) / Math.max(0.1, c.dur - C.blendIn - C.blendOut)));
    c.cam.copy(c.face).lerp(c.pos, 1 - C.pushIn * hold);
    c.rig.k = c.k;
    this.rig.cine = c.rig;
    if (c.animate) c.animate(dt, this.clock.elapsedTime, c.t);
    if (c.t >= c.dur) this.endCine(true);
  }

  endCine(fire) {
    const c = this.cine;
    if (!c) return;
    this.cine = null;
    this.rig.cine = null;
    if (c.hidCat && this.miro && this.miro.root) this.miro.root.visible = true;
    if (!fire) return;
    // a breath before the boss's eyes count
    if (this.player) this.player.protect = Math.max(this.player.protect || 0, TUNING.bossIntro.catProtect);
    if (c.onEnd) c.onEnd(this);
  }

  cineSnapshot() {
    const c = this.cine;
    if (!c) return null;
    const C = TUNING.bossIntro;
    return {
      name: c.name,
      title: c.title,
      quote: c.quote,
      big: c.big,
      k: Math.round(c.k * 100) / 100,
      show: c.t > C.blendIn * 0.7 && c.t < c.dur - C.blendOut * 0.8,
    };
  }

  keyPrompts() {
    const out = [];
    const p = this.player;
    const f = this.tutorial;
    if (!this.running || this.cine || !p || p.caught || p.seam > 0 || (f && (f.results || f.choice))) return out;
    const e = f ? f.prompt(p.pos) : "";
    const box = getLevel().boxProp;
    const nearBox = box && Math.hypot(p.pos.x - box.x, p.pos.z - box.z) <= TUNING.hide.range;
    const talk = this.friends && this.friends.active && !p.hidden ? this.friends.prompt(p.pos) : "";
    if (talk) out.push({ k: "E", text: talk });
    else if (e) out.push({ k: "E", text: e });
    else if (p.hidden) out.push({ k: "E", text: t("prompt.unhide") });
    else if (this.seams && this.seams.nearestUsable()) out.push({ k: "E", text: t("prompt.enterSeam") });
    else if (nearBox) out.push({ k: "E", text: t("prompt.hide") });
    const g = f && f.goal ? f.goal(this) : null;
    if (g && g.form && p.form !== g.form && p.knowsForm(g.form) && Math.hypot(g.x - p.pos.x, g.z - p.pos.z) < 3.5)
      out.push({ k: FORM_KEY[g.form], text: t("prompt.become", { form: t(`hud.form.${g.form}`) }) });
    if (this.seams && (!f || f.seamAllowed()) && !this.seams.traversal && this.seams.quickFrom())
      out.push({ k: "R", text: t("prompt.seam") });
    // something the fishbone can reach
    if (this.bone && this.bone.level > 0 && p.form === "normal") {
      const reach = (this.bone.level >= 3 ? 7 : 2.2) + 0.5;
      if (this.attackTargets().some((g) => Math.hypot(g.x - p.pos.x, g.z - p.pos.z) <= reach && g.boss))
        out.push({ k: "F", text: t("prompt.attack") });
    }
    return out;
  }

  // the time of day as HH:MM (the chapter starts at TUNING.dayNight.startHour)
  clockText() {
    if (!this.scene || !this.scene.userData.dayNight) return "";
    const h = (TUNING.dayNight.startHour + (this.dayT || 0) * 24) % 24;
    const hh = Math.floor(h);
    const mm = Math.floor((h - hh) * 60);
    return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
  }

  // the panels' size: the minimap follows the HUD
  setUiScale(s) {
    this.uiScale = s || 1;
    // a phone-sized screen (narrow, or short in landscape) gets a smaller map, so the objective panel
    // and the touch buttons fit beside it
    const w = this.host ? this.host.clientWidth : 0;
    const h = this.host ? this.host.clientHeight : 0;
    const narrow = w > 0 && (w < 640 || h < 560);
    if (this.minimap) this.minimap.setScale(this.uiScale * (narrow ? 0.6 : 1));
  }

  // the mouse turns the camera while it is captured (desktop); the flow of play decides when that is allowed
  setMouseLock(allowed) {
    if (!this.input) return;
    this.input.lockable = !!allowed;
    if (!allowed) this.input.releaseLock();
  }

  lockMouse() {
    if (this.input && this.input.lockable) this.input.requestLock();
  }

  // Esc in seam mode cancels the seam only; returns true when it was handled here
  seamEscape() {
    return this.seams ? this.seams.escape() : false;
  }

  seamConfirm() {
    if (this.seams) this.seams.confirm();
  }

  seamCancel() {
    if (this.seams) this.seams.cancel();
  }

  // the finale's last question
  chooseEnding(which) {
    if (this.tutorial && this.tutorial.chooseEnding) this.tutorial.chooseEnding(which);
  }

  discoverAllSeams() {
    if (this.seams) this.seams.discoverAll();
  }

  loop() {
    this.raf = requestAnimationFrame(this.loop);
    const raw = this.clock.getDelta();
    const dt = Math.min(raw, TUNING.loop.maxFrameDt);
    if (raw > 0) this.fps += (1 / raw - this.fps) * 0.1;

    const look = this.input ? this.input.consumeLook() : { dx: 0, dy: 0 };
    const active = this.running && !this.paused && !this.hidden;
    if (active && this.tutorial) this.tutorial.onLook(Math.hypot(look.dx, look.dy));

    if (active && !this.cine) {
      this.accum += dt;
      let steps = 0;
      const step = TUNING.loop.step;
      while (this.accum >= step && steps < TUNING.loop.maxSubSteps && !this.cine) {
        this.step(step);
        this.accum -= step;
        steps += 1;
      }
      if (this.accum > step) this.accum = 0;
    } else {
      this.accum = 0;
    }
    if (active && this.cine) this.stepCine(dt);

    const p = this.player;
    if (p.hidden && this.peekFrom) this.rig.setPeek(this.peekFrom, this.peekAt);
    else this.rig.clearPeek();
    this.rig.update(
      active ? dt : 0.016,
      p.pos.x,
      p.feet,
      p.pos.z,
      p.form,
      active && !this.cine ? look : { dx: 0, dy: 0 },
      this.cameraMeshes,
    );
    if (this.dress) this.dress.update(this.clock.elapsedTime, { moving: active && p.moving, run: false });
    const f = this.tutorial;
    // free roam has no chapter goal: the arrow leads to the friend's lost things and then to them
    const goal =
      active && !this.cine && f && !f.results && !f.choice
        ? f.goal(this)
        : active && !f && this.friends && this.friends.active
          ? this.friends.goal(p.pos)
          : null;
    if (this.goalMarker)
      this.goalMarker.update(
        goal,
        p,
        this.camera,
        this.host.clientWidth,
        this.host.clientHeight,
        this.clock.elapsedTime,
        // one column of buttons on a tall screen, two on a short (landscape) one
        this.touch ? (this.host.clientHeight < 560 ? 150 : 84) : 0,
      );
    if (this.minimap) {
      this.minimap.setVisible(this.running && !this.cine && !(f && f.results));
      if (this.running) this.minimap.draw(p, this.rig.yaw, this.dogs, goal);
    }
    // the clock turns while playing: night, dawn, day, dusk
    const dn = this.scene.userData.dayNight;
    if (dn) {
      if (active && !this.cine) this.dayT = (this.dayT + dt / TUNING.dayNight.cycle) % 1;
      const d = dayCurve(this.dayT);
      this.dayK = d.k;
      dn.set(d.k, d.tint);
      dn.follow(this.camera);
    }
    if (this.heroLight) {
      const c = this.camera.position;
      this.heroLight.position.set(p.pos.x + (c.x - p.pos.x) * 0.3, p.feet + 0.9, p.pos.z + (c.z - p.pos.z) * 0.3);
      this.heroLight.intensity = p.form === "shadow" ? 0 : 1.1 * (1 - 0.7 * this.dayK);
    }
    this.stepAudio(active);
    this.renderer.render(this.scene, this.camera);
    // the exit window draws into a scissored corner of the same canvas, after the main render
    if (this.seams) this.seams.preview.frame();
  }

  dispose() {
    cancelAnimationFrame(this.raf);
    document.removeEventListener("visibilitychange", this.onVisibility);
    window.removeEventListener("pointermove", this.onSeamMove);
    window.removeEventListener("pointerup", this.onSeamUp);
    window.removeEventListener("pointercancel", this.onSeamUp);
    if (this.resizeObserver) this.resizeObserver.disconnect();
    if (this.seams) this.seams.preview.dispose();
    if (this.goalMarker) this.goalMarker.dispose();
    if (this.minimap) this.minimap.dispose();
    if (this.input) this.input.detach();
    if (this.scene) {
      this.scene.traverse((o) => {
        if (!o.isMesh) return;
        if (o.geometry && o.geometry.dispose) o.geometry.dispose();
        if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
      });
    }
    if (this.renderer) {
      const el = this.renderer.domElement;
      this.renderer.dispose();
      if (el && el.parentNode) el.parentNode.removeChild(el);
    }
  }
}