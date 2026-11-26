// Núcleo neuronal de HADES: geometría pura y determinista.
// Portada (simplificada) de ProyectoHades/src/core/neuralCore.ts. La cáscara está en r = 1.

export const ROLE = Object.freeze({ shell: 0, inner: 0.25, fragment: 0.5, node: 0.75, center: 1 });

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const GOLDEN = Math.PI * (3 - Math.sqrt(5));

function fibonacci(i, n, offset = 0) {
  const y = 1 - ((i + 0.5) / n) * 2;
  const r = Math.sqrt(1 - y * y);
  const a = i * GOLDEN + offset;
  return [Math.cos(a) * r, y, Math.sin(a) * r];
}

function randomDir(rnd) {
  const a = rnd() * Math.PI * 2;
  const y = rnd() * 2 - 1;
  const r = Math.sqrt(1 - y * y);
  return [Math.cos(a) * r, y, Math.sin(a) * r];
}

export function generateCore({ count, seed }) {
  if (!Number.isInteger(count) || count <= 0) throw new Error('count debe ser un entero positivo');
  const rnd = mulberry32(seed);
  const positions = new Float32Array(count * 3);
  const roles = new Float32Array(count);
  const random = new Float32Array(count);

  const nCenter = Math.max(8, Math.round(count * 0.05));
  const nInner = Math.round(count * 0.22);
  const nFrag = Math.round(count * 0.08);
  const nNodes = Math.min(160, Math.max(24, Math.round(count * 0.03)));
  const nShell = Math.max(0, count - nCenter - nInner - nFrag - nNodes);

  let next = 0;
  const put = (p, role) => {
    if (next >= count) return -1;
    const i = next++;
    positions.set(p, i * 3);
    roles[i] = role;
    return i;
  };

  for (let i = 0; i < nShell; i++) {
    const d = fibonacci(i, nShell);
    const r = 1 + (rnd() - 0.5) * 0.04;
    put([d[0] * r, d[1] * r, d[2] * r], ROLE.shell);
  }
  const nodeIdx = [];
  for (let i = 0; i < nNodes; i++) {
    const d = fibonacci(i, nNodes, 1.3);
    const k = put([d[0] * 1.01, d[1] * 1.01, d[2] * 1.01], ROLE.node);
    if (k >= 0) nodeIdx.push(k);
  }
  for (let i = 0; i < nInner; i++) {
    const d = randomDir(rnd);
    const r = i % 2 === 0 ? (i % 4 === 0 ? 0.45 : 0.7) + (rnd() - 0.5) * 0.06 : 0.22 + 0.66 * rnd() ** 0.8;
    put([d[0] * r, d[1] * r, d[2] * r], ROLE.inner);
  }
  const centerIdx = [];
  for (let i = 0; i < nCenter; i++) {
    const d = randomDir(rnd);
    const r = 0.16 * Math.cbrt(rnd());
    const k = put([d[0] * r, d[1] * r, d[2] * r], ROLE.center);
    if (k >= 0) centerIdx.push(k);
  }
  // Fragmentos de información: grillas 4 × 3 tangentes a la esfera, apenas por fuera.
  const perFrag = 12;
  const clusters = Math.max(1, Math.ceil(nFrag / perFrag));
  for (let c = 0; c < clusters; c++) {
    const n = randomDir(rnd);
    const r = 1.12 + 0.14 * rnd();
    const up = Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
    const t1 = [n[1] * up[2] - n[2] * up[1], n[2] * up[0] - n[0] * up[2], n[0] * up[1] - n[1] * up[0]];
    const l1 = Math.hypot(...t1) || 1;
    t1[0] /= l1; t1[1] /= l1; t1[2] /= l1;
    const t2 = [n[1] * t1[2] - n[2] * t1[1], n[2] * t1[0] - n[0] * t1[2], n[0] * t1[1] - n[1] * t1[0]];
    for (let k = 0; k < perFrag && c * perFrag + k < nFrag; k++) {
      const u = ((k % 4) - 1.5) * 0.025;
      const v = (Math.floor(k / 4) - 1) * 0.025;
      put([n[0] * r + t1[0] * u + t2[0] * v, n[1] * r + t1[1] * u + t2[1] * v, n[2] * r + t1[2] * u + t2[2] * v], ROLE.fragment);
    }
  }
  while (next < count) put(randomDir(rnd), ROLE.shell);
  for (let i = 0; i < count; i++) random[i] = Math.min(rnd(), 0.9999);

  // Conexiones: cada nodo con sus 3 vecinos más cercanos; radiales del centro a uno de cada cuatro nodos.
  const links = [];
  const seen = new Set();
  const P = (i) => [positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]];
  for (const a of nodeIdx) {
    const pa = P(a);
    const near = nodeIdx.filter((b) => b !== a)
      .map((b) => { const pb = P(b); return { b, d: Math.hypot(pa[0] - pb[0], pa[1] - pb[1], pa[2] - pb[2]) }; })
      .sort((x, y) => x.d - y.d).slice(0, 3);
    for (const { b, d } of near) {
      if (d >= 0.75) continue;
      const key = a < b ? `${a}-${b}` : `${b}-${a}`;
      if (seen.has(key)) continue;
      seen.add(key);
      links.push(a, b);
    }
  }
  nodeIdx.forEach((n, k) => { if (k % 4 === 0 && centerIdx.length) links.push(centerIdx[k % centerIdx.length], n); });

  return { positions, roles, random, links: new Uint32Array(links) };
}

/** Anillos orbitales: planos distintos y giros propios lentos, en ambos sentidos. */
export function generateRings(seed) {
  const rnd = mulberry32(seed);
  const j = () => (rnd() - 0.5) * 0.08;
  return [
    { radius: 1.2, tiltX: 1.4 + j(), tiltZ: 0.15 + j(), speed: 0.22, count: 220, dash: 22 },
    { radius: 1.32, tiltX: 0.35 + j(), tiltZ: -0.5 + j(), speed: -0.15, count: 240, dash: 0 },
    { radius: 1.45, tiltX: 1.05 + j(), tiltZ: 1.25 + j(), speed: 0.09, count: 260, dash: 36 },
    { radius: 1.58, tiltX: 0.95 + j(), tiltZ: -1.35 + j(), speed: -0.28, count: 280, dash: 14 },
  ];
}
