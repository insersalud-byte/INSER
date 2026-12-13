/* global require, module, Buffer */
// /api/foro — escrituras y moderación de los foros de la Academia.
// GET  ?accion=config  -> datos públicos para el navegador (URL de Supabase, clave anon, clave de Turnstile)
// GET  ?accion=ping    -> consulta diaria (Vercel Cron) para que Supabase gratis no pause el proyecto
// POST {accion, ...}   -> con "Authorization: Bearer <token de Supabase>"
// La lectura NO pasa por acá: el navegador lee directo de Supabase y la RLS decide qué ve.
'use strict';

const S = require('./_foro/servidor');

const CON_TURNSTILE = new Set(['registrar', 'publicar_tema', 'publicar_respuesta', 'editar', 'reportar', 'proponer_foro']);

function texto(v, max) {
  if (v == null) return null;
  if (typeof v !== 'string') throw new S.ErrorForo('FORO:DATOS_INVALIDOS');
  if (v.length > max) throw new S.ErrorForo('FORO:LARGO');
  return v;
}
function uuid(v) {
  if (typeof v !== 'string' || !S.UUID.test(v)) throw new S.ErrorForo('FORO:DATOS_INVALIDOS');
  return v.toLowerCase();
}
function uuidONulo(v) { return v == null || v === '' ? null : uuid(v); }
function slug(v) {
  if (typeof v !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(v) || v.length > 70) throw new S.ErrorForo('FORO:DATOS_INVALIDOS');
  return v;
}
function unoDe(v, lista) {
  if (!lista.includes(v)) throw new S.ErrorForo('FORO:DATOS_INVALIDOS');
  return v;
}

async function leerCuerpo(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body;
  let crudo = '';
  if (typeof req.body === 'string') crudo = req.body;
  else if (Buffer.isBuffer(req.body)) crudo = req.body.toString('utf8');
  else {
    crudo = await new Promise((ok, mal) => {
      let s = '';
      req.on('data', (c) => { s += c; if (s.length > 64 * 1024) { mal(new S.ErrorForo('FORO:LARGO')); req.destroy(); } });
      req.on('end', () => ok(s));
      req.on('error', mal);
    });
  }
  if (crudo.length > 64 * 1024) throw new S.ErrorForo('FORO:LARGO');
  try { return JSON.parse(crudo || '{}'); } catch { throw new S.ErrorForo('FORO:DATOS_INVALIDOS'); }
}

// Los avisos por mail no deben frenar ni romper la respuesta al usuario.
function enSegundoPlano(promesa) {
  return promesa.catch((e) => console.error('[foro] aviso por mail falló:', e && e.message ? String(e.message).slice(0, 120) : ''));
}

