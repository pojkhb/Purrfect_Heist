/* Drawn icons for the HUD and the friends' window: one Miru per form (the same little faces the first
   version of the game had), the cat friends' faces, the dogs' faces, the bowl, the can, the latch key,
   the steam and the fishbone with its five links. All flat SVG, no image files. The strings below are
   fixed shapes written here (no player text goes into them). */

const LN = 'stroke="#2b1b2e" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';

// the standard cat face: ears, big shiny eyes, a pink nose and a little "w" mouth
function face(col, eye, o = {}) {
  const ec = o.eye || "#2b1b2e";
  const inner = o.inner || "#f4a8b4";
  return (
    `<path d="M10 21 L12 6 L21 14 Q24 13 27 14 L36 6 L38 21 Q42 29 37 35 Q31 42 24 42 Q17 42 11 35 Q6 29 10 21Z" fill="${col}" ${LN}/>` +
    (o.patch || "") +
    `<path d="M14 11 L19.5 15 L15 17Z M34 11 L28.5 15 L33 17Z" fill="${inner}"/>` +
    `<ellipse cx="17.2" cy="26" rx="${eye}" ry="${eye * 1.3}" fill="${ec}"/><ellipse cx="30.8" cy="26" rx="${eye}" ry="${eye * 1.3}" fill="${ec}"/>` +
    '<circle cx="18.4" cy="24.2" r="1.5" fill="#fff"/><circle cx="32" cy="24.2" r="1.5" fill="#fff"/><circle cx="16.4" cy="28" r=".7" fill="#fff"/><circle cx="30" cy="28" r=".7" fill="#fff"/>' +
    '<ellipse cx="12.5" cy="31" rx="2.6" ry="1.5" fill="#f4a8b4" opacity=".7"/><ellipse cx="35.5" cy="31" rx="2.6" ry="1.5" fill="#f4a8b4" opacity=".7"/>' +
    (o.muzzle ? `<ellipse cx="24" cy="33" rx="6" ry="4.2" fill="${o.muzzle}"/>` : "") +
    '<path d="M22.6 31 h2.8 l-1.4 1.7z" fill="#e7798f"/><path d="M24 32.7 q-1.8 2.4 -3.8 1 M24 32.7 q1.8 2.4 3.8 1" fill="none" stroke="#2b1b2e" stroke-width="1.4" stroke-linecap="round"/>' +
    (o.extra || "")
  );
}

const ORANGE = "#F2A766";
const FORM = {
  normal: face(ORANGE, 3.6),
  // Tiny: shrunk to a little bean with sparkles
  tiny:
    '<g transform="translate(13 15) scale(.48)">' +
    face(ORANGE, 4) +
    "</g>" +
    '<path d="M8 10 l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2z M38 8 l.9 2.2 2.2 .9 -2.2 .9 -.9 2.2 -.9 -2.2 -2.2 -.9 2.2 -.9z" fill="#ffd23f"/>' +
    '<path d="M6 40 h8 M34 40 h8" stroke="#7fd0e6" stroke-width="2.6" stroke-linecap="round"/>',
  // Giant: the face fills the tile, arrows push out at the corners
  giant:
    '<g transform="translate(-2.4 -1) scale(1.1)">' +
    face(ORANGE, 3.4) +
    "</g>" +
    '<path d="M3 9 l5 0 M3 9 l0 5 M45 9 l-5 0 M45 9 l0 5 M3 45 l5 0 M3 45 l0 -5 M45 45 l-5 0 M45 45 l0 -5" stroke="#ef5d50" stroke-width="2.6" stroke-linecap="round"/>',
  // Liquid: a melted puddle cat with the ears and the eyes floating on top, drips at the edge
  liquid:
    '<path d="M41 37 q6 -1 5 -8 q-.6 -3 -3 -2.4" fill="none" stroke="#2b1b2e" stroke-width="6" stroke-linecap="round"/>' +
    `<path d="M41 37 q6 -1 5 -8 q-.6 -3 -3 -2.4" fill="none" stroke="${ORANGE}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M4 38 Q3 31 10 29.5 Q11 23 14 21 L15.5 12 L21 18.5 Q24 18 27 18.5 L32.5 12 L34 21 Q37 23 38 29.5 Q45 31 44 38 Q44 41.5 38 42 Q36 46 33.5 42 L16 42 Q13.5 47 11 42 Q4 42 4 38Z" fill="${ORANGE}" ${LN}/>` +
    '<path d="M17 15.5 L20 18.8 L17.4 19.6Z M31 15.5 L28 18.8 L30.6 19.6Z" fill="#f4a8b4"/>' +
    '<ellipse cx="18.5" cy="28" rx="3" ry="3.4" fill="#2b1b2e"/><ellipse cx="29.5" cy="28" rx="3" ry="3.4" fill="#2b1b2e"/>' +
    '<circle cx="19.5" cy="26.6" r="1.3" fill="#fff"/><circle cx="30.5" cy="26.6" r="1.3" fill="#fff"/>' +
    '<path d="M22.8 32 h2.4 l-1.2 1.4z" fill="#e7798f"/><path d="M24 33.4 q-1.6 2 -3.2 .8 M24 33.4 q1.6 2 3.2 .8" fill="none" stroke="#2b1b2e" stroke-width="1.3" stroke-linecap="round"/>' +
    '<path d="M9 34 q2 -4 6 -4.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".75"/>' +
    `<ellipse cx="7.5" cy="45" rx="1.6" ry="2" fill="${ORANGE}" stroke="#2b1b2e" stroke-width="1.2"/><ellipse cx="25" cy="46" rx="1.3" ry="1.6" fill="${ORANGE}" stroke="#2b1b2e" stroke-width="1.2"/>`,
  // Shadow: a deep purple silhouette, only the golden eyes glow
  shadow:
    '<ellipse cx="24" cy="42" rx="19" ry="4" fill="#140a26" opacity=".5"/>' +
    '<path d="M10 21 L12 6 L21 14 Q24 13 27 14 L36 6 L38 21 Q42 29 37 35 Q31 42 24 42 Q17 42 11 35 Q6 29 10 21Z" fill="#2b1b3e" stroke="#7a5aa8" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M13.5 26 q3.7 -4.6 7.4 0 q-3.7 2.6 -7.4 0Z M27.1 26 q3.7 -4.6 7.4 0 q-3.7 2.6 -7.4 0Z" fill="#ffd23f"/>' +
    '<ellipse cx="17.2" cy="25.3" rx=".9" ry="1.6" fill="#2b1b2e"/><ellipse cx="30.8" cy="25.3" rx=".9" ry="1.6" fill="#2b1b2e"/>',
};

