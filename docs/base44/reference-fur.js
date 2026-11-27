/* REFERENCE CODE for Base44: shell fur for three.js r171. Use it as is.
   Lessons from the previous build (do not reintroduce these bugs):
   - Never store per-shell data in geometry.userData: BufferGeometry.clone() shares the same userData
     object between clones, so every shell got shellIndex = 1 and the whole body was discarded.
     Here shellIndex is written straight from the loop index.
   - The innermost shell (shellIndex 0) is NEVER discarded, so the body can't disappear.
   - Face features would be buried under head fur. Give the head a face mask (furMask = 0 around the
     eyes and muzzle) with faceMask(); then eyes/nose sitting on the head surface stay visible.
   - sheen only exists on MeshPhysicalMaterial (not MeshStandardMaterial).

   Usage:
     const geo = buildFurGeometry(new THREE.SphereGeometry(0.3, 32, 24), furShells(), faceMask(new THREE.Vector3(1, 0, 0), 38));
     const mat = makeFurMaterial({ color: '#E9964F', root: '#C97B3E', tip: '#FFD9AE', length: 0.045 });
     const head = new THREE.Mesh(geo, mat);
     // every frame (optional): setFurLag(head, localVelocityVector3)
     // PH.debug.checkFur = () => checkFur(scene)
*/
import * as THREE from 'three';

// Shell count by quality: desktop 16, mobile 8, Reduced Effects 1 (base layer only, no fur).
export function furShells(quality = 'high') {
  return quality === 'low' ? 1 : quality === 'mobile' ? 8 : 16;
}

// Mask that removes fur within `angleDeg` of `dir` (in the mesh's local space; models face local +X).
export function faceMask(dir, angleDeg = 35, softDeg = 12) {
  const d = dir.clone().normalize();
  const c0 = Math.cos(THREE.MathUtils.degToRad(angleDeg));
  const c1 = Math.cos(THREE.MathUtils.degToRad(angleDeg + softDeg));
  // c1 < c0: inside the angle → 0 (no fur), beyond angle + soft → 1 (full fur), smooth in between
  return (p) => 1 - THREE.MathUtils.smoothstep(p.clone().normalize().dot(d), c1, c0);
}

