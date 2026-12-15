/**
 * inject-analytics.mjs
 * Post-build (corre DESPUES de prerender-meta.mjs): agrega Vercel Web Analytics a todas las
 * paginas HTML de dist/.
 *
 * Por que post-build y no a mano en cada HTML: el sitio tiene la app React (index.html), ~100
 * paginas que genera el prerender y los HTML sueltos de public/ (Academia, politicas, 404...).
 * Insertando aca, toda pagina nueva queda medida sola y no se tocan los archivos fuente.
 *
 * Que inserta, justo antes de </head>:
 *  1. Una cola minima (window.va) con un filtro beforeSend que:
 *     - descarta las rutas privadas (/admin, /login, /login-admin, /chat-ai, /consultorio y
 *       /academia/foro/moderar), asi no se cuentan las visitas de Sergio al panel;
 *     - saca de la URL el #hash y todos los parametros salvo utm_*, para no mandar tokens ni
 *       datos personales que pudieran viajar en la direccion.
 *  2. <script defer src="/_vercel/insights/script.js">: mismo dominio, sin cookies, ~2 KB, se
 *     ejecuta despues de pintar la pagina (no frena la carga ni cambia lo que lee Google).
 *
 * El script solo responde cuando Web Analytics esta activado en el proyecto de Vercel; si no
 * lo esta, el navegador recibe un 404 de un archivo diferido y la pagina sigue igual.
 *
 * Se saltean: archivos sin </head> (verificaciones, fragmentos), los que ya tienen el script,
 * y la app privada consultorio/. A prueba de fallos: ante cualquier error sale 0 para no
 * romper el build de Vercel.
 */
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { dirname, resolve, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(__dirname, '..', 'dist');
const SRC = '/_vercel/insights/script.js';
const MARCA = 'Vercel Web Analytics';

// Carpetas de dist/ que no se miden (apps privadas).
const EXCLUIR = ['consultorio'];

const SNIPPET =
    `<!-- ${MARCA}: sin cookies, diferido. Lo agrega scripts/inject-analytics.mjs en el build. -->\n` +
    '<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};' +
    "window.va('beforeSend',function(e){try{var u=new URL(e.url);" +
    'if(/^\\/(admin|login|login-admin|chat-ai|consultorio)(\\/|$)|^\\/academia\\/foro\\/moderar(\\/|$)/.test(u.pathname))return null;' +
    "var q=new URLSearchParams();u.searchParams.forEach(function(v,k){if(/^utm_/i.test(k))q.append(k,v)});" +
    "u.search=q.toString();u.hash='';e.url=u.toString()}catch(x){}return e});</script>\n" +
    `<script defer src="${SRC}"></script>\n`;

function* htmlFiles(dir) {
    for (const name of readdirSync(dir)) {
        const abs = resolve(dir, name);
        const st = statSync(abs);
        if (st.isDirectory()) {
            const rel = relative(DIST, abs).split(sep)[0];
            if (EXCLUIR.includes(rel)) continue;
            yield* htmlFiles(abs);
        } else if (name.endsWith('.html')) {
            yield abs;
        }
    }
}

try {
    let agregados = 0;
    let salteados = 0;
    for (const file of htmlFiles(DIST)) {
        const html = readFileSync(file, 'utf8');
        const cierre = html.search(/<\/head>/i);
        if (cierre === -1 || html.includes(SRC)) {
            salteados++;
            continue;
        }
        writeFileSync(file, html.slice(0, cierre) + SNIPPET + html.slice(cierre), 'utf8');
        agregados++;
    }
    console.log(`[analytics] Vercel Web Analytics agregado en ${agregados} paginas (${salteados} salteadas).`);
} catch (err) {
    console.warn('[analytics] no se pudo agregar Web Analytics, el build sigue:', err && err.message);
}