// the five friends' faces (the same coats and things they wear as their 3D models)
const FRIEND = {
  ahua: face("#f4ecdf", 3.5, {
    eye: "#3f6b30",
    patch:
      '<path d="M11.5 8 L21 14 Q16 15 12.5 22 Q10 18 11.5 8Z" fill="#d98a3f"/><path d="M36.5 8 L27 14 Q31 13.6 34 19 Q37 16 36.5 8Z" fill="#3b302c"/>',
    extra: '<g fill="#f29ab0"><circle cx="9" cy="12" r="2.2"/><circle cx="12" cy="10" r="2.2"/><circle cx="12.5" cy="13.6" r="2.2"/><circle cx="8.7" cy="15.6" r="2.2"/><circle cx="6.6" cy="12.6" r="2.2"/></g><circle cx="9.8" cy="12.8" r="1.4" fill="#f2c14e"/>',
  }),
  lianzi: face("#a7a4a0", 3.2, {
    eye: "#8a6d10",
    patch: '<path d="M20 15 l1.6 6 M24 14 v7 M28 15 l-1.6 6" stroke="#5d5a58" stroke-width="2.2" stroke-linecap="round"/><path d="M8.8 26 h5 M8.5 30 h4.5 M34 26 h5 M35 30 h4.5" stroke="#5d5a58" stroke-width="2" stroke-linecap="round"/>',
    muzzle: "#e9e4dc",
    extra: '<path d="M1 12 Q24 -4 47 12 Q24 6 1 12Z" fill="#d8b46a" stroke="#8a6a2c" stroke-width="1.6" stroke-linejoin="round"/><path d="M8 10.4 Q24 2 40 10.4" fill="none" stroke="#b98f45" stroke-width="1"/>',
  }),
  ahcai: face("#2c2a2e", 3.5, {
    eye: "#c98a22",
    inner: "#2c2a2e",
    muzzle: "#f3efe8",
    patch: '<path d="M20 14.5 Q24 22 28 14.5 Q24 13 20 14.5Z" fill="#f3efe8"/>',
    extra: '<circle cx="17.2" cy="26" r="6.2" fill="none" stroke="#c9a24a" stroke-width="1.6"/><circle cx="30.8" cy="26" r="6.2" fill="none" stroke="#c9a24a" stroke-width="1.6"/><path d="M23.4 25.6 h1.2" stroke="#c9a24a" stroke-width="1.6"/>',
  }),
  haili: face("#f6f3ee", 3.4, {
    eye: "#2f6e9a",
    patch: '<ellipse cx="30" cy="22" rx="7" ry="5" fill="#8d8f96"/>',
    extra:
      '<rect x="9" y="8.5" width="30" height="5" rx="2.5" fill="#2f4a6b"/><circle cx="18" cy="11" r="4.4" fill="#9fe3f0" stroke="#f2c14e" stroke-width="2"/><circle cx="30" cy="11" r="4.4" fill="#9fe3f0" stroke="#f2c14e" stroke-width="2"/><path d="M41 30 V14 q0 -3 3 -3" fill="none" stroke="#e8604c" stroke-width="2.6" stroke-linecap="round"/>',
  }),
  sarge: face("#e39a4c", 3.3, {
    eye: "#8a5a12",
    muzzle: "#fbf3e6",
    patch: '<path d="M19 15 l1.4 5 M24 14 v6 M29 15 l-1.4 5" stroke="#b8682a" stroke-width="2.2" stroke-linecap="round"/>',
    extra:
      '<path d="M8 11 Q24 -1 40 11 L40 13.5 L8 13.5Z" fill="#2c3a5a" stroke="#1d2338" stroke-width="1.4"/><rect x="8" y="12" width="32" height="2.6" fill="#b8322e"/><path d="M10 14.6 Q24 19 38 14.6" fill="#1d1b20"/><circle cx="24" cy="9" r="2.4" fill="#d8b14a"/>' +
      '<path d="M12.5 20.5 q4.7 -2.6 9 -.4 M35.5 20.5 q-4.7 -2.6 -9 -.4" fill="none" stroke="#fbf3e6" stroke-width="2.6" stroke-linecap="round"/>',
  }),
};

