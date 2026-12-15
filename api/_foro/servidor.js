/* global require, module, process */
// Utilidades del foro de la Academia para las funciones de /api (no es una ruta: empieza con _).
// Variables de entorno (todas en Vercel, ninguna en el código):
//   FORO_SUPABASE_URL, FORO_SUPABASE_ANON_KEY, FORO_SUPABASE_SERVICE_ROLE_KEY
//   FORO_TURNSTILE_SITE_KEY, FORO_TURNSTILE_SECRET_KEY
//   FORO_RESEND_API_KEY, FORO_MAIL_DESDE (ej. "Academia Inser <foro@insersalud.com>")
//   FORO_MODERADOR_EMAIL (a quién avisar cuando algo queda en revisión)
//   FORO_SITIO (https://insersalud.com), FORO_ORIGENES (orígenes extra permitidos, separados por coma)
//   FORO_MAILS_POR_DIA (opcional, tope; por defecto 80 para no pasar los 100 diarios de Resend gratis)
//   CRON_SECRET (lo manda Vercel Cron)
'use strict';

const { createClient } = require('@supabase/supabase-js');

const REGLAS_VERSION = '2026-12';
const TURNSTILE_PRUEBA_SECRETO = '1x0000000000000000000000000000000AA';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// Solo en las vistas previas de Vercel (VERCEL_ENV=preview) y si la variable no está cargada: datos públicos
// del proyecto de Supabase del foro y las claves de prueba de Cloudflare Turnstile (que en producción se rechazan).
// Nada de esto es secreto: la clave anon es la misma que el foro le da a cualquier navegador.
const VISTA_PREVIA = {
  FORO_SUPABASE_URL: 'https://xarjjmfylinndyszorfg.supabase.co',
  FORO_SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhhcmpqbWZ5bGlubmR5c3pvcmZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg1NjQwNTksImV4cCI6MjA5NDE0MDA1OX0.VhEVCFH6Swy6Fj-n0OIhxdeQq4WwR9Q1D2I2lRU9xsE',
  FORO_TURNSTILE_SITE_KEY: '1x00000000000000000000AA',
  FORO_TURNSTILE_SECRET_KEY: '1x0000000000000000000000000000000AA',
};

function esVistaPrevia() {
  return (process.env.VERCEL_ENV || '').trim() === 'preview';
}

function env(nombre) {
  const v = (process.env[nombre] || '').trim();
  if (v) return v;
  if (esVistaPrevia() && VISTA_PREVIA[nombre]) return VISTA_PREVIA[nombre];
  return '';
}

function sitio() {
  const propio = env('FORO_SITIO');
  if (propio) return propio.replace(/\/+$/, '');
  if (esVistaPrevia() && env('VERCEL_BRANCH_URL')) return `https://${env('VERCEL_BRANCH_URL')}`;
  return 'https://insersalud.com';
}

