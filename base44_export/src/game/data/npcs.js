/* The cat friends: three in every chapter, fifteen cats in all, each one a different cat (models/npcCats.js)
   with an errand of their own. A chapter is cleared only once all three of its friends have been helped, and
   every chapter whose three friends are helped adds one link to Miru's fishbone (five links = the Golden
   Fishbone, the weapon of the Golden Fort's boss fight).
     game:  the old Taiwanese street game they play (components/game/MiniGames.jsx), or null
     quest: 'play'     talk, then win their game
            'fetch'    find what they lost (quest.item, quest.items: walk over each one), then their game (or,
                       with no game, hand the things back)
            'escort'   find their kitten (quest.kitten) and lead it home: it follows Miru back
            'deliver'  take something from them (quest.item) to a place (quest.to); posting it is the help
   x, z (and y under the sea; on land y comes from the floor): where the friend sits; yaw: the way they face
   (atan2(dirX, dirZ)). Every spot was checked against the level's walls, its dogs' patrols and its own points. */
export const NPCS = {
  jiufen: [
    { id: "ahua", kind: "ahua", x: -9.0, z: 10.9, yaw: -2.0, game: "flip", quest: { type: "play" } },
    { id: "taro", kind: "taro", x: -9.8, z: -1.8, yaw: 0.6, game: "dragonfly", quest: { type: "play" } },
    {
      id: "hong",
      kind: "hong",
      x: 12.3,
      z: -10.8,
      yaw: 0,
      game: null,
      quest: {
        type: "fetch",
        item: "lantern",
        items: [
          { x: -13.8, z: 6.3 },
          { x: 3.3, z: 2.3 },
          { x: -6.8, z: -7.8 },
        ],
      },
    },
  ],
  baihe: [
    {
      id: "lianzi",
      kind: "lianzi",
      x: -16.6,
      z: 14.0,
      yaw: -Math.PI / 2,
      game: "top",
      quest: { type: "fetch", item: "string", items: [{ x: 13.6, z: 6.4 }] },
    },
    { id: "gun", kind: "gun", x: 22.3, z: 6.3, yaw: -Math.PI / 2, game: "hoop", quest: { type: "play" } },
    {
      id: "lotus",
      kind: "lotus",
      x: -20.8,
      z: 4.3,
      yaw: 0,
      game: null,
      quest: { type: "escort", kitten: { x: -21.8, z: -9.8 } },
    },
  ],
  market: [
    {
      id: "ahcai",
      kind: "ahcai",
      x: -21.7,
      z: -10.6,
      yaw: Math.PI / 2,
      game: "poke",
      quest: {
        type: "fetch",
        item: "candy",
        items: [
          { x: -14.6, z: 13.4 },
          { x: 12.6, z: 16.2 },
          { x: -17.2, z: -16.6 },
        ],
      },
    },
    { id: "meimei", kind: "meimei", x: 21.3, z: 12.3, yaw: -Math.PI / 2, game: "sandbag", quest: { type: "play" } },
    { id: "kick", kind: "kick", x: 5.3, z: -4.8, yaw: 0, game: "shuttle", quest: { type: "play" } },
  ],
  // under the sea the friends sit at their own depth (y): on the floor, on the wreck's deck, on a basalt top
  penghu: [
    {
      id: "haili",
      kind: "haili",
      x: 6.0,
      z: 12.0,
      y: 0,
      yaw: -0.6,
      game: "compass",
      quest: {
        type: "fetch",
        item: "pearl",
        items: [
          { x: -19.0, z: -17.5, y: 10.6 },
          { x: 19.5, z: -2.0, y: 0 },
          { x: 14.0, z: -19.5, y: 0.35 },
        ],
      },
    },
    {
      id: "bobo",
      kind: "bobo",
      x: -3.2,
      z: -15.6,
      y: 2.62,
      yaw: Math.PI,
      game: null,
      quest: { type: "deliver", item: "letter", to: { x: -22.0, z: 6.0, y: 5.2 } },
    },
    { id: "shell", kind: "shell", x: -14.0, z: -4.0, y: 6.0, yaw: Math.PI / 2, game: "rubber", quest: { type: "play" } },
  ],
  fort: [
    { id: "sarge", kind: "sarge", x: -8.4, z: 21.2, yaw: Math.PI / 2, game: "marbles", quest: { type: "play" } },
    { id: "lin", kind: "lin", x: -15.8, z: -21.4, yaw: 0, game: "stilts", quest: { type: "play" } },
    {
      id: "forge",
      kind: "forge",
      x: 6.3,
      z: 13.3,
      yaw: 0,
      game: null,
      quest: {
        type: "fetch",
        item: "charm",
        items: [
          { x: -21.8, z: 17.3 },
          { x: 22.3, z: 0.3 },
          { x: -19.8, z: -20.8 },
        ],
      },
    },
  ],
};

// every friend, chapter by chapter (the title screen's chapter map and the fishbone card)
export const FRIEND_ORDER = Object.entries(NPCS).flatMap(([level, list]) => list.map((f) => ({ id: f.id, level })));

/* The fishbone by level (0 = none yet): damage per hit, how far it reaches, the time between swings,
   whether it is thrown (it flies out and comes back) and its colour. */
export const BONE = [
  null,
  { dmg: 1, reach: 1.5, cool: 0.6, thrown: false, color: "#f3e7d2" },
  { dmg: 1.5, reach: 1.9, cool: 0.55, thrown: false, color: "#f6ecd9" },
  { dmg: 2, reach: 6.5, cool: 0.6, thrown: true, color: "#bfe3ea" },
  { dmg: 2.5, reach: 7.5, cool: 0.45, thrown: true, color: "#9fdcb8" },
  { dmg: 3, reach: 8.5, cool: 0.35, thrown: true, color: "#ffd25a", gold: true },
];
