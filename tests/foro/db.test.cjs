// Pruebas de seguridad y reglas del foro contra un Postgres local con supabase-stub.sql + migraciones.
// Uso: FORO_TEST_DB=postgres://postgres@/foro?host=/tmp&port=54329 node --test tests/foro/db.test.cjs
// (necesita el paquete "pg" disponible en NODE_PATH; no es dependencia del sitio)
'use strict';
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { Client } = require('pg');

const db = new Client({ connectionString: process.env.FORO_TEST_DB });
const U = {}; // usuarios de prueba

async function q(sql, params) { return db.query(sql, params); }

// Ejecuta como un rol de Supabase (anon / authenticated / service_role) y revierte al final.
async function como(rol, sub, sql, params) {
  await q('begin');
  try {
    await q(`set local role ${rol}`);
    await q("select set_config('request.jwt.claim.sub', $1, true)", [sub || '']);
    const r = await q(sql, params);
    await q('commit');
    return r;
  } catch (e) {
    await q('rollback');
    throw e;
  }
}
const svc = (sql, params) => como('service_role', '', sql, params);
const rpc = async (fn, args) => (await svc(`select public.${fn}(${args.map((_, i) => '$' + (i + 1)).join(',')}) as r`, args)).rows[0].r;

async function falla(promesa, codigo) {
  await assert.rejects(promesa, (e) => {
    assert.match(String(e.message), new RegExp(codigo), `esperaba ${codigo}, vino: ${e.message}`);
    return true;
  });
}

async function nuevoUsuario(nombre, profesion = 'kinesiologo') {
  const id = (await q('insert into auth.users (email) values ($1) returning id', [`${nombre.replace(/\s/g, '')}@ejemplo.test`])).rows[0].id;
  await rpc('foro_registrar', [id, nombre, profesion, '2026-12', true]);
  return id;
}

before(async () => {
  await db.connect();
  U.sergio = await nuevoUsuario('Sergio Giorda');
  await q("update public.foro_perfiles set rol = 'admin' where id = $1", [U.sergio]);
  U.ana = await nuevoUsuario('Ana López', 'medico');
  U.beto = await nuevoUsuario('Beto Díaz', 'enfermero');
  U.caro = await nuevoUsuario('Caro Ruiz', 'estudiante');
  U.dani = await nuevoUsuario('Dani Sosa');
});
after(async () => { await db.end(); });

const TEXTO = 'Tengo una duda sobre la presión plateau en pacientes con SDRA moderado.';

test('anon y authenticated no pueden escribir en ninguna tabla del foro', async () => {
  const tablas = ['foro_perfiles', 'foro_foros', 'foro_temas', 'foro_respuestas', 'foro_votos', 'foro_reportes', 'foro_moderacion', 'foro_mails'];
  for (const rol of ['anon', 'authenticated']) {
    for (const t of tablas) {
      await falla(como(rol, U.ana, `delete from public.${t}`), 'permission denied');
      await falla(como(rol, U.ana, `update public.${t} set created_at = now()`), 'permission denied');
    }
    await falla(como(rol, U.ana, `insert into public.foro_temas (foro_id, autor_nombre, autor_profesion, autor_rol, tipo, titulo, cuerpo, estado)
      select id, 'x', 'x', 'participante', 'charla', 'Titulo largo ok', '${TEXTO}', 'publicado' from public.foro_foros limit 1`), 'permission denied');
    await falla(como(rol, U.ana, `insert into public.foro_perfiles (id, nombre_publico, profesion, rol, reglas_version, reglas_aceptadas_at)
      values ('${U.ana}', 'Hack', 'medico', 'admin', '1', now())`), 'permission denied');
  }
});

test('anon y authenticated no pueden ejecutar ninguna función del foro', async () => {
  const fns = (await q(`select p.oid::regprocedure::text as sig from pg_proc p join pg_namespace n on n.oid = p.pronamespace
                         where n.nspname = 'public' and (p.proname like 'foro\\_%' or p.proname like '\\_foro\\_%')`)).rows;
  assert.ok(fns.length >= 20, 'deberían existir las funciones');
  for (const { sig } of fns) {
    for (const rol of ['anon', 'authenticated']) {
      const r = await q(`select has_function_privilege($1, $2, 'execute') as ok`, [rol, sig]);
      assert.equal(r.rows[0].ok, false, `${rol} puede ejecutar ${sig}`);
    }
  }
  await falla(como('authenticated', U.ana, `select public.foro_moderar($1, 'aprobar', 'tema', gen_random_uuid(), null)`, [U.ana]), 'permission denied');
});