// Copies the base geometry once per shell into ONE merged geometry with a correct shellIndex (0 … 1)
// and a per-vertex furMask (0 = no fur here, 1 = full fur).
export function buildFurGeometry(base, shells = 16, maskFn = null) {
  const src = base.index ? base.toNonIndexed() : base;
  if (!src.attributes.normal) src.computeVertexNormals();
  const pos = src.attributes.position, nor = src.attributes.normal, uv = src.attributes.uv;
  const n = pos.count, layers = Math.max(1, Math.round(shells));
  const P = new Float32Array(n * layers * 3), N = new Float32Array(n * layers * 3);
  const S = new Float32Array(n * layers), K = new Float32Array(n * layers);
  const U = uv ? new Float32Array(n * layers * 2) : null;
  const v = new THREE.Vector3(), mask = new Float32Array(n);
  for (let i = 0; i < n; i++) mask[i] = maskFn ? maskFn(v.fromBufferAttribute(pos, i)) : 1;
  for (let k = 0; k < layers; k++) {
    const shell = layers === 1 ? 0 : k / (layers - 1);      // from the loop index, never from userData
    P.set(pos.array, k * n * 3);
    N.set(nor.array, k * n * 3);
    if (U) U.set(uv.array, k * n * 2);
    S.fill(shell, k * n, (k + 1) * n);
    K.set(mask, k * n);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  if (U) g.setAttribute('uv', new THREE.BufferAttribute(U, 2));
  g.setAttribute('shellIndex', new THREE.BufferAttribute(S, 1));
  g.setAttribute('furMask', new THREE.BufferAttribute(K, 1));
  g.computeBoundingSphere();
  g.boundingSphere.radius += 0.12;                          // room for the fur and the lag offset
  return g;
}

// Fur material: MeshPhysicalMaterial (real sheen) + shell displacement + strand discard.
export function makeFurMaterial({
  color = '#E9964F', root = '#C97B3E', tip = '#FFD9AE', length = 0.045,
  density = 140, roughness = 0.9, sheen = 0.8, sheenRoughness = 0.55,
} = {}) {
  const mat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color), roughness, metalness: 0,
    sheen, sheenColor: new THREE.Color(tip), sheenRoughness,
  });
  const uniforms = {
    uLen: { value: length },
    uDensity: { value: density },
    uRoot: { value: new THREE.Color(root) },
    uTip: { value: new THREE.Color(tip) },
    uLag: { value: new THREE.Vector3() },                  // local-space offset of the fur tips (spring lag)
  };
  mat.userData.furUniforms = uniforms;
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        attribute float shellIndex;
        attribute float furMask;
        uniform float uLen;
        uniform vec3 uLag;
        varying float vShell;
        varying float vMask;
        varying vec3 vFurBase;
        varying vec3 vFurN;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vShell = shellIndex;
        vMask = furMask;
        vFurBase = position;                                 // undisplaced position: strands line up across shells
        vFurN = objectNormal;
        float h = shellIndex * uLen * furMask;
        transformed += normalize(objectNormal) * h + uLag * (shellIndex * shellIndex) * furMask;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform float uDensity;
        uniform vec3 uRoot;
        uniform vec3 uTip;
        varying float vShell;
        varying float vMask;
        varying vec3 vFurBase;
        varying vec3 vFurN;
        float furHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        const mat3 FUR_ROT = mat3(0.5574, 0.2162, -0.8016,  0.1317, 0.9302, 0.3425,  0.8197, -0.2965, 0.4900);`)
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
        if (vShell > 0.001) {                                // the base layer is never discarded
          if (vMask < 0.02) discard;                         // no fur on masked areas (face)
          vec3 q = FUR_ROT * vFurBase * uDensity;            // tilted lattice: no axis-aligned ring patterns
          vec3 cell = floor(q);
          float r = furHash(cell);                           // each strand gets its own length
          vec3 jit = vec3(furHash(cell + 17.1), furHash(cell + 31.7), furHash(cell + 47.3)) - 0.5;
          vec3 f = fract(q) - 0.5 - jit * 0.45;              // strand centre jittered inside its cell
          vec3 n = normalize(FUR_ROT * vFurN);
          vec3 ft = f - dot(f, n) * n;                       // distance measured along the surface only
          float thick = mix(0.5, 0.07, vShell);              // strands taper toward the tip
          if (r < vShell * 0.9 || length(ft) > thick) discard;
        }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        diffuseColor.rgb *= mix(uRoot / max(diffuse, vec3(0.001)), vec3(1.0), smoothstep(0.0, 0.7, vShell)); // darker roots
        diffuseColor.rgb = mix(diffuseColor.rgb, uTip, smoothstep(0.55, 1.0, vShell) * 0.45);                // lighter tips`);
  };
  mat.customProgramCacheKey = () => 'fur-v4';
  return mat;
}

// Optional spring lag: pass the fur-holder's velocity in its LOCAL space (m/s). Tips trail behind.
export function setFurLag(mesh, localVelocity, strength = 0.012) {
  const u = mesh.material && mesh.material.userData && mesh.material.userData.furUniforms;
  if (!u) return;
  u.uLag.value.lerp(localVelocity.clone().multiplyScalar(-strength), 0.2);
}

// Self-check for PH.debug.checkFur(): every fur mesh must span shellIndex 0 … 1 (or be base-only).
export function checkFur(root) {
  const rows = [];
  root.traverse((o) => {
    const s = o.isMesh && o.geometry && o.geometry.attributes.shellIndex;
    if (!s) return;
    let min = Infinity, max = -Infinity;
    for (let i = 0; i < s.count; i++) { const v = s.array[i]; if (v < min) min = v; if (v > max) max = v; }
    const layers = new Set(s.array).size;
    const ok = (layers === 1 && min === 0) || (min === 0 && max === 1 && layers > 1);
    rows.push({ mesh: o.name || o.parent?.name || '(unnamed)', min, max, layers, physical: !!o.material.isMeshPhysicalMaterial, ok });
  });
  const pass = rows.length > 0 && rows.every((r) => r.ok && r.physical);
  console.table(rows);
  console.log(pass ? 'FUR CHECK PASSED' : 'FUR CHECK FAILED');
  return pass;
}
