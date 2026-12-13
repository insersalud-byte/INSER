/* global require, module */
// /academia/foro/tema/:id -> página HTML de un tema, armada en el servidor para que Google y las IAs
// la lean entera (con datos estructurados de preguntas y respuestas). Lee con la clave pública:
// la RLS de Supabase garantiza que solo salga lo publicado. Después el script del foro la vuelve interactiva.
'use strict';

const S = require('./_foro/servidor');

const PROFESIONES = { medico: 'Médico/a', kinesiologo: 'Kinesiólogo/a', enfermero: 'Enfermero/a', estudiante: 'Estudiante' };

function esc(s) { return S.escaparHtml(s); }
function parrafos(texto) {
  return String(texto || '').split(/\n{2,}/).map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
}
function jsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}
function fecha(iso) {
  try { return new Date(iso).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Argentina/Cordoba' }); } catch { return ''; }
}
function autor(nombre, profesion, rol) {
  const p = PROFESIONES[profesion] || '';
  const r = rol === 'admin' || rol === 'moderador' ? ' · Moderador' : '';
  return `${esc(nombre)}${p ? ` · ${esc(p)}` : ''}${r}`;
}

function noEncontrado(res) {
  res.statusCode = 404;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  res.end('<!doctype html><html lang="es"><meta charset="utf-8"><meta name="robots" content="noindex"><title>Tema no disponible · Academia Inser</title>'
    + '<link rel="stylesheet" href="/academia/foro/inser-foro.css"><main class="foro-pagina"><h1>Este tema no está disponible</h1>'
    + '<p>Puede que esté en revisión o que se haya retirado.</p><p><a href="/academia/foro">Ir a los foros de la Academia</a></p></main></html>');
}

module.exports = async function handler(req, res) {
  try {
    const id = String((req.query && req.query.id) || new URL(req.url, 'http://x').searchParams.get('id') || '');
    if (!S.UUID.test(id)) return noEncontrado(res);
    const db = S.anon();
    const { data: tema, error } = await db.from('foro_temas')
      .select('id, foro_id, capitulo, tipo, titulo, cuerpo, autor_nombre, autor_profesion, autor_rol, respuesta_marcada_id, fijado, cerrado, respuestas_count, retirado, publicado_at, editado_at, actividad_at, estado')
      .eq('id', id).eq('estado', 'publicado').maybeSingle();
    if (error || !tema) return noEncontrado(res);
    const { data: foro } = await db.from('foro_foros').select('slug, titulo, tipo, ebook_slug, estado').eq('id', tema.foro_id).maybeSingle();
    if (!foro) return noEncontrado(res);
    const { data: resp } = await db.from('foro_respuestas')
      .select('id, cuerpo, autor_nombre, autor_profesion, autor_rol, votos, publicado_at, editado_at')
      .eq('tema_id', id).eq('estado', 'publicado').order('publicado_at', { ascending: true }).limit(500);
    const respuestas = (resp || []).slice().sort((a, b) => {
      if (a.id === tema.respuesta_marcada_id) return -1;
      if (b.id === tema.respuesta_marcada_id) return 1;
      return (b.votos - a.votos) || String(a.publicado_at).localeCompare(String(b.publicado_at));
    });

    const sitio = S.sitio();
    const url = `${sitio}/academia/foro/tema/${tema.id}`;
    const urlForo = foro.tipo === 'ebook' && foro.ebook_slug
      ? `/academia/ebook/${foro.ebook_slug}#foro` : `/academia/foro?f=${encodeURIComponent(foro.slug)}`;
    const descripcion = String(tema.cuerpo || '').replace(/\s+/g, ' ').slice(0, 155);
    const persona = (n, p) => ({ '@type': 'Person', name: n, ...(PROFESIONES[p] ? { jobTitle: PROFESIONES[p] } : {}) });
    const respLd = (r) => ({
      '@type': tema.tipo === 'pregunta' ? 'Answer' : 'Comment',
      text: r.cuerpo, datePublished: r.publicado_at, ...(r.editado_at ? { dateModified: r.editado_at } : {}),
      author: persona(r.autor_nombre, r.autor_profesion), upvoteCount: r.votos, url: `${url}#r-${r.id}`,
    });
    let ld;
    if (tema.tipo === 'pregunta' && respuestas.length > 0 && !tema.retirado) {
      const marcada = respuestas.find((r) => r.id === tema.respuesta_marcada_id);
      ld = {
        '@context': 'https://schema.org', '@type': 'QAPage',
        mainEntity: {
          '@type': 'Question', name: tema.titulo, text: tema.cuerpo, answerCount: respuestas.length,
          datePublished: tema.publicado_at, author: persona(tema.autor_nombre, tema.autor_profesion),
          ...(marcada ? { acceptedAnswer: respLd(marcada) } : {}),
          suggestedAnswer: respuestas.filter((r) => r !== marcada).slice(0, 50).map(respLd),
        },
      };
    } else {
      ld = {
        '@context': 'https://schema.org', '@type': 'DiscussionForumPosting', headline: tema.titulo, text: tema.cuerpo,
        url, datePublished: tema.publicado_at, author: persona(tema.autor_nombre, tema.autor_profesion),
        interactionStatistic: { '@type': 'InteractionCounter', interactionType: 'https://schema.org/CommentAction', userInteractionCount: respuestas.length },
        comment: respuestas.slice(0, 50).map(respLd),
      };
    }

    const listaResp = respuestas.map((r) => `
      <article class="foro-resp${r.id === tema.respuesta_marcada_id ? ' foro-resp-marcada' : ''}" id="r-${esc(r.id)}">
        ${r.id === tema.respuesta_marcada_id ? '<span class="foro-sello">Respuesta destacada</span>' : ''}
        <div class="foro-meta">${autor(r.autor_nombre, r.autor_profesion, r.autor_rol)} · ${esc(fecha(r.publicado_at))}${r.votos ? ` · ${r.votos} ${r.votos === 1 ? 'voto' : 'votos'}` : ''}</div>
        <div class="foro-texto">${parrafos(r.cuerpo)}</div>
      </article>`).join('');

    const html = `<!doctype html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(tema.titulo)} · Foro ${esc(foro.titulo)} · Academia Inser</title>
<meta name="description" content="${esc(descripcion)}">
<link rel="canonical" href="${esc(url)}">
<meta property="og:title" content="${esc(tema.titulo)}">
<meta property="og:description" content="${esc(descripcion)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:type" content="article">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="stylesheet" href="/academia/foro/inser-foro.css?v=20261213">
<script type="application/ld+json">${jsonLd(ld)}</script>
<script src="/academia/foro/inser-foro.js?v=20261213" defer data-modo="tema" data-tema="${esc(tema.id)}" data-foro="${esc(foro.slug)}"></script>
</head>
<body class="foro-body">
<header class="foro-barra"><a class="foro-marca" href="https://insersalud.com"><span>INSER</span><strong>SALUD.COM</strong></a>
<nav><a href="/academia/ebook">Academia</a> › <a href="${esc(urlForo)}">Foro ${esc(foro.titulo)}</a></nav></header>
<main class="foro-pagina" id="foro">
  <article class="foro-tema-completo" data-tema="${esc(tema.id)}">
    <span class="foro-eyebrow">${tema.tipo === 'pregunta' ? 'PREGUNTA' : 'CHARLA'}${tema.capitulo ? ` · ${esc(tema.capitulo)}` : ''}</span>
    <h1>${esc(tema.titulo)}</h1>
    <div class="foro-meta">${autor(tema.autor_nombre, tema.autor_profesion, tema.autor_rol)} · ${esc(fecha(tema.publicado_at))}${tema.cerrado ? ' · Cerrado' : ''}</div>
    <div class="foro-texto">${tema.retirado ? '<p><em>El autor retiró este tema. Las respuestas quedan para quien las necesite.</em></p>' : parrafos(tema.cuerpo)}</div>
  </article>
  <section class="foro-respuestas-ssr" aria-label="Respuestas">
    <h2>${respuestas.length} ${respuestas.length === 1 ? 'respuesta' : 'respuestas'}</h2>
    ${listaResp || '<p class="foro-vacio">Todavía no hay respuestas.</p>'}
  </section>
  <div id="foro-interactivo"></div>
  <aside class="foro-aviso-legal">La Academia es de Inser Salud, que vende y alquila equipos respiratorios. El contenido es educativo, para profesionales de la salud mayores de 18 años, y no es consejo médico ni reemplaza el criterio de quien atiende al paciente.</aside>
</main>
</body>
</html>`;
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    // Sin caché en la red de Vercel: si el moderador oculta un tema, deja de verse al instante.
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.end(html);
  } catch (err) {
    console.error('[foro-pagina]', err && err.message ? String(err.message).slice(0, 120) : '');
    return noEncontrado(res);
  }
};