test('nadie más que service_role lee perfiles ajenos, reportes, bitácora o mails', async () => {
  await falla(como('anon', '', 'select * from public.foro_perfiles'), 'permission denied');
  for (const t of ['foro_reportes', 'foro_moderacion', 'foro_mails']) {
    await falla(como('authenticated', U.ana, `select * from public.${t}`), 'permission denied');
    await falla(como('anon', '', `select * from public.${t}`), 'permission denied');
  }
  const r = await como('authenticated', U.ana, 'select id, rol from public.foro_perfiles');
  assert.equal(r.rows.length, 1);
  assert.equal(r.rows[0].id, U.ana);
});

test('las 2 primeras publicaciones de un participante nuevo van a revisión', async () => {
  const a = await rpc('foro_publicar_tema', [U.ana, 'ventilacion-mecanica', 'Destete', 'pregunta', '¿Cuándo medir la plateau?', TEXTO]);
  assert.equal(a.estado, 'revision');
  assert.deepEqual(a.motivos, ['primeras_publicaciones']);
  // anon y otro usuario no lo ven; la autora sí
  assert.equal((await como('anon', '', 'select 1 from public.foro_temas where id = $1', [a.id])).rows.length, 0);
  assert.equal((await como('authenticated', U.beto, 'select 1 from public.foro_temas where id = $1', [a.id])).rows.length, 0);
  assert.equal((await como('authenticated', U.ana, 'select 1 from public.foro_temas where id = $1', [a.id])).rows.length, 1);
  // la modera Sergio
  await rpc('foro_moderar', [U.sergio, 'aprobar', 'tema', a.id, null]);
  assert.equal((await como('anon', '', 'select motivo_revision from public.foro_temas where id = $1', [a.id])).rows[0].motivo_revision, null);
  const b = await rpc('foro_publicar_tema', [U.ana, 'general', null, 'charla', 'Segundo tema de Ana', TEXTO]);
  assert.equal(b.estado, 'revision');
  await rpc('foro_moderar', [U.sergio, 'aprobar', 'tema', b.id, null]);
  const c = await rpc('foro_publicar_tema', [U.ana, 'general', null, 'charla', 'Tercer tema de Ana', TEXTO]);
  assert.equal(c.estado, 'publicado', 'con 2 aprobadas publica directo');
  U.temaAna = a.id;
});

test('un participante no modera, ni aprueba lo suyo', async () => {
  await falla(rpc('foro_moderar', [U.ana, 'aprobar', 'tema', U.temaAna, null]), 'FORO:NO_MODERADOR');
  await falla(rpc('foro_sancionar', [U.ana, U.beto, 'suspendido', 3, 'x']), 'FORO:NO_MODERADOR');
  await falla(rpc('foro_cola_moderacion', [U.ana]), 'FORO:NO_MODERADOR');
  await falla(rpc('foro_nombrar_rol', [U.ana, U.ana, 'moderador']), 'FORO:NO_ADMIN');
});

test('el filtro de datos de pacientes manda a revisión aunque el autor sea confiable o admin', async () => {
  const r = await rpc('foro_publicar_tema', [U.ana, 'general', null, 'charla', 'Caso de la cama 12',
    'Paciente de nombre Juan, DNI 30.123.456, internado en cama 12, tel 351 555-1234.']);
  assert.equal(r.estado, 'revision');
  for (const m of ['dni', 'telefono', 'cama', 'nombre']) assert.ok(r.motivos.includes(m), `falta motivo ${m}: ${r.motivos}`);
  const s = await rpc('foro_publicar_tema', [U.sergio, 'general', null, 'charla', 'Aviso con un mail adentro', 'Escriban a alguien@ejemplo.com para más datos del caso.']);
  assert.equal(s.estado, 'revision');
});

test('participante nuevo no puede poner enlaces', async () => {
  await falla(rpc('foro_publicar_tema', [U.beto, 'general', null, 'charla', 'Miren este sitio', 'Les dejo https://spam.example.com/oferta con todo.']), 'FORO:ENLACE_NUEVO');
  await falla(rpc('foro_publicar_respuesta', [U.beto, U.temaAna, 'Vean www.ofertas.com ahora']), 'FORO:ENLACE_NUEVO');
});