let _admin = null;
function admin() {
  if (_admin) return _admin;
  const url = env('FORO_SUPABASE_URL');
  const key = env('FORO_SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !key) throw new ErrorForo('FORO:CONFIG');
  _admin = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  return _admin;
}

let _anon = null;
function anon() {
  if (_anon) return _anon;
  const url = env('FORO_SUPABASE_URL');
  const key = env('FORO_SUPABASE_ANON_KEY');
  if (!url || !key) throw new ErrorForo('FORO:CONFIG');
  _anon = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  return _anon;
}

class ErrorForo extends Error {
  constructor(codigo) {
    super(codigo);
    this.codigo = codigo;
  }
}

// Mensajes para el participante (sin detalles internos).
const MENSAJES = {
  'FORO:CONFIG': [503, 'El foro todavía no está configurado.'],
  'FORO:SIN_SESION': [401, 'Tu sesión venció. Volvé a entrar.'],
  'FORO:SIN_PERFIL': [403, 'Completá tu perfil para participar.'],
  'FORO:SUSPENDIDO': [403, 'Tu cuenta está suspendida en el foro por ahora.'],
  'FORO:NOMBRE_INVALIDO': [400, 'El nombre tiene que tener entre 3 y 60 letras, sin números ni símbolos.'],
  'FORO:NOMBRE_RESERVADO': [400, 'Ese nombre está reservado. Usá tu nombre y apellido.'],
  'FORO:PROFESION_INVALIDA': [400, 'Elegí tu profesión.'],
  'FORO:REGLAS': [400, 'Para participar hay que aceptar las reglas del foro.'],
  'FORO:FORO_CERRADO': [403, 'Este foro no está abierto para publicar.'],
  'FORO:DATOS_INVALIDOS': [400, 'Faltan datos o hay un dato no válido.'],
  'FORO:LARGO': [400, 'Revisá el largo: título de 8 a 140 letras y texto de 20 a 8.000 (respuestas desde 5).'],
  'FORO:LIMITE': [429, 'Llegaste al límite de publicaciones por un rato. Probá más tarde.'],
  'FORO:LIMITE_REVISION': [429, 'Tenés varias publicaciones esperando revisión. Cuando se revisen vas a poder publicar más.'],
  'FORO:ENLACE_NUEVO': [400, 'Los enlaces se habilitan después de tus 2 primeras publicaciones aprobadas.'],
  'FORO:TEMA_NO_DISPONIBLE': [404, 'Este tema ya no está disponible.'],
  'FORO:TEMA_CERRADO': [403, 'Este tema está cerrado a nuevas respuestas.'],
  'FORO:NO_PERMITIDO': [403, 'No podés hacer eso.'],
  'FORO:NO_DISPONIBLE': [404, 'Eso ya no está disponible.'],
  'FORO:VOTO_PROPIO': [400, 'No podés votar tus propias respuestas.'],
  'FORO:MARCA_MODERADOR': [403, 'La respuesta la marcó el moderador; para cambiarla, escribile.'],
  'FORO:REPORTE_PROPIO': [400, 'No podés reportar lo tuyo.'],
  'FORO:YA_REPORTADO': [400, 'Ya lo reportaste. Gracias.'],
  'FORO:PROPONER_REQUISITO': [403, 'Podés proponer foros después de tus 2 primeras publicaciones aprobadas.'],
  'FORO:PROPUESTA_DATOS': [400, 'La propuesta no puede llevar enlaces ni datos personales.'],
  'FORO:NO_MODERADOR': [403, 'Solo para moderadores.'],
  'FORO:NO_ADMIN': [403, 'Solo para el administrador.'],
  'FORO:ESTADO': [409, 'Ya cambió el estado de esa publicación. Actualizá la lista.'],
  'FORO:ACCION': [400, 'Acción no válida.'],
  'FORO:TURNSTILE': [400, 'No pudimos comprobar que no sos un robot. Probá de nuevo.'],
  'FORO:ORIGEN': [403, 'Pedido no permitido.'],
  'FORO:METODO': [405, 'Método no permitido.'],
  'FORO:BORRAR_SUSPENDIDO': [403, 'Con una suspensión vigente la cuenta no se puede borrar desde acá. Escribinos y lo resolvemos.'],
};

function respuestaError(res, err) {
  let codigo = err && err.codigo;
  if (!codigo && err && typeof err.message === 'string') {
    const m = err.message.match(/FORO:[A-Z_]+/);
    if (m) codigo = m[0];
  }
  const def = MENSAJES[codigo];
  if (def) return enviar(res, def[0], { error: codigo, mensaje: def[1] });
  console.error('[foro] error inesperado:', err && (err.code || err.name), err && err.message ? String(err.message).slice(0, 200) : '');
  return enviar(res, 500, { error: 'FORO:INTERNO', mensaje: 'Algo falló de nuestro lado. Probá de nuevo en un rato.' });
}

function enviar(res, status, cuerpo, cache) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', cache || 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.end(JSON.stringify(cuerpo));
}

