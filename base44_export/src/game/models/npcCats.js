/* Purrfect Heist: Midnight Bites of Taiwan — npcCats.js — the cat friends (original designs).
   Three friends in every chapter, fifteen in all, and every one a different cat: a different build, coat, ears,
   tail and things they wear, with the toy of their street game beside them (so it is seen from afar).
   createNpcCat(THREE, kind) -> { root, parts: { head }, update(t, dt, state) }
     state: { look (yaw to turn the head, radians, relative to the body), talk (0..1), happy (bool) }
   They sit on y = 0 and FACE +Z, in the same soft matte storybook look as Miru (kit.js).
   Jiufen       ahua   — Auntie Ahua: a round calico tea-house cat, red apron, a plum blossom pin, a little teapot.
                taro   — Taro: a lilac-grey kitten with white socks, a purple scarf and a bamboo dragonfly on the head.
                hong   — Lantern Lady Hong: a slim black cat with a red knotted scarf and a red paper lantern.
   Baihe        lianzi — Uncle Lianzi: a tall, lean grey mackerel tabby, a wide bamboo hat, a towel, a lotus leaf.
                gun    — Ah-Gun: a lean colour-point cat (cream with dark points), a newsboy cap, an iron hoop.
                lotus  — Mama Lotus: a fluffy ginger-and-white cat with a lotus flower over one ear and a leaf shawl.
                pip    — Pip: Mama Lotus's little ginger kitten (the one that gets lost).
   Night Market ahcai  — Ah-Tsai: a tuxedo cat with folded ears, round glasses and a red waistcoat, a candy jar.
                meimei — Meimei: a tortoiseshell cat with two red ribbon bows and a pile of cloth sandbags.
                kick   — Kick: a golden spotted cat with a blue sweatband and a feathered shuttlecock.
   Penghu       haili  — Granny Haili: a plump white cat with grey patches, goggles, a snorkel and pearls.
                bobo   — Postman Bobo: a round blue-grey cat with copper eyes, a green post cap and a mail satchel.
                shell  — Shell: a small white van cat (ginger cap and tail) with a scallop clip and a band of rubber bands.
   Golden Fort  sarge  — Old Sergeant Kumquat: a big orange tabby, an old officer's cap, white brows, a red sash.
                lin    — Long-legs Lin: a tall black-and-white cow cat with a red headscarf and a pair of stilts.
                forge  — Master Forge: a burly brown classic tabby, a leather apron, smith's goggles, hammer and anvil.
*/
import { kit } from './kit.js';

const KINDS = {
  ahua: {
    coat: { base: '#f4ecdf', a: '#d98a3f', b: '#3b302c' }, pattern: 'calico', iris: '#5f9c4a',
    build: { hip: 1.18, chest: 1.08, head: 1.05, tall: 0.96 }, ears: 'point', earCol: '#d98a3f', tail: 'long', tailCol: '#d98a3f',
  },
  taro: {
    coat: { base: '#a9a2b9', a: '#8f88a1', b: '#f4f0f6' }, pattern: 'solid', socks: true, bib: true, iris: '#e2b23a',
    build: { hip: 0.86, chest: 0.84, head: 1.2, tall: 0.84 }, ears: 'point', earCol: '#a9a2b9', earSize: 1.15, tail: 'long', tailCol: '#a9a2b9',
  },
  hong: {
    coat: { base: '#2a272d', a: '#3a363e', b: '#2a272d' }, pattern: 'solid', iris: '#c9c23a',
    build: { hip: 0.94, chest: 0.9, head: 0.96, tall: 1.12 }, ears: 'point', earCol: '#2a272d', earIn: '#7a5560', earSize: 1.12, tail: 'long', tailCol: '#2a272d',
  },
  lianzi: {
    coat: { base: '#a7a4a0', a: '#5d5a58', b: '#e9e4dc' }, pattern: 'tabby', iris: '#d8b13a',
    build: { hip: 0.9, chest: 0.88, head: 0.95, tall: 1.18 }, ears: 'point', earCol: '#5d5a58', earSize: 1.15, tail: 'long', tailCol: '#7d7a77', tipCol: '#4a4745',
  },
  gun: {
    coat: { base: '#efe3cf', a: '#4d362b', b: '#efe3cf' }, pattern: 'colorpoint', iris: '#4f8fd6',
    build: { hip: 0.88, chest: 0.86, head: 0.92, tall: 1.14 }, ears: 'point', earCol: '#4d362b', earSize: 1.2, tail: 'long', tailCol: '#4d362b',
  },
  lotus: {
    coat: { base: '#fbf6ee', a: '#e49a52', b: '#fbf6ee' }, pattern: 'bicolor', iris: '#d48a24',
    build: { hip: 1.14, chest: 1.06, head: 1.04, tall: 0.94 }, ears: 'point', earCol: '#e49a52', tail: 'fluffy', tailCol: '#e49a52',
  },
  pip: {
    coat: { base: '#eea964', a: '#c97a36', b: '#fbf0e0' }, pattern: 'orangeTabby', iris: '#5aa0c8',
    build: { hip: 0.9, chest: 0.88, head: 1.3, tall: 0.86 }, ears: 'point', earCol: '#c97a36', earSize: 1.2, tail: 'long', tailCol: '#eea964', scale: 0.56,
  },
  ahcai: {
    coat: { base: '#2c2a2e', a: '#f3efe8', b: '#2c2a2e' }, pattern: 'tuxedo', iris: '#e0a23a',
    build: { hip: 1.0, chest: 0.98, head: 1.0, tall: 1.02 }, ears: 'fold', earCol: '#2c2a2e', tail: 'long', tailCol: '#2c2a2e', tipCol: '#f3efe8',
  },
  meimei: {
    coat: { base: '#3b2b25', a: '#c8742e', b: '#e8b46a' }, pattern: 'tortie', iris: '#7aa83e',
    build: { hip: 1.0, chest: 0.94, head: 1.04, tall: 0.96 }, ears: 'point', earCol: '#c8742e', tail: 'long', tailCol: '#3b2b25',
  },
  kick: {
    coat: { base: '#d9a35a', a: '#5a3a22', b: '#f6ead6' }, pattern: 'spotted', iris: '#6fa83a',
    build: { hip: 0.92, chest: 0.98, head: 0.94, tall: 1.12 }, ears: 'point', earCol: '#b8834a', earSize: 1.05, tail: 'long', tailCol: '#c9934e', tipCol: '#3a2618',
  },
  haili: {
    coat: { base: '#f6f3ee', a: '#8d8f96', b: '#8d8f96' }, pattern: 'patches', iris: '#5aa6d6',
    build: { hip: 1.12, chest: 1.04, head: 1.0, tall: 0.88 }, ears: 'round', earCol: '#8d8f96', tail: 'fluffy', tailCol: '#f6f3ee',
  },
  bobo: {
    coat: { base: '#7f8a98', a: '#6e7887', b: '#7f8a98' }, pattern: 'solid', iris: '#d98a2a',
    build: { hip: 1.24, chest: 1.16, head: 1.16, tall: 0.9 }, ears: 'round', earCol: '#7f8a98', earSize: 0.85, tail: 'long', tailCol: '#7f8a98',
  },
  shell: {
    coat: { base: '#f8f5f0', a: '#e8a25a', b: '#f8f5f0' }, pattern: 'van', iris: '#4f9ad6',
    build: { hip: 0.9, chest: 0.88, head: 1.06, tall: 0.9 }, ears: 'point', earCol: '#e8a25a', tail: 'long', tailCol: '#e8a25a',
  },
  sarge: {
    coat: { base: '#e39a4c', a: '#b8682a', b: '#fbf3e6' }, pattern: 'orangeTabby', iris: '#c98a22',
    build: { hip: 1.22, chest: 1.2, head: 1.12, tall: 1.08 }, ears: 'point', earCol: '#b8682a', earSize: 0.95, tail: 'bob', tailCol: '#e39a4c',
  },
  lin: {
    coat: { base: '#f7f4ee', a: '#262229', b: '#f7f4ee' }, pattern: 'cow', iris: '#5c9a46',
    build: { hip: 0.94, chest: 0.9, head: 0.92, tall: 1.24 }, ears: 'point', earCol: '#262229', earSize: 1.05, tail: 'long', tailCol: '#262229',
  },
  forge: {
    coat: { base: '#9a7650', a: '#4a3424', b: '#d9c3a0' }, pattern: 'swirl', iris: '#d9781e',
    build: { hip: 1.28, chest: 1.26, head: 1.1, tall: 1.06 }, ears: 'point', earCol: '#4a3424', earSize: 0.92, tail: 'long', tailCol: '#7a5a3c', tipCol: '#3a2818',
  },
};