test('no se publica en foros próximos, propuestos ni cerrados', async () => {
  await falla(rpc('foro_publicar_tema', [U.ana, 'alto-flujo', null, 'charla', 'Tema en foro próximo', TEXTO]), 'FORO:FORO_CERRADO');
  await falla(rpc('foro_publicar_tema', [U.ana, 'no-existe', null, 'charla', 'Tema en foro inexistente', TEXTO]), 'FORO:FORO_CERRADO');
  assert.equal((await como('anon', '', "select 1 from public.foro_foros where slug = 'alto-flujo'")).rows.length, 0);
});

test('respuestas, votos y respuesta marcada', async () => {
  // Beto responde (primera vez: revisión), Sergio aprueba
  const r1 = await rpc('foro_publicar_respuesta', [U.beto, U.temaAna, 'Medila con pausa inspiratoria de 0,5 s y paciente sin esfuerzo.']);
  assert.equal(r1.estado, 'revision');
  const ap = await rpc('foro_moderar', [U.sergio, 'aprobar', 'respuesta', r1.id, null]);
  assert.equal(ap.notificar_a, U.ana, 'avisa a la autora del tema');
  // votos: propio no; ajeno sí, una vez
  await falla(rpc('foro_votar', [U.beto, r1.id, true]), 'FORO:VOTO_PROPIO');
  assert.equal((await rpc('foro_votar', [U.caro, r1.id, true])).votos, 1);
  assert.equal((await rpc('foro_votar', [U.caro, r1.id, true])).votos, 1);
  assert.equal((await rpc('foro_votar', [U.dani, r1.id, true])).votos, 2);
  assert.equal((await rpc('foro_votar', [U.dani, r1.id, false])).votos, 1);
  // marcar: un tercero no; la autora sí; el moderador pisa y la autora no lo puede pisar
  await falla(rpc('foro_marcar_respuesta', [U.caro, U.temaAna, r1.id]), 'FORO:NO_PERMITIDO');
  assert.equal((await rpc('foro_marcar_respuesta', [U.ana, U.temaAna, r1.id])).marcada_por, 'autor');
  assert.equal((await rpc('foro_marcar_respuesta', [U.sergio, U.temaAna, r1.id])).marcada_por, 'moderador');
  await falla(rpc('foro_marcar_respuesta', [U.ana, U.temaAna, null]), 'FORO:MARCA_MODERADOR');
  // una respuesta de otro tema no se puede marcar
  const otro = await rpc('foro_publicar_tema', [U.ana, 'general', null, 'pregunta', 'Otra pregunta de Ana', TEXTO]);
  await falla(rpc('foro_marcar_respuesta', [U.ana, otro.id, r1.id]), 'FORO:NO_DISPONIBLE');
  U.respBeto = r1.id;
  // voto ajeno visible solo para quien votó
  assert.equal((await como('authenticated', U.beto, 'select * from public.foro_votos')).rows.length, 0);
  assert.equal((await como('authenticated', U.caro, 'select * from public.foro_votos')).rows.length, 1);
});

test('3 reportes ocultan; no se reporta lo propio ni dos veces', async () => {
  await q('update public.foro_perfiles set aprobadas = greatest(aprobadas, 2) where id = any($1)', [[U.caro, U.dani]]);
  await falla(rpc('foro_reportar', [U.beto, 'respuesta', U.respBeto, 'spam', null]), 'FORO:REPORTE_PROPIO');
  assert.equal((await rpc('foro_reportar', [U.ana, 'respuesta', U.respBeto, 'agresion', 'x'])).ocultado, false);
  await falla(rpc('foro_reportar', [U.ana, 'respuesta', U.respBeto, 'spam', null]), 'FORO:YA_REPORTADO');
  assert.equal((await rpc('foro_reportar', [U.caro, 'respuesta', U.respBeto, 'agresion', null])).ocultado, false);
  assert.equal((await rpc('foro_reportar', [U.dani, 'respuesta', U.respBeto, 'agresion', null])).ocultado, true);
  assert.equal((await como('anon', '', 'select 1 from public.foro_respuestas where id = $1', [U.respBeto])).rows.length, 0);
  const t = (await q('select respuestas_count, respuesta_marcada_id from public.foro_temas where id = $1', [U.temaAna])).rows[0];
  assert.equal(t.respuestas_count, 0);
  assert.equal(t.respuesta_marcada_id, null);
  // el autor ve lo suyo oculto
  assert.equal((await como('authenticated', U.beto, 'select estado from public.foro_respuestas where id = $1', [U.respBeto])).rows[0].estado, 'oculto');
  // el moderador lo revisa y lo vuelve a publicar
  await rpc('foro_moderar', [U.sergio, 'aprobar', 'respuesta', U.respBeto, null]);
  assert.equal((await como('anon', '', 'select 1 from public.foro_respuestas where id = $1', [U.respBeto])).rows.length, 1);
});

