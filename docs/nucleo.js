// Núcleo 3D de HADES en un <canvas> 2D: proyección en perspectiva, sin librerías.
// Sigue al ratón (inclina la esfera hacia el puntero), gira solo, y se pausa fuera de pantalla.
// Mejora progresiva: sin JS queda el respaldo CSS (.core-fallback); con "reducir movimiento", un cuadro fijo.
import { generateCore, generateRings, ROLE } from './nucleo-geometria.js';

const host = document.querySelector('.core');
const canvas = host && host.querySelector('.core-canvas');
const ctx = canvas && canvas.getContext('2d');

if (ctx) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = matchMedia('(max-width: 900px)').matches;
  const core = generateCore({ count: small ? 1400 : 2600, seed: 1717 });
  const rings = generateRings(42);
  const n = core.roles.length;
  const BLUE = '42 157 255';
  const WHITE = '255 255 255';

  let w = 0, h = 0, dpr = 1;
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  addEventListener('resize', resize);

  // Puntero → inclinación objetivo; la inclinación real lo sigue amortiguada.
  let tx = 0, ty = 0, rx = 0.25, ry = 0;
  addEventListener('pointermove', (e) => {
    tx = (e.clientY / innerHeight - 0.5) * 0.9;
    ty = (e.clientX / innerWidth - 0.5) * 1.4;
  }, { passive: true });

  const px = new Float32Array(n), py = new Float32Array(n), pz = new Float32Array(n);

  const frame = (t) => {
    const time = t / 1000;
    rx += (tx + 0.25 - rx) * 0.06;
    ry += (ty - ry) * 0.06;
    const spin = reduce ? 0 : time * 0.12;
    const a = ry + spin, b = rx;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    const R = Math.min(w, h) * 0.34, cx = w / 2, cy = h / 2, cam = 3.2;
    const project = (x, y, z, out, i) => {
      const x1 = x * ca + z * sa, z1 = -x * sa + z * ca;
      const y1 = y * cb - z1 * sb, z2 = y * sb + z1 * cb;
      const s = cam / (cam - z2);
      out[0][i] = cx + x1 * R * s; out[1][i] = cy + y1 * R * s; out[2][i] = z2;
    };
    const out = [px, py, pz];
    const p = core.positions;
    for (let i = 0; i < n; i++) project(p[i * 3], p[i * 3 + 1], p[i * 3 + 2], out, i);

    ctx.clearRect(0, 0, w, h);
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.6);
    glow.addColorStop(0, `rgb(${BLUE} / .16)`);
    glow.addColorStop(1, 'rgb(42 157 255 / 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Anillos orbitales.
    const tmp = [new Float32Array(1), new Float32Array(1), new Float32Array(1)];
    for (const ring of rings) {
      const ct = Math.cos(ring.tiltX), st = Math.sin(ring.tiltX), cz = Math.cos(ring.tiltZ), sz = Math.sin(ring.tiltZ);
      const own = reduce ? 0 : time * ring.speed;
      for (let k = 0; k < ring.count; k++) {
        if (ring.dash && Math.floor(k / ring.dash) % 2) continue;
        const th = (k / ring.count) * Math.PI * 2 + own;
        let x = Math.cos(th) * ring.radius, y = 0, z = Math.sin(th) * ring.radius;
        const y2 = y * ct - z * st; z = y * st + z * ct; y = y2;
        const x2 = x * cz - y * sz; y = x * sz + y * cz; x = x2;
        project(x, y, z, tmp, 0);
        const d = (tmp[2][0] + 1.6) / 3.2;
        ctx.fillStyle = `rgb(${BLUE} / ${(0.12 + d * 0.4).toFixed(3)})`;
        ctx.fillRect(tmp[0][0], tmp[1][0], 1.4, 1.4);
      }
    }

    // Conexiones de la red, con un pulso que recorre las radiales.
    ctx.lineWidth = 0.7;
    const L = core.links;
    for (let k = 0; k < L.length; k += 2) {
      const i = L[k], j = L[k + 1];
      const d = (pz[i] + pz[j] + 2) / 4;
      ctx.strokeStyle = `rgb(${BLUE} / ${(0.08 + d * 0.32).toFixed(3)})`;
      ctx.beginPath(); ctx.moveTo(px[i], py[i]); ctx.lineTo(px[j], py[j]); ctx.stroke();
    }

    // Partículas: las del frente, más brillantes y grandes; el centro, blanco.
    for (let i = 0; i < n; i++) {
      const role = core.roles[i];
      const d = (pz[i] + 1.3) / 2.6;
      const flick = reduce ? 1 : 0.75 + 0.25 * Math.sin(time * 2 + core.random[i] * 40);
      if (role === ROLE.center) {
        ctx.fillStyle = `rgb(${WHITE} / ${(0.6 * flick).toFixed(3)})`;
        ctx.fillRect(px[i] - 1, py[i] - 1, 2, 2);
      } else if (role === ROLE.node) {
        ctx.fillStyle = `rgb(${WHITE} / ${(0.3 + d * 0.6).toFixed(3)})`;
        ctx.fillRect(px[i] - 1.2, py[i] - 1.2, 2.4, 2.4);
      } else {
        const s = role === ROLE.fragment ? 1.6 : 0.6 + d * 1.1;
        ctx.fillStyle = `rgb(${BLUE} / ${((0.15 + d * 0.7) * flick).toFixed(3)})`;
        ctx.fillRect(px[i], py[i], s, s);
      }
    }
  };

  host.classList.add('is-live');
  if (reduce) {
    frame(0);
    addEventListener('resize', () => frame(0));
  } else {
    let running = false, raf = 0;
    const loop = (t) => { frame(t); raf = requestAnimationFrame(loop); };
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) { running = true; raf = requestAnimationFrame(loop); }
      else if (!e.isIntersecting && running) { running = false; cancelAnimationFrame(raf); }
    }).observe(host);
  }
}
