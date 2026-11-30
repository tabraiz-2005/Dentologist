import type { BufferAttribute, BufferGeometry } from "three";

type Three = typeof import("three");
type Merge = (g: BufferGeometry, tolerance?: number) => BufferGeometry;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** Molar crown: a lathe profile with four smooth cusps and a central fissure. */
export function crownGeometry(THREE: Three, mergeVertices: Merge, squash = 0.86) {
  const pts = [
    [0, 0], [0.3, 0], [0.42, 0.07], [0.5, 0.28], [0.54, 0.52], [0.52, 0.74], [0.45, 0.88], [0.3, 0.96], [0.12, 0.93], [0, 0.9],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  let g: BufferGeometry = new THREE.LatheGeometry(pts, 96);
  g.deleteAttribute("normal");
  g.deleteAttribute("uv");
  g = mergeVertices(g, 1e-4);
  const pos = g.attributes.position as BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const r = Math.hypot(v.x, v.z);
    const a = Math.atan2(v.z, v.x);
    const top = clamp((v.y - 0.6) / 0.35);
    const cusp = 0.085 * Math.pow(0.5 + 0.5 * Math.cos(4 * a + 0.8), 1.6) * top * clamp(r / 0.3);
    const fissure = -0.05 * top * (1 - clamp(r / 0.22));
    v.y += cusp + fissure;
    v.z *= squash;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

export function rootGeometry(THREE: Three) {
  return new THREE.LatheGeometry(
    [[0, -1.35], [0.07, -1.3], [0.16, -0.9], [0.25, -0.35], [0.3, 0.02]].map(([x, y]) => new THREE.Vector2(x, y)),
    48
  );
}

/** Implant fixture (tapered core + helical thread), top at y=0, length ~1.5. */
export function implantScrew(THREE: Three, material: import("three").Material) {
  const group = new THREE.Group();
  const core = new THREE.Mesh(
    new THREE.LatheGeometry(
      [[0, -1.52], [0.09, -1.5], [0.15, -1.42], [0.18, -1.1], [0.22, -0.45], [0.245, -0.08], [0.26, -0.04], [0.26, 0], [0.12, 0.02], [0, 0.02]].map(
        ([x, y]) => new THREE.Vector2(x, y)
      ),
      64
    ),
    material
  );
  const helix: import("three").Vector3[] = [];
  for (let i = 0; i <= 400; i++) {
    const t = i / 400;
    const a = t * 10 * Math.PI * 2;
    const r = 0.25 - t * 0.065;
    helix.push(new THREE.Vector3(Math.cos(a) * r, -0.12 - t * 1.28, Math.sin(a) * r));
  }
  const threads = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(helix), 700, 0.034, 8, false), material);
  group.add(core, threads);
  return group;
}

export function abutmentGeometry(THREE: Three) {
  return new THREE.LatheGeometry(
    [[0, 0], [0.21, 0], [0.28, 0.06], [0.26, 0.13], [0.17, 0.17], [0.15, 0.44], [0.1, 0.49], [0, 0.49]].map(([x, y]) => new THREE.Vector2(x, y)),
    48
  );
}