test('respuestas de un tema oculto no se ven', async () => {
  await rpc('foro_moderar', [U.sergio, 'ocultar', 'tema', U.temaAna, 'prueba']);
  assert.equal((await como('anon', '', 'select 1 from public.foro_respuestas where tema_id = $1', [U.temaAna])).rows.length, 0);
  await rpc('foro_moderar', [U.sergio, 'aprobar', 'tema', U.temaAna, null]);
  assert.equal((await como('anon', '', 'select 1 from public.foro_respuestas where tema_id = $1', [U.temaAna])).rows.length, 1);
});

test('editar con un dato sensible vuelve a revisión', async () => {
  const r = await rpc('foro_editar', [U.ana, 'tema', U.temaAna, '¿Cuándo medir la plateau?', TEXTO + ' La paciente se llama Marta.']);
  assert.equal(r.estado, 'revision');
  assert.equal((await como('anon', '', 'select 1 from public.foro_temas where id = $1', [U.temaAna])).rows.length, 0);
  await falla(rpc('foro_editar', [U.beto, 'tema', U.temaAna, 'Hackeo del título', TEXTO]), 'FORO:NO_PERMITIDO');
  await rpc('foro_moderar_editar', [U.sergio, 'tema', U.temaAna, '¿Cuándo medir la plateau?', TEXTO]);
  await rpc('foro_moderar', [U.sergio, 'aprobar', 'tema', U.temaAna, null]);
});

test('sanciones: suspensión frena y vence sola; un moderador no sanciona al admin', async () => {
  await rpc('foro_sancionar', [U.sergio, U.dani, 'suspendido', 2, 'agresiones']);
  await falla(rpc('foro_publicar_respuesta', [U.dani, U.temaAna, 'Respuesta suspendida.']), 'FORO:SUSPENDIDO');
  await falla(rpc('foro_registrar', [U.dani, 'Dani Sosa', 'kinesiologo', '2026-12', true]), 'FORO:SUSPENDIDO');
  await q("update public.foro_perfiles set sancion_hasta = now() - interval '1 minute' where id = $1", [U.dani]);
  const r = await rpc('foro_publicar_respuesta', [U.dani, U.temaAna, 'Ya cumplí la suspensión.']);
  assert.ok(['revision', 'publicado'].includes(r.estado));
  await rpc('foro_nombrar_rol', [U.sergio, U.caro, 'moderador']);
  await falla(rpc('foro_sancionar', [U.caro, U.sergio, 'suspendido', 3, 'x']), 'FORO:NO_PERMITIDO');
  await rpc('foro_nombrar_rol', [U.sergio, U.caro, 'participante']);
  // revisión previa: todo va a revisión
  const h = await nuevoUsuario('Hugo Sancionado');
  await q('update public.foro_perfiles set aprobadas = 5 where id = $1', [h]);
  await rpc('foro_sancionar', [U.sergio, h, 'revision_previa', 30, 'datos de paciente']);
  const t = await rpc('foro_publicar_tema', [h, 'general', null, 'charla', 'Tema con revisión previa', TEXTO]);
  assert.equal(t.estado, 'revision');
  assert.deepEqual(t.motivos, ['revision_previa']);
  await rpc('foro_sancionar', [U.sergio, h, 'ninguna', null, null]);
  assert.equal((await rpc('foro_publicar_tema', [h, 'general', null, 'charla', 'Tema sin sanción ya', TEXTO])).estado, 'publicado');
});