async function acciones(accion, b, usuario) {
  const yo = usuario.id;
  switch (accion) {
    case 'registrar':
      return S.rpc('foro_registrar', {
        p_usuario: yo,
        p_nombre: texto(b.nombre, 120),
        p_profesion: unoDe(b.profesion, ['medico', 'kinesiologo', 'enfermero', 'estudiante']),
        p_reglas_version: b.acepta_reglas === true ? S.REGLAS_VERSION : null,
        p_avisos: b.avisos_mail !== false,
      });

    case 'publicar_tema': {
      const r = await S.rpc('foro_publicar_tema', {
        p_usuario: yo, p_foro_slug: slug(b.foro), p_capitulo: texto(b.capitulo, 120),
        p_tipo: unoDe(b.tipo, ['pregunta', 'charla']), p_titulo: texto(b.titulo, 300), p_cuerpo: texto(b.cuerpo, 9000),
      });
      if (r.estado === 'revision') await enSegundoPlano(S.avisarModerador('tema', r.id, r.motivos));
      return r;
    }

    case 'publicar_respuesta': {
      const r = await S.rpc('foro_publicar_respuesta', { p_usuario: yo, p_tema_id: uuid(b.tema_id), p_cuerpo: texto(b.cuerpo, 9000) });
      if (r.estado === 'revision') await enSegundoPlano(S.avisarModerador('respuesta', r.id, r.motivos));
      if (r.notificar_a) {
        await enSegundoPlano(S.avisarParticipante('respuesta_nueva', r.notificar_a, r.tema_id, {
          asunto: 'Respondieron tu tema en el foro de la Academia',
          parrafos: [`Hay una respuesta nueva en tu tema "${String(r.tema_titulo || '').slice(0, 140)}".`],
          enlace: S.enlaceTema(r.tema_id),
        }));
      }
      delete r.notificar_a;
      return r;
    }

    case 'editar': {
      const r = await S.rpc('foro_editar', {
        p_usuario: yo, p_tipo: unoDe(b.tipo, ['tema', 'respuesta']), p_id: uuid(b.id),
        p_titulo: texto(b.titulo, 300), p_cuerpo: texto(b.cuerpo, 9000),
      });
      if (r.paso_a_revision) await enSegundoPlano(S.avisarModerador(b.tipo, r.id, r.motivos));
      delete r.paso_a_revision;
      return r;
    }

    case 'borrar':
      return S.rpc('foro_borrar_propio', { p_usuario: yo, p_tipo: unoDe(b.tipo, ['tema', 'respuesta']), p_id: uuid(b.id) });

    case 'votar':
      return S.rpc('foro_votar', { p_usuario: yo, p_respuesta_id: uuid(b.respuesta_id), p_voto: b.voto === true });

    case 'marcar':
      return S.rpc('foro_marcar_respuesta', { p_usuario: yo, p_tema_id: uuid(b.tema_id), p_respuesta_id: uuidONulo(b.respuesta_id) });

    case 'reportar': {
      const r = await S.rpc('foro_reportar', {
        p_usuario: yo, p_tipo: unoDe(b.tipo, ['tema', 'respuesta']), p_id: uuid(b.id),
        p_motivo: unoDe(b.motivo, ['datos_paciente', 'agresion', 'publicidad', 'spam', 'informacion_peligrosa', 'otro']),
        p_detalle: texto(b.detalle, 600),
      });
      if (r.ocultado || r.motivo === 'datos_paciente' || r.motivo === 'informacion_peligrosa') {
        await enSegundoPlano(S.avisarModerador('reporte', b.id, [r.ocultado ? 'reportes' : r.motivo]));
      }
      return { reportado: true, ocultado: r.ocultado };
    }

    case 'proponer_foro': {
      const r = await S.rpc('foro_proponer_foro', { p_usuario: yo, p_titulo: texto(b.titulo, 120), p_descripcion: texto(b.descripcion, 600) });
      await enSegundoPlano(S.avisarModerador('foro', r.id, []));
      return r;
    }

    case 'exportar':
      return S.rpc('foro_exportar_mis_datos', { p_usuario: yo });

    case 'borrar_cuenta': {
      if (b.confirmo !== 'BORRAR') throw new S.ErrorForo('FORO:DATOS_INVALIDOS');
      const r = await S.rpc('foro_borrar_cuenta', { p_usuario: yo });
      // El usuario de Supabase Auth (solo el mail) se borra únicamente si el proyecto es solo del foro
      // (FORO_BORRAR_USUARIO_AUTH=si) y ninguna otra tabla lo usa; si no, queda la cuenta de acceso sin datos del foro.
      if (r.puede_borrar_auth && S.env('FORO_BORRAR_USUARIO_AUTH') === 'si') {
        const { error } = await S.admin().auth.admin.deleteUser(yo);
        if (error) console.error('[foro] no se pudo borrar el usuario de Auth');
      }
      return { borrado: true };
    }

    // ---- moderación (la base controla que quien llama sea moderador) ----
    case 'mod_cola':
      return S.rpc('foro_cola_moderacion', { p_moderador: yo });

    case 'mod_accion': {
      const r = await S.rpc('foro_moderar', {
        p_moderador: yo, p_accion: unoDe(b.accion_mod, ['aprobar', 'rechazar', 'ocultar', 'descartar_reportes', 'fijar', 'desfijar', 'cerrar', 'abrir']),
        p_tipo: unoDe(b.tipo, ['tema', 'respuesta', 'foro']), p_id: uuid(b.id), p_nota: texto(b.nota, 600),
      });
      const tituloTema = String(r.titulo || '').slice(0, 140);
      if (b.tipo !== 'foro' && r.accion === 'aprobar' && r.primera_vez && r.autor_id) {
        await enSegundoPlano(S.avisarParticipante('aprobada', r.autor_id, b.id, {
          asunto: 'Tu publicación ya está en el foro',
          parrafos: [`Se aprobó tu publicación en "${tituloTema}". Gracias por participar.`],
          enlace: S.enlaceTema(b.tipo === 'tema' ? b.id : r.tema_id),
        }));
      }
      if (b.tipo !== 'foro' && r.accion === 'rechazar' && r.autor_id) {
        await enSegundoPlano(S.avisarParticipante('rechazada', r.autor_id, b.id, {
          // sin título ni motivo: lo rechazado puede traer datos sensibles; el autor ve el motivo al entrar al foro
          asunto: 'Tu publicación no se publicó',
          parrafos: ['Una publicación tuya en los foros de la Academia no se publicó.',
            'Entrá al foro para ver el motivo. Si querés, podés volver a escribirla siguiendo las reglas.'],
          enlace: `${S.sitio()}/academia/foro`,
        }));
      }
      if (r.notificar_a) {
        await enSegundoPlano(S.avisarParticipante('respuesta_nueva', r.notificar_a, r.tema_id, {
          asunto: 'Respondieron tu tema en el foro de la Academia',
          parrafos: [`Hay una respuesta nueva en tu tema "${tituloTema}".`],
          enlace: S.enlaceTema(r.tema_id),
        }));
      }
      if (b.tipo === 'foro' && (r.accion === 'aprobar' || r.accion === 'rechazar') && r.autor_id) {
        await enSegundoPlano(S.avisarParticipante(r.accion === 'aprobar' ? 'foro_aprobado' : 'foro_rechazado', r.autor_id, b.id, {
          asunto: r.accion === 'aprobar' ? 'Tu foro propuesto ya está abierto' : 'Tu foro propuesto no se abrió',
          parrafos: [r.accion === 'aprobar' ? `Se abrió el foro "${tituloTema}" que propusiste.` : `El foro "${tituloTema}" que propusiste no se abrió por ahora.`],
          enlace: `${S.sitio()}/academia/foro`,
        }));
      }
      return { ok: true };
    }

    case 'mod_editar':
      return S.rpc('foro_moderar_editar', {
        p_moderador: yo, p_tipo: unoDe(b.tipo, ['tema', 'respuesta']), p_id: uuid(b.id),
        p_titulo: texto(b.titulo, 300), p_cuerpo: texto(b.cuerpo, 9000),
      });

    case 'mod_sancionar':
      return S.rpc('foro_sancionar', {
        p_moderador: yo, p_usuario: uuid(b.usuario), p_sancion: unoDe(b.sancion, ['aviso', 'revision_previa', 'suspendido', 'ninguna']),
        p_dias: b.dias == null ? null : Math.trunc(Number(b.dias)), p_motivo: texto(b.motivo, 600),
      });

    default:
      throw new S.ErrorForo('FORO:ACCION');
  }
}

