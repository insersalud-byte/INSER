/* global module */
/* Foros de la Academia INSER SALUD.
 *
 * En cada ebook se agrega una sola línea, sin tocar el resto del HTML:
 *   <script src="/academia/foro/inser-foro.js" defer data-foro="ventilacion-mecanica" data-antes="#inser"></script>
 * Modos: data-modo="ebook" (por defecto), "portada" (/academia/foro), "tema" (página de un tema), "moderar".
 *
 * Seguridad:
 *  - Todo texto de participantes se muestra con textContent (nunca innerHTML).
 *  - Leer: directo a Supabase con la clave pública; la RLS decide qué se ve.
 *  - Escribir: siempre por /api/foro, que verifica sesión, Cloudflare Turnstile y las reglas de la base.
 *  - El filtro de datos de pacientes de acá es solo un aviso previo: el que decide es el de la base.
 *  - La librería de Supabase (sesión) se carga solo cuando hace falta entrar.
 */
(function () {
  'use strict';

  // ------------------------------------------------------------------
  // Filtro (espejo del de la base, solo para avisar antes de enviar)
  // ------------------------------------------------------------------
  var MESES = '(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)';
  var REGLAS_FILTRO = [
    ['dni', [/(\bdni\b|d\.n\.i\.?|\bdocumento\b)\s*(n[°ºo.]*\s*|nro\.?\s*|numero\s*|número\s*)?:?\s*\d/i, /\b\d{1,2}[\s.,_/-]\d{3}[\s.,_/-]\d{3}\b/, /(^|[^\d.,])\d{7,8}(?!\d|[.,]\d)/]],
    ['cuil', [/\b(cuil|cuit)\b/i, /\b\d{2}-\d{8}-\d\b/]],
    ['telefono', [/\b(tel|tel[eé]fono|cel|celular|whatsapp|wsp|wpp)\b\.?\s*:?\s*\+?\(?\d/i, /(\+?54[\s-]*)?(9[\s-]*)?\(?0?\d{2,4}\)?[\s-]*(15[\s-]*)?\d{3,4}[\s-]\d{4}([^\d]|$)/, /(^|[^\d.,])\+?\d{10,13}(?!\d|[.,]\d)/]],
    ['mail', [/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i]],
    ['historia_clinica', [/historia\s+cl[ií]nica\s*(n[°ºo.]*|numero|número|nro\.?)?\s*:?\s*\d/i, /\b(hc|h\.c\.)\s*(n[°ºo.]*|nro\.?)?\s*:?\s*\d/i, /(n[°º]|nro\.?|numero|número)\s*de\s*historia/i]],
    ['cama', [/(^|[^a-záéíóúñ])(cama|habitaci[oó]n|hab\.)\s*(n[°ºo.]*|nro\.?)?\s*:?\s*\d/i]],
    ['afiliado', [/\b(afiliad[oa]|credencial)\b\s*(n[°ºo.]*|nro\.?|numero|número)?\s*:?\s*\d/i]],
    ['nombre', [/paciente\s+(de\s+nombre|llamad[oa])/i, /(^|[^a-záéíóúñ])(nombre|apellido)\s*(y\s+apellido\s*)?(del\s+paciente|de\s+la\s+paciente)?\s*:\s*\S/i,
      /(^|[^A-Za-zÁÉÍÓÚÑáéíóúñ])([Ss]e llama|[Ss]r\.|[Ss]ra\.|[Ss]rta\.|[Dd]on|[Dd]oña)\s+[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+/, /\biniciales\b/i, /(^|[\s(])[A-ZÁÉÍÓÚÑ]\.\s?[A-ZÁÉÍÓÚÑ]\./]],
    ['fecha', [/\b\d{1,2}[/.-]\d{1,2}[/.-](\d{4}|\d{2})\b/, new RegExp('\\b\\d{1,2}\\s+de\\s+' + MESES + '\\s+(de|del)\\s+\\d{4}\\b', 'i'),
      /(fecha\s+de\s+nacimiento|\bnaci[oó]\s+el(?![a-záéíóúñ])|\bnacid[oa]\s+el(?![a-záéíóúñ])|\bf\.\s?nac)/i]],
  ];
  function detectar(texto) {
    var t = String(texto || '');
    if (t.normalize) t = t.normalize('NFKC');
    t = t.replace(/[\u0660-\u0669\u06f0-\u06f9\u0966-\u096f\u09e6-\u09ef]/g, function (c) {
      var n = c.charCodeAt(0);
      return String(n - (n >= 0x09e6 ? 0x09e6 : n >= 0x0966 ? 0x0966 : n >= 0x06f0 ? 0x06f0 : 0x0660));
    })
      .replace(/\u034f/g, '')
      .replace(/[\u00ad\u115f\u1160\u180e\u200b-\u200f\u2060-\u2064\u3164\uffa0\ufeff]/g, '')
      .replace(/[\u00a0\u2007\u202f]/g, ' ');
    var juntos = t.replace(/(\d)[\s.,_/-](?=\d)/g, '$1');
    var base = detectarBase(t);
    if (/(^|[^\d])\d{7,8}(?!\d)/.test(juntos) && base.indexOf('dni') < 0) base.push('dni');
    if (/(^|[^\d])\+?\d{10,13}(?!\d)/.test(juntos) && base.indexOf('telefono') < 0) base.push('telefono');
    return base;
  }
  function detectarBase(t) {
    var out = [];
    for (var i = 0; i < REGLAS_FILTRO.length; i++) {
      for (var j = 0; j < REGLAS_FILTRO[i][1].length; j++) {
        if (REGLAS_FILTRO[i][1][j].test(t)) { out.push(REGLAS_FILTRO[i][0]); break; }
      }
    }
    return out;
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { detectar: detectar }; }
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  if (window.__inserForo) return;
  window.__inserForo = true;

  // ------------------------------------------------------------------
  // Configuración
  // ------------------------------------------------------------------
  var VERSION = '20261213';
  var BASE = '/academia/foro/';
  var me = document.currentScript || document.querySelector('script[src*="inser-foro.js"]');
  var dataset = (me && me.dataset) || {};
  var MODO = dataset.modo || 'ebook';
  var FORO_INICIAL = dataset.foro || '';
  var TEMA_INICIAL = dataset.tema || '';
  var ANTES = dataset.antes || '#inser, aside.ebook-desarrollo, main > footer, footer';
  var STORAGE = 'inser-foro-auth';
  var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  var SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

  var PROFESIONES = { medico: 'Médico/a', kinesiologo: 'Kinesiólogo/a', enfermero: 'Enfermero/a', estudiante: 'Estudiante' };
  var MOTIVOS = {
    primeras_publicaciones: 'tus primeras 2 publicaciones las revisa el moderador',
    revision_previa: 'tus publicaciones pasan por revisión por un tiempo',
    reportes: 'otros participantes la reportaron',
    moderador: 'la ocultó el moderador',
    dni: 'parece haber un DNI', cuil: 'parece haber un CUIL', telefono: 'parece haber un teléfono', mail: 'parece haber un mail',
    historia_clinica: 'parece haber un número de historia clínica', cama: 'parece haber un número de cama',
    afiliado: 'parece haber un número de afiliado', nombre: 'parece haber un nombre o iniciales', fecha: 'parece haber una fecha exacta',
  };
  var MOTIVOS_REPORTE = [
    ['datos_paciente', 'Tiene datos que identifican a un paciente'], ['agresion', 'Falta de respeto o agresión'],
    ['informacion_peligrosa', 'Información clínica peligrosa o errónea'], ['publicidad', 'Publicidad'], ['spam', 'Spam'], ['otro', 'Otro motivo'],
  ];
  var REGLAS = [
    'Casos clínicos solo sin datos que identifiquen: sin nombre, iniciales, DNI, número de historia clínica, cama ni fecha exacta. No se suben imágenes.',
    'El foro es para profesionales. No se responden consultas de pacientes sobre su caso: se les indica hablar con su médico.',
    'Lo que se publica es educativo y no reemplaza el criterio clínico de quien atiende al paciente.',
    'Trato profesional: sin agresiones, sin burlas, sin provocar.',
    'Sin publicidad: se habla de equipos por tipo y uso, sin recomendar marcas ni proveedores, Inser incluida.',
    'Las afirmaciones clínicas fuertes van con su fuente, idealmente un trabajo de acceso libre.',
  ];
  var AVISO_LEGAL = 'La Academia es de Inser Salud, que vende y alquila equipos respiratorios. El contenido es educativo, para profesionales de la salud mayores de 18 años, y no es consejo médico.';

  var E = { cfg: null, sb: null, sesion: null, perfil: null, perfilCargado: false, raiz: null, foro: null, foros: [], capitulos: [], filtros: { capitulo: '', tipo: '', orden: 'actividad' }, pagina: 0 };

  // ------------------------------------------------------------------
  // Utilidades de DOM (sin innerHTML con datos de usuarios)
  // ------------------------------------------------------------------
  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k) || attrs[k] == null || attrs[k] === false) continue;
        var v = attrs[k];
        if (k === 'text') el.textContent = v;
        else if (k === 'class') el.className = v;
        else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (k === 'html') el.innerHTML = v; // solo para íconos fijos del código
        else el.setAttribute(k, v === true ? '' : String(v));
      }
    }
    for (var i = 2; i < arguments.length; i++) agregar(el, arguments[i]);
    return el;
  }
  function agregar(el, hijo) {
    if (hijo == null || hijo === false) return;
    if (Array.isArray(hijo)) { hijo.forEach(function (x) { agregar(el, x); }); return; }
    el.appendChild(typeof hijo === 'string' ? document.createTextNode(hijo) : hijo);
  }
  function vaciar(el) { while (el.firstChild) el.removeChild(el.firstChild); return el; }

  // Texto con párrafos, saltos de línea y enlaces http(s) seguros.
  function textoRico(texto) {
    var cont = h('div', { class: 'foro-texto' });
    String(texto || '').split(/\n{2,}/).forEach(function (par) {
      var p = h('p');
      par.split('\n').forEach(function (linea, i) {
        if (i) p.appendChild(h('br'));
        var partes = linea.split(/(https?:\/\/[^\s<>"']+)/g);
        partes.forEach(function (parte, j) {
          if (j % 2 === 1) {
            var limpio = parte.replace(/[.,;:!?)\]]+$/, '');
            var resto = parte.slice(limpio.length);
            var ok = false;
            try { var u = new URL(limpio); ok = u.protocol === 'https:' || u.protocol === 'http:'; } catch { ok = false; }
            if (ok) p.appendChild(h('a', { href: limpio, rel: 'nofollow ugc noopener noreferrer', target: '_blank', text: limpio }));
            else p.appendChild(document.createTextNode(limpio));
            if (resto) p.appendChild(document.createTextNode(resto));
          } else if (parte) {
            p.appendChild(document.createTextNode(parte));
          }
        });
      });
      cont.appendChild(p);
    });
    return cont;
  }

  function fecha(iso) {
    if (!iso) return '';
    try {
      var d = new Date(iso), ahora = Date.now(), seg = (ahora - d.getTime()) / 1000;
      if (seg < 60) return 'recién';
      if (seg < 3600) return 'hace ' + Math.floor(seg / 60) + ' min';
      if (seg < 86400) return 'hace ' + Math.floor(seg / 3600) + ' h';
      return d.toLocaleDateString('es-AR', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch { return ''; }
  }
  function autorTxt(nombre, profesion, rol) {
    return nombre + (PROFESIONES[profesion] ? ' · ' + PROFESIONES[profesion] : '') + (rol === 'admin' || rol === 'moderador' ? ' · Moderador' : '');
  }
  function motivosTxt(lista) {
    return (lista || []).map(function (m) { return MOTIVOS[m] || m; }).join('; ');
  }
  function estadoChip(estado) {
    if (estado === 'revision') return h('span', { class: 'foro-chip foro-chip-espera', text: 'En revisión' });
    if (estado === 'oculto') return h('span', { class: 'foro-chip foro-chip-mal', text: 'Oculto' });
    if (estado === 'rechazado') return h('span', { class: 'foro-chip foro-chip-mal', text: 'No publicado' });
    return null;
  }
  function cargarScript(src) {
    return new Promise(function (ok, mal) {
      var s = document.createElement('script');
      s.src = src; s.async = true;
      s.onload = function () { ok(); };
      s.onerror = function () { mal(new Error('No se pudo cargar ' + src)); };
      document.head.appendChild(s);
    });
  }
  function cargarCss() {
    if (document.querySelector('link[href*="inser-foro.css"]')) return;
    document.head.appendChild(h('link', { rel: 'stylesheet', href: BASE + 'inser-foro.css?v=' + VERSION }));
  }
  function msg(el, texto, tipo) {
    vaciar(el);
    if (!texto) return;
    el.appendChild(h('div', { class: 'foro-alerta' + (tipo ? ' foro-alerta-' + tipo : ''), role: tipo === 'mal' ? 'alert' : 'status', text: texto }));
  }

  // ------------------------------------------------------------------
  // Datos: lectura directa (RLS) y escritura por /api/foro
  // ------------------------------------------------------------------
  function tokenActual() { return E.sesion && E.sesion.access_token; }

  function leer(tabla, params) {
    var qs = Object.keys(params).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]); }).join('&');
    return fetch(E.cfg.supabaseUrl + '/rest/v1/' + tabla + '?' + qs, {
      headers: { apikey: E.cfg.anonKey, Authorization: 'Bearer ' + (tokenActual() || E.cfg.anonKey), Accept: 'application/json' },
    }).then(function (r) {
      if (r.status === 401 && tokenActual()) { E.sesion = null; return leer(tabla, params); }
      if (!r.ok) throw new Error('No se pudo leer el foro. Probá de nuevo en un rato.');
      return r.json();
    });
  }

  function api(accion, datos) {
    var cuerpo = Object.assign({ accion: accion }, datos || {});
    return refrescarSesion().then(function () {
      if (!tokenActual()) throw new Error('Tu sesión venció. Volvé a entrar.');
      return fetch('/api/foro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tokenActual() },
        body: JSON.stringify(cuerpo),
      });
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok || !j.ok) {
          var e = new Error(j.mensaje || 'Algo falló. Probá de nuevo.');
          e.codigo = j.error;
          throw e;
        }
        return j.datos;
      });
    });
  }

  // ------------------------------------------------------------------
  // Sesión (Supabase Auth, se carga solo si hace falta)
  // ------------------------------------------------------------------
  function haySesionGuardada() {
    try {
      if (localStorage.getItem(STORAGE)) return true;
      if (/[?&]code=/.test(location.search) && localStorage.getItem(STORAGE + '-code-verifier')) return true;
      if (/[?&#](error_description|access_token)=/.test(location.search + location.hash)) return true;
    } catch { /* sin localStorage */ }
    return false;
  }

  var _sbPromesa = null;
  function iniciarSupabase() {
    if (_sbPromesa) return _sbPromesa;
    _sbPromesa = (window.supabase && window.supabase.createClient ? Promise.resolve() : cargarScript(BASE + 'vendor/supabase.js?v=' + VERSION))
      .then(function () {
        E.sb = window.supabase.createClient(E.cfg.supabaseUrl, E.cfg.anonKey, {
          auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: STORAGE },
        });
        E.sb.auth.onAuthStateChange(function (evento, sesion) {
          var antes = tokenActual();
          E.sesion = sesion || null;
          if (evento === 'SIGNED_OUT' || (!antes && sesion)) {
            E.perfil = null; E.perfilCargado = false;
            cargarPerfil().then(redibujarCuenta);
          }
        });
        return E.sb.auth.getSession();
      })
      .then(function (r) {
        E.sesion = (r && r.data && r.data.session) || null;
        limpiarUrl();
        return E.sb;
      });
    return _sbPromesa;
  }
  function limpiarUrl() {
    try {
      if (/[?&](code|error|error_description)=/.test(location.search)) {
        var u = new URL(location.href);
        ['code', 'error', 'error_code', 'error_description'].forEach(function (k) { u.searchParams.delete(k); });
        history.replaceState(null, '', u.pathname + u.search + (u.hash || ''));
      }
    } catch { /* nada */ }
  }
  function refrescarSesion() {
    if (!E.sb) return Promise.resolve();
    return E.sb.auth.getSession().then(function (r) { E.sesion = (r && r.data && r.data.session) || null; });
  }
  function cargarPerfil() {
    if (!E.sb || !E.sesion) { E.perfil = null; E.perfilCargado = true; return Promise.resolve(null); }
    return E.sb.from('foro_perfiles').select('nombre_publico, profesion, rol, avisos_mail, reglas_version, aprobadas, sancion, sancion_hasta').maybeSingle()
      .then(function (r) { E.perfil = (r && r.data) || null; E.perfilCargado = true; return E.perfil; });
  }
  function esModerador() { return !!(E.perfil && (E.perfil.rol === 'moderador' || E.perfil.rol === 'admin')); }
  function urlVuelta() {
    var u = new URL(location.href);
    u.hash = '';
    ['code', 'error', 'error_code', 'error_description'].forEach(function (k) { u.searchParams.delete(k); });
    return u.toString();
  }

  // ------------------------------------------------------------------
  // Cloudflare Turnstile
  // ------------------------------------------------------------------
  var _tsPromesa = null;
  function cargarTurnstile() {
    if (!E.cfg.turnstileSiteKey) return Promise.reject(new Error('La verificación anti-robots todavía no está configurada.'));
    if (window.turnstile) return Promise.resolve();
    if (!_tsPromesa) _tsPromesa = cargarScript('https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit');
    return _tsPromesa;
  }
  // Devuelve { obtener(): Promise<token>, reiniciar() }
  function turnstileEn(cont, accion) {
    var token = null, widget = null, esperando = [];
    cargarTurnstile().then(function () {
      widget = window.turnstile.render(cont, {
        sitekey: E.cfg.turnstileSiteKey, action: accion, language: 'es', appearance: 'interaction-only',
        callback: function (t) { token = t; esperando.splice(0).forEach(function (f) { f(t); }); },
        'expired-callback': function () { token = null; },
        'error-callback': function () { token = null; },
      });
    }).catch(function (e) { msg(cont, e.message, 'mal'); });
    return {
      obtener: function () {
        if (token) return Promise.resolve(token);
        return new Promise(function (ok, mal) {
          esperando.push(ok);
          setTimeout(function () { mal(new Error('No pudimos comprobar que no sos un robot. Esperá unos segundos y probá de nuevo.')); }, 20000);
        });
      },
      reiniciar: function () { token = null; if (widget != null && window.turnstile) window.turnstile.reset(widget); },
    };
  }

  // ------------------------------------------------------------------
  // Montaje
  // ------------------------------------------------------------------
  function hidratado() {
    var root = document.getElementById('root');
    if (!root) return true;
    var keys = Object.keys(root), esReact = false;
    for (var i = 0; i < keys.length; i++) if (keys[i].indexOf('__reactContainer') === 0) esReact = true;
    if (!esReact) return false;
    var ultimo = root.querySelector('section:last-of-type') || root.lastElementChild;
    if (!ultimo) return true;
    var lk = Object.keys(ultimo);
    for (var j = 0; j < lk.length; j++) if (lk[j].indexOf('__reactFiber') === 0) return true;
    return false;
  }

  function anclaEbook() {
    var sels = ANTES.split(',');
    for (var i = 0; i < sels.length; i++) {
      try { var a = document.querySelector(sels[i].trim()); if (a) return a; } catch { /* selector inválido */ }
    }
    return null;
  }

  function montarEbook() {
    if (!E.raiz) E.raiz = h('section', { class: 'inser-foro', id: 'foro', 'aria-labelledby': 'foro-titulo' });
    if (E.raiz.isConnected) return;
    var ancla = anclaEbook();
    if (ancla && ancla.parentNode) ancla.parentNode.insertBefore(E.raiz, ancla);
    else (document.querySelector('main') || document.body).appendChild(E.raiz);
  }

  function capitulosDelEbook() {
    if (dataset.capitulos) return dataset.capitulos.split('|').map(function (s) { return s.trim(); }).filter(Boolean);
    var vistos = {}, out = [];
    document.querySelectorAll('header nav a[href^="#"], nav[aria-label] a[href^="#"]').forEach(function (a) {
      var t = (a.textContent || '').trim();
      if (!t || /^(inicio|contacto|foro)$/i.test(t) || vistos[t]) return;
      vistos[t] = 1; out.push(t.slice(0, 80));
    });
    return out;
  }

  function arrancar() {
    cargarCss();
    fetch('/api/foro?accion=config').then(function (r) {
      if (!r.ok) throw new Error('config');
      return r.json();
    }).then(function (cfg) {
      if (!cfg || !cfg.supabaseUrl || !cfg.anonKey) throw new Error('config');
      E.cfg = cfg;
      return haySesionGuardada() ? iniciarSupabase().then(cargarPerfil) : null;
    }).then(function () {
      if (MODO === 'ebook') return iniciarEbook();
      if (MODO === 'portada') return iniciarPortada();
      if (MODO === 'tema') return iniciarTema();
      if (MODO === 'moderar') return iniciarModeracion();
    }).catch(function () {
      // Sin configuración (por ejemplo, antes de conectar Supabase) el foro no se muestra en los ebooks.
      if (MODO !== 'ebook') {
        var c = document.getElementById('foro-app') || document.getElementById('foro-interactivo');
        if (c) msg(c, 'El foro no está disponible en este momento. Probá de nuevo en un rato.', 'mal');
      }
    });
  }

  // ------------------------------------------------------------------
  // Cabecera y cuenta
  // ------------------------------------------------------------------
  var _cuentaEl = null;
  function cabecera(eyebrow, titulo, descripcion) {
    _cuentaEl = h('div', { class: 'foro-cuenta' });
    redibujarCuenta();
    return h('div', { class: 'foro-cab' },
      h('div', null, h('span', { class: 'foro-eyebrow', text: eyebrow }), h('h2', { id: 'foro-titulo', text: titulo }),
        descripcion ? h('p', { text: descripcion }) : null),
      _cuentaEl);
  }
  function redibujarCuenta() {
    if (!_cuentaEl) return;
    vaciar(_cuentaEl);
    if (E.sesion && E.perfil) {
      _cuentaEl.appendChild(h('span', { text: 'Entraste como ' + E.perfil.nombre_publico }));
      _cuentaEl.appendChild(h('button', { type: 'button', class: 'foro-link', text: 'Mi cuenta', onclick: abrirCuenta }));
      if (esModerador() && MODO !== 'moderar') _cuentaEl.appendChild(h('a', { class: 'foro-link', href: BASE + 'moderar', text: 'Moderación' }));
    } else if (E.sesion) {
      _cuentaEl.appendChild(h('button', { type: 'button', class: 'foro-link', text: 'Completar mi perfil', onclick: function () { abrirPanel(formPerfil()); } }));
      _cuentaEl.appendChild(h('button', { type: 'button', class: 'foro-link', text: 'Salir', onclick: salir }));
    } else {
      _cuentaEl.appendChild(h('button', { type: 'button', class: 'foro-btn foro-btn-sec foro-btn-chico', text: 'Entrar para participar', onclick: function () { abrirPanel(panelEntrar()); } }));
    }
  }

  var _panel = null;
  function abrirPanel(contenido) {
    if (!_panel) return;
    vaciar(_panel);
    _panel.appendChild(contenido);
    var foco = contenido.querySelector('input, textarea, select, button');
    contenido.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    if (foco) setTimeout(function () { foco.focus(); }, 250);
  }
  function cerrarPanel() { if (_panel) vaciar(_panel); }

  // Pide sesión y perfil antes de una acción; si falta algo, abre el panel que corresponde.
  function requierePerfil(accion) {
    var siguiente = function () {
      if (!E.sesion) { abrirPanel(panelEntrar()); return; }
      if (!E.perfil) { abrirPanel(formPerfil(accion)); return; }
      if (E.perfil.sancion === 'suspendido' && (!E.perfil.sancion_hasta || new Date(E.perfil.sancion_hasta) > new Date())) {
        abrirPanel(h('div', { class: 'foro-form' }, h('p', { text: 'Tu cuenta está suspendida en el foro por ahora.' })));
        return;
      }
      accion();
    };
    if (E.sb || haySesionGuardada()) iniciarSupabase().then(function () { return E.perfilCargado ? null : cargarPerfil(); }).then(siguiente);
    else siguiente();
  }

  function panelEntrar() {
    var estado = h('p', { class: 'foro-estado', 'aria-live': 'polite' });
    var email = h('input', { type: 'email', id: 'foro-email', autocomplete: 'email', maxlength: '200', required: true });
    var tsCont = h('div', { class: 'foro-turnstile' });
    var ts = null;
    var btnMail = h('button', { type: 'submit', class: 'foro-btn', text: 'Mandarme el enlace' });
    var form = h('form', {
      class: 'foro-entrar', novalidate: true,
      onsubmit: function (ev) {
        ev.preventDefault();
        var correo = email.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo)) { msg(estado, 'Revisá el mail.', 'mal'); return; }
        btnMail.disabled = true;
        msg(estado, 'Enviando…');
        (ts ? ts.obtener() : Promise.resolve(undefined)).then(function (token) {
          return iniciarSupabase().then(function (sb) {
            return sb.auth.signInWithOtp({ email: correo, options: { emailRedirectTo: urlVuelta(), shouldCreateUser: true, captchaToken: token } });
          });
        }).then(function (r) {
          if (r && r.error) throw r.error;
          msg(estado, 'Listo. Te mandamos un enlace a ' + correo + '. Abrilo en este mismo navegador para entrar.', 'ok');
        }).catch(function () {
          msg(estado, 'No pudimos mandar el enlace. Esperá un minuto y probá de nuevo, o entrá con Google.', 'mal');
          if (ts) ts.reiniciar();
        }).then(function () { btnMail.disabled = false; });
      },
    },
      h('label', { for: 'foro-email', class: 'foro-campo' }, h('span', { text: 'Tu mail' })),
      email, tsCont, btnMail);
    var google = h('button', {
      type: 'button', class: 'foro-google',
      html: '<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg><span>Entrar con Google</span>',
      onclick: function () {
        msg(estado, 'Te llevamos a Google…');
        iniciarSupabase().then(function (sb) {
          return sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: urlVuelta() } });
        }).then(function (r) { if (r && r.error) throw r.error; }).catch(function () { msg(estado, 'No pudimos abrir Google. Probá con el enlace por mail.', 'mal'); });
      },
    });
    var cont = h('div', { class: 'foro-form' },
      h('h3', { text: 'Entrar para participar' }),
      h('p', { class: 'foro-campo', text: 'Leer es libre. Para preguntar, responder o votar necesitás una cuenta gratis.' }),
      google, h('div', { class: 'foro-separador', text: 'o con un enlace por mail' }), form, estado,
      h('button', { type: 'button', class: 'foro-link', text: 'Cancelar', onclick: cerrarPanel }));
    // Turnstile para el enlace por mail (Supabase Auth lo exige si está activado)
    if (E.cfg.turnstileSiteKey) setTimeout(function () { ts = turnstileEn(tsCont, 'entrar'); }, 0);
    return cont;
  }

  function listaReglas() {
    return h('ol', { class: 'foro-reglas' }, REGLAS.map(function (r) { return h('li', { text: r }); }));
  }

  function formPerfil(despues) {
    var p = E.perfil || {};
    var estado = h('p', { class: 'foro-estado', 'aria-live': 'polite' });
    var nombre = h('input', { type: 'text', id: 'foro-nombre', maxlength: '60', autocomplete: 'name', value: p.nombre_publico || '' });
    var prof = h('select', { id: 'foro-prof' }, h('option', { value: '', text: 'Elegí…' }),
      Object.keys(PROFESIONES).map(function (k) { return h('option', { value: k, text: PROFESIONES[k], selected: p.profesion === k }); }));
    var avisos = h('input', { type: 'checkbox', id: 'foro-avisos', checked: p.avisos_mail !== false });
    var acepta = h('input', { type: 'checkbox', id: 'foro-acepta', checked: !!p.reglas_version && p.reglas_version === E.cfg.reglasVersion });
    var tsCont = h('div', { class: 'foro-turnstile' });
    var ts = turnstileEn(tsCont, 'registrar');
    var btn = h('button', { type: 'submit', class: 'foro-btn', text: E.perfil ? 'Guardar' : 'Crear mi perfil' });
    return h('form', {
      class: 'foro-form', novalidate: true,
      onsubmit: function (ev) {
        ev.preventDefault();
        if (nombre.value.trim().length < 3) { msg(estado, 'Escribí tu nombre y apellido.', 'mal'); return; }
        if (!prof.value) { msg(estado, 'Elegí tu profesión.', 'mal'); return; }
        if (!acepta.checked) { msg(estado, 'Para participar hay que aceptar las reglas.', 'mal'); return; }
        btn.disabled = true; msg(estado, 'Guardando…');
        ts.obtener().then(function (token) {
          return api('registrar', { nombre: nombre.value, profesion: prof.value, avisos_mail: avisos.checked, acepta_reglas: true, turnstile: token });
        }).then(function () { return cargarPerfil(); }).then(function () {
          redibujarCuenta(); cerrarPanel();
          if (typeof despues === 'function') despues();
        }).catch(function (e) { msg(estado, e.message, 'mal'); ts.reiniciar(); }).then(function () { btn.disabled = false; });
      },
    },
      h('h3', { text: E.perfil ? 'Tu perfil' : 'Un paso más: tu perfil' }),
      h('div', { class: 'foro-fila' },
        h('div', { class: 'foro-campo' }, h('label', { for: 'foro-nombre', text: 'Nombre y apellido (se muestra en lo que publicás)' }), nombre),
        h('div', { class: 'foro-campo' }, h('label', { for: 'foro-prof', text: 'Profesión (declarada por vos)' }), prof)),
      h('div', { class: 'foro-campo' }, h('span', { class: 'foro-campo', text: 'Reglas del foro' }), listaReglas()),
      h('label', { class: 'foro-check', for: 'foro-acepta' }, acepta,
        h('span', null, 'Leí y acepto las reglas, las ', h('a', { href: BASE + 'reglas', target: '_blank', rel: 'noopener', text: 'condiciones y la política de privacidad' }),
          '. Soy profesional de la salud o estudiante, mayor de 18 años.')),
      h('label', { class: 'foro-check', for: 'foro-avisos' }, avisos, h('span', { text: 'Avisarme por mail cuando respondan mis temas o se revise lo que publiqué.' })),
      tsCont, h('div', { class: 'foro-acciones' }, btn, h('button', { type: 'button', class: 'foro-link', text: 'Cancelar', onclick: cerrarPanel })), estado);
  }

  function abrirCuenta() {
    var estado = h('p', { class: 'foro-estado', 'aria-live': 'polite' });
    var confirma = h('input', { type: 'text', id: 'foro-borrar', maxlength: '10', placeholder: 'BORRAR', autocomplete: 'off' });
    abrirPanel(h('div', { class: 'foro-form' },
      h('h3', { text: 'Mi cuenta' }),
      h('p', { text: E.perfil.nombre_publico + ' · ' + (PROFESIONES[E.perfil.profesion] || '') }),
      h('div', { class: 'foro-acciones' },
        h('button', { type: 'button', class: 'foro-btn foro-btn-sec foro-btn-chico', text: 'Editar perfil y avisos', onclick: function () { abrirPanel(formPerfil()); } }),
        h('button', {
          type: 'button', class: 'foro-btn foro-btn-sec foro-btn-chico', text: 'Bajar mis datos',
          onclick: function () {
            api('exportar').then(function (d) {
              var blob = new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' });
              var a = h('a', { href: URL.createObjectURL(blob), download: 'mis-datos-foro-inser.json' });
              document.body.appendChild(a); a.click(); a.remove();
            }).catch(function (e) { msg(estado, e.message, 'mal'); });
          },
        }),
        h('button', { type: 'button', class: 'foro-btn foro-btn-sec foro-btn-chico', text: 'Salir', onclick: salir })),
      h('details', null, h('summary', { text: 'Borrar mi cuenta del foro' }),
        h('p', { text: 'Se borran tu perfil y todo lo que publicaste. Si un tema tuyo tiene respuestas de otros, queda sin tu nombre ni tu texto. No se puede deshacer.' }),
        h('div', { class: 'foro-campo' }, h('label', { for: 'foro-borrar', text: 'Escribí BORRAR para confirmar' }), confirma),
        h('button', {
          type: 'button', class: 'foro-btn foro-btn-chico', text: 'Borrar mi cuenta',
          onclick: function () {
            if (confirma.value.trim() !== 'BORRAR') { msg(estado, 'Escribí BORRAR para confirmar.', 'mal'); return; }
            api('borrar_cuenta', { confirmo: 'BORRAR' }).then(function () { return salir(); })
              .then(function () { msg(estado, 'Tu cuenta del foro se borró.', 'ok'); }).catch(function (e) { msg(estado, e.message, 'mal'); });
          },
        })),
      estado, h('button', { type: 'button', class: 'foro-link', text: 'Cerrar', onclick: cerrarPanel })));
  }

  function salir() {
    return (E.sb ? E.sb.auth.signOut() : Promise.resolve()).catch(function () {}).then(function () {
      E.sesion = null; E.perfil = null; redibujarCuenta(); cerrarPanel(); recargarVista();
    });
  }

  // ------------------------------------------------------------------
  // Foro: lista de temas
  // ------------------------------------------------------------------
  var _vista = null; // contenedor principal (lista o detalle)
  var _recargar = function () {};
  function recargarVista() { _recargar(); }

  function piedeForo() {
    return h('div', { class: 'foro-pie' },
      h('details', null, h('summary', { text: 'Reglas del foro' }), listaReglas(),
        h('p', null, h('a', { href: BASE + 'reglas', text: 'Condiciones y privacidad' }))),
      h('p', { text: AVISO_LEGAL }));
  }

  function cargarForo(slug) {
    return leer('foro_foros', { select: 'id,slug,tipo,ebook_slug,titulo,descripcion,pregunta_disparadora,estado', slug: 'eq.' + slug, limit: 1 })
      .then(function (r) { return r[0] || null; });
  }

  function dibujarForo(cont, foro) {
    E.foro = foro;
    vaciar(cont);
    _panel = h('div', { class: 'foro-panel' });
    _vista = h('div');
    var abierto = foro.estado === 'activo';
    var btnNuevo = abierto ? h('button', { type: 'button', class: 'foro-btn', text: 'Nueva pregunta o charla', onclick: function () { requierePerfil(function () { abrirPanel(formTema()); }); } }) : null;
    var selCap = E.capitulos.length ? h('select', { 'aria-label': 'Filtrar por capítulo', onchange: function (ev) { E.filtros.capitulo = ev.target.value; E.pagina = 0; listar(); } },
      h('option', { value: '', text: 'Todos los capítulos' }), E.capitulos.map(function (c) { return h('option', { value: c, text: c }); })) : null;
    var selTipo = h('select', { 'aria-label': 'Filtrar por tipo', onchange: function (ev) { E.filtros.tipo = ev.target.value; E.pagina = 0; listar(); } },
      h('option', { value: '', text: 'Preguntas y charlas' }), h('option', { value: 'pregunta', text: 'Solo preguntas' }), h('option', { value: 'charla', text: 'Solo charlas' }));
    var selOrden = h('select', { 'aria-label': 'Orden', onchange: function (ev) { E.filtros.orden = ev.target.value; E.pagina = 0; listar(); } },
      h('option', { value: 'actividad', text: 'Con actividad reciente' }), h('option', { value: 'nuevos', text: 'Más nuevos' }), h('option', { value: 'sin', text: 'Sin respuesta' }));
    var cuerpo = h('div', { class: 'foro-cuerpo' },
      foro.pregunta_disparadora ? h('div', { class: 'foro-alerta foro-alerta-ok' }, h('strong', { text: 'Para arrancar: ' }), foro.pregunta_disparadora) : null,
      h('div', { class: 'foro-filtros' }, btnNuevo, selCap, selTipo, selOrden),
      abierto ? null : h('p', { class: 'foro-alerta', text: 'Este foro está cerrado: se puede leer, pero no publicar.' }),
      _panel, _vista);
    cont.appendChild(cabecera(foro.tipo === 'ebook' ? 'FORO DEL EBOOK' : foro.tipo === 'general' ? 'FORO GENERAL DE LA ACADEMIA' : 'FORO DE LA COMUNIDAD',
      foro.tipo === 'ebook' ? 'Preguntas y casos: ' + foro.titulo : foro.titulo,
      foro.descripcion || 'Preguntá, respondé y compartí casos sin datos de pacientes. Las mejores respuestas quedan arriba.'));
    cont.appendChild(cuerpo);
    cont.appendChild(piedeForo());
    _recargar = listar;
    listar();
  }

  var POR_PAGINA = 20;
  function listar() {
    if (!_vista || !E.foro) return;
    vaciar(_vista).appendChild(h('p', { class: 'foro-vacio', text: 'Cargando…' }));
    var p = {
      select: 'id,titulo,tipo,capitulo,autor_nombre,autor_profesion,autor_rol,estado,respuestas_count,respuesta_marcada_id,fijado,cerrado,retirado,actividad_at,publicado_at,created_at,autor_id',
      foro_id: 'eq.' + E.foro.id, limit: POR_PAGINA + 1, offset: E.pagina * POR_PAGINA,
    };
    if (E.filtros.capitulo) p.capitulo = 'eq.' + E.filtros.capitulo;
    if (E.filtros.tipo) p.tipo = 'eq.' + E.filtros.tipo;
    if (E.filtros.orden === 'sin') p.respuestas_count = 'eq.0';
    p.order = E.filtros.orden === 'nuevos' ? 'fijado.desc,created_at.desc' : 'fijado.desc,actividad_at.desc';
    leer('foro_temas', p).then(function (temas) {
      vaciar(_vista);
      var hayMas = temas.length > POR_PAGINA;
      temas = temas.slice(0, POR_PAGINA);
      if (!temas.length) {
        _vista.appendChild(h('p', { class: 'foro-vacio', text: E.pagina ? 'No hay más temas.' : 'Todavía no hay temas. ¡Abrí el primero!' }));
        return;
      }
      _vista.appendChild(h('ul', { class: 'foro-lista' }, temas.map(itemTema)));
      var nav = h('div', { class: 'foro-acciones' });
      if (E.pagina) nav.appendChild(h('button', { type: 'button', class: 'foro-btn foro-btn-sec foro-btn-chico', text: 'Anteriores', onclick: function () { E.pagina--; listar(); } }));
      if (hayMas) nav.appendChild(h('button', { type: 'button', class: 'foro-btn foro-btn-sec foro-btn-chico', text: 'Ver más temas', onclick: function () { E.pagina++; listar(); } }));
      _vista.appendChild(nav);
    }).catch(function (e) { msg(_vista, e.message, 'mal'); });
  }

  function itemTema(t) {
    var sub = [autorTxt(t.autor_nombre, t.autor_profesion, t.autor_rol), fecha(t.publicado_at || t.created_at)];
    if (t.capitulo) sub.unshift(t.capitulo);
    return h('li', { class: 'foro-item' },
      h('button', { type: 'button', class: 'foro-item-boton', 'aria-label': 'Abrir: ' + t.titulo, onclick: function () { abrirTema(t.id); } },
        h('span', { class: 'foro-item-titulo' },
          t.fijado ? h('span', { class: 'foro-chip', text: 'Fijado' }) : null,
          t.respuesta_marcada_id ? h('span', { class: 'foro-chip foro-chip-ok', text: 'Resuelta' }) : null,
          estadoChip(t.estado), t.tipo === 'charla' ? h('span', { class: 'foro-chip', text: 'Charla' }) : null,
          t.titulo),
        h('span', { class: 'foro-item-sub', text: sub.join(' · ') }),
        h('span', { class: 'foro-item-cuenta' }, h('strong', { text: String(t.respuestas_count) }), t.respuestas_count === 1 ? 'respuesta' : 'respuestas')));
  }

  // ------------------------------------------------------------------
  // Detalle de un tema
  // ------------------------------------------------------------------
  function abrirTema(id) {
    if (!UUID.test(id)) return;
    vaciar(_vista).appendChild(h('p', { class: 'foro-vacio', text: 'Cargando…' }));
    cerrarPanel();
    var raizTop = E.raiz || _vista;
    if (raizTop.scrollIntoView) raizTop.scrollIntoView({ block: 'start', behavior: 'smooth' });
    _recargar = function () { abrirTema(id); };
    Promise.all([
      leer('foro_temas', { select: '*', id: 'eq.' + id, limit: 1 }),
      leer('foro_respuestas', { select: 'id,tema_id,autor_id,autor_nombre,autor_profesion,autor_rol,cuerpo,estado,motivo_revision,nota_moderador,votos,created_at,publicado_at,editado_at', tema_id: 'eq.' + id, order: 'created_at.asc', limit: 500 }),
    ]).then(function (r) {
      var t = r[0][0];
      if (!t) { msg(_vista, 'Este tema no está disponible (puede estar en revisión o retirado).'); return; }
      var resp = r[1];
      var ids = resp.filter(function (x) { return x.estado === 'publicado'; }).map(function (x) { return x.id; });
      var misVotos = (E.sb && E.sesion && ids.length)
        ? E.sb.from('foro_votos').select('respuesta_id').in('respuesta_id', ids).then(function (v) { return (v.data || []).map(function (x) { return x.respuesta_id; }); })
        : Promise.resolve([]);
      return misVotos.then(function (votados) { dibujarTema(t, resp, votados); });
    }).catch(function (e) { msg(_vista, e.message, 'mal'); });
  }

  function esMio(autorId) { return !!(E.sesion && E.sesion.user && autorId && autorId === E.sesion.user.id); }

  function dibujarTema(t, resp, votados) {
    vaciar(_vista);
    var estado = h('p', { class: 'foro-estado', 'aria-live': 'polite' });
    var volver = MODO === 'tema' ? null : h('button', { type: 'button', class: 'foro-link', text: '← Volver a los temas', onclick: function () { _recargar = listar; listar(); } });
    var acciones = h('div', { class: 'foro-acciones' });
    if (MODO !== 'tema') acciones.appendChild(h('a', { class: 'foro-link', href: BASE + 'tema/' + t.id, text: 'Enlace al tema' }));
    if (esMio(t.autor_id) && !t.retirado && (t.estado === 'publicado' || t.estado === 'revision')) {
      acciones.appendChild(h('button', { type: 'button', class: 'foro-link', text: 'Editar', onclick: function () { abrirPanel(formEditar('tema', t)); } }));
      acciones.appendChild(h('button', { type: 'button', class: 'foro-link foro-link-peligro', text: 'Borrar', onclick: function () { borrarPropio('tema', t.id, estado); } }));
    }
    if (!esMio(t.autor_id) && t.estado === 'publicado' && !t.retirado) {
      acciones.appendChild(h('button', { type: 'button', class: 'foro-link', text: 'Reportar', onclick: function () { requierePerfil(function () { abrirPanel(formReporte('tema', t.id)); }); } }));
    }
    if (esModerador() && t.estado === 'publicado') {
      acciones.appendChild(h('button', { type: 'button', class: 'foro-link', text: t.fijado ? 'Desfijar' : 'Fijar', onclick: function () { moderar(t.fijado ? 'desfijar' : 'fijar', 'tema', t.id, null, estado); } }));
      acciones.appendChild(h('button', { type: 'button', class: 'foro-link', text: t.cerrado ? 'Reabrir' : 'Cerrar', onclick: function () { moderar(t.cerrado ? 'abrir' : 'cerrar', 'tema', t.id, null, estado); } }));
      acciones.appendChild(h('button', { type: 'button', class: 'foro-link foro-link-peligro', text: 'Ocultar', onclick: function () { var n = prompt('Motivo para ocultarlo (lo ve el autor):', ''); if (n !== null) moderar('ocultar', 'tema', t.id, n, estado); } }));
    }
    var avisoAutor = null;
    if (t.estado !== 'publicado') {
      avisoAutor = h('div', { class: 'foro-alerta' + (t.estado === 'revision' ? '' : ' foro-alerta-mal') },
        t.estado === 'revision' ? 'Esto lo ves solo vos: está esperando revisión' + (t.motivo_revision && t.motivo_revision.length ? ' (' + motivosTxt(t.motivo_revision) + ').' : '.')
          : t.estado === 'oculto' ? 'Está oculto' + (t.nota_moderador ? ': ' + t.nota_moderador : '.') : 'No se publicó' + (t.nota_moderador ? ': ' + t.nota_moderador : '.'));
    }
    var orden = resp.slice().sort(function (a, b) {
      if (a.id === t.respuesta_marcada_id) return -1;
      if (b.id === t.respuesta_marcada_id) return 1;
      if ((a.estado === 'publicado') !== (b.estado === 'publicado')) return a.estado === 'publicado' ? -1 : 1;
      return (b.votos - a.votos) || String(a.created_at).localeCompare(String(b.created_at));
    });
    var publicadas = resp.filter(function (x) { return x.estado === 'publicado'; }).length;
    var puedeMarcar = t.tipo === 'pregunta' && t.estado === 'publicado' && !t.retirado && (esModerador() || (esMio(t.autor_id) && t.marcada_por !== 'moderador'));
    var art = h('article', { class: 'foro-detalle' },
      volver,
      h('span', { class: 'foro-eyebrow', text: (t.tipo === 'pregunta' ? 'PREGUNTA' : 'CHARLA') + (t.capitulo ? ' · ' + t.capitulo : '') }),
      h(MODO === 'tema' ? 'h2' : 'h3', null, estadoChip(t.estado), t.titulo),
      h('div', { class: 'foro-meta', text: autorTxt(t.autor_nombre, t.autor_profesion, t.autor_rol) + ' · ' + fecha(t.publicado_at || t.created_at) + (t.editado_at ? ' · editado' : '') + (t.cerrado ? ' · cerrado' : '') }),
      avisoAutor,
      t.retirado ? h('p', null, h('em', { text: 'El autor retiró este tema. Las respuestas quedan para quien las necesite.' })) : textoRico(t.cuerpo),
      acciones, estado,
      h('h4', { text: publicadas + (publicadas === 1 ? ' respuesta' : ' respuestas') }),
      orden.map(function (r) { return itemRespuesta(t, r, votados.indexOf(r.id) >= 0, puedeMarcar); }));
    _vista.appendChild(art);
    if (t.estado === 'publicado' && !t.cerrado && E.foro && E.foro.estado === 'activo') {
      var cajaResp = h('div');
      var btn = h('button', { type: 'button', class: 'foro-btn', text: 'Responder', onclick: function () { requierePerfil(function () { vaciar(cajaResp).appendChild(formRespuesta(t)); }); } });
      cajaResp.appendChild(btn);
      _vista.appendChild(cajaResp);
    } else if (t.cerrado) {
      _vista.appendChild(h('p', { class: 'foro-vacio', text: 'Este tema está cerrado a nuevas respuestas.' }));
    }
  }

  function itemRespuesta(t, r, votado, puedeMarcar) {
    var estado = h('p', { class: 'foro-estado', 'aria-live': 'polite' });
    var marcada = r.id === t.respuesta_marcada_id;
    var acciones = h('div', { class: 'foro-acciones' });
    if (r.estado === 'publicado') {
      var votos = h('span', { text: String(r.votos) });
      var bVoto = h('button', {
        type: 'button', class: 'foro-voto', 'aria-pressed': votado ? 'true' : 'false', title: 'Me sirvió', disabled: esMio(r.autor_id),
        onclick: function () {
          requierePerfil(function () {
            var nuevo = bVoto.getAttribute('aria-pressed') !== 'true';
            bVoto.disabled = true;
            api('votar', { respuesta_id: r.id, voto: nuevo }).then(function (d) {
              votos.textContent = String(d.votos);
              bVoto.setAttribute('aria-pressed', d.votado ? 'true' : 'false');
            }).catch(function (e) { msg(estado, e.message, 'mal'); }).then(function () { bVoto.disabled = false; });
          });
        },
      }, h('span', { 'aria-hidden': 'true', text: '▲' }), 'Me sirvió ', votos);
      acciones.appendChild(bVoto);
      if (puedeMarcar) {
        acciones.appendChild(h('button', {
          type: 'button', class: 'foro-link', text: marcada ? 'Quitar destacada' : 'Marcar como respuesta útil',
          onclick: function () {
            api('marcar', { tema_id: t.id, respuesta_id: marcada ? null : r.id }).then(recargarVista).catch(function (e) { msg(estado, e.message, 'mal'); });
          },
        }));
      }
      if (!esMio(r.autor_id)) acciones.appendChild(h('button', { type: 'button', class: 'foro-link', text: 'Reportar', onclick: function () { requierePerfil(function () { abrirPanel(formReporte('respuesta', r.id)); }); } }));
      if (esModerador()) acciones.appendChild(h('button', { type: 'button', class: 'foro-link foro-link-peligro', text: 'Ocultar', onclick: function () { var n = prompt('Motivo para ocultarla (lo ve el autor):', ''); if (n !== null) moderar('ocultar', 'respuesta', r.id, n, estado); } }));
    }
    if (esMio(r.autor_id) && (r.estado === 'publicado' || r.estado === 'revision')) {
      acciones.appendChild(h('button', { type: 'button', class: 'foro-link', text: 'Editar', onclick: function () { abrirPanel(formEditar('respuesta', r)); } }));
      acciones.appendChild(h('button', { type: 'button', class: 'foro-link foro-link-peligro', text: 'Borrar', onclick: function () { borrarPropio('respuesta', r.id, estado); } }));
    }
    var aviso = null;
    if (r.estado !== 'publicado') {
      aviso = h('div', { class: 'foro-alerta' + (r.estado === 'revision' ? '' : ' foro-alerta-mal') },
        r.estado === 'revision' ? 'Esto lo ves solo vos: espera revisión' + (r.motivo_revision && r.motivo_revision.length ? ' (' + motivosTxt(r.motivo_revision) + ').' : '.')
          : r.estado === 'oculto' ? 'Está oculta' + (r.nota_moderador ? ': ' + r.nota_moderador : '.') : 'No se publicó' + (r.nota_moderador ? ': ' + r.nota_moderador : '.'));
    }
    return h('article', { class: 'foro-resp' + (marcada ? ' foro-resp-marcada' : ''), id: 'r-' + r.id },
      marcada ? h('span', { class: 'foro-sello', text: t.marcada_por === 'moderador' ? 'Respuesta destacada por el moderador' : 'Respuesta útil para quien preguntó' }) : null,
      h('div', { class: 'foro-meta' }, estadoChip(r.estado), autorTxt(r.autor_nombre, r.autor_profesion, r.autor_rol) + ' · ' + fecha(r.publicado_at || r.created_at) + (r.editado_at ? ' · editada' : '')),
      aviso, textoRico(r.cuerpo), acciones, estado);
  }

  function moderar(accion, tipo, id, nota, estadoEl) {
    return api('mod_accion', { accion_mod: accion, tipo: tipo, id: id, nota: nota || null })
      .then(recargarVista).catch(function (e) { if (estadoEl) msg(estadoEl, e.message, 'mal'); });
  }

  function borrarPropio(tipo, id, estadoEl) {
    if (!window.confirm(tipo === 'tema' ? '¿Borrar este tema? No se puede deshacer.' : '¿Borrar esta respuesta? No se puede deshacer.')) return;
    api('borrar', { tipo: tipo, id: id }).then(function () {
      if (tipo === 'tema') { _recargar = listar; if (MODO === 'tema') location.href = '/academia/foro'; else listar(); } else recargarVista();
    }).catch(function (e) { msg(estadoEl, e.message, 'mal'); });
  }

  // ------------------------------------------------------------------
  // Formularios de publicación
  // ------------------------------------------------------------------
  // Aviso previo del filtro (el definitivo es el de la base).
  function avisoFiltro(campos, caja) {
    var t = null;
    function revisar() {
      var texto = campos.map(function (c) { return c.value; }).join('\n');
      var d = detectar(texto);
      if (!d.length) { vaciar(caja); return; }
      msg(caja, 'Antes de publicar, revisá: ' + motivosTxt(d) + '. Si es un dato de un paciente, sacalo. Si lo dejás, la publicación queda en revisión hasta que el moderador la vea.');
    }
    campos.forEach(function (c) { c.addEventListener('input', function () { clearTimeout(t); t = setTimeout(revisar, 350); }); });
  }

  function resultadoPublicacion(d, estadoEl) {
    if (d.estado === 'publicado') { msg(estadoEl, '¡Publicado!', 'ok'); return; }
    msg(estadoEl, 'Recibido. Queda en revisión antes de que lo vean los demás' + (d.motivos && d.motivos.length ? ': ' + motivosTxt(d.motivos) + '.' : '.') + ' Te avisamos cuando se revise.', 'ok');
  }

  function formTema() {
    var estado = h('p', { class: 'foro-estado', 'aria-live': 'polite' });
    var alerta = h('div');
    var tipoP = h('input', { type: 'radio', name: 'foro-tipo', value: 'pregunta', id: 'foro-tipo-p', checked: true });
    var tipoC = h('input', { type: 'radio', name: 'foro-tipo', value: 'charla', id: 'foro-tipo-c' });
    var cap = E.capitulos.length ? h('select', { id: 'foro-cap' }, h('option', { value: '', text: 'General del ebook' }), E.capitulos.map(function (c) { return h('option', { value: c, text: c, selected: c === E.filtros.capitulo }); })) : null;
    var titulo = h('input', { type: 'text', id: 'foro-tit', maxlength: '140', placeholder: 'Ej.: ¿Cómo leo la curva flujo-tiempo con auto-PEEP?' });
    var cuerpo = h('textarea', { id: 'foro-cuerpo', maxlength: '8000', rows: '7', placeholder: 'Contá el contexto. Si es un caso, sin nombre, iniciales, DNI, número de historia clínica, cama ni fecha exacta.' });
    var tsCont = h('div', { class: 'foro-turnstile' });
    var ts = turnstileEn(tsCont, 'publicar-tema');
    var btn = h('button', { type: 'submit', class: 'foro-btn', text: 'Publicar' });
    avisoFiltro([titulo, cuerpo], alerta);
    return h('form', {
      class: 'foro-form', novalidate: true,
      onsubmit: function (ev) {
        ev.preventDefault();
        if (titulo.value.trim().length < 8) { msg(estado, 'El título tiene que tener al menos 8 letras.', 'mal'); return; }
        if (cuerpo.value.trim().length < 20) { msg(estado, 'Contá un poco más (al menos 20 letras).', 'mal'); return; }
        btn.disabled = true; msg(estado, 'Publicando…');
        ts.obtener().then(function (token) {
          return api('publicar_tema', { foro: E.foro.slug, capitulo: cap ? cap.value : null, tipo: tipoC.checked ? 'charla' : 'pregunta', titulo: titulo.value, cuerpo: cuerpo.value, turnstile: token });
        }).then(function (d) {
          resultadoPublicacion(d, estado);
          titulo.value = ''; cuerpo.value = ''; vaciar(alerta);
          setTimeout(function () { cerrarPanel(); abrirTema(d.id); }, d.estado === 'publicado' ? 600 : 2600);
        }).catch(function (e) { msg(estado, e.message, 'mal'); ts.reiniciar(); }).then(function () { btn.disabled = false; });
      },
    },
      h('h3', { text: 'Nueva pregunta o charla' }),
      h('fieldset', { class: 'foro-radios' }, h('legend', { class: 'foro-campo', text: 'Tipo' }),
        h('label', { for: 'foro-tipo-p' }, tipoP, 'Pregunta (se puede marcar la respuesta útil)'),
        h('label', { for: 'foro-tipo-c' }, tipoC, 'Charla o caso para discutir')),
      cap ? h('div', { class: 'foro-campo' }, h('label', { for: 'foro-cap', text: 'Capítulo' }), cap) : null,
      h('div', { class: 'foro-campo' }, h('label', { for: 'foro-tit', text: 'Título' }), titulo),
      h('div', { class: 'foro-campo' }, h('label', { for: 'foro-cuerpo', text: 'Texto' }), cuerpo, h('small', { text: 'Texto simple. Las afirmaciones clínicas fuertes, con su fuente.' })),
      alerta, tsCont, h('div', { class: 'foro-acciones' }, btn, h('button', { type: 'button', class: 'foro-link', text: 'Cancelar', onclick: cerrarPanel })), estado);
  }

  function formRespuesta(t) {
    var estado = h('p', { class: 'foro-estado', 'aria-live': 'polite' });
    var alerta = h('div');
    var cuerpo = h('textarea', { id: 'foro-resp', maxlength: '8000', rows: '6', placeholder: 'Tu respuesta. Sin datos de pacientes.' });
    var tsCont = h('div', { class: 'foro-turnstile' });
    var ts = turnstileEn(tsCont, 'publicar-respuesta');
    var btn = h('button', { type: 'submit', class: 'foro-btn', text: 'Publicar respuesta' });
    avisoFiltro([cuerpo], alerta);
    setTimeout(function () { cuerpo.focus(); }, 50);
    return h('form', {
      class: 'foro-form', novalidate: true,
      onsubmit: function (ev) {
        ev.preventDefault();
        if (cuerpo.value.trim().length < 5) { msg(estado, 'La respuesta es muy corta.', 'mal'); return; }
        btn.disabled = true; msg(estado, 'Publicando…');
        ts.obtener().then(function (token) {
          return api('publicar_respuesta', { tema_id: t.id, cuerpo: cuerpo.value, turnstile: token });
        }).then(function (d) {
          resultadoPublicacion(d, estado);
          ts.reiniciar();
          setTimeout(recargarVista, d.estado === 'publicado' ? 500 : 2600);
        }).catch(function (e) { msg(estado, e.message, 'mal'); ts.reiniciar(); }).then(function () { btn.disabled = false; });
      },
    },
      h('div', { class: 'foro-campo' }, h('label', { for: 'foro-resp', text: 'Tu respuesta' }), cuerpo), alerta, tsCont,
      h('div', { class: 'foro-acciones' }, btn), estado);
  }

  function formEditar(tipo, obj) {
    var estado = h('p', { class: 'foro-estado', 'aria-live': 'polite' });
    var alerta = h('div');
    var titulo = tipo === 'tema' ? h('input', { type: 'text', id: 'foro-ed-tit', maxlength: '140', value: obj.titulo }) : null;
    var cuerpo = h('textarea', { id: 'foro-ed-cuerpo', maxlength: '8000', rows: '7' });
    cuerpo.value = obj.cuerpo;
    var tsCont = h('div', { class: 'foro-turnstile' });
    var ts = turnstileEn(tsCont, 'editar');
    var btn = h('button', { type: 'submit', class: 'foro-btn', text: 'Guardar cambios' });
    avisoFiltro(titulo ? [titulo, cuerpo] : [cuerpo], alerta);
    return h('form', {
      class: 'foro-form', novalidate: true,
      onsubmit: function (ev) {
        ev.preventDefault();
        btn.disabled = true;
        ts.obtener().then(function (token) {
          return api('editar', { tipo: tipo, id: obj.id, titulo: titulo ? titulo.value : null, cuerpo: cuerpo.value, turnstile: token });
        }).then(function (d) {
          resultadoPublicacion(d, estado);
          setTimeout(function () { cerrarPanel(); recargarVista(); }, d.estado === 'publicado' ? 900 : 2600);
        }).catch(function (e) { msg(estado, e.message, 'mal'); ts.reiniciar(); }).then(function () { btn.disabled = false; });
      },
    },
      h('h3', { text: tipo === 'tema' ? 'Editar tema' : 'Editar respuesta' }),
      titulo ? h('div', { class: 'foro-campo' }, h('label', { for: 'foro-ed-tit', text: 'Título' }), titulo) : null,
      h('div', { class: 'foro-campo' }, h('label', { for: 'foro-ed-cuerpo', text: 'Texto' }), cuerpo),
      alerta, tsCont, h('div', { class: 'foro-acciones' }, btn, h('button', { type: 'button', class: 'foro-link', text: 'Cancelar', onclick: cerrarPanel })), estado);
  }

  function formReporte(tipo, id) {
    var estado = h('p', { class: 'foro-estado', 'aria-live': 'polite' });
    var motivo = h('select', { id: 'foro-rep-motivo' }, MOTIVOS_REPORTE.map(function (m) { return h('option', { value: m[0], text: m[1] }); }));
    var detalle = h('textarea', { id: 'foro-rep-det', maxlength: '500', rows: '3', placeholder: 'Opcional: contanos qué viste (sin copiar el dato sensible).' });
    var tsCont = h('div', { class: 'foro-turnstile' });
    var ts = turnstileEn(tsCont, 'reportar');
    var btn = h('button', { type: 'submit', class: 'foro-btn', text: 'Enviar reporte' });
    return h('form', {
      class: 'foro-form', novalidate: true,
      onsubmit: function (ev) {
        ev.preventDefault();
        btn.disabled = true;
        ts.obtener().then(function (token) {
          return api('reportar', { tipo: tipo, id: id, motivo: motivo.value, detalle: detalle.value || null, turnstile: token });
        }).then(function (d) {
          msg(estado, d.ocultado ? 'Gracias. Quedó oculto hasta que lo revise el moderador.' : 'Gracias. El moderador lo va a revisar.', 'ok');
          setTimeout(function () { cerrarPanel(); if (d.ocultado) recargarVista(); }, 1800);
        }).catch(function (e) { msg(estado, e.message, 'mal'); ts.reiniciar(); }).then(function () { btn.disabled = false; });
      },
    },
      h('h3', { text: 'Reportar' }),
      h('div', { class: 'foro-campo' }, h('label', { for: 'foro-rep-motivo', text: 'Motivo' }), motivo),
      h('div', { class: 'foro-campo' }, h('label', { for: 'foro-rep-det', text: 'Detalle' }), detalle),
      tsCont, h('div', { class: 'foro-acciones' }, btn, h('button', { type: 'button', class: 'foro-link', text: 'Cancelar', onclick: cerrarPanel })), estado);
  }

  // ------------------------------------------------------------------
  // Modos
  // ------------------------------------------------------------------
  function iniciarEbook() {
    if (!FORO_INICIAL || !SLUG.test(FORO_INICIAL)) return;
    return cargarForo(FORO_INICIAL).then(function (foro) {
      if (!foro || (foro.estado !== 'activo' && foro.estado !== 'cerrado')) return; // foro todavía no abierto: no se muestra nada
      var intentos = 0;
      function cuandoListo() {
        if (hidratado() || intentos++ > 130) {
          E.capitulos = capitulosDelEbook();
          montarEbook();
          dibujarForo(E.raiz, foro);
          // si React vuelve a dibujar y saca el foro, se vuelve a poner el mismo nodo
          var n = 0, timer = setInterval(function () { montarEbook(); if (n++ > 60) clearInterval(timer); }, 700);
          if (location.hash === '#foro') setTimeout(function () { E.raiz.scrollIntoView({ block: 'start' }); }, 300);
          return;
        }
        setTimeout(cuandoListo, 150);
      }
      cuandoListo();
    });
  }

  function iniciarPortada() {
    var app = document.getElementById('foro-app');
    if (!app) return;
    E.raiz = h('section', { class: 'inser-foro', id: 'foro', 'aria-labelledby': 'foro-titulo' });
    vaciar(app).appendChild(E.raiz);
    var params = new URLSearchParams(location.search);
    var elegido = params.get('f');
    if (!elegido || !SLUG.test(elegido)) elegido = 'general';
    var listaForos = document.getElementById('foro-lista-foros');
    leer('foro_foros', { select: 'id,slug,tipo,ebook_slug,titulo,descripcion,estado', order: 'orden.asc,titulo.asc', limit: 200 }).then(function (foros) {
      E.foros = foros;
      if (listaForos) {
        vaciar(listaForos);
        foros.forEach(function (f) {
          var href = f.tipo === 'ebook' && f.ebook_slug ? '/academia/ebook/' + f.ebook_slug + '#foro' : '/academia/foro?f=' + encodeURIComponent(f.slug);
          listaForos.appendChild(h('li', null, h('a', { href: href, 'aria-current': f.slug === elegido ? 'page' : null }, f.titulo),
            f.estado === 'propuesto' ? h('span', { class: 'foro-chip foro-chip-espera', text: 'Tu propuesta, en revisión' }) : null,
            f.estado === 'cerrado' ? h('span', { class: 'foro-chip', text: 'Solo lectura' }) : null));
        });
        var btnProp = document.getElementById('foro-proponer');
        if (btnProp) btnProp.addEventListener('click', function () { requierePerfil(function () { abrirPanel(formProponer()); }); });
      }
      var foro = foros.filter(function (f) { return f.slug === elegido; })[0];
      if (!foro) { msg(E.raiz, 'Ese foro no existe o todavía no está abierto.'); return; }
      return cargarForo(foro.slug).then(function (completo) { dibujarForo(E.raiz, completo || foro); });
    }).catch(function (e) { msg(E.raiz, e.message, 'mal'); });
  }

  function formProponer() {
    var estado = h('p', { class: 'foro-estado', 'aria-live': 'polite' });
    var titulo = h('input', { type: 'text', id: 'foro-prop-tit', maxlength: '80', placeholder: 'Ej.: Fonoaudiología en la UTI' });
    var desc = h('textarea', { id: 'foro-prop-desc', maxlength: '400', rows: '3', placeholder: '¿De qué se hablaría ahí?' });
    var tsCont = h('div', { class: 'foro-turnstile' });
    var ts = turnstileEn(tsCont, 'proponer-foro');
    var btn = h('button', { type: 'submit', class: 'foro-btn', text: 'Proponer' });
    return h('form', {
      class: 'foro-form', novalidate: true,
      onsubmit: function (ev) {
        ev.preventDefault();
        btn.disabled = true;
        ts.obtener().then(function (token) { return api('proponer_foro', { titulo: titulo.value, descripcion: desc.value, turnstile: token }); })
          .then(function () { msg(estado, 'Gracias. El foro se abre cuando lo apruebe el moderador.', 'ok'); ts.reiniciar(); titulo.value = ''; desc.value = ''; })
          .catch(function (e) { msg(estado, e.message, 'mal'); ts.reiniciar(); }).then(function () { btn.disabled = false; });
      },
    },
      h('h3', { text: 'Proponer un foro de otro tema' }),
      h('p', { text: 'Se habilita después de tus 2 primeras publicaciones aprobadas. El moderador lo revisa antes de abrirlo.' }),
      h('div', { class: 'foro-campo' }, h('label', { for: 'foro-prop-tit', text: 'Nombre del foro' }), titulo),
      h('div', { class: 'foro-campo' }, h('label', { for: 'foro-prop-desc', text: 'Descripción' }), desc),
      tsCont, h('div', { class: 'foro-acciones' }, btn, h('button', { type: 'button', class: 'foro-link', text: 'Cancelar', onclick: cerrarPanel })), estado);
  }

  function iniciarTema() {
    var cont = document.getElementById('foro-interactivo');
    if (!cont || !UUID.test(TEMA_INICIAL)) return;
    E.raiz = h('section', { class: 'inser-foro' });
    cont.appendChild(E.raiz);
    return cargarForo(FORO_INICIAL).then(function (foro) {
      if (!foro) return;
      E.foro = foro;
      _panel = h('div', { class: 'foro-panel' });
      _vista = h('div', { class: 'foro-cuerpo' });
      E.raiz.appendChild(cabecera('PARTICIPAR', 'Respondé o votá', null));
      E.raiz.appendChild(h('div', { class: 'foro-cuerpo' }, _panel));
      E.raiz.appendChild(_vista);
      // La versión interactiva reemplaza a la armada en el servidor (misma información).
      var ssr = document.querySelectorAll('.foro-tema-completo, .foro-respuestas-ssr');
      _recargar = function () { abrirTema(TEMA_INICIAL); };
      abrirTema(TEMA_INICIAL);
      for (var i = 0; i < ssr.length; i++) ssr[i].hidden = true;
    });
  }

  function iniciarModeracion() {
    var app = document.getElementById('foro-app');
    if (!app) return;
    E.raiz = h('section', { class: 'inser-foro' });
    vaciar(app).appendChild(E.raiz);
    _panel = h('div', { class: 'foro-panel' });
    _vista = h('div', { class: 'foro-cuerpo' });
    E.raiz.appendChild(cabecera('MODERACIÓN', 'Bandeja del moderador', 'Lo que espera revisión, los reportes abiertos y los foros propuestos.'));
    E.raiz.appendChild(h('div', { class: 'foro-cuerpo' }, _panel));
    E.raiz.appendChild(_vista);
    _recargar = cargarCola;
    var seguir = function () {
      if (!E.sesion) { abrirPanel(panelEntrar()); return; }
      if (!esModerador()) { msg(_vista, 'Esta página es solo para moderadores.', 'mal'); return; }
      cargarCola();
    };
    if (haySesionGuardada()) iniciarSupabase().then(cargarPerfil).then(function () { redibujarCuenta(); seguir(); });
    else seguir();
  }

  function cargarCola() {
    vaciar(_vista).appendChild(h('p', { class: 'foro-vacio', text: 'Cargando…' }));
    api('mod_cola').then(function (c) {
      vaciar(_vista);
      var total = c.temas.length + c.respuestas.length + c.foros.length;
      _vista.appendChild(h('p', { class: 'foro-alerta' + (total ? '' : ' foro-alerta-ok'), text: total ? 'Hay ' + total + ' cosas para revisar.' : 'No hay nada pendiente.' }));
      _vista.appendChild(h('button', { type: 'button', class: 'foro-btn foro-btn-sec foro-btn-chico', text: 'Actualizar', onclick: cargarCola }));
      if (c.temas.length) { _vista.appendChild(h('h3', { text: 'Temas' })); c.temas.forEach(function (x) { _vista.appendChild(itemModeracion(x)); }); }
      if (c.respuestas.length) { _vista.appendChild(h('h3', { text: 'Respuestas' })); c.respuestas.forEach(function (x) { _vista.appendChild(itemModeracion(x)); }); }
      if (c.foros.length) {
        _vista.appendChild(h('h3', { text: 'Foros propuestos' }));
        c.foros.forEach(function (f) {
          var est = h('p', { class: 'foro-estado' });
          _vista.appendChild(h('div', { class: 'foro-mod-item' },
            h('strong', { text: f.titulo }), h('p', { text: f.descripcion || '' }),
            h('div', { class: 'foro-meta', text: 'Propuesto por ' + (f.autor && f.autor.nombre ? autorTxt(f.autor.nombre, f.autor.profesion) : 'un participante') + ' · ' + fecha(f.created_at) }),
            h('div', { class: 'foro-mod-grupo' },
              h('button', { type: 'button', class: 'foro-btn foro-btn-chico', text: 'Aprobar y abrir', onclick: function () { moderar('aprobar', 'foro', f.id, null, est); } }),
              h('button', { type: 'button', class: 'foro-btn foro-btn-sec foro-btn-chico', text: 'Rechazar', onclick: function () { moderar('rechazar', 'foro', f.id, null, est); } })),
            est));
        });
      }
      if (c.rol === 'admin' && c.foros_cerrados && c.foros_cerrados.length) {
        _vista.appendChild(h('h3', { text: 'Foros sin abrir o cerrados' }));
        c.foros_cerrados.forEach(function (f) {
          var est = h('p', { class: 'foro-estado' });
          _vista.appendChild(h('div', { class: 'foro-mod-item' },
            h('strong', { text: f.titulo }), ' ', h('span', { class: 'foro-chip', text: f.estado === 'proximo' ? 'Sin abrir' : 'Cerrado' }),
            h('div', { class: 'foro-mod-grupo' },
              h('button', { type: 'button', class: 'foro-btn foro-btn-chico', text: 'Abrir foro', onclick: function () { if (confirm('¿Abrir el foro "' + f.titulo + '"? Se va a ver en su ebook.')) moderar('abrir', 'foro', f.id, null, est); } })),
            est));
        });
      }
    }).catch(function (e) { msg(_vista, e.message, 'mal'); });
  }

  function itemModeracion(x) {
    var est = h('p', { class: 'foro-estado', 'aria-live': 'polite' });
    var titulo = x.tipo === 'tema' ? h('input', { type: 'text', maxlength: '140', value: x.titulo, 'aria-label': 'Título' }) : null;
    var cuerpo = h('textarea', { maxlength: '8000', rows: '6', 'aria-label': 'Texto' });
    cuerpo.value = x.cuerpo || '';
    var nota = h('input', { type: 'text', maxlength: '500', placeholder: 'Motivo (lo ve el autor si rechazás u ocultás)', 'aria-label': 'Motivo' });
    var sancion = h('select', { 'aria-label': 'Sanción' }, h('option', { value: '', text: 'Sanción al autor…' }),
      h('option', { value: 'aviso', text: 'Aviso (queda registrado)' }), h('option', { value: 'revision_previa', text: 'Revisión previa' }),
      h('option', { value: 'suspendido', text: 'Suspensión' }), h('option', { value: 'ninguna', text: 'Levantar sanción' }));
    var dias = h('input', { type: 'number', min: '1', max: '3650', value: '30', style: 'width:5.5rem', 'aria-label': 'Días' });
    var a = x.autor || {};
    var reportes = (x.reportes || []).map(function (r) {
      var m = MOTIVOS_REPORTE.filter(function (mm) { return mm[0] === r.motivo; })[0];
      return h('li', { text: (m ? m[1] : r.motivo) + (r.detalle ? ': ' + r.detalle : '') + ' · ' + fecha(r.created_at) });
    });
    var form = h('form', { class: 'foro-form', novalidate: true, onsubmit: function (ev) { ev.preventDefault(); } },
      titulo, cuerpo);
    var hacer = function (accion) {
      var editado = (titulo && titulo.value !== x.titulo) || cuerpo.value !== (x.cuerpo || '');
      var paso = editado && accion === 'aprobar'
        ? api('mod_editar', { tipo: x.tipo, id: x.id, titulo: titulo ? titulo.value : null, cuerpo: cuerpo.value })
        : Promise.resolve();
      paso.then(function () { return api('mod_accion', { accion_mod: accion, tipo: x.tipo, id: x.id, nota: nota.value || null }); })
        .then(function () { msg(est, 'Hecho.', 'ok'); setTimeout(cargarCola, 600); })
        .catch(function (e) { msg(est, e.message, 'mal'); });
    };
    var grupo = h('div', { class: 'foro-mod-grupo' });
    if (x.estado === 'revision' || x.estado === 'oculto') grupo.appendChild(h('button', { type: 'button', class: 'foro-btn foro-btn-chico', text: 'Aprobar (con mis cambios)', onclick: function () { hacer('aprobar'); } }));
    if (x.estado === 'revision') grupo.appendChild(h('button', { type: 'button', class: 'foro-btn foro-btn-sec foro-btn-chico', text: 'Rechazar', onclick: function () { hacer('rechazar'); } }));
    if (x.estado === 'publicado') {
      grupo.appendChild(h('button', { type: 'button', class: 'foro-btn foro-btn-chico', text: 'Ocultar', onclick: function () { hacer('ocultar'); } }));
      grupo.appendChild(h('button', { type: 'button', class: 'foro-btn foro-btn-sec foro-btn-chico', text: 'Dejarlo publicado', onclick: function () { hacer('descartar_reportes'); } }));
    }
    grupo.appendChild(nota);
    var grupoSancion = a.id ? h('div', { class: 'foro-mod-grupo' }, sancion, dias, ' días',
      h('button', {
        type: 'button', class: 'foro-btn foro-btn-sec foro-btn-chico', text: 'Aplicar sanción',
        onclick: function () {
          if (!sancion.value) return;
          api('mod_sancionar', { usuario: a.id, sancion: sancion.value, dias: sancion.value === 'revision_previa' || sancion.value === 'suspendido' ? Number(dias.value) : null, motivo: nota.value || null })
            .then(function () { msg(est, 'Sanción aplicada.', 'ok'); }).catch(function (e) { msg(est, e.message, 'mal'); });
        },
      })) : null;
    return h('div', { class: 'foro-mod-item' },
      h('div', { class: 'foro-meta' }, estadoChip(x.estado), (x.foro || '') + (x.tipo === 'respuesta' ? ' · en "' + (x.tema_titulo || '') + '"' : (x.capitulo ? ' · ' + x.capitulo : '')) + ' · ' + fecha(x.created_at)),
      h('div', { class: 'foro-meta', text: 'Autor: ' + (a.nombre ? autorTxt(a.nombre, a.profesion) : 'cuenta borrada') + (a.aprobadas != null ? ' · ' + a.aprobadas + ' publicaciones aprobadas' : '') + (a.sancion && a.sancion !== 'ninguna' ? ' · sanción: ' + a.sancion : '') }),
      x.motivos && x.motivos.length ? h('div', { class: 'foro-alerta', text: 'Por qué está acá: ' + motivosTxt(x.motivos) }) : null,
      reportes.length ? h('div', { class: 'foro-alerta foro-alerta-mal' }, h('strong', { text: 'Reportes:' }), h('ul', null, reportes)) : null,
      h('p', { class: 'foro-meta', text: 'Podés corregir el texto (por ejemplo, sacar un dato sensible) antes de aprobar.' }),
      form, grupo, grupoSancion, est,
      x.tipo === 'respuesta' && x.tema_id ? h('a', { class: 'foro-link', href: BASE + 'tema/' + x.tema_id, target: '_blank', rel: 'noopener', text: 'Ver el tema' }) : null);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar); else arrancar();
})();