function origenesPermitidos() {
  const base = [sitio(), 'https://insersalud.com', 'https://www.insersalud.com'];
  const extra = env('FORO_ORIGENES').split(',').map((s) => s.trim().replace(/\/+$/, '')).filter(Boolean);
  if (esVistaPrevia()) {
    ['VERCEL_BRANCH_URL', 'VERCEL_URL'].forEach((k) => { if (env(k)) extra.push(`https://${env(k)}`); });
  }
  return new Set(base.concat(extra));
}

function hostDe(origen) {
  try { return new URL(origen).hostname; } catch { return ''; }
}

// Solo aceptamos escrituras desde el sitio (o la vista previa configurada).
function controlarOrigen(req) {
  const origen = req.headers.origin;
  if (!origen) throw new ErrorForo('FORO:ORIGEN');
  if (!origenesPermitidos().has(origen)) throw new ErrorForo('FORO:ORIGEN');
}

function ipCliente(req) {
  const xf = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return xf || String(req.headers['x-real-ip'] || '') || undefined;
}

async function usuarioDeSesion(req) {
  const h = String(req.headers.authorization || '');
  const m = h.match(/^Bearer\s+([A-Za-z0-9._-]{20,4096})$/);
  if (!m) throw new ErrorForo('FORO:SIN_SESION');
  const { data, error } = await admin().auth.getUser(m[1]);
  if (error || !data || !data.user || !UUID.test(data.user.id)) throw new ErrorForo('FORO:SIN_SESION');
  if (data.user.is_anonymous) throw new ErrorForo('FORO:SIN_SESION');
  if (!data.user.email_confirmed_at && !data.user.confirmed_at) throw new ErrorForo('FORO:SIN_SESION');
  return data.user;
}

async function verificarTurnstile(token, accion, req) {
  const secreto = env('FORO_TURNSTILE_SECRET_KEY');
  if (!secreto) throw new ErrorForo('FORO:CONFIG');
  if (typeof token !== 'string' || token.length < 10 || token.length > 2048) throw new ErrorForo('FORO:TURNSTILE');
  const form = new URLSearchParams();
  form.set('secret', secreto);
  form.set('response', token);
  const ip = ipCliente(req);
  if (ip) form.set('remoteip', ip);
  let datos;
  try {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST', body: form, signal: AbortSignal.timeout(8000),
    });
    datos = await r.json();
  } catch {
    throw new ErrorForo('FORO:TURNSTILE');
  }
  if (!datos || datos.success !== true) throw new ErrorForo('FORO:TURNSTILE');
  // Vista previa privada sin cuenta de Cloudflare: Cloudflare publica claves de prueba que siempre aprueban.
  // Solo se aceptan fuera de producción; en producción esas claves nunca valen.
  if (secreto === TURNSTILE_PRUEBA_SECRETO) {
    if (env('VERCEL_ENV') === 'production') throw new ErrorForo('FORO:TURNSTILE');
    return;
  }
  const hosts = new Set([...origenesPermitidos()].map(hostDe).filter(Boolean));
  if (!datos.hostname || !hosts.has(datos.hostname)) throw new ErrorForo('FORO:TURNSTILE');
  if (!accion || datos.action !== accion) throw new ErrorForo('FORO:TURNSTILE');
}

async function rpc(nombre, args) {
  const { data, error } = await admin().rpc(nombre, args);
  if (error) {
    const m = String(error.message || '').match(/FORO:[A-Z_]+/);
    throw m ? new ErrorForo(m[0]) : error;
  }
  return data;
}

// ---------- mails (Resend) ----------