export const NPC_KINDS = Object.keys(KINDS);

// the coat painted onto a part: x, y, z are the vertex's world-ish position inside the cat (y up, +z forward)
function coatColor(kind, c, x, y, z, part, C) {
  const P = KINDS[kind];
  c.set(C.base);
  const front = z > 0.02;
  switch (P.pattern) {
    case 'calico': {
      // big orange and black patches on a white coat, white chest and muzzle
      const n1 = Math.sin(x * 9 + 1.3) + Math.sin(y * 7 - z * 5) + Math.sin(z * 8 + x * 3);
      const n2 = Math.sin(x * 7 - 2.1) + Math.sin(y * 9 + z * 4 + 1) + Math.sin(z * 6 - x * 5);
      if (part !== 'muzzle' && !(front && part === 'body' && Math.abs(x) < 0.08)) {
        if (n1 > 0.9) c.set(C.a);
        else if (n2 > 1.3) c.set(C.b);
      }
      if (part === 'head' && y > 0.04 && x < -0.02) c.set(C.a);
      if (part === 'head' && y > 0.05 && x > 0.03) c.set(C.b);
      break;
    }
    case 'tabby': {
      // mackerel stripes round the body, an M on the forehead, a paler chest
      const s = Math.sin(y * 52 + Math.sin(x * 9) * 1.2);
      if (s > 0.35) c.set(C.a);
      if (front && part === 'body' && Math.abs(x) < 0.07 && y < 0.34) c.set(C.b);
      if (part === 'head' && y > 0.03 && Math.abs(x) < 0.07 && front) c.lerp(new c.constructor(C.a), Math.sin(x * 70) > 0.2 ? 1 : 0);
      if (part === 'muzzle') c.set(C.b);
      break;
    }
    case 'tuxedo': {
      // black all over: white bib, white muzzle, white socks
      if (part === 'muzzle') c.set(C.a);
      if (part === 'body' && front && Math.abs(x) < 0.09 - (y - 0.15) * 0.18) c.set(C.a);
      if (part === 'paw') c.set(C.a);
      if (part === 'head' && front && y < -0.01 && Math.abs(x) < 0.05) c.set(C.a);
      break;
    }
    case 'patches': {
      // a few round grey patches on white, one over the left eye
      const spots = [[0.1, 0.2, -0.1, 0.08], [-0.12, 0.12, 0.0, 0.07], [0.05, 0.08, -0.15, 0.06], [-0.04, 0.3, -0.08, 0.06]];
      if (part === 'body' || part === 'leg') for (const [sx, sy, sz, r] of spots) if (Math.hypot(x - sx, y - sy, z - sz) < r) c.set(C.a);
      if (part === 'head' && x > 0.02 && y > -0.01 && y < 0.07 && z > 0.02) c.set(C.a);
      if (part === 'head' && y > 0.07) c.set(C.a);
      break;
    }
    case 'orangeTabby': {
      // soft darker bands, a white chest and muzzle
      if (Math.sin(y * 40 + x * 6) > 0.45) c.set(C.a);
      if (part === 'body' && front && Math.abs(x) < 0.1 - (y - 0.15) * 0.2) c.set(C.b);
      if (part === 'muzzle' || part === 'paw') c.set(C.b);
      if (part === 'head' && front && y < -0.02) c.set(C.b);
      break;
    }
    case 'solid': {
      // one colour, white socks and a little white bib on some
      if (P.socks && part === 'paw') c.set(C.b);
      if (P.bib && part === 'body' && front && Math.abs(x) < 0.05 && y > 0.22 && y < 0.36) c.set(C.b);
      if (part === 'muzzle') c.lerp(new c.constructor(C.a), 0.5);
      break;
    }
    case 'colorpoint': {
      // a pale body, the face mask, the legs and the paws dark (a soft blend into the points)
      if (part === 'paw') c.set(C.a);
      if (part === 'leg') c.lerp(new c.constructor(C.a), Math.min(1, Math.max(0, 1 - y / 0.22)));
      if (part === 'muzzle') c.set(C.a);
      if (part === 'head' && front) {
        const d = Math.hypot(x, (y + 0.035) * 1.1);
        c.lerp(new c.constructor(C.a), Math.min(1, Math.max(0, (0.085 - d) / 0.04)));
      }
      if (part === 'body') c.offsetHSL(0, 0, -0.04 * Math.max(0, 1 - Math.abs(z + 0.15) * 4));
      break;
    }
    case 'bicolor': {
      // ginger on the back and the top of the head, white below; a white blaze down the face
      if (part === 'body' && (z < 0.0 || y > 0.36) && !(front && Math.abs(x) < 0.1)) c.set(C.a);
      if (part === 'leg' && y > 0.12) c.set(C.a);
      if (part === 'head' && y > -0.005 && Math.abs(x) > 0.022 + Math.max(0, 0.05 - y) * 0.5) c.set(C.a);
      if (part === 'head' && y > 0.06) c.set(C.a);
      break;
    }
    case 'tortie': {
      // dark brown mottled with orange and cream blotches, a split face
      const n1 = Math.sin(x * 13 + 0.7) + Math.sin(y * 11 - z * 6 + 2) + Math.sin(z * 12 + x * 4);
      const n2 = Math.sin(x * 9 - 1.4) + Math.sin(y * 14 + z * 5) + Math.sin(z * 10 - x * 7 + 1);
      if (n1 > 0.7) c.set(C.a);
      else if (n2 > 1.1) c.set(C.b);
      if (part === 'head' && x < -0.01 && y > -0.02) c.set(C.a);
      if (part === 'muzzle') c.set(x < 0 ? C.a : C.base);
      break;
    }
    case 'spotted': {
      // golden coat with dark rosettes, a pale belly and muzzle
      const sp = Math.sin(x * 61 + 1.1) * Math.sin(y * 57 + 0.4) * Math.sin(z * 59 + 2.3);
      if (sp > 0.42) c.set(C.a);
      else if (sp > 0.3) c.lerp(new c.constructor(C.a), 0.45);
      if (part === 'body' && front && Math.abs(x) < 0.08 && y < 0.34) c.set(C.b);
      if (part === 'muzzle') c.set(C.b);
      if (part === 'head' && front && y > 0.03 && Math.abs(Math.abs(x) - 0.03) < 0.008) c.set(C.a);
      break;
    }
    case 'van': {
      // white all over: two ginger patches on top of the head with a white blaze between, one spot on the back
      if (part === 'head' && y > 0.02 && Math.abs(x) > 0.02) c.set(C.a);
      if (part === 'head' && y > 0.075) c.set(C.a);
      if (part === 'body' && Math.hypot(x - 0.05, y - 0.2, z + 0.12) < 0.06) c.set(C.a);
      break;
    }
    case 'cow': {
      // white with big black blobs, one over the right eye and ear
      const n = Math.sin(x * 7 + 1) + Math.sin(y * 6.5 - 2) + Math.sin(z * 7 + x * 2);
      if (part !== 'muzzle' && part !== 'paw' && n > 1.05) c.set(C.a);
      if (part === 'head' && x > 0.01 && y > -0.015) c.set(C.a);
      if (part === 'head' && x <= 0.01) c.set(C.base);
      break;
    }
    case 'swirl': {
      // a classic (blotched) tabby: a swirl on each flank, an M on the forehead, a pale chest
      const fx = Math.abs(x) - 0.12;
      const r = Math.hypot(fx, (y - 0.2) * 0.9, z * 0.6);
      if (part === 'body' && Math.sin(r * 70) > 0.25 && Math.abs(x) > 0.05) c.set(C.a);
      if (part === 'body' && !front && Math.abs(x) < 0.04) c.set(C.a);
      if (part === 'leg' && Math.sin(y * 50) > 0.4) c.set(C.a);
      if (part === 'body' && front && Math.abs(x) < 0.08 && y < 0.36) c.set(C.b);
      if (part === 'head' && y > 0.03 && front && Math.sin(x * 70) > 0.2) c.set(C.a);
      if (part === 'muzzle') c.set(C.b);
      break;
    }
    default:
  }
  c.offsetHSL(0, 0, ((Math.sin(x * 23 + z * 7) + Math.sin(y * 19 - z * 13)) / 2) * 0.015);
}