test('límite de temas por hora', async () => {
  const id = await nuevoUsuario('Eva Prueba');
  await q('update public.foro_perfiles set aprobadas = 5 where id = $1', [id]);
  for (let i = 0; i < 5; i++) await rpc('foro_publicar_tema', [id, 'general', null, 'charla', `Tema numero ${'x'.repeat(i + 1)}`, TEXTO]);
  await falla(rpc('foro_publicar_tema', [id, 'general', null, 'charla', 'Uno de más en la hora', TEXTO]), 'FORO:LIMITE');
});

test('nombres reservados o con números no se aceptan', async () => {
  const id = (await q("insert into auth.users (email) values ('x@ejemplo.test') returning id")).rows[0].id;
  await falla(rpc('foro_registrar', [id, 'Moderador Inser', 'medico', '2026-12', true]), 'FORO:NOMBRE_RESERVADO');
  await falla(rpc('foro_registrar', [id, 'Juan 3515551234', 'medico', '2026-12', true]), 'FORO:NOMBRE_INVALIDO');
  await falla(rpc('foro_registrar', [id, 'Juan', 'brujo', '2026-12', true]), 'FORO:PROFESION_INVALIDA');
  await falla(rpc('foro_registrar', ['00000000-0000-0000-0000-000000000000', 'Fantasma Uno', 'medico', '2026-12', true]), 'FORO:SIN_SESION');
});

test('foros propuestos: requisito, visibilidad y aprobación', async () => {
  await falla(rpc('foro_proponer_foro', [U.beto, 'Fonoaudiología en UTI', null]), 'FORO:PROPONER_REQUISITO');
  const f = await rpc('foro_proponer_foro', [U.ana, 'Fonoaudiología en UTI', 'Deglución y comunicación en el paciente crítico.']);
  assert.equal(f.estado, 'propuesto');
  assert.equal((await como('anon', '', 'select 1 from public.foro_foros where id = $1', [f.id])).rows.length, 0);
  assert.equal((await como('authenticated', U.beto, 'select 1 from public.foro_foros where id = $1', [f.id])).rows.length, 0);
  assert.equal((await como('authenticated', U.ana, 'select 1 from public.foro_foros where id = $1', [f.id])).rows.length, 1);
  await falla(rpc('foro_publicar_tema', [U.ana, f.slug, null, 'charla', 'Tema en foro propuesto', TEXTO]), 'FORO:FORO_CERRADO');
  await rpc('foro_moderar', [U.sergio, 'aprobar', 'foro', f.id, null]);
  assert.equal((await como('anon', '', 'select 1 from public.foro_foros where id = $1', [f.id])).rows.length, 1);
  await falla(rpc('foro_proponer_foro', [U.ana, 'Llamen al 351 555 1234', null]), 'FORO:PROPUESTA_DATOS');
});

test('cola de moderación sin mails ni datos privados de más', async () => {
  const c = await rpc('foro_cola_moderacion', [U.sergio]);
  const txt = JSON.stringify(c);
  assert.ok(!/@ejemplo\.test/.test(txt), 'la cola no debe traer mails');
  assert.ok(Array.isArray(c.temas) && Array.isArray(c.respuestas));
});

test('borrar la cuenta: se va todo lo suyo y respeta datos de otras apps', async () => {
  const id = await nuevoUsuario('Fede Borrable');
  await q('update public.foro_perfiles set aprobadas = 5 where id = $1', [id]);
  const t = await rpc('foro_publicar_tema', [id, 'general', null, 'pregunta', 'Tema que va a quedar retirado', TEXTO]);
  const r = await rpc('foro_publicar_respuesta', [U.beto, t.id, 'Respuesta de otro que debería quedar.']);
  if (r.estado !== 'publicado') await rpc('foro_moderar', [U.sergio, 'aprobar', 'respuesta', r.id, null]);
  await rpc('foro_publicar_respuesta', [id, U.temaAna, 'Respuesta de Fede en tema ajeno.']);
  const exp = await rpc('foro_exportar_mis_datos', [id]);
  assert.equal(exp.temas.length, 1);
  const b = await rpc('foro_borrar_cuenta', [id]);
  assert.equal(b.puede_borrar_auth, true);
  const quedan = (await q(`select (select count(*) from public.foro_perfiles where id = $1) p,
                                  (select count(*) from public.foro_respuestas where autor_id = $1) r,
                                  (select count(*) from public.foro_temas where autor_id = $1) t`, [id])).rows[0];
  assert.deepEqual([+quedan.p, +quedan.r, +quedan.t], [0, 0, 0]);
  const tema = (await q('select retirado, titulo, cuerpo, autor_nombre from public.foro_temas where id = $1', [t.id])).rows[0];
  assert.equal(tema.retirado, true);
  assert.equal(tema.cuerpo, '');
  assert.ok(!/Fede/.test(JSON.stringify(tema)));
  // con datos en la app de pacientes no se borra el usuario de Auth
  const id2 = await nuevoUsuario('Gabi Paciente');
  await q("insert into public.profiles (id, full_name, phone) values ($1, 'x', 'x')", [id2]);
  assert.equal((await rpc('foro_borrar_cuenta', [id2])).puede_borrar_auth, false);
  await falla(rpc('foro_borrar_cuenta', [U.sergio]), 'FORO:NO_PERMITIDO');
});