function escaparHtml(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function sinSaltos(s, max) {
  return String(s == null ? '' : s).replace(/[\r\n]+/g, ' ').slice(0, max || 120);
}

async function mandarMail({ para, asunto, parrafos, enlace, textoEnlace }) {
  const clave = env('FORO_RESEND_API_KEY');
  const desde = env('FORO_MAIL_DESDE');
  if (!clave || !desde || !para) return false;
  const html = '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#1c2a30;max-width:560px">'
    + '<p style="color:#087b6e;font-weight:bold;letter-spacing:.06em;font-size:12px">ACADEMIA INSER SALUD · FOROS</p>'
    + parrafos.map((p) => `<p>${escaparHtml(p)}</p>`).join('')
    + (enlace ? `<p><a href="${escaparHtml(enlace)}" style="display:inline-block;background:#087b6e;color:#fff;padding:10px 16px;border-radius:999px;text-decoration:none;font-weight:bold">${escaparHtml(textoEnlace || 'Abrir el foro')}</a></p>` : '')
    + '<p style="color:#61777d;font-size:12px">Recibís este aviso porque participás en los foros de la Academia. Podés apagar los avisos desde tu cuenta en el foro.</p></div>';
  const texto = parrafos.join('\n\n') + (enlace ? `\n\n${enlace}` : '');
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${clave}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: desde, to: [para], subject: sinSaltos(asunto, 140), html, text: texto }),
      signal: AbortSignal.timeout(8000),
    });
    return r.ok;
  } catch {
    return false;
  }
}

function topeMails() {
  const n = parseInt(env('FORO_MAILS_POR_DIA'), 10);
  return Number.isFinite(n) && n > 0 && n <= 100 ? n : 80;
}

async function mailDeUsuario(id) {
  if (!id || !UUID.test(id)) return null;
  const { data, error } = await admin().auth.admin.getUserById(id);
  if (error || !data || !data.user) return null;
  return data.user.email || null;
}

// Aviso al moderador: sin el texto de la publicación (puede traer datos sensibles), solo que hay algo para revisar.
async function avisarModerador(tipo, objetivoId, motivos) {
  const para = env('FORO_MODERADOR_EMAIL');
  if (!para) return;
  const ok = await rpc('foro_anotar_mail', { p_tipo: 'moderador', p_destinatario: null, p_objetivo: objetivoId, p_tope_diario: topeMails() });
  if (!ok) return;
  const legibles = (motivos || []).map((m) => MOTIVOS[m] || m).join(', ');
  await mandarMail({
    para,
    asunto: tipo === 'reporte' ? 'Foro: una publicación reportada espera tu revisión' : 'Foro: hay una publicación esperando revisión',
    parrafos: [
      tipo === 'reporte' ? 'Una publicación recibió un reporte y espera que la revises.' : 'Una publicación nueva quedó en revisión.',
      legibles ? `Motivo: ${legibles}.` : '',
    ].filter(Boolean),
    enlace: `${sitio()}/academia/foro/moderar`,
    textoEnlace: 'Abrir la bandeja de moderación',
  });
}

async function avisarParticipante(tipo, usuarioId, objetivoId, { asunto, parrafos, enlace }) {
  if (!usuarioId) return;
  const ok = await rpc('foro_anotar_mail', { p_tipo: tipo, p_destinatario: usuarioId, p_objetivo: objetivoId, p_tope_diario: topeMails() });
  if (!ok) return;
  const para = await mailDeUsuario(usuarioId);
  if (para) await mandarMail({ para, asunto, parrafos, enlace, textoEnlace: 'Ver en el foro' });
}

const MOTIVOS = {
  primeras_publicaciones: 'primeras publicaciones de un participante nuevo',
  revision_previa: 'participante con revisión previa',
  reportes: 'recibió 3 reportes',
  moderador: 'ocultado por el moderador',
  dni: 'posible DNI',
  cuil: 'posible CUIL',
  telefono: 'posible teléfono',
  mail: 'posible mail',
  historia_clinica: 'posible número de historia clínica',
  cama: 'posible número de cama',
  afiliado: 'posible número de afiliado',
  nombre: 'posible nombre o iniciales',
  fecha: 'posible fecha exacta',
  datos_paciente: 'reporte por datos de paciente',
};

function enlaceTema(id) {
  return `${sitio()}/academia/foro/tema/${id}`;
}

module.exports = {
  REGLAS_VERSION, UUID, env, sitio, admin, anon, ErrorForo, respuestaError, enviar, controlarOrigen,
  usuarioDeSesion, verificarTurnstile, rpc, avisarModerador, avisarParticipante, enlaceTema, escaparHtml,
  origenesPermitidos,
};
