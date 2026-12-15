// Pruebas de /api/foro contra el Postgres local: Supabase se reemplaza por un doble que llama a las
// mismas funciones SQL como service_role; Turnstile y Resend se simulan.
// Uso: FORO_TEST_DB=... NODE_PATH=<carpeta con pg> node --test tests/foro/api.test.cjs (con la base recién migrada)
'use strict';
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const Module = require('node:module');
const { Client } = require('pg');

const db = new Client({ connectionString: process.env.FORO_TEST_DB });
const usuarios = new Map(); // token -> user

// --- doble de @supabase/supabase-js ---
function fakeCreateClient() {
  return {
    rpc: async (nombre, args) => {
      const claves = Object.keys(args);
      const sql = `select public.${nombre}(${claves.map((k, i) => `${k} => $${i + 1}`).join(', ')}) as r`;
      await db.query('begin');
      try {
        await db.query('set local role service_role');
        const r = await db.query(sql, claves.map((k) => args[k]));
        await db.query('commit');
        return { data: r.rows[0].r, error: null };
      } catch (e) {
        await db.query('rollback');
        return { data: null, error: { message: e.message } };
      }
    },
    auth: {
      getUser: async (token) => (usuarios.has(token) ? { data: { user: usuarios.get(token) }, error: null } : { data: null, error: { message: 'bad' } }),
      admin: {
        getUserById: async (id) => ({ data: { user: { id, email: `${id.slice(0, 4)}@ejemplo.test` } }, error: null }),
        deleteUser: async () => ({ error: null }),
      },
    },
  };
}
const original = Module._load;
Module._load = function (req, ...rest) {
  if (req === '@supabase/supabase-js') return { createClient: fakeCreateClient };
  return original.call(this, req, ...rest);
};

// --- red simulada ---
const enviados = [];
let turnstileOk = true;
global.fetch = async (url, op) => {
  if (String(url).includes('turnstile')) {
    return { json: async () => ({ success: turnstileOk, hostname: 'insersalud.com', action: op.body.get('response').split(':')[1] }) };
  }
  if (String(url).includes('resend')) { enviados.push(JSON.parse(op.body)); return { ok: true }; }
  throw new Error('red no esperada: ' + url);
};

Object.assign(process.env, {
  FORO_SUPABASE_URL: 'http://x', FORO_SUPABASE_ANON_KEY: 'anon', FORO_SUPABASE_SERVICE_ROLE_KEY: 'svc',
  FORO_TURNSTILE_SITE_KEY: 'site', FORO_TURNSTILE_SECRET_KEY: 'secret', FORO_RESEND_API_KEY: 're', FORO_MAIL_DESDE: 'Foro <foro@insersalud.com>',
  FORO_MODERADOR_EMAIL: 'mod@ejemplo.test', FORO_SITIO: 'https://insersalud.com', CRON_SECRET: 'cron-secreto',
});
const handler = require(path.join(__dirname, '../../api/foro.js'));

function llamar({ method = 'POST', origin = 'https://insersalud.com', token, body, query }) {
  return new Promise((ok) => {
    const req = { method, headers: { origin, 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}) }, body, query: query || {}, url: '/api/foro' };
    const res = {
      statusCode: 200, headers: {},
      setHeader(k, v) { this.headers[k.toLowerCase()] = v; },
      end(s) { ok({ status: this.statusCode, json: JSON.parse(s), headers: this.headers }); },
    };
    handler(req, res);
  });
}

let ana, sergio;
before(async () => {
  await db.connect();
  const nuevo = async (email) => (await db.query('insert into auth.users (email) values ($1) returning id', [email])).rows[0].id;
  ana = { id: await nuevo('ana-api@ejemplo.test'), email_confirmed_at: '2026-12-01T00:00:00Z' };
  sergio = { id: await nuevo('sergio-api@ejemplo.test'), email_confirmed_at: '2026-12-01T00:00:00Z' };
  usuarios.set('tok-sinconfirmar-0000000000', { id: await nuevo('sin@ejemplo.test') });
  usuarios.set('tok-ana-0000000000000000', ana);
  usuarios.set('tok-sergio-000000000000000', sergio);
});
after(async () => { Module._load = original; await db.end(); });