test('tope diario y anti-repetición de mails', async () => {
  assert.equal(await rpc('foro_anotar_mail', ['respuesta_nueva', U.ana, U.temaAna, 80]), true);
  assert.equal(await rpc('foro_anotar_mail', ['respuesta_nueva', U.ana, U.temaAna, 80]), false);
  await q('update public.foro_perfiles set avisos_mail = false where id = $1', [U.beto]);
  assert.equal(await rpc('foro_anotar_mail', ['aprobada', U.beto, U.temaAna, 80]), false);
  assert.equal(await rpc('foro_anotar_mail', ['moderador', null, U.temaAna, 1]), false, 'tope alcanzado');
});

test('el filtro de la base coincide con el corpus de prueba', async () => {
  const corpus = require('./corpus.json');
  for (const t of corpus.limpios) {
    const r = (await q('select public.foro_detectar_datos($1) as m', [t])).rows[0].m;
    assert.deepEqual(r, [], t);
  }
  for (const [t, motivo] of corpus.sensibles) {
    const r = (await q('select public.foro_detectar_datos($1) as m', [t])).rows[0].m;
    assert.ok(r.includes(motivo), `${motivo}: ${t} -> ${r}`);
  }
});

test('auditoría: cuentas nuevas no ocultan con reportes y lo del moderador no se oculta solo', async () => {
  const t = await rpc('foro_publicar_tema', [U.sergio, 'general', null, 'charla', 'Tema del moderador para reportar', TEXTO]);
  const truchas = [];
  for (let i = 0; i < 3; i++) truchas.push(await nuevoUsuario('Trucha Numero ' + 'abc'[i]));
  for (const u of truchas) assert.equal((await rpc('foro_reportar', [u, 'tema', t.id, 'spam', null])).ocultado, false);
  await q('update public.foro_perfiles set aprobadas = 5 where id = any($1)', [truchas]);
  const t2 = await rpc('foro_publicar_tema', [U.sergio, 'general', null, 'charla', 'Otro tema del moderador', TEXTO]);
  for (const u of truchas) assert.equal((await rpc('foro_reportar', [u, 'tema', t2.id, 'spam', null])).ocultado, false, 'lo del moderador no se oculta solo');
  const v = await nuevoUsuario('Vale Confiable');
  await q('update public.foro_perfiles set aprobadas = 5 where id = $1', [v]);
  const t3 = await rpc('foro_publicar_tema', [v, 'general', null, 'charla', 'Tema de participante confiable', TEXTO]);
  let ultimo;
  for (const u of truchas) ultimo = await rpc('foro_reportar', [u, 'tema', t3.id, 'spam', null]);
  assert.equal(ultimo.ocultado, true, 'tres confiables sí ocultan');
});

test('auditoría: editar lo aprobado siendo nuevo vuelve a revisión', async () => {
  const n = await nuevoUsuario('Nico Nuevo');
  const t = await rpc('foro_publicar_tema', [n, 'general', null, 'charla', 'Primer tema de Nico', TEXTO]);
  await rpc('foro_moderar', [U.sergio, 'aprobar', 'tema', t.id, null]);
  const e = await rpc('foro_editar', [n, 'tema', t.id, 'COMPREN SUPLEMENTO MILAGRO', TEXTO]);
  assert.equal(e.estado, 'revision');
  assert.equal(e.paso_a_revision, true);
  assert.equal((await como('anon', '', 'select 1 from public.foro_temas where id = $1', [t.id])).rows.length, 0);
});

