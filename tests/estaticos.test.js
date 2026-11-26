import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const reveal = readFileSync(new URL('../public/reveal.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../public/styles.css', import.meta.url), 'utf8');

test('PF-14 reveal.js usa Motion (inView + stagger) y es mejora progresiva', () => {
  assert.match(reveal, /window\.Motion/, 'debe comprobar que Motion cargó');
  assert.match(reveal, /prefers-reduced-motion: reduce/, 'debe respetar reducir movimiento');
  assert.match(reveal, /inView\(/);
  assert.match(reveal, /stagger\(/);
  // la clase que oculta el contenido se pone solo después de esas comprobaciones
  const guard = reveal.indexOf('prefers-reduced-motion');
  const hide = reveal.indexOf("classList.add('js-reveal')");
  assert.ok(guard > -1 && hide > guard, 'js-reveal debe agregarse después de las comprobaciones');
});

// PF-16 — temática Hades (2026-11-25): solo la paleta de HADES; los tonos oscuros son esos colores con transparencia.
test('PF-16 la CSS usa solo los colores de HADES (#080808, #FFFFFF, #2A9DFF, #FF1717)', () => {
  const permitidos = new Set(['#080808', '#ffffff', '#2a9dff', '#ff1717']);
  for (const hex of css.match(/#[0-9a-f]{3,8}\b/gi) || []) assert.ok(permitidos.has(hex.toLowerCase()), `color fuera de la paleta: ${hex}`);
  const rgbPermitidos = ['8 8 8', '255 255 255', '42 157 255', '255 23 23'];
  for (const m of css.matchAll(/rgba?\(([^)]*)\)/g)) {
    const canales = m[1].split('/')[0].replace(/,/g, ' ').trim().split(/\s+/).slice(0, 3).join(' ');
    assert.ok(rgbPermitidos.includes(canales) || canales.startsWith('var('), `rgb fuera de la paleta: ${m[0]}`);
  }
  assert.ok(!/Cinzel|#0f0c0a|#d4a24c/i.test(css), 'quedan restos de la temática Ares');
});

test('PF-17 el rojo de HADES se reserva para lo activo: trabajo actual y la ira del botón principal', () => {
  assert.match(css, /--wrath:\s*#ff1717/i);
  assert.match(css, /\.btn\.primary:hover[^{]*\{[^}]*var\(--wrath\)/);
  assert.match(css, /\.live[^{]*\{[^}]*var\(--wrath\)/);
});

test('PF-33 estilo holográfico: marcos HUD con esquinas y líneas de barrido, menú oculto en escritorio', () => {
  assert.match(css, /\.hud\s*\{/);
  assert.match(css, /\.hud::before[^{]*\{[^}]*linear-gradient/);
  assert.match(css, /repeating-linear-gradient/);
  assert.match(css, /\.menu\s*\{[^}]*display:\s*none/);
});

test('PF-26 movimiento: aparece desde la oscuridad (blur) y respeta reducir movimiento', () => {
  assert.match(reveal, /filter:\s*\[/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
});