test('config y ping', async () => {
  const c = await llamar({ method: 'GET', query: { accion: 'config' } });
  assert.equal(c.status, 200);
  assert.equal(c.json.anonKey, 'anon');
  assert.ok(!JSON.stringify(c.json).includes('svc'), 'nunca expone la clave de servicio');
  assert.equal((await llamar({ method: 'GET', query: { accion: 'ping' } })).status, 403, 'ping sin secreto');
  const p = await llamar({ method: 'GET', query: { accion: 'ping' }, token: 'cron-secreto' });
  assert.equal(p.status, 200);
});

test('rechaza origen ajeno, sin sesión y sin Turnstile', async () => {
  assert.equal((await llamar({ origin: 'https://malo.example', token: 'tok-ana-0000000000000000', body: { accion: 'votar' } })).status, 403);
  assert.equal((await llamar({ body: { accion: 'votar' } })).status, 401);
  assert.equal((await llamar({ token: 'tok-falso-00000000000000000', body: { accion: 'votar' } })).status, 401);
  assert.equal((await llamar({ token: 'tok-sinconfirmar-0000000000', body: { accion: 'votar' } })).status, 401, 'mail sin confirmar');
  const r = await llamar({ token: 'tok-ana-0000000000000000', body: { accion: 'registrar', nombre: 'Ana Api', profesion: 'medico', acepta_reglas: true } });
  assert.equal(r.status, 400);
  assert.equal(r.json.error, 'FORO:TURNSTILE');
  turnstileOk = false;
  const r2 = await llamar({ token: 'tok-ana-0000000000000000', body: { accion: 'registrar', nombre: 'Ana Api', profesion: 'medico', acepta_reglas: true, turnstile: 'xxxxxxxxxx:registrar' } });
  assert.equal(r2.json.error, 'FORO:TURNSTILE');
  turnstileOk = true;
  // token de Turnstile de otra acción
  const r3 = await llamar({ token: 'tok-ana-0000000000000000', body: { accion: 'registrar', nombre: 'Ana Api', profesion: 'medico', acepta_reglas: true, turnstile: 'xxxxxxxxxx:publicar-tema' } });
  assert.equal(r3.json.error, 'FORO:TURNSTILE');
});

test('registro, publicación en revisión y aviso al moderador sin el texto', async () => {
  const reg = await llamar({ token: 'tok-ana-0000000000000000', body: { accion: 'registrar', nombre: 'Ana Api', profesion: 'medico', acepta_reglas: true, turnstile: 'xxxxxxxxxx:registrar' } });
  assert.equal(reg.status, 200, JSON.stringify(reg.json));
  const sinReglas = await llamar({ token: 'tok-sergio-000000000000000', body: { accion: 'registrar', nombre: 'Sergio Api', profesion: 'kinesiologo', acepta_reglas: false, turnstile: 'xxxxxxxxxx:registrar' } });
  assert.equal(sinReglas.json.error, 'FORO:REGLAS');
  await llamar({ token: 'tok-sergio-000000000000000', body: { accion: 'registrar', nombre: 'Sergio Api', profesion: 'kinesiologo', acepta_reglas: true, turnstile: 'xxxxxxxxxx:registrar' } });
  await db.query("update public.foro_perfiles set rol = 'admin' where id = $1", [sergio.id]);

  enviados.length = 0;
  const t = await llamar({ token: 'tok-ana-0000000000000000', body: {
    accion: 'publicar_tema', foro: 'ventilacion-mecanica', tipo: 'pregunta', titulo: 'Caso con DNI adentro',
    cuerpo: 'El paciente con DNI 30.123.456 tiene una plateau de 32.', turnstile: 'xxxxxxxxxx:publicar-tema' } });
  assert.equal(t.status, 200);
  assert.equal(t.json.datos.estado, 'revision');
  assert.equal(enviados.length, 1, 'un mail al moderador');
  assert.equal(enviados[0].to[0], 'mod@ejemplo.test');
  assert.ok(!JSON.stringify(enviados[0]).includes('30.123.456'), 'el mail no lleva el texto');
  // participante no modera
  const m = await llamar({ token: 'tok-ana-0000000000000000', body: { accion: 'mod_cola' } });
  assert.equal(m.status, 403);
  // el admin aprueba y la autora recibe aviso
  enviados.length = 0;
  const ap = await llamar({ token: 'tok-sergio-000000000000000', body: { accion: 'mod_accion', accion_mod: 'aprobar', tipo: 'tema', id: t.json.datos.id } });
  assert.equal(ap.status, 200);
  assert.equal(enviados.length, 1);
  assert.match(enviados[0].subject, /ya está en el foro/);
});