// the dogs: a round head, floppy ears, a big nose (their own colours)
const DOG_COL = {
  ashou: ["#b9824f", "#7a4f2c"],
  bibi: ["#e9d6b4", "#a8865a"],
  paopao: ["#f3f0ea", "#c9c3ba"],
  lulu: ["#6d6a74", "#3c3942"],
};
function dog(kind) {
  const [c, e] = DOG_COL[kind] || DOG_COL.ashou;
  return (
    `<path d="M9 14 Q3 18 5 30 Q8 33 12 28 Z M39 14 Q45 18 43 30 Q40 33 36 28 Z" fill="${e}" ${LN}/>` +
    `<ellipse cx="24" cy="26" rx="15" ry="14" fill="${c}" ${LN}/>` +
    '<ellipse cx="24" cy="32" rx="8" ry="6" fill="#fbf3e6"/>' +
    '<ellipse cx="18" cy="23" rx="2.6" ry="3.2" fill="#2b1b2e"/><ellipse cx="30" cy="23" rx="2.6" ry="3.2" fill="#2b1b2e"/><circle cx="19" cy="21.8" r="1" fill="#fff"/><circle cx="31" cy="21.8" r="1" fill="#fff"/>' +
    '<ellipse cx="24" cy="29.5" rx="3.4" ry="2.4" fill="#2b1b2e"/><path d="M24 32 v2.6 q-2 1.6 -3.6 .4 M24 34.6 q2 1.6 3.6 .4" fill="none" stroke="#2b1b2e" stroke-width="1.3" stroke-linecap="round"/>'
  );
}

function Svg({ html, className, title }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden={title ? undefined : "true"} role={title ? "img" : undefined} aria-label={title}>
      <g dangerouslySetInnerHTML={{ __html: html }} />
    </svg>
  );
}

export function FormIcon({ form, className }) {
  return <Svg html={FORM[form] || FORM.normal} className={className} />;
}

export function FriendFace({ kind, className }) {
  return <Svg html={FRIEND[kind] || FRIEND.ahua} className={className} />;
}

export function DogFace({ kind, className }) {
  return <Svg html={dog(kind)} className={className} />;
}

export function BowlIcon({ className }) {
  return (
    <Svg
      className={className}
      html={
        '<path d="M5 22 H43 Q42 38 24 40 Q6 38 5 22Z" fill="#f6efe2" stroke="#2b1b2e" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M8 27 Q24 31 40 27" fill="none" stroke="#5f9fc9" stroke-width="2.4"/><path d="M16 40 h16 v3 h-16z" fill="#e9dcc4" stroke="#2b1b2e" stroke-width="2"/>' +
        '<path d="M17 18 q-2 -4 1 -8 M24 18 q-2 -5 1 -10 M31 18 q-2 -4 1 -8" fill="none" stroke="#c9b9a0" stroke-width="2" stroke-linecap="round"/>'
      }
    />
  );
}

