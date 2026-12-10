/**
 * /api/indexnow — aviso diario a IndexNow (Bing, Yandex, Seznam, Naver; ChatGPT y Copilot
 * leen el indice de Bing). Lo llama el cron de vercel.json una vez por dia (12:00 UTC).
 *
 * Lee el sitemap YA PUBLICADO y avisa solo las URLs cuyo <lastmod> cae en los ultimos 3 dias
 * (hora de Cordoba): asi un deploy hecho al dia siguiente del cambio, o un disparo que Vercel
 * saltee, no deja paginas sin avisar. El lastmod sale de src/data/lastmod.json, que cambia unicamente cuando
 * cambia el contenido de la pagina, asi que un dia sin cambios no avisa nada.
 * Antes el aviso se mandaba a mano con un script suelto y un cambio de precio podia tardar
 * semanas en verse en esos buscadores.
 *
 * Solo responde al cron de Vercel. Si el proyecto tiene la variable CRON_SECRET, Vercel la
 * manda en `authorization: Bearer <secreto>` y es lo unico que se acepta; sin esa variable
 * se acepta el user-agent del cron (mas debil: conviene cargar CRON_SECRET).
 */
const SITIO = 'https://insersalud.com';
const CLAVE = '9e946e611df8524b3c4f7a5102a37f49';

const diaCordoba = (ms) => new Date(ms).toLocaleDateString('en-CA', { timeZone: 'America/Argentina/Cordoba' });

module.exports = async (req, res) => {
    const secreto = process.env.CRON_SECRET;
    const permitido = secreto
        ? req.headers.authorization === `Bearer ${secreto}`
        : /vercel-cron/i.test(String(req.headers['user-agent'] || ''));
    if (!permitido) return res.status(403).json({ ok: false });
    try {
        const r = await fetch(`${SITIO}/sitemap.xml`, { headers: { 'cache-control': 'no-cache' }, signal: AbortSignal.timeout(8000) });
        if (!r.ok) return res.status(200).json({ ok: false, error: `sitemap HTTP ${r.status}` });
        const xml = await r.text();
        const desde = diaCordoba(Date.now() - 3 * 24 * 36e5);
        const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/g)]
            .filter((m) => m[2] >= desde && m[1].startsWith(SITIO + '/'))
            .map((m) => m[1]);
        if (!urls.length) {
            console.log('[indexnow] sin cambios recientes: nada para avisar');
            return res.status(200).json({ ok: true, avisadas: 0 });
        }
        const envio = await fetch('https://api.indexnow.org/indexnow', {
            method: 'POST',
            signal: AbortSignal.timeout(8000),
            headers: { 'content-type': 'application/json; charset=utf-8' },
            body: JSON.stringify({ host: 'insersalud.com', key: CLAVE, keyLocation: `${SITIO}/${CLAVE}.txt`, urlList: urls }),
        });
        console.log(`[indexnow] ${urls.length} URLs avisadas, respuesta HTTP ${envio.status}`);
        return res.status(200).json({ ok: envio.status >= 200 && envio.status < 300, avisadas: urls.length, indexnow: envio.status });
    } catch (e) {
        console.error('[indexnow] fallo:', (e && e.message) || e);
        return res.status(200).json({ ok: false, error: String((e && e.message) || e) });
    }
};