test('valida tipos y largos antes de llegar a la base', async () => {
  const r = await llamar({ token: 'tok-ana-0000000000000000', body: { accion: 'votar', respuesta_id: "1' or 1=1 --", voto: true } });
  assert.equal(r.json.error, 'FORO:DATOS_INVALIDOS');
  const r2 = await llamar({ token: 'tok-ana-0000000000000000', body: { accion: 'publicar_respuesta', tema_id: '00000000-0000-4000-8000-000000000000', cuerpo: { $ne: 1 }, turnstile: 'xxxxxxxxxx:publicar-respuesta' } });
  assert.equal(r2.json.error, 'FORO:DATOS_INVALIDOS');
  const r3 = await llamar({ token: 'tok-ana-0000000000000000', body: { accion: 'publicar_tema', foro: '../x', tipo: 'pregunta', titulo: 'x', cuerpo: 'y', turnstile: 'xxxxxxxxxx:publicar-tema' } });
  assert.equal(r3.json.error, 'FORO:DATOS_INVALIDOS');
  const r4 = await llamar({ token: 'tok-ana-0000000000000000', body: { accion: 'mod_accion', accion_mod: 'drop', tipo: 'tema', id: '00000000-0000-4000-8000-000000000000' } });
  assert.equal(r4.json.error, 'FORO:DATOS_INVALIDOS');
  const r5 = await llamar({ token: 'tok-ana-0000000000000000', body: { accion: 'borrar_cuenta' } });
  assert.equal(r5.json.error, 'FORO:DATOS_INVALIDOS', 'pide confirmación');
  const r6 = await llamar({ token: 'tok-ana-0000000000000000', body: { accion: 'no-existe' } });
  assert.equal(r6.json.error, 'FORO:ACCION');
});

test('los errores internos no filtran detalles', async () => {
  const r = await llamar({ token: 'tok-ana-0000000000000000', body: { accion: 'votar', respuesta_id: '00000000-0000-4000-8000-000000000000', voto: true } });
  assert.equal(r.json.error, 'FORO:NO_DISPONIBLE');
  assert.ok(!/select|public\.|postgres/i.test(JSON.stringify(r.json)));
});

test('claves de prueba de Turnstile: sirven en la vista previa y nunca en producción', async () => {
  const S = require(path.join(__dirname, '../../api/_foro/servidor.js'));
  const antes = process.env.FORO_TURNSTILE_SECRET_KEY;
  process.env.FORO_TURNSTILE_SECRET_KEY = '1x0000000000000000000000000000000AA';
  turnstileOk = true;
  process.env.VERCEL_ENV = 'preview';
  await S.verificarTurnstile('xxxxxxxxxx:cualquiera', 'registrar', { headers: {} });
  process.env.VERCEL_ENV = 'production';
  await assert.rejects(S.verificarTurnstile('xxxxxxxxxx:registrar', 'registrar', { headers: {} }), /FORO:TURNSTILE/);
  delete process.env.VERCEL_ENV;
  process.env.FORO_TURNSTILE_SECRET_KEY = antes;
});

test('datos públicos de la vista previa: solo en preview y nunca en producción', async () => {
  const S = require(path.join(__dirname, '../../api/_foro/servidor.js'));
  const guardado = { ...process.env };
  delete process.env.FORO_SUPABASE_URL; delete process.env.FORO_SITIO; delete process.env.FORO_SUPABASE_SERVICE_ROLE_KEY;
  process.env.VERCEL_ENV = 'production';
  assert.equal(S.env('FORO_SUPABASE_URL'), '');
  assert.equal(S.sitio(), 'https://insersalud.com');
  process.env.VERCEL_ENV = 'preview';
  process.env.VERCEL_BRANCH_URL = 'inser-git-preview-foro-academia-x.vercel.app';
  assert.match(S.env('FORO_SUPABASE_URL'), /^https:\/\/[a-z]+\.supabase\.co$/);
  assert.equal(S.env('FORO_SUPABASE_SERVICE_ROLE_KEY'), '', 'la clave secreta nunca tiene valor por defecto');
  assert.equal(S.sitio(), 'https://inser-git-preview-foro-academia-x.vercel.app');
  assert.ok(S.origenesPermitidos().has('https://inser-git-preview-foro-academia-x.vercel.app'));
  process.env = guardado;
});
