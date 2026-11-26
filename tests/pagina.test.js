import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { renderPage } from '../src/pagina.js';
import { contenido } from '../src/contenido/index.js';

const SECCIONES = ['inicio', 'sobre-mi', 'experiencia', 'formacion', 'skills', 'stack', 'proyectos', 'personales', 'contacto'];

for (const lang of ['es', 'en']) {
  const html = renderPage(contenido, lang);

  test(`PF-05 [${lang}] tiene las nueve secciones en orden`, () => {
    let last = -1;
    for (const id of SECCIONES) {
      const i = html.indexOf(`id="${id}"`);
      assert.ok(i > last, `falta o está fuera de orden: ${id}`);
      last = i;
    }
  });

  test(`PF-05b [${lang}] SEO: lang, título, descripción, canonical, hreflang y JSON-LD`, () => {
    assert.match(html, new RegExp(`<html lang="${lang}">`));
    assert.match(html, /<title>[^<]{10,}<\/title>/);
    assert.match(html, /<meta name="description" content="[^"]{50,}">/);
    assert.match(html, /<link rel="canonical" href="https:\/\/maxitorrez\.github\.io\//);
    assert.match(html, /hreflang="es"/);
    assert.match(html, /hreflang="en"/);
    const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(ld, 'falta JSON-LD');
    assert.equal(JSON.parse(ld[1])['@type'], 'Person');
  });

  test(`PF-05c [${lang}] accesibilidad básica: un h1, imágenes con alt, salto al contenido`, () => {
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
    for (const img of html.match(/<img[^>]*>/g) || []) assert.match(img, /alt="/, img);
    assert.match(html, /class="skip"/);
    assert.match(html, /<main id="contenido"/);
  });

  test(`PF-11 [${lang}] temática Hades: Archivo para títulos, el hoplita como marca y sin Cinzel`, () => {
    assert.match(html, /family=Archivo:wdth,wght@/);
    assert.doesNotMatch(html, /Cinzel/);
    assert.match(html, /<span class="mark" role="img" aria-label="[^"]+"><\/span>/);
    assert.match(html, /<meta name="theme-color" content="#080808">/);
  });

  // PF-25 (2026-11-25, pedido del Señor): el inicio muestra solo el núcleo 3D de HADES, sin la lista de proyectos.
  test(`PF-25 [${lang}] el inicio muestra el núcleo de HADES (lienzo + respaldo sin JS) y no la lista de proyectos`, () => {
    const hero = html.slice(html.indexOf('id="inicio"'), html.indexOf('id="sobre-mi"'));
    assert.match(hero, /<div class="core" role="img" aria-label="[^"]+">/);
    assert.match(hero, /<canvas class="core-canvas" aria-hidden="true"><\/canvas>/);
    assert.match(hero, /class="core-fallback"/);
    assert.doesNotMatch(hero, /register|href="#p-/);
    const base = lang === 'es' ? '' : '\\.\\./';
    assert.match(html, new RegExp(`<script type="module" src="${base}nucleo\\.js"></script>`));
  });

  test(`PF-32 [${lang}] menú para celular: un <details> con los enlaces de las secciones, sin depender de JS`, () => {
    const top = html.slice(html.indexOf('<header class="top">'), html.indexOf('</header>'));
    const menu = top.match(/<details class="menu">([\s\S]*?)<\/details>/);
    assert.ok(menu, 'falta el menú');
    assert.match(menu[1], /<summary[^>]*>[^<]+<\/summary>/);
    for (const id of ['sobre-mi', 'experiencia', 'skills', 'proyectos', 'contacto']) assert.match(menu[1], new RegExp(`href="#${id}"`), id);
  });

  test(`PF-13 [${lang}] carga motion antes que reveal.js, ambos diferidos y con la ruta del idioma`, () => {
    const base = lang === 'es' ? '' : '\\.\\./';
    const m = html.search(new RegExp(`<script src="${base}vendor/motion\\.js" defer></script>`));
    const r = html.search(new RegExp(`<script src="${base}reveal\\.js" defer></script>`));
    assert.ok(m > -1, 'falta vendor/motion.js');
    assert.ok(r > m, 'reveal.js debe ir después de motion.js');
  });

  test(`PF-15 [${lang}] la página tiene la barra de progreso de lectura, oculta a lectores de pantalla`, () => {
    assert.match(html, /<div class="progress" aria-hidden="true"><\/div>/);
  });

  test(`PF-05d [${lang}] no se filtran valores vacíos`, () => {
    assert.doesNotMatch(html, /undefined|null|\[object Object\]/);
  });
}

test('PF-07 honestidad: no aparecen tecnologías sin confirmar', () => {
  const html = renderPage(contenido, 'es');
  const stack = html.slice(html.indexOf('id="stack"'), html.indexOf('id="proyectos"'));
  for (const g of contenido.stack) for (const t of g.items) {
    if (!t.confirmed) assert.doesNotMatch(stack, new RegExp(`>${t.name.replace(/[.+]/g, '\\$&')}<`), t.name);
  }
});

test('PF-20 stack: todas confirmadas; niveles declarados por el titular (2026-11-25)', () => {
  const nivel = Object.fromEntries(contenido.stack.flatMap((g) => g.items.map((t) => [t.name, t.level])));
  for (const g of contenido.stack) for (const t of g.items) assert.ok(t.confirmed, `${t.name} sin confirmar`);
  for (const n of ['.NET', 'SQL', 'Node.js', 'JavaScript', 'C#']) assert.equal(nivel[n], 'intermedio', n);
  for (const n of ['Java', 'HTML', 'CSS', 'TypeScript', 'Python', 'PHP', 'React', 'Bootstrap', 'MySQL', 'PostgreSQL', 'SQLite', 'Git', 'Docker']) assert.equal(nivel[n], 'junior', n);
  for (const n of ['APIs REST', 'JSON', 'XML', 'OAuth 2.0', 'Postman', 'Magento / Adobe Commerce', 'Jira', 'Figma', 'Magento Admin']) assert.equal(nivel[n], 'intermedio', n);
});

test('PF-22 formación sin ORT; Liderazgo emitido por Udemy', () => {
  assert.ok(!contenido.formacion.some((e) => e.institution === 'ORT'), 'ORT sigue en formación');
  assert.equal(contenido.formacion.find((e) => /Liderazgo/.test(e.title.es)).institution, 'Udemy');
});

test('PF-23 los casos laborales indican que son en Movistar', () => {
  for (const p of contenido.proyectos) for (const l of ['es', 'en']) assert.match(p.category[l], /^Movistar SA · /, `${p.id} ${l}`);
});

test('PF-24 tipografía de lectura: Commissioner en lugar de Inter', () => {
  const html = renderPage(contenido, 'es');
  assert.match(html, /family=Commissioner:wght@400;500;600/);
  assert.doesNotMatch(html, /family=Inter/);
});

test('PF-21 proyectos nuevos con captura; la página en inglés la resuelve desde la raíz', () => {
  const ids = contenido.personales.map((p) => p.id);
  for (const id of ['hades', 'margen360', 'afinados']) {
    assert.ok(ids.includes(id), `falta el proyecto ${id}`);
    assert.ok(contenido.personales.find((p) => p.id === id).screenshot, `${id} sin captura`);
  }
  assert.match(renderPage(contenido, 'en'), /<img src="\.\.\/assets\/capturas\/hades\.jpg"/);
});

test('PF-28 Margen360 rotula sus datos de demostración y Ares usa su mascota con sus colores', () => {
  const m = contenido.personales.find((p) => p.id === 'margen360');
  assert.equal(m.screenshot.caption.es, 'Datos de demostración');
  // Pedido del Señor (2026-11-26): la mascota de Ares lleva sus colores propios (bronce, oro y carmesí), no el azul de HADES.
  assert.equal(contenido.personales.find((p) => p.id === 'ares').image, 'assets/ares.svg');
});

test('PF-30 la carrera de Palermo se llama Analista Universitario de Sistemas', () => {
  // Corrección del Señor (2026-11-26): el nombre anterior, «Analista Superior en Sistemas», era incorrecto.
  const p = contenido.formacion.find((f) => f.institution === 'Universidad de Palermo');
  assert.equal(p.title.es, 'Analista Universitario de Sistemas');
  assert.equal(p.title.en, 'University Systems Analyst');
  assert.match(renderPage(contenido, 'es'), /Analista Universitario de Sistemas/);
  assert.doesNotMatch(renderPage(contenido, 'es'), /Analista Superior/);
});

test('PF-29 StorScrap muestra una captura como los demás proyectos propios', () => {
  const s = contenido.personales.find((p) => p.id === 'storscrap');
  assert.equal(s.screenshot.src, 'assets/capturas/storscrap.jpg');
  assert.ok(s.screenshot.alt.es && s.screenshot.alt.en);
  assert.ok(existsSync(new URL('../public/assets/capturas/storscrap.jpg', import.meta.url)));
});

test('PF-08 confidencialidad: el contenido no contiene URLs internas ni credenciales', () => {
  const texto = JSON.stringify(contenido);
  assert.doesNotMatch(texto, /(api[_-]?key|password|token|secret|localhost|192\.168|\.internal)/i);
});

test('PF-09 los proyectos laborales no muestran métricas inventadas', () => {
  for (const p of contenido.proyectos) {
    assert.doesNotMatch(`${p.result.es} ${p.result.en}`, /\d+\s?%/, p.id);
  }
});

test('PF-34 experiencia en Shalion (2023 – 2025) después de Movistar, completa en ES y EN', () => {
  const [movistar, shalion] = contenido.experiencia;
  assert.equal(movistar.company, 'Movistar SA');
  assert.equal(shalion.company, 'Shalion Data Service, S.L.');
  assert.equal(shalion.role.es, 'Software Developer');
  assert.equal(shalion.period.es, '2023 – 2025');
  assert.equal(shalion.period.en, '2023 – 2025');
  for (const l of ['es', 'en']) {
    assert.ok(shalion.responsibilities[l].length >= 6, l);
    assert.equal(shalion.responsibilities[l].length, shalion.responsibilities.es.length, l);
    assert.match(shalion.responsibilities[l].join(' '), /Burp Suite/, l);
    assert.doesNotMatch(shalion.responsibilities[l].join(' '), /\d+\s?%/, `${l}: sin la tasa de extracción (decisión del Señor)`);
    assert.ok(shalion.areas[l].length >= 3, l);
    const html = renderPage(contenido, l);
    assert.match(html, /Shalion Data Service, S\.L\./, l);
    assert.equal((html.match(/class="live"/g) || []).length, 1, `${l}: solo el trabajo actual lleva el punto rojo`);
  }
});
