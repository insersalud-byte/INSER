import { rewrite, next } from '@vercel/edge';

/**
 * Edge Middleware: enruta por dominio para que inser.ar e insersalud.com
 * sirvan HTML estatico diferenciado (title/description/canonical propios) y
 * compitan por separado en Google.
 *
 * - inser.ar (y cualquier otro host): pasa sin tocar -> sirve dist/index.html
 *   y dist/patologia/<slug>/index.html (angulo venta de equipos).
 * - insersalud.com: reescribe a /insersalud/... -> sirve la variante
 *   domiciliaria generada por prerender-meta.mjs.
 * - Negociacion de contenido para agentes de IA: si el cliente pide
 *   `Accept: text/markdown` con mas peso que text/html, se sirve la version
 *   markdown de la misma pagina (dist/<slug>.md, generada por el prerender).
 *   Toda respuesta de estas rutas lleva `Vary: Accept` para que las caches no
 *   mezclen las dos representaciones.
 *
 * Solo actua sobre "/", "/patologia/*" y las landings (los assets, /api y el
 * resto no se tocan). Cualquier error cae en next() para no romper el sitio.
 */
export const config = {
    matcher: [
        '/',
        '/patologia/:path*',
        '/alquiler-equipos-respiratorios-cordoba',
        '/alquiler-cpap-cordoba',
        '/alquiler-concentrador-oxigeno-cordoba',
        '/comprar-cpap-cordoba',
        '/estudio-del-sueno-cordoba',
        '/oximetria-nocturna-cordoba',
        '/bipap-cordoba',
        '/oxigeno-a-domicilio-cordoba',
        '/concentrador-oxigeno-portatil-cordoba',
        '/comprar-cpap-argentina',
        '/comprar-bipap-argentina',
        '/comprar-concentrador-oxigeno-argentina',
        '/concentrador-oxigeno-10-litros',
        '/mascaras-cpap',
        '/mascaras-pediatricas',
        '/equipamiento-rehabilitacion-pulmonar',
        '/comprar-concentrador-oxigeno-portatil-argentina',
        '/ventilador-stellar-150',
        '/comprar-poligrafo-argentina',
        '/cough-assist-asistente-de-tos',
        // Guias para pacientes (dic 2026). TODA landing nueva de localPages.js va aca: sin esto
        // Vercel sirve la variante vieja con canonical a inser.ar (el build lo controla y corta).
        '/reintegro-obra-social-cpap-oxigeno',
        '/como-saber-si-tengo-apnea-del-sueno',
        '/diferencia-cpap-autocpap-bipap',
        '/concentrador-o-tubo-de-oxigeno',
        // Landings nuevas (11 dic 2026)
        '/ventilacion-no-invasiva-domiciliaria-cordoba',
        '/mascaras-buconasales-cpap',
        // La ruta interna /insersalud/... (variante domiciliaria) no debe verse desde afuera:
        // si alguien la pide directo se redirige 301 a la URL publica equivalente.
        '/insersalud',
        '/insersalud/:path*',
    ],
};

// Peso (q) con el que el cliente acepta un tipo. 0 si no lo lista.
// "*/*" no cuenta como pedido de markdown: un navegador lo manda siempre.
function acceptQ(accept, type) {
    for (const part of accept.split(',')) {
        const [mime, ...params] = part.trim().split(';');
        if (mime.trim().toLowerCase() !== type) continue;
        const q = params.map((x) => x.trim()).find((x) => x.startsWith('q='));
        const n = q ? parseFloat(q.slice(2)) : 1;
        return Number.isFinite(n) ? n : 1;
    }
    return 0;
}

export default function middleware(request) {
    try {
        const url = new URL(request.url);
        // Las variantes .md son archivos estaticos: se sirven tal cual, sin
        // reescribir (si no, /patologia/x.md caeria en /insersalud/... y daria 404).
        if (url.pathname.endsWith('.md')) return next();

        // Barra final: la URL canonica de todo el sitio va SIN barra. Se redirige
        // aca, antes del rewrite, para que el redirect global de Vercel
        // (trailingSlash: false) nunca vea la ruta interna /insersalud/... y la
        // filtre en un Location. Vale para cualquier host.
        if (url.pathname.length > 1 && url.pathname.endsWith('/')) {
            const canon = new URL(url);
            canon.pathname = url.pathname.replace(/\/+$/, '');
            return Response.redirect(canon.toString(), 308);
        }

        // /insersalud y /insersalud/... pedidos DESDE AFUERA: es un duplicado del sitio publico
        // (devolvia 200 con canonical al home). 301 a la URL publica para consolidarlo.
        // La marca x-inser-rewrite la pone el rewrite de abajo: si Vercel volviera a pasar
        // la peticion reescrita por el middleware, se reconoce y no se redirige (sin bucles).
        if ((url.pathname === '/insersalud' || url.pathname.startsWith('/insersalud/'))
            && !request.headers.get('x-inser-rewrite')) {
            const pub = new URL(url);
            pub.pathname = url.pathname.slice('/insersalud'.length) || '/';
            return Response.redirect(pub.toString(), 301);
        }

        // Todos los hosts sirven la variante de insersalud.com (canonical al dominio principal).
        // inser.ar redirige a insersalud.com desde Vercel; cualquier otro host (*.vercel.app,
        // previews) servia antes la variante dormida con canonical a inser.ar.
        if (url.pathname.startsWith('/insersalud')) return next();

        const vary = { headers: { Vary: 'Accept' } };
        const accept = request.headers.get('accept') || '';
        if (acceptQ(accept, 'text/markdown') > acceptQ(accept, 'text/html')) {
            const md = new URL(url);
            md.pathname = url.pathname === '/' ? '/index.md' : url.pathname.replace(/\/$/, '') + '.md';
            // Content-Type explicito: la cabecera de vercel.json para *.md matchea la ruta
            // PEDIDA (sin .md), no la reescrita, asi que aca hay que declararlo a mano.
            return rewrite(md, { headers: { Vary: 'Accept', 'Content-Type': 'text/markdown; charset=utf-8' } });
        }

        const target = new URL(url);
        target.pathname = '/insersalud' + (url.pathname === '/' ? '' : url.pathname.replace(/\/+$/, ''));
        const marcada = new Headers(request.headers);
        marcada.set('x-inser-rewrite', '1');
        return rewrite(target, { ...vary, request: { headers: marcada } });
    } catch {
        return next();
    }
}
