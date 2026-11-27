/* Purrfect Heist: Midnight Bites of Taiwan — every number of the game lives here.
   Player-facing text lives in src/game/data/localization.js, level data in src/game/data/levels/. */
const DEG = Math.PI / 180;

export const TUNING = {
  loop: { step: 1 / 60, maxSubSteps: 5, maxFrameDt: 0.1, hudIntervalMs: 100 },

  order: ["normal", "tiny", "giant", "liquid", "shadow"],
  forms: {
    normal: { radius: 0.17, height: 0.5, speed: 2.2, cameraDistance: 2.8, cameraTargetHeight: 0.42 },
    tiny: { radius: 0.06, height: 0.16, speed: 1.65, cameraDistance: 1.2, cameraTargetHeight: 0.22 },
    giant: { radius: 0.42, height: 1.4, speed: 1.5, cameraDistance: 3.2, cameraTargetHeight: 1.05 },
    // jelly: it only reaches a place through a flow point, never by pouring through a wall
    liquid: { radius: 0.2, height: 0.12, speed: 1.4, cameraDistance: 1.7, cameraTargetHeight: 0.2 },
    // flat as a stain: it walks only inside shadow bands, and only near eyes notice it
    shadow: { radius: 0.17, height: 0.05, speed: 1.8, cameraDistance: 2.0, cameraTargetHeight: 0.3, sightRange: 2 },
  },

  sneak: { speed: 1.1 },
  // Shift: Miru runs in her own shape. It costs wonder; at empty she is out of breath until it is back to
  // `recover`. Her running paws are heard farther and more often than her walk.
  run: { speed: 3.5, drain: 16, recover: 30, stepInterval: 0.3, stepRadius: 4 },
  turn: { smooth: 12 },

  energy: { max: 100, normalGain: 10, tinyDrain: 3, giantDrain: 15, liquidDrain: 6, shadowDrain: 8 },

  transform: { pop: 0.35, failMessage: 1.5, scared: 0.4, glide: 0.5 },
  fall: { time: 0.2 },

  dog: {
    radius: 0.22,
    height: 0.5,
    patrolSpeed: 1.25,
    chaseSpeed: 2.7,
    turnRate: 6,
    eyeHeight: 0.55,
    chestFactor: 0.55,
    headFactor: 0.85,
    sightRange: 7,
    fov: 90 * DEG,
    confirmTime: 0.9,
    confirmTimeTiny: 1.4,
    // a cat close to his nose is confirmed faster (x nearRate within nearSight m), a far glimpse slower (x farRate)
    nearSight: 2,
    nearRate: 1.5,
    farRate: 0.65,
    // a lost chase: he hurries to where the cat was heading (searchLead m past the last sighting)
    searchLead: 2.2,
    huntSpeed: 2,
    // while he sees her he aims a little ahead of a running cat (seconds of her motion)
    chaseLead: 0.3,
    // a chase starts with a bark: other dogs within packRadius come to look (and sniff for barkSniff s)
    packRadius: 12,
    barkSniff: 1.2,
    drainFactor: 0.5,
    loseSightTime: 0.7,
    searchTime: 6,
    searchPause: 0.7,
    searchRadius: 1.3,
    waypointPause: 1,
    sniffTime: 2,
    boxSniffTime: 3,
    boxSuspectTime: 1.6,
    captureDistance: 0.45,
    respawnProtection: 2,
    // after a capture, dogs within respawnGraceRadius m of the checkpoint cannot see Miru for respawnGrace s
    // (a checkpoint on a dog's beat is no trap)
    respawnGrace: 3.5,
    respawnGraceRadius: 8,
    arriveRadius: 0.14,
    repathDistance: 0.5,
    barHeight: 1.02,
    coneRays: 20,
    coneY: 0.02,
    coneOpacity: 0.16,
  },

  sound: {
    footstepInterval: 0.45,
    footstepRadius: 2.0,
    giantFootstepRadius: 4.5,
    meowRadius: 6,
    meowCooldown: 1.5,
    meowMouth: 0.4,
  },

  hide: {
    range: 0.7,
    lidClosed: -0.28,
    exitDistance: 0.66,
    peekOffset: { x: 0.0, y: 0.56, z: 0.62 },
    peekLook: { x: -0.3, y: 0.05, z: -2.1 },
  },

  catch: { bubble: 0.6, messageTime: 1.8, bubbleSize: 0.44, fadeSpeed: 6 },

  /* Cat Seams: claw a stitched tear between two fixed anchors. */
  seam: {
    cost: 20,
    createTime: 0.6,
    maxDistance: 8,
    startRange: 1.5,
    useRadius: 0.6,
    discoverRange: 6,
    exitWarnRadius: 1.5,
    traversal: 0.45,
    reentry: 0.4,
    // a clawed seam stays open for 4 passes or 20 seconds (it was 2 and 12: it closed right after a there-and-back)
    uses: 4,
    life: 20,
    arcLift: 0.85,
    dogSniffTime: 2,
    previewWidth: 220,
    previewHeight: 130,
  },

  /* The tutorial's own numbers: objective thresholds and the small scripted beats. */
  tutorial: {
    walkToLook: 2, // metres walked for step 0
    turnToLook: 0.35, // radians of camera turn for step 0
    canEatHappy: 1.2, // seconds of the happy face after the first can
    ballRollTime: 0.75,
    ballRollDistance: 2,
    ballSoundRadius: 6,
    ballRadius: 0.11,
    counterSniff: 3,
    rackSniff: 2,
    mapReveal: 2.2,
    captionTime: 2.6,
  },

  /* Lukang Noodle-Tea Lane: the latch, the luring, the burping can, the door panel and the tape. */
  lukang: {
    latchRange: 0.9,
    bellRadius: 7,
    doorOpenTime: 0.6,
    burpCycle: 12,
    burpWarn: 2,
    burpRadius: 6,
    sootheHold: 1.5,
    sootheDelay: 6,
    panelDelay: 3,
    panelWarn: 2,
    panelDrop: 0.5,
    panelSafeRadius: 1.0,
    towelBlind: 3,
    towelImmune: 6,
    towelHeadRadius: 0.8,
    tapeTime: 3,
    sealTime: 8,
    sealCooldown: 6,
    // the cart is 1.9 m long in a 1.68 m alley: it has to clear the doorway to open the nook
    cartPush: 2.2,
    cartTime: 0.6,
    walkReveal: 2,
    holeRange: 1.6,
    safeRange: 1.3,
    rewardTime: 1.6,
    mapReveal: 2.2,
  },

  /* Anping Steam Courtyard: the steam cycle, the cart, the paw prints, the burping can, the tape,
     the open-can reward and the teapot. */
  anping: {
    steamWarn: 1,
    steamOn: 3,
    steamOff: 5,
    fastWarn: 1,
    fastOn: 2.5,
    fastOff: 3.5,
    cartTime: 1.2,
    printSpacing: 0.5,
    printLife: 20,
    washTime: 6,
    trailSniff: 0.8,
    trailCooldown: 1.2,
    burpCycle: 12,
    burpWarn: 2,
    burpRadius: 6,
    sootheHold: 1.5,
    sootheDelay: 6,
    sealTime: 8,
    sealCooldown: 6,
    walkReveal: 2,
    safeRange: 2.4,
    teapotFlow: 0.8,
    rewardTime: 1.6,
    mapReveal: 2.2,
  },

  /* Shenkeng Scent Maze: the valve and the barrel, the fan, the scent pulses, the pipes, Paopao's
     mop and the shadow band the Shadow practice walks. */
  shenkeng: {
    walkReveal: 2,
    demoDelay: 1.2,
    scentCycle: 10,
    scentWarn: 2,
    scentTravel: 2,
    scentLife: 4,
    barrelTime: 1.2,
    pipeTime: 1.2,
    pipeWarnRadius: 1.6,
    mopWarn: 1.5,
    mopWipe: 3,
    sealTime: 8,
    sealCooldown: 6,
    safeRange: 2.4,
    rewardTime: 1.6,
    mapReveal: 2.2,
  },

  /* Jiufen Lantern Hill: the shade curtain, the searchlight rhythm, the teahouse door, the can's glow
     and the Meow Projection practice. */
  jiufen: {
    walkReveal: 2,
    demoDelay: 1,
    curtainTime: 1.5,
    doorTime: 0.6,
    lampOn: 3,
    lampOff: 2,
    lampRange: 7,
    lampHalf: 20 * DEG,
    lampReach: 2.4, // how far above or below her lamp still reads a cat
    canSightBonus: 2,
    sweepSwitch: 2.6,
    guardOffset: 0.9,
    watchTurn: 1.1,
    teapotDelay: 0.9,
    rewardTime: 1.6,
    meowRange: 8,
    meowMin: 1.6,
    meowAimTime: 0.15,
    pingTime: 0.9,
    mapReveal: 2.2,
  },

  /* The Moving Night-Snack Vault City (spec chapter 16): the four infiltration devices and the boss
     fight's own numbers. tries = the paws a phase gives; the window is the stun that opens lock 1. */
  finale: {
    walkReveal: 2,
    gateTime: 0.6,
    pipeTime: 1.2,
    pipeWarnRadius: 1.6,
    liftRide: 1.5,
    liftRise: 1.4,
    liftPadRange: 1.2,
    pushTime: 1.2,
    cageTime: 1.2,
    cutscene: 4.6,
    bossSight: 9,
    bossHalf: 60 * DEG,
    confirmTime: 0.6,
    windup: 1.4,
    lungeSpeed: 6.5,
    lungeMax: 9,
    crashRadius: 0.9,
    stun: 5,
    stunAssist: 8,
    tapeWarn: 3,
    tapeSeal: 8,
    tries: 3,
    protect: 2,
    idleGap: 1.2,
    hintTime: 3.2,
    mapReveal: 2.2,
    rewardTime: 1.6,
  },

  /* The three chapters share these beats. */
  chapters: {
    captionTime: 2.8,
    hintTime: 3.2,
    pipeTime: 1.2,
    pipeWarnRadius: 1.6,
    pushTime: 1.2,
    checkpointRadius: 1.4,
    mapReveal: 2.2,
    basketDogRange: 1.0,
  },

  /* Baihe: the sluice, the steam, the chimes and the two seam jobs. */
  baihe: {
    sluiceTime: 20,
    steamWarn: 1,
    steamOn: 3,
    steamOff: 4,
    chimeRadius: 8,
    towelTime: 2.5,
    // the towel goes back on its line this long after it drops (the trick can be tried again)
    towelBack: 8,
    tapeSeal: 8,
    mopWarn: 1.2,
    rewardTime: 1.8,
  },

  /* The Golden Fort: the three devices, the gate and the Warden. */
  fort: {
    padHold: 1,
    gateTime: 1.6,
    vaultTime: 1.6,
    bossSight: 9,
    bossHalf: 50 * DEG,
    bossReach: 6.5,
    windup: 1.2,
    lunge: 0.32,
    recover: 1.1,
    stun: 5,
    stunAssist: 8,
    tries: 3,
    lockTime: 1.4,
    cutscene: 2.6,
    protect: 2,
    tapeSeal: 8,
    tapeTime: 1.6,
    rewardTime: 1.6,
    // the fishbone fight: each third of the Warden's bar holds this much; a hit while he is dizzy or
    // getting up from a lunge counts double; a dog the bone hits sees stars this long
    boneSeg: 6,
    boneStagger: 0.5,
    dogDaze: 3,
  },

  // day and night: a full turn of the clock in seconds; every chapter starts at 22:00
  dayNight: { cycle: 360, startHour: 22 },

  // Miru's hearts: a capture or a boss hit costs one; at zero the part restarts with full hearts
  hearts: { max: 3, assist: 5 },

  // the two chapter bosses are dogs to fool (never to fight): each fooling costs them one point of patience
  miniBoss: { jiufenHp: 3, baiheHp: 4, potRadius: 9, chaseHold: 6 },
  // a boss walks on: the world holds still while the camera swings in on their face (seconds, metres)
  bossIntro: {
    time: 3.6,
    bigTime: 4.4,
    blendIn: 0.8,
    blendOut: 0.7,
    distPerHeight: 2.4,
    distMin: 0.95,
    distMax: 4.6,
    pushIn: 0.12,
    offCentre: 0.22,
    catProtect: 1.2,
  },

  camera: {
    fov: 55,
    near: 0.05,
    far: 80,
    pitchMin: 5 * DEG,
    pitchMax: 45 * DEG,
    pitchStart: 19 * DEG,
    // the camera aims this share of its distance above Miru, so he sits low and the street ahead fills the frame
    aimLift: 0.13,
    yawStart: 0,
    distanceMin: 0.4,
    wallMargin: 0.22,
    closeLift: 0.18,
    floorMinY: 0.14,
    smooth: 10,
    lookSensitivity: 0.005,
    rayOffset: 0.12,
  },

  // under the sea: swim speeds (m/s), how fast she eases into them, the camera angle that swims level and its
  // dead band, how much the camera's tilt climbs or dives, the tap that blows a bubble (s) and the surface
  swim: {
    speed: 2.5,
    fast: 3.8,
    vSpeed: 2.3,
    accel: 5,
    neutralPitch: 14 * DEG,
    deadPitch: 7 * DEG,
    lookClimb: 1.25,
    tapTime: 0.22,
    riseDelay: 0.1,
    ceiling: 12.2,
    pitchMin: -55 * DEG,
    pitchMax: 72 * DEG,
    pitchStart: 12 * DEG,
    dogClimb: 2.2,
    dogCruiseClimb: 1.1,
    catchHeight: 0.9,
  },

  // stepHeight: a box whose top is less than this above the feet never blocks (terraces, stairs, kerbs)
  collision: { subStep: 0.02, iterations: 3, stepUp: 0.06, stepHeight: 0.25, epsilon: 1e-4 },

  input: { joystickRadius: 64, joystickKnob: 22, deadZone: 0.06 },

  alert: { holeRadius: 0.9 },

  debug: { energyTestValue: 5 },
};