export function CanIcon({ className }) {
  return (
    <Svg
      className={className}
      html={
        '<rect x="11" y="10" width="26" height="30" rx="4" fill="#cfd3d6" stroke="#2b1b2e" stroke-width="2.4"/><rect x="11" y="17" width="26" height="15" fill="#c9733a"/><circle cx="24" cy="24.5" r="5" fill="#fbf0dc"/>' +
        '<path d="M21 24.5 h6 M23 22.5 v4 M25 22.5 v4" stroke="#c9733a" stroke-width="1.2"/><ellipse cx="24" cy="10" rx="13" ry="3" fill="#e5e8ea" stroke="#2b1b2e" stroke-width="2"/>'
      }
    />
  );
}

export function KeyIcon({ className }) {
  return (
    <Svg
      className={className}
      html={'<circle cx="15" cy="24" r="8" fill="#f2c14e" stroke="#2b1b2e" stroke-width="2.4"/><circle cx="15" cy="24" r="3" fill="#2b1b2e"/><path d="M23 24 H42 M36 24 v6 M41 24 v5" stroke="#2b1b2e" stroke-width="4" stroke-linecap="round"/><path d="M23 24 H42 M36 24 v6 M41 24 v5" stroke="#f2c14e" stroke-width="2" stroke-linecap="round"/>'}
    />
  );
}

export function SteamIcon({ className }) {
  return (
    <Svg
      className={className}
      html={'<path d="M10 34 a8 8 0 0 1 4 -15 a10 10 0 0 1 19 -1 a8 8 0 0 1 5 16Z" fill="#eaf6fb" stroke="#2b1b2e" stroke-width="2.4" stroke-linejoin="round"/><path d="M16 40 q2 -2 0 -4 M24 42 q2 -2 0 -4 M32 40 q2 -2 0 -4" fill="none" stroke="#7fc6d6" stroke-width="2.2" stroke-linecap="round"/>'}
    />
  );
}

export function SeamIcon({ className }) {
  return (
    <Svg
      className={className}
      html={'<ellipse cx="24" cy="24" rx="7" ry="18" fill="#8fe0cf" stroke="#2b1b2e" stroke-width="2.4"/><path d="M17 12 l14 4 M17 20 l14 -3 M17 28 l14 3 M17 36 l14 -4" stroke="#fff1dc" stroke-width="2.4" stroke-linecap="round"/>'}
    />
  );
}

// the fishbone: a head, a spine and five rib pairs; the links Miru has earned are lit, the rest are dashed
export function FishboneIcon({ level = 0, className }) {
  const lit = level >= 5 ? "#ffd25a" : "#f6ecd9";
  let ribs = "";
  for (let i = 0; i < 5; i++) {
    const x = 15 + i * 5.2;
    const on = i < level;
    ribs += `<path d="M${x} 24 L${x + 2.6} 13 M${x} 24 L${x + 2.6} 35" stroke="${on ? lit : "#7a6a58"}" stroke-width="${on ? 3 : 2}" stroke-linecap="round"${on ? "" : ' stroke-dasharray="2 2"'}/>`;
  }
  return (
    <Svg
      className={className}
      html={
        `<path d="M10 24 H42" stroke="${level ? lit : "#7a6a58"}" stroke-width="3.2" stroke-linecap="round"/>` +
        ribs +
        `<path d="M3 24 Q6 16 12 18 Q14 24 12 30 Q6 32 3 24Z" fill="${level ? lit : "#5b4c3e"}" stroke="#2b1b2e" stroke-width="1.8"/><circle cx="7.5" cy="23" r="1.4" fill="#2b1b2e"/>` +
        `<path d="M42 24 L47 17 M42 24 L47 31" stroke="${level ? lit : "#7a6a58"}" stroke-width="3" stroke-linecap="round"/>`
      }
    />
  );
}

export function HeartIcon({ full, className }) {
  return (
    <Svg
      className={className}
      html={
        `<path d="M24 41 C10 31 4 24 5 15.5 C6 9 12 6 17 7.5 C20.5 8.5 22.5 11 24 13.5 C25.5 11 27.5 8.5 31 7.5 C36 6 42 9 43 15.5 C44 24 38 31 24 41Z" fill="${full ? "#e5484d" : "rgba(0,0,0,0.35)"}" stroke="${full ? "#5a1712" : "rgba(255,255,255,0.4)"}" stroke-width="2.6" stroke-linejoin="round"/>` +
        (full ? '<path d="M12 14 q2 -3 6 -2.6" fill="none" stroke="#ffd7d7" stroke-width="2.6" stroke-linecap="round"/>' : "")
      }
    />
  );
}
