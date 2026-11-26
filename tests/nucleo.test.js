import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { generateCore, generateRings, ROLE } from '../public/nucleo-geometria.js';

// PF-29 — geometría del núcleo (portada de ProyectoHades/src/core/neuralCore.ts): pura y determinista.
test('PF-29 generateCore es determinista, respeta la cantidad y arma la cáscara en r ≈ 1', () => {
  const a = generateCore({ count: 900, seed: 7 });
  const b = generateCore({ count: 900, seed: 7 });
  assert.equal(a.positions.length, 900 * 3);
  assert.deepEqual(a.positions, b.positions);
  assert.ok(a.links.length > 0 && a.links.length % 2 === 0);
  let shell = 0;
  for (let i = 0; i < 900; i++) {
    if (a.roles[i] !== ROLE.shell) continue;
    const r = Math.hypot(a.positions[i * 3], a.positions[i * 3 + 1], a.positions[i * 3 + 2]);
    assert.ok(r > 0.97 && r < 1.03, `cáscara fuera de radio: ${r}`);
    shell++;
  }
  assert.ok(shell > 400, 'la cáscara debe ser la mayoría');
  assert.throws(() => generateCore({ count: 0, seed: 1 }), /count/);
});

test('PF-29b generateRings devuelve cuatro anillos orbitales con giro en ambos sentidos', () => {
  const r = generateRings(3);
  assert.equal(r.length, 4);
  assert.ok(r.some((x) => x.speed > 0) && r.some((x) => x.speed < 0));
});

// PF-31 — el núcleo sigue al ratón, se pausa fuera de pantalla y respeta "reducir movimiento".
test('PF-31 nucleo.js: sigue el puntero, respeta reducir movimiento y deja de dibujar fuera de vista', () => {
  const js = readFileSync(new URL('../public/nucleo.js', import.meta.url), 'utf8');
  assert.match(js, /pointermove/);
  assert.match(js, /prefers-reduced-motion: reduce/);
  assert.match(js, /IntersectionObserver/);
  assert.match(js, /from '\.\/nucleo-geometria\.js'/);
});
