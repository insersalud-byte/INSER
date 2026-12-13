// Prueba de humo del foro en un DOM simulado (jsdom) y de la página del tema armada en el servidor.
// Se cargan textos con intentos de inyección para comprobar que nunca se ejecutan ni se vuelven HTML.
// Uso: NODE_PATH=<carpeta con jsdom> node --test tests/foro/ui.test.cjs
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const { JSDOM } = require('jsdom');

const XSS = '<img src=x onerror="window.__pwned=1"><script>window.__pwned=1</script>"\'</textarea>';
const FORO = { id: '11111111-1111-4111-8111-111111111111', slug: 'ventilacion-mecanica', tipo: 'ebook', ebook_slug: 'ventilacion-mecanica', titulo: 'Ventilación mecánica', descripcion: null, pregunta_disparadora: '¿Qué te costó más del capítulo de destete?', estado: 'activo' };
const TEMA = {
  id: '22222222-2222-4222-8222-222222222222', foro_id: FORO.id, capitulo: 'Destete', tipo: 'pregunta', titulo: 'Pregunta ' + XSS,
  cuerpo: 'Texto con enlace https://example.org/x?y=1 y javascript:alert(1) ' + XSS, autor_id: null, autor_nombre: 'Ana ' + XSS,
  autor_profesion: 'medico', autor_rol: 'participante', estado: 'publicado', respuesta_marcada_id: '33333333-3333-4333-8333-333333333333',
  marcada_por: 'autor', fijado: false, cerrado: false, retirado: false, respuestas_count: 1, publicado_at: '2026-12-10T10:00:00Z', created_at: '2026-12-10T10:00:00Z', actividad_at: '2026-12-10T10:00:00Z',
};
const RESP = { id: '33333333-3333-4333-8333-333333333333', tema_id: TEMA.id, autor_id: null, autor_nombre: 'Beto', autor_profesion: 'kinesiologo', autor_rol: 'moderador', cuerpo: 'Respuesta ' + XSS, estado: 'publicado', votos: 3, created_at: '2026-12-10T11:00:00Z', publicado_at: '2026-12-10T11:00:00Z' };

function fetchFalso(url) {
  const u = String(url);
  const json = (d) => Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(d) });
  if (u.startsWith('/api/foro?accion=config')) return json({ supabaseUrl: 'https://sb.example', anonKey: 'anon', turnstileSiteKey: null, reglasVersion: '2026-12' });
  if (u.includes('/rest/v1/foro_foros')) return json([FORO]);
  if (u.includes('/rest/v1/foro_temas')) return json([TEMA]);
  if (u.includes('/rest/v1/foro_respuestas')) return json([RESP]);
  return Promise.reject(new Error('fetch no esperado ' + u));
}

const espera = (ms) => new Promise((r) => setTimeout(r, ms));

test('el foro se monta antes de la tarjeta y no ejecuta ni interpreta HTML de los participantes', async () => {
  const html = `<!doctype html><html><head></head><body><header><nav><a href="#guia">Guía</a><a href="#destete">Destete</a><a href="#inser">Contacto</a></nav></header>
    <main><section id="destete">x</section><section id="inser">tarjeta</section></main></body></html>`;
  const dom = new JSDOM(html, { url: 'https://insersalud.com/academia/ebook/ventilacion-mecanica', runScripts: 'outside-only', pretendToBeVisual: true });
  const w = dom.window;
  w.fetch = fetchFalso;
  w.HTMLElement.prototype.scrollIntoView = function () {};
  const codigo = fs.readFileSync(path.join(__dirname, '../../public/academia/foro/inser-foro.js'), 'utf8');
  const s = w.document.createElement('script');
  s.setAttribute('data-foro', 'ventilacion-mecanica');
  s.setAttribute('data-antes', '#inser');
  s.src = '/academia/foro/inser-foro.js';
  w.document.head.appendChild(s);
  Object.defineProperty(w.document, 'currentScript', { value: s, configurable: true });
  w.eval(codigo);
  await espera(600);
  const foro = w.document.getElementById('foro');
  assert.ok(foro, 'se montó');
  assert.equal(foro.nextElementSibling.id, 'inser', 'va antes de la tarjeta');
  assert.match(foro.textContent, /Preguntas y casos: Ventilación mecánica/);
  assert.match(foro.textContent, /destete/);
  const opciones = [...foro.querySelectorAll('select option')].map((o) => o.textContent);
  assert.ok(opciones.includes('Destete') && !opciones.includes('Contacto'), 'capítulos sacados del menú del ebook');
  // abre el tema
  foro.querySelector('.foro-item-boton').click();
  await espera(300);
  assert.match(foro.textContent, /Respuesta útil para quien preguntó/);
  assert.equal(foro.querySelectorAll('img, script').length, 0, 'ningún <img> ni <script> de los textos');
  assert.equal(w.__pwned, undefined);
  const enlaces = [...foro.querySelectorAll('.foro-texto a')];
  assert.equal(enlaces.length, 1, 'solo el enlace http(s) se vuelve enlace');
  assert.equal(enlaces[0].getAttribute('rel'), 'nofollow ugc noopener noreferrer');
  // pedir participar sin sesión abre el panel de entrada
  [...foro.querySelectorAll('button')].find((b) => b.textContent === 'Responder').click();
  await espera(100);
  assert.match(foro.textContent, /Entrar para participar/);
  dom.window.close();
});

test('la página del tema escapa todo y arma datos estructurados seguros', async () => {
  const datos = { foro_temas: TEMA, foro_foros: FORO, foro_respuestas: [RESP] };
  const consulta = (tabla) => {
    const q = { select: () => q, eq: () => q, order: () => q, limit: () => Promise.resolve({ data: datos[tabla] }), maybeSingle: () => Promise.resolve({ data: datos[tabla], error: null }) };
    return q;
  };
  const original = Module._load;
  Module._load = function (req, ...rest) {
    if (req === '@supabase/supabase-js') return { createClient: () => ({ from: consulta }) };
    return original.call(this, req, ...rest);
  };
  process.env.FORO_SUPABASE_URL = 'http://x'; process.env.FORO_SUPABASE_ANON_KEY = 'anon';
  const handler = require(path.join(__dirname, '../../api/foro-pagina.js'));
  const salida = await new Promise((ok) => {
    const res = { statusCode: 200, headers: {}, setHeader(k, v) { this.headers[k] = v; }, end(s) { ok({ status: this.statusCode, html: s }); } };
    handler({ query: { id: TEMA.id }, url: '/x' }, res);
  });
  Module._load = original;
  assert.equal(salida.status, 200);
  const dom = new JSDOM(salida.html, { runScripts: 'outside-only' });
  const d = dom.window.document;
  assert.equal(d.querySelectorAll('img').length, 0);
  assert.equal(d.querySelectorAll('script:not([type="application/ld+json"]):not([src])').length, 0, 'ningún script inyectado');
  const ld = JSON.parse(d.querySelector('script[type="application/ld+json"]').textContent);
  assert.equal(ld['@type'], 'QAPage');
  assert.ok(ld.mainEntity.acceptedAnswer, 'respuesta aceptada');
  assert.ok(!/<\/script/i.test(d.querySelector('script[type="application/ld+json"]').textContent));
  const id = await new Promise((ok) => {
    const res = { statusCode: 200, headers: {}, setHeader(k, v) { this.headers[k] = v; }, end() { ok(this.statusCode); } };
    handler({ query: { id: 'no-es-uuid' }, url: '/x' }, res);
  });
  assert.equal(id, 404);
});