test('auditoría: un moderador no abre foros ni modera suspendido; suspendido no borra la cuenta', async () => {
  const m = await nuevoUsuario('Mora Ayudante');
  await rpc('foro_nombrar_rol', [U.sergio, m, 'moderador']);
  const f = await rpc('foro_proponer_foro', [U.ana, 'Pediatría respiratoria', null]);
  await falla(rpc('foro_moderar', [m, 'aprobar', 'foro', f.id, null]), 'FORO:NO_ADMIN');
  await rpc('foro_sancionar', [U.sergio, m, 'suspendido', 3, 'prueba']);
  await falla(rpc('foro_cola_moderacion', [m]), 'FORO:SUSPENDIDO');
  await falla(rpc('foro_borrar_cuenta', [m]), 'FORO:BORRAR_SUSPENDIDO');
});

test('auditoría: secuencias cerradas, nombres solo con letras latinas, marca limpia al borrar', async () => {
  for (const seq of ['foro_mails_id_seq', 'foro_moderacion_id_seq', 'foro_ediciones_id_seq']) {
    for (const rol of ['anon', 'authenticated']) {
      const r = await q("select has_sequence_privilege($1, $2, 'usage,select,update') as ok", [rol, 'public.' + seq]);
      assert.equal(r.rows[0].ok, false, rol + ' ' + seq);
    }
  }
  const id = (await q("insert into auth.users (email) values ('cyr@ejemplo.test') returning id")).rows[0].id;
  await falla(rpc('foro_registrar', [id, 'Mоderador Falso', 'medico', '2026-12', true]), 'FORO:NOMBRE_INVALIDO');
  await falla(rpc('foro_registrar', [id, 'Visiten spam.com', 'medico', '2026-12', true]), 'FORO:NOMBRE_INVALIDO');
  // borrar la respuesta destacada limpia la marca
  const w = await nuevoUsuario('Wally Respuesta');
  await q('update public.foro_perfiles set aprobadas = 5 where id = $1', [w]);
  const t = await rpc('foro_publicar_tema', [U.sergio, 'general', null, 'pregunta', 'Pregunta para marcar y borrar', TEXTO]);
  const r = await rpc('foro_publicar_respuesta', [w, t.id, 'Respuesta que se marca y después se borra.']);
  await rpc('foro_marcar_respuesta', [U.sergio, t.id, r.id]);
  await rpc('foro_borrar_propio', [w, 'respuesta', r.id]);
  const tt = (await q('select respuesta_marcada_id, marcada_por from public.foro_temas where id = $1', [t.id])).rows[0];
  assert.deepEqual([tt.respuesta_marcada_id, tt.marcada_por], [null, null]);
});

test('re-auditoría: nombres parecidos a los del equipo y cierre de foros solo admin', async () => {
  const id = (await q("insert into auth.users (email) values ('parecido@ejemplo.test') returning id")).rows[0].id;
  for (const n of ['Ínser Salud', 'lnser Salud', 'Moderadór Oficial', 'Admín Foro', 'Sopórte Técnico', 'Equipo de Moderación', 'Sergio Giorda']) {
    await falla(rpc('foro_registrar', [id, n, 'medico', '2026-12', true]), 'FORO:NOMBRE_RESERVADO');
  }
  const m = await nuevoUsuario('Rita Ayudante');
  await rpc('foro_nombrar_rol', [U.sergio, m, 'moderador']);
  const general = (await q("select id from public.foro_foros where slug = 'general'")).rows[0].id;
  await falla(rpc('foro_moderar', [m, 'cerrar', 'foro', general, null]), 'FORO:NO_ADMIN');
  // suspendido no borra lo suyo (no puede hacer desaparecer reportes)
  const s = await nuevoUsuario('Saul Suspendido');
  await q('update public.foro_perfiles set aprobadas = 5 where id = $1', [s]);
  const t = await rpc('foro_publicar_tema', [s, 'general', null, 'charla', 'Tema de alguien que será suspendido', TEXTO]);
  await rpc('foro_sancionar', [U.sergio, s, 'suspendido', 5, 'prueba']);
  await falla(rpc('foro_borrar_propio', [s, 'tema', t.id]), 'FORO:SUSPENDIDO');
});