module.exports = async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const accion = String((req.query && req.query.accion) || new URL(req.url, 'http://x').searchParams.get('accion') || '');
      if (accion === 'config') {
        const url = S.env('FORO_SUPABASE_URL');
        const anonKey = S.env('FORO_SUPABASE_ANON_KEY');
        if (!url || !anonKey) throw new S.ErrorForo('FORO:CONFIG');
        return S.enviar(res, 200, {
          supabaseUrl: url, anonKey, turnstileSiteKey: S.env('FORO_TURNSTILE_SITE_KEY') || null, reglasVersion: S.REGLAS_VERSION,
        }, 'public, max-age=300, s-maxage=300');
      }
      if (accion === 'ping') {
        const secreto = S.env('CRON_SECRET');
        if (!secreto || req.headers.authorization !== `Bearer ${secreto}`) throw new S.ErrorForo('FORO:NO_PERMITIDO');
        const n = await S.rpc('foro_ping', {});
        return S.enviar(res, 200, { ok: true, foros_activos: n });
      }
      throw new S.ErrorForo('FORO:ACCION');
    }
    if (req.method !== 'POST') throw new S.ErrorForo('FORO:METODO');
    S.controlarOrigen(req);
    const ct = String(req.headers['content-type'] || '');
    if (!ct.startsWith('application/json')) throw new S.ErrorForo('FORO:DATOS_INVALIDOS');
    const b = await leerCuerpo(req);
    const accion = typeof b.accion === 'string' ? b.accion : '';
    const usuario = await S.usuarioDeSesion(req);
    if (CON_TURNSTILE.has(accion)) await S.verificarTurnstile(b.turnstile, accion.replace(/_/g, '-'), req);
    const datos = await acciones(accion, b, usuario);
    return S.enviar(res, 200, { ok: true, datos });
  } catch (err) {
    return S.respuestaError(res, err);
  }
};