// a sphere of its own (so it can be painted) placed in the cat
function paintedBall(K, kind, part, C, rx, ry, rz, x, y, z, parent, seg) {
  const THREE = K.THREE;
  const geo = new THREE.SphereGeometry(1, seg || 32, Math.round((seg || 32) * 0.75));
  geo.scale(rx, ry, rz);
  K.paint(geo, (vx, vy, vz, c) => coatColor(kind, c, vx + x, vy + y, vz + z, part, C));
  const m = new THREE.Mesh(geo, K.furV());
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

export function createNpcCat(THREE, kind) {
  const P = KINDS[kind] || KINDS.ahua;
  kind = KINDS[kind] ? kind : 'ahua';
  const K = kit(THREE);
  const C = P.coat;
  const B = P.build;
  const root = K.group();
  const body = K.group(0, 0, 0, root);
  const o = {};
  const tall = B.tall;

  // ---- the sitting body: wide haunches, a rounder chest above them ----
  paintedBall(K, kind, 'body', C, 0.17 * B.hip, 0.14 * tall, 0.17 * B.hip, 0, 0.14 * tall, -0.03, body);
  o.chest = paintedBall(K, kind, 'body', C, 0.12 * B.chest, 0.17 * tall, 0.115 * B.chest, 0, 0.3 * tall, 0.03, body);
  // hind paws peeking out at the sides, two front legs straight down
  [-1, 1].forEach((s) => {
    paintedBall(K, kind, 'paw', C, 0.06, 0.04, 0.09, s * 0.12 * B.hip, 0.035, 0.08, body, 16);
    const leg = paintedBall(K, kind, 'leg', C, 0.038, 0.13 * tall, 0.04, s * 0.055, 0.15 * tall, 0.115, body, 18);
    leg.rotation.x = -0.08;
    paintedBall(K, kind, 'paw', C, 0.045, 0.03, 0.055, s * 0.055, 0.03, 0.14, body, 16);
  });

  // ---- the head ----
  const hs = B.head;
  const headY = 0.49 * tall;
  const head = (o.head = K.group(0, headY, 0.06, body));
  head.scale.setScalar(hs);
  paintedBall(K, kind, 'head', C, 0.135, 0.12, 0.125, 0, 0, 0, head, 40);
  // muzzle pads, chin, nose
  [-1, 1].forEach((s) => paintedBall(K, kind, 'muzzle', C, 0.032, 0.026, 0.03, s * 0.026, -0.045, 0.1, head, 16));
  paintedBall(K, kind, 'muzzle', C, 0.03, 0.02, 0.03, 0, -0.07, 0.085, head, 16);
  K.ball(0.014, 0.01, 0.012, K.matte('#c98479', { roughness: 0.7 }), 0, -0.026, 0.128, head).castShadow = false;
  // whisker dots on the muzzle pads
  [-1, 1].forEach((s) => {
    [[-0.04, 0.03], [-0.05, 0.04], [-0.058, 0.032]].forEach(([y, x]) => {
      K.mesh(K.G.sphereLo, K.ink, 0.0028, 0.0028, 0.0028, s * x, y, 0.127, head).castShadow = false;
    });
  });
  // eyes: an iris, a pupil and two highlights; the closed arcs show when happy
  const iris = K.matte(P.iris, { roughness: 0.45 });
  const pup = K.matte('#1e1615', { roughness: 0.4 });
  o.eyes = [];
  o.happyEyes = K.group(0, 0, 0, head);
  const arc = new THREE.TorusGeometry(0.02, 0.0035, 6, 14, Math.PI);
  [-1, 1].forEach((s) => {
    const e = K.group(s * 0.052, 0.008, 0.1, head);
    e.rotation.y = s * 0.38;
    K.ball(0.031, 0.034, 0.016, K.ink, 0, 0, -0.002, e).castShadow = false;
    K.ball(0.028, 0.031, 0.016, iris, 0, 0, 0.001, e).castShadow = false;
    K.ball(0.011, 0.022, 0.01, pup, 0, 0, 0.012, e).castShadow = false;
    const hl = new THREE.Mesh(K.G.sphereLo, K.white);
    hl.scale.set(0.0075, 0.0075, 0.003);
    hl.position.set(-0.008, 0.012, 0.018);
    e.add(hl);
    o.eyes.push(e);
    const ha = new THREE.Mesh(arc, K.ink);
    ha.position.set(s * 0.052, 0.004, 0.118);
    ha.rotation.set(0, s * 0.38, 0);
    o.happyEyes.add(ha);
    // rosy cheeks
    K.ball(0.018, 0.011, 0.01, K.matte('#f1a0a0', { roughness: 0.9 }), s * 0.085, -0.035, 0.085, head).castShadow = false;
  });
  o.happyEyes.visible = false;
  // a small "w" mouth
  const wArc = new THREE.TorusGeometry(0.0085, 0.002, 5, 12, Math.PI);
  [-1, 1].forEach((s) => {
    const w = new THREE.Mesh(wArc, K.ink);
    w.position.set(s * 0.0085, -0.05, 0.122);
    w.rotation.z = Math.PI;
    head.add(w);
  });
  o.mouthOpen = K.ball(0.014, 0.012, 0.006, K.matte('#6b3036'), 0, -0.062, 0.118, head);
  o.mouthOpen.visible = false;

  // ears: pointed, folded (Scottish fold) or round
  const earM = K.fur(P.earCol || C.a);
  const earIn = K.fur(P.earIn || '#f0a6a6');
  const big = P.earSize || 1;
  o.ears = [];
  [-1, 1].forEach((s) => {
    const eg = K.group(s * 0.075, 0.085, -0.01, head);
    if (P.ears === 'fold') {
      // folded forward and down: a soft flap
      const f = K.ball(0.05, 0.03, 0.045, earM, 0, 0, 0.01, eg);
      f.rotation.x = 0.6;
      eg.rotation.z = -s * 0.35;
    } else if (P.ears === 'round') {
      K.ball(0.05 * big, 0.055 * big, 0.02, earM, 0, 0.03, 0, eg);
      K.ball(0.032 * big, 0.036 * big, 0.008, earIn, 0, 0.03, 0.014, eg).castShadow = false;
      eg.rotation.z = -s * 0.3;
    } else {
      K.cone(0.05 * big, 0.1 * big, earM, 0, 0.04, 0, eg);
      K.cone(0.03 * big, 0.065 * big, earIn, 0, 0.032, 0.014, eg).castShadow = false;
      eg.rotation.z = -s * 0.28;
      eg.rotation.x = -0.1;
    }
    o.ears.push(eg);
  });

  // ---- the tail ----
  const tailG = (o.tail = K.group(0, 0.06, -0.17 * B.hip, body));
  const tailM = K.fur(P.tailCol);
  if (P.tail === 'bob') {
    K.ball(0.06, 0.055, 0.06, tailM, 0, 0.04, -0.02, tailG);
  } else {
    // curled round the right side on the floor, the tip lifted (a tube along a curve)
    const pts = [];
    const n = 9;
    for (let i = 0; i <= n; i++) {
      const k = i / n;
      const a = -Math.PI * 0.55 + k * Math.PI * 1.05;
      pts.push(new THREE.Vector3(Math.cos(a) * 0.2 + 0.02, 0.02 + Math.max(0, k - 0.75) * 0.5, Math.sin(a) * 0.2 + 0.02));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const r = P.tail === 'fluffy' ? 0.05 : 0.03;
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, r, 12, false), tailM);
    tube.castShadow = true;
    tailG.add(tube);
    const tipCol = P.tipCol || P.tailCol;
    K.ball(r * 1.05, r * 1.2, r * 1.05, K.fur(tipCol), pts[n].x, pts[n].y, pts[n].z, tailG);
    if (P.tail === 'fluffy') K.ball(0.07, 0.06, 0.07, tailM, pts[3].x, 0.04, pts[3].z, tailG);
  }

  // ---- what each one wears ----
  if (kind === 'ahua') {
    // red apron with a cream pocket, a plum blossom pin, a little teapot by her side
    const ap = K.cloth('#b8322e');
    K.rbox(0.17, 0.2, 0.02, 0.01, ap, 0, 0.21, 0.135 * B.chest + 0.01, body);
    K.rbox(0.07, 0.05, 0.012, 0.005, K.cloth('#f3e3c3'), 0, 0.18, 0.135 * B.chest + 0.026, body);
    K.torus(0.12 * B.chest, 0.012, ap, 0, 0.36 * tall, 0.02, body).rotation.x = Math.PI / 2;
    const pin = K.group(-0.07, 0.07, 0.04, head);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      K.ball(0.016, 0.016, 0.008, '#f29ab0', Math.cos(a) * 0.018, Math.sin(a) * 0.018, 0, pin).castShadow = false;
    }
    K.ball(0.01, 0.01, 0.01, '#f2c14e', 0, 0, 0.006, pin);
    const pot = K.group(0.27, 0, 0.12, root);
    K.mesh(K.lathe([[0.001, 0], [0.07, 0.005], [0.085, 0.05], [0.07, 0.1], [0.03, 0.115], [0.001, 0.12]], 20), K.matte('#7a4e32', { roughness: 0.5 }), 1, 1, 1, 0, 0, 0, pot);
    K.ball(0.015, 0.015, 0.015, '#5a3422', 0, 0.125, 0, pot);
    const sp = K.cyl(0.012, 0.08, '#7a4e32', 0.08, 0.07, 0, pot);
    sp.rotation.z = -1.0;
    K.torus(0.035, 0.008, '#7a4e32', -0.085, 0.07, 0, pot).rotation.y = Math.PI / 2;
  } else if (kind === 'lianzi') {
    // wide bamboo hat on a chin string, a white towel round the neck, a lotus leaf held up
    const hat = K.group(0, 0.1, -0.005, head);
    const straw = K.matte('#d8b46a', { roughness: 0.95 });
    K.mesh(K.lathe([[0.001, 0.12], [0.06, 0.1], [0.16, 0.035], [0.25, -0.005], [0.255, -0.015], [0.001, 0.02]], 32), straw, 1, 1, 1, 0, 0, 0, hat);
    K.torus(0.245, 0.008, '#b98f45', 0, -0.006, 0, hat).rotation.x = Math.PI / 2;
    K.torus(0.11 * B.chest, 0.022, K.cloth('#f4f1ea'), 0, 0.42 * tall, 0.02, body).rotation.x = Math.PI / 2;
    K.rbox(0.05, 0.1, 0.02, 0.01, K.cloth('#f4f1ea'), 0.05, 0.36 * tall, 0.12, body).rotation.z = 0.2;
    const leaf = K.group(0.16, 0.0, 0.1, root);
    K.cyl(0.008, 0.55, '#5f8a3c', 0, 0.275, 0, leaf);
    const lf = K.mesh(new THREE.CircleGeometry(0.17, 24), K.matte('#6fa04a', { side: THREE.DoubleSide }), 1, 1, 1, 0, 0.56, 0, leaf);
    lf.rotation.x = -Math.PI / 2 + 0.3;
    leaf.rotation.z = -0.25;
  } else if (kind === 'ahcai') {
    // round glasses, a red waistcoat with brass buttons, a glass candy jar beside him
    const gl = K.brass('#b8914a');
    [-1, 1].forEach((s) => {
      const r = K.torus(0.03, 0.0045, gl, s * 0.052, 0.008, 0.125, head);
      r.castShadow = false;
    });
    K.cyl(0.003, 0.04, gl, 0, 0.012, 0.13, head).rotation.z = Math.PI / 2;
    const vest = K.cloth('#9c2a22');
    [-1, 1].forEach((s) => {
      const v = K.rbox(0.07, 0.2, 0.03, 0.012, vest, s * 0.06, 0.29 * tall, 0.1, body);
      v.rotation.y = s * 0.35;
    });
    for (let i = 0; i < 3; i++) K.ball(0.01, 0.01, 0.006, gl, 0.03, 0.34 * tall - i * 0.05, 0.135, body);
    const jar = K.group(-0.26, 0, 0.1, root);
    K.mesh(K.lathe([[0.001, 0], [0.08, 0], [0.09, 0.04], [0.09, 0.16], [0.06, 0.19], [0.06, 0.21], [0.001, 0.21]], 24),
      new THREE.MeshPhysicalMaterial({ color: '#dff1f2', transparent: true, opacity: 0.45, roughness: 0.15 }), 1, 1, 1, 0, 0, 0, jar);
    K.cyl(0.065, 0.03, '#c8352b', 0, 0.225, 0, jar);
    const cc = ['#f2c14e', '#e8604c', '#7fc6d6', '#f29ab0', '#8fd18a'];
    for (let i = 0; i < 12; i++) K.ball(0.022, 0.022, 0.022, cc[i % 5], Math.cos(i * 2.1) * 0.045, 0.03 + (i % 4) * 0.035, Math.sin(i * 2.1) * 0.045, jar).castShadow = false;
  } else if (kind === 'haili') {
    // diving goggles pushed up on the head, a snorkel, a pearl necklace, a sea-blue bandana
    const strap = K.cloth('#2f4a6b');
    K.torus(0.128, 0.012, strap, 0, 0.055, -0.005, head).rotation.x = Math.PI / 2 - 0.35;
    const rim = K.matte('#f2c14e', { roughness: 0.5 });
    const lens = new THREE.MeshPhysicalMaterial({ color: '#9fe3f0', transparent: true, opacity: 0.55, roughness: 0.1 });
    [-1, 1].forEach((s) => {
      K.torus(0.032, 0.009, rim, s * 0.045, 0.085, 0.08, head).rotation.x = -0.5;
      const l = K.ball(0.03, 0.03, 0.01, lens, s * 0.045, 0.085, 0.082, head);
      l.rotation.x = -0.5;
      l.castShadow = false;
    });
    const sn = K.group(0.12, 0.0, 0.02, head);
    K.cyl(0.012, 0.2, '#e8604c', 0, 0.08, 0, sn);
    K.ball(0.016, 0.012, 0.016, '#2f4a6b', 0, 0.18, 0, sn);
    sn.rotation.z = -0.2;
    for (let i = 0; i < 13; i++) {
      const a = Math.PI * 0.15 + (i / 12) * Math.PI * 0.7;
      K.ball(0.014, 0.014, 0.014, K.matte('#fbf4ea', { roughness: 0.3 }), Math.cos(a) * 0.105 * B.chest, 0.4 * tall - Math.sin(a) * 0.03, Math.sin(a) * 0.1 + 0.02, body).castShadow = false;
    }
    K.mesh(K.G.cone, K.cloth('#3f88b8'), 0.08, 0.1, 0.05, 0, 0.37 * tall, 0.1, body).rotation.x = Math.PI;
    K.torus(0.11 * B.chest, 0.014, K.cloth('#3f88b8'), 0, 0.42 * tall, 0.02, body).rotation.x = Math.PI / 2;
  } else if (kind === 'sarge') {
    // an old officer's cap with a brass badge, bushy white brows, a red sash, a medal
    const cap = K.group(0, 0.085, 0.0, head);
    const navy = K.cloth('#2c3a5a');
    K.cyl(0.115, 0.06, navy, 0, 0.03, 0, cap);
    K.mesh(K.G.sphere, navy, 0.13, 0.03, 0.13, 0, 0.065, 0, cap);
    const visor = K.mesh(K.G.cyl, K.matte('#1d1b20', { roughness: 0.4 }), 0.08, 0.008, 0.06, 0, 0.0, 0.1, cap);
    visor.rotation.x = 0.25;
    K.cyl(0.117, 0.012, K.cloth('#b8322e'), 0, 0.01, 0, cap);
    const badge = K.ball(0.02, 0.02, 0.008, K.brass('#d8b14a'), 0, 0.04, 0.115, cap);
    badge.castShadow = false;
    [-1, 1].forEach((s) => {
      const br = K.ball(0.03, 0.012, 0.014, K.fur('#fbf3e6'), s * 0.05, 0.05, 0.105, head);
      br.rotation.z = s * -0.25;
    });
    const sash = K.rbox(0.035, 0.34, 0.02, 0.01, K.cloth('#b8322e'), 0, 0.27 * tall, 0.125 * B.chest, body);
    sash.rotation.z = 0.6;
    const md = K.group(-0.05, 0.33 * tall, 0.14 * B.chest, body);
    K.rbox(0.025, 0.03, 0.006, 0.004, K.cloth('#2f6b63'), 0, 0.02, 0, md);
    K.cyl(0.017, 0.006, K.brass('#d8b14a'), 0, -0.008, 0.004, md).rotation.x = Math.PI / 2;
  } else if (kind === 'taro') {
    // a purple scarf, and a bamboo dragonfly stuck on top of the head like a propeller (its toy)
    const sc = K.cloth('#8b6bb0');
    K.torus(0.1 * B.chest, 0.02, sc, 0, 0.4 * tall, 0.02, body).rotation.x = Math.PI / 2;
    K.rbox(0.045, 0.1, 0.018, 0.009, sc, -0.04, 0.34 * tall, 0.11, body).rotation.z = -0.25;
    const df = K.group(0, 0.118, -0.005, head);
    K.cyl(0.006, 0.11, '#c9a35a', 0, 0.055, 0, df);
    const spin = K.group(0, 0.11, 0, df);
    const blade = K.matte('#d8b46a', { roughness: 0.7 });
    [-1, 1].forEach((s2) => {
      const b = K.rbox(0.12, 0.006, 0.035, 0.004, blade, s2 * 0.065, 0, 0, spin);
      b.rotation.x = s2 * 0.25;
    });
    o.spin = spin;
  } else if (kind === 'hong') {
    // a red scarf knotted at the side, and a red paper lantern on a short pole
    const red = K.cloth('#c8352b');
    K.torus(0.105 * B.chest, 0.022, red, 0, 0.42 * tall, 0.02, body).rotation.x = Math.PI / 2;
    K.ball(0.03, 0.03, 0.025, red, 0.05, 0.4 * tall, 0.11, body);
    [-0.3, 0.25].forEach((r, i) => {
      K.rbox(0.035, 0.11, 0.015, 0.008, red, 0.05 + i * 0.03, 0.33 * tall, 0.12, body).rotation.z = r;
    });
    const lan = K.group(-0.27, 0, 0.1, root);
    const wood = K.matte('#5a3422');
    K.cyl(0.008, 0.46, wood, 0, 0.23, 0, lan);
    K.cyl(0.006, 0.12, wood, 0.05, 0.46, 0, lan).rotation.z = Math.PI / 2;
    K.cyl(0.003, 0.05, '#2a1a12', 0.1, 0.44, 0, lan);
    K.ball(0.07, 0.085, 0.07, K.glow('#e0453a', 0.7), 0.1, 0.34, 0, lan).castShadow = false;
    K.cyl(0.042, 0.016, '#f2c14e', 0.1, 0.425, 0, lan);
    K.cyl(0.042, 0.016, '#f2c14e', 0.1, 0.258, 0, lan);
    K.cyl(0.005, 0.06, '#f2c14e', 0.1, 0.22, 0, lan);
  } else if (kind === 'gun') {
    // a tweed newsboy cap, and the iron hoop with its hooked stick leaning beside him
    const cap = K.group(0, 0.07, 0, head);
    K.mesh(K.G.sphere, K.cloth('#6b5a45'), 0.142, 0.055, 0.142, 0, 0.02, -0.005, cap);
    const brim = K.mesh(K.G.cyl, K.cloth('#5a4a38'), 0.08, 0.01, 0.06, 0, -0.005, 0.11, cap);
    brim.rotation.x = 0.2;
    K.ball(0.012, 0.012, 0.012, '#5a4a38', 0, 0.076, 0, cap);
    const hp = K.group(0.28, 0, 0.04, root);
    const hoop = K.torus(0.17, 0.009, K.brass('#6d6f73', { metalness: 0.7 }), 0, 0.17, 0, hp);
    hoop.rotation.set(0, 0.3, -0.12);
    const stick = K.cyl(0.006, 0.42, '#8a5a2c', -0.05, 0.2, 0.1, hp);
    stick.rotation.x = 0.4;
  } else if (kind === 'lotus') {
    // a pink lotus flower over her left ear, a green leaf collar with one leaf hanging in front
    const fl = K.group(-0.085, 0.09, 0.03, head);
    const petal = K.matte('#f4a6c0', { roughness: 0.6 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const pt = K.ball(0.016, 0.034, 0.01, petal, Math.cos(a) * 0.02, 0.02, Math.sin(a) * 0.02, fl);
      pt.rotation.set(Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6);
      pt.castShadow = false;
    }
    K.ball(0.014, 0.012, 0.014, '#f2d14e', 0, 0.02, 0, fl);
    K.torus(0.112 * B.chest, 0.026, K.matte('#6fa04a', { roughness: 0.7 }), 0, 0.41 * tall, 0.02, body).rotation.x = Math.PI / 2;
    const lf = K.mesh(new THREE.CircleGeometry(0.07, 18), K.matte('#78ad52', { side: THREE.DoubleSide }), 1, 1, 1, 0.02, 0.33 * tall, 0.13 * B.chest, body);
    lf.rotation.x = -0.3;
  } else if (kind === 'pip') {
    // a red collar with a little brass bell
    K.torus(0.1 * B.chest, 0.014, K.cloth('#d9503f'), 0, 0.42 * tall, 0.02, body).rotation.x = Math.PI / 2;
    K.ball(0.022, 0.022, 0.022, K.brass('#f2c14e'), 0, 0.39 * tall, 0.12 * B.chest + 0.01, body);
  } else if (kind === 'meimei') {
    // two red ribbon bows on her ears, and a pile of five cloth sandbags
    const rib = K.cloth('#d9364a');
    o.ears.forEach((eg) => {
      const bw = K.group(0, 0.05, 0.012, eg);
      K.ball(0.03, 0.02, 0.01, rib, -0.025, 0, 0, bw).rotation.z = 0.5;
      K.ball(0.03, 0.02, 0.01, rib, 0.025, 0, 0, bw).rotation.z = -0.5;
      K.ball(0.012, 0.012, 0.012, rib, 0, 0, 0.005, bw);
    });
    const bags = K.group(-0.28, 0, 0.12, root);
    const cols = ['#e8604c', '#f2c14e', '#5f9c8e', '#7fa8d8', '#f29ab0'];
    [[0, 0, 0], [0.09, 0, 0.02], [-0.08, 0, 0.03], [0.02, 0.065, 0.01], [0.05, 0, -0.08]].forEach(([x, y, z], i) => {
      K.rbox(0.075, 0.06, 0.075, 0.022, K.cloth(cols[i]), x, 0.03 + y, z, bags).rotation.y = i * 0.7;
    });
  } else if (kind === 'kick') {
    // a blue sweatband round the head, and a feathered shuttlecock (jianzi) at his feet
    K.torus(0.13, 0.016, K.cloth('#2f7fc1'), 0, 0.045, 0, head).rotation.x = Math.PI / 2 - 0.2;
    [-1, 1].forEach((s2) => K.cyl(0.042, 0.03, K.cloth('#2f7fc1'), s2 * 0.055, 0.07, 0.13, body));
    const jz = K.group(0.26, 0, 0.14, root);
    K.cyl(0.032, 0.02, K.brass('#c9a24a'), 0, 0.01, 0, jz);
    const fcols = ['#e8604c', '#f2c14e', '#5fb0d8', '#8fd18a', '#f29ab0'];
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const f = K.ball(0.012, 0.07, 0.026, K.matte(fcols[i], { roughness: 0.7 }), Math.cos(a) * 0.02, 0.08, Math.sin(a) * 0.02, jz);
      f.rotation.set(Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35);
      f.castShadow = false;
    }
  } else if (kind === 'bobo') {
    // a green post cap with a yellow band and a badge, a satchel on a strap with a letter peeking out
    const cap = K.group(0, 0.08, 0, head);
    K.cyl(0.11, 0.07, K.cloth('#2f6b4f'), 0, 0.035, 0, cap);
    K.cyl(0.112, 0.016, K.cloth('#f2c14e'), 0, 0.01, 0, cap);
    const vis = K.mesh(K.G.cyl, K.matte('#1d2a24', { roughness: 0.4 }), 0.075, 0.008, 0.055, 0, -0.005, 0.1, cap);
    vis.rotation.x = 0.22;
    K.ball(0.018, 0.018, 0.006, K.brass('#f2c14e'), 0, 0.042, 0.11, cap);
    const strap = K.rbox(0.025, 0.36, 0.015, 0.008, K.cloth('#8a5a2c'), 0, 0.27 * tall, 0.12 * B.chest, body);
    strap.rotation.z = -0.65;
    K.rbox(0.13, 0.11, 0.06, 0.02, K.cloth('#b8743a'), 0.17 * B.hip, 0.12, 0.06, body);
    K.rbox(0.13, 0.05, 0.066, 0.015, K.cloth('#9a5e2c'), 0.17 * B.hip, 0.16, 0.065, body);
    K.rbox(0.07, 0.045, 0.004, 0.002, K.matte('#fbf4e4'), 0.17 * B.hip, 0.19, 0.055, body);
  } else if (kind === 'shell') {
    // a pink scallop clip, a necklace of rubber bands, and a coil of rubber-band rope beside her
    const clip = K.group(0.07, 0.078, 0.04, head);
    const sc = K.mesh(new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), K.matte('#f6b1c3', { roughness: 0.5 }), 0.035, 0.02, 0.035, 0, 0, 0, clip);
    sc.rotation.x = Math.PI / 2 - 0.3;
    const cols = ['#e8604c', '#f2c14e', '#5fb0d8', '#8fd18a', '#c07ad8', '#f29ab0'];
    for (let i = 0; i < 12; i++) {
      const a = Math.PI * 0.1 + (i / 11) * Math.PI * 0.8;
      const r = K.torus(0.018, 0.004, cols[i % 6], Math.cos(a) * 0.11 * B.chest, 0.41 * tall - Math.sin(a) * 0.02, Math.sin(a) * 0.1 + 0.02, body);
      r.rotation.y = a;
      r.castShadow = false;
    }
    const coil = K.group(-0.26, 0, 0.12, root);
    for (let i = 0; i < 4; i++) K.torus(0.06 - i * 0.004, 0.006, cols[i], 0, 0.006 + i * 0.012, 0, coil).rotation.x = Math.PI / 2;
  } else if (kind === 'lin') {
    // a red headscarf knotted at the back (the ears poke through), and a pair of stilts leaning beside her
    const scarf = K.cloth('#c8352b');
    K.mesh(new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.45), scarf, 0.143, 0.118, 0.136, 0, 0.02, -0.006, head);
    const knot = K.group(0, 0.02, -0.13, head);
    K.ball(0.025, 0.02, 0.02, scarf, 0, 0, 0, knot);
    [-1, 1].forEach((s2) => {
      K.rbox(0.025, 0.07, 0.01, 0.006, scarf, s2 * 0.02, -0.04, 0, knot).rotation.z = s2 * 0.3;
    });
    const sg = K.group(0.28, 0, -0.02, root);
    [-0.05, 0.05].forEach((dz, i) => {
      const pole = K.group(0, 0, dz, sg);
      K.cyl(0.013, 0.92, '#a8743c', 0, 0.46, 0, pole);
      K.rbox(0.05, 0.03, 0.05, 0.008, '#8a5a2c', 0.035, 0.26, 0, pole);
      pole.rotation.z = 0.12 + i * 0.03;
    });
  } else if (kind === 'forge') {
    // a leather apron, smith's goggles pushed up, an anvil and a hammer beside him
    const lea = K.cloth('#6b4226');
    K.rbox(0.19, 0.24, 0.02, 0.012, lea, 0, 0.2, 0.135 * B.chest + 0.01, body);
    K.torus(0.12 * B.chest, 0.01, '#4a2e1a', 0, 0.36 * tall, 0.02, body).rotation.x = Math.PI / 2;
    K.torus(0.128, 0.012, K.cloth('#3a2a20'), 0, 0.06, -0.005, head).rotation.x = Math.PI / 2 - 0.3;
    const rim = K.brass('#8a6a3a');
    const lens = K.matte('#2a3a3a', { roughness: 0.2 });
    [-1, 1].forEach((s2) => {
      K.cyl(0.03, 0.025, rim, s2 * 0.045, 0.085, 0.085, head).rotation.x = Math.PI / 2 - 0.5;
      K.cyl(0.024, 0.027, lens, s2 * 0.045, 0.085, 0.087, head).rotation.x = Math.PI / 2 - 0.5;
    });
    const iron = K.brass('#4a4a50', { metalness: 0.6, roughness: 0.5 });
    const av = K.group(-0.3, 0, 0.08, root);
    K.rbox(0.1, 0.08, 0.08, 0.01, iron, 0, 0.04, 0, av);
    K.rbox(0.18, 0.05, 0.09, 0.015, iron, 0.01, 0.105, 0, av);
    K.cone(0.03, 0.08, iron, 0.12, 0.105, 0, av).rotation.z = -Math.PI / 2;
    const hm = K.group(0.25, 0.014, 0.14, root);
    K.cyl(0.011, 0.2, '#8a5a2c', 0, 0, 0, hm).rotation.z = Math.PI / 2;
    K.rbox(0.05, 0.045, 0.08, 0.01, iron, 0.11, 0.008, 0, hm);
    hm.rotation.y = 0.5;
  }

  let blink = 1.5;
  let talkT = 0;
  function update(t, dt, st) {
    st = st || {};
    dt = Math.min(dt || 0.016, 0.1);
    // breathing and a little bounce while talking
    talkT += ((st.talk ? 1 : 0) - talkT) * Math.min(1, dt * 6);
    const br = Math.sin(t * 2.1) * 0.012;
    o.chest.scale.y = 1 + br;
    body.position.y = Math.abs(Math.sin(t * 9)) * 0.012 * talkT;
    // the head turns toward Miru (st.look), with a slow idle tilt
    const look = Math.max(-1.1, Math.min(1.1, st.look || 0));
    head.rotation.y += (look - head.rotation.y) * Math.min(1, dt * 4);
    head.rotation.z = Math.sin(t * 0.7) * 0.06 + (st.happy ? Math.sin(t * 5) * 0.08 : 0);
    head.rotation.x = Math.sin(t * 1.3) * 0.03 - talkT * 0.06;
    // blinking and the happy face
    blink -= dt;
    if (blink < -0.12) blink = 2 + Math.random() * 3;
    const shut = blink < 0;
    o.happyEyes.visible = !!st.happy;
    o.eyes.forEach((e) => {
      e.visible = !st.happy;
      e.scale.y = shut ? 0.1 : 1;
    });
    o.mouthOpen.visible = talkT > 0.3 && Math.sin(t * 14) > 0;
    // ears twitch now and then, the tail sways
    o.ears.forEach((e, i) => {
      e.rotation.x = -0.1 + (Math.sin(t * 0.9 + i * 2) > 0.96 ? Math.sin(t * 40) * 0.15 : 0);
    });
    o.tail.rotation.y = Math.sin(t * (st.happy ? 4 : 1.4)) * (P.tail === 'bob' ? 0.25 : 0.18);
    if (o.spin) o.spin.rotation.y = t * (st.happy ? 14 : 2.5);
  }

  if (P.scale) body.scale.setScalar(P.scale);
  root.traverse((m) => {
    if (m.isMesh) m.receiveShadow = true;
  });
  return { root, parts: { head }, update };
}
