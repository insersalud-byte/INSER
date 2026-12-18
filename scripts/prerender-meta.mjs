/**
 * prerender-meta.mjs
 * Post-build: genera HTML ESTATICO con meta + CONTENIDO REAL en el <body>,
 * por pagina y por dominio. Critico para GEO: los crawlers de IA (GPTBot,
 * ClaudeBot, PerplexityBot, OAI-SearchBot, etc.) NO ejecutan JavaScript, asi
 * que solo pueden citar lo que esta en el HTML crudo. La app React hidrata/
 * re-renderiza encima (createRoot reemplaza el contenido inyectado al cargar).
 *
 * - inser.ar  -> venta de equipos
 *   · home: dist/index.html
 *   · patologias: dist/patologia/<slug>/index.html
 * - insersalud.com -> terapias domiciliarias + alquiler
 *   · home: dist/insersalud/index.html
 *   · patologias: dist/insersalud/patologia/<slug>/index.html
 *   (middleware.js enruta insersalud.com -> /insersalud/...)
 *
 * El contenido de patologias se genera desde src/.../pathologyData.js (fuente
 * unica). A prueba de fallos: ante cualquier error sale 0 para no romper Vercel.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { crearConversor } from '../src/data/pesos.js';

// Pesos al dolar oficial BNA del dia (src/data/dolar.json, lo actualiza la tarea diaria): todo
// "U$S N" del contenido visible y del markdown sale con "(≈ $pesos)" al lado. Titulos, meta y
// precios del schema quedan en dolares (no cambian todos los dias).
const { conPesos } = crearConversor(JSON.parse(readFileSync(new URL('../src/data/dolar.json', import.meta.url), 'utf8')).bnaVenta);

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(__dirname, '..', 'dist');
const INSER = 'https://inser.ar';
const SALUD = 'https://insersalud.com';
const WA = '+54 9 351 206-5320';

const SALUD_HOME = {
    title: 'Alquiler y Venta de CPAP, BiPAP y Oxígeno en Córdoba | INSER',
    desc: 'Terapias respiratorias domiciliarias en Córdoba: alquiler con instalación y venta de CPAP, BiPAP y oxígeno con envío a todo el país. Cuotas y ANMAT.',
};
const INSER_HOME = {
    title: 'Equipos Respiratorios CPAP, BiPAP y Oxígeno en Córdoba | INSER',
    desc: 'Venta de CPAP, AutoCPAP, BiPAP, máscaras y concentradores de oxígeno con envío a todo el país, y alquiler en Córdoba. Cuotas con Banco Galicia.',
};

// Catalogo curado (mismo dato que llms.txt) para el contenido estatico del home
const PRODUCTS = [
    ['CPAP BMC G2S con humidificador', '$520.000', 'CPAP fijo, el más vendido; oferta vigente: envío sin cargo a todo el país'],
    ['AutoCPAP BMC G2S con humidificador', '$630.000', 'presión automática, equipo completo con bolso; oferta vigente: envío sin cargo a todo el país'],
    ['AutoCPAP BMC G2S Mini', 'U$S 1.400', 'presión automática, formato mini con humidificador p2H'],
    ['CPAP Philips DreamStation', 'U$S 579', 'CPAP fijo con humidificador y conectividad'],
    ['AutoCPAP Philips DreamStation', 'U$S 758', 'con humidificador y conectividad'],
    ['CPAP ResMed AirSense 10', '$974.000', 'oferta, equipo completo, el CPAP de gama alta de nuestro catálogo'],
    ['AutoCPAP ResMed AirSense 10', 'U$S 907', 'presión automática, app myAir'],
    ['CPAP Yuwell YH-360', 'U$S 416', 'con humidificador, silencioso'],
    ['BiPAP BMC G3 con frecuencia respiratoria', '$1.300.000', 'para EPOC y enfermedades neuromusculares'],
    ['Ventilador STELLAR 150 ResMed', 'U$S 7.342', 'ventilación de alta gama con batería'],
    ['Cough Assist (asistente de tos)', 'U$S 9.084', 'insuflación-exuflación para tos débil'],
    ['Concentrador de oxígeno BMC estacionario', '$999.000', 'con control remoto y medidor de O₂'],
    ['Concentrador de oxígeno YUWELL 10 litros (alto flujo)', '$2.800.000', 'hasta 10 L/min, para alta demanda de oxígeno y centros de rehabilitación pulmonar'],
    ['Concentrador estacionario Yuwell 5 L/min', 'U$S 713', 'para uso domiciliario continuo'],
    ['Concentrador estacionario Yuwell 7F-5B de 5 litros', '$1.170.000', 'con humidificador incorporado, flujo continuo de 0,5 a 5 L/min — oferta puntual: 6 cuotas sin interés de $195.000 y envío sin cargo a todo el país, hasta agotar stock'],
    ['Concentrador portátil GCE Zen-O', 'U$S 3.747', '2 baterías + carro, homologado para vuelos'],
    ['Concentrador portátil Philips SimplyGo', 'U$S 3.887', 'continuo + pulso, apto vuelos'],
    ['Mochila de oxígeno', 'U$S 270', 'tubo 0,415 + regulador + bolso, para traslados'],
    ['Máscara nasal DreamWear', 'U$S 153', 'mínimo contacto, CPAP/BiPAP'],
    ['Máscara nasal RESCOMF', 'U$S 35', 'la más económica de nuestro catálogo, multitalle'],
    ['Máscara nasal BMC N4', 'U$S 36', 'con apoya frente, económica'],
    ['Máscara nasal BMC N5a', 'U$S 60', 'sin apoya frente, campo visual amplio'],
    ['Máscara nasal BMC multitalle', 'U$S 45', 'compatible CPAP/BiPAP'],
    ['Máscara nasal AirFit mínimo contacto ResMed', 'U$S 157', 'sin apoya frente'],
    ['Máscara almohadilla nasal Pillow Yuwell YP-01', 'U$S 42', 'mínima presencia facial'],
    ['Máscara nasobucal DreamWear Philips', 'U$S 157', 'full face, cubre nariz y boca'],
    ['Máscara nasobucal BMC F6 multitalle', 'U$S 124', 'tan cómoda como la DreamWear, más económica'],
    ['Máscara buconasal Yuwell con apoya frente', 'U$S 52', 'full face estándar'],
    ['Máscara buconasal Yuwell YF02', 'U$S 55', 'sin apoya frente'],
    ['Máscara buconasal BMC F5A', 'U$S 52', 'sin apoya frente'],
    ['Máscara buconasal BMC F2 codo azul (terapia intensiva)', '$68.000', 'SIN FUGA, para respiradores / VNI con válvula espiratoria'],
    ['Máscara nasobucal ResMed AirFit F20 / F30', 'U$S 189,50 / U$S 212', 'full face premium'],
    ['Máscara pediátrica HSINER Cirri Mini', 'U$S 105', 'nasal pediátrica XS/S/M/L'],
    ['Máscara pediátrica Philips Wisp (jirafa)', 'U$S 227', 'nasal pediátrica, diseño amigable'],
    ['Infant CPAP Kit neonatal', 'U$S 97', 'tallas 00 a 5'],
    ['Polígrafo BMC YH-600B PRO', 'U$S 1.570', 'equipo para profesionales; no es el precio del estudio'],
    ['Polígrafo BMC YH-600B PRO + 30 cánulas Luer Lock', 'U$S 1.794', 'con insumos incluidos para arrancar'],
    ['Tubuladura para CPAP / BiPAP', '$50.000', 'repuesto universal'],
];


// Guia de mascaras: mismo contenido que maskGuide de LandingPage.jsx (MANTENER SINCRONIZADOS)
const MASK_GUIDE = [
    ['Nasal',
        'Cubre solo la nariz, con un arnés liviano. Es la más usada y la que mejor tolera la mayoría de los pacientes.',
        'Para quienes respiran por la nariz durante el sueño: menos volumen sobre la cara, menos sensación de encierro y más libertad para moverse en la cama.',
        'Si dormís con la boca abierta se escapa el aire y perdés presión. En ese caso conviene una nasobucal o sumar una mentonera.',
        [['Máscara Nasal RESCOMF', 'U$S 35'], ['Máscara Nasal BMC N4 con apoya frente', 'U$S 36'], ['Máscara Nasal BMC N5a sin apoya frente', 'U$S 60'], ['Máscara Nasal AirFit mínimo contacto ResMed', 'U$S 157'], ['Mascarilla Nasal DreamWear Philips', 'U$S 153']]],
    ['Nasobucal (full face)',
        'Cubre nariz y boca a la vez, con un sellado más amplio sobre la cara.',
        'Para quienes abren la boca al dormir, tienen la nariz congestionada seguido o necesitan presiones altas. También es la habitual en BiPAP.',
        'Pesa y apoya más que la nasal, así que el talle correcto es clave: una nasobucal grande de más pierde aire y marca la cara.',
        [['Máscara Nasobucal BMC F6 multitalle', 'U$S 124'], ['Mascarilla Nasobucal DreamWear Philips', 'U$S 157'], ['Buconasal BMC F5A sin apoya frente', 'U$S 52'], ['Buconasal Yuwell con apoya frente', 'U$S 52'], ['Nasobucal AirFit F30 ResMed', 'U$S 212']]],
    ['Almohadillas nasales',
        'No cubren la nariz: apoyan directamente en las fosas nasales con dos almohadillas de silicona.',
        'Para quienes se sienten encerrados con las otras máscaras, usan anteojos para leer en la cama, tienen barba o duermen boca abajo.',
        'Al ser el contacto más chico, en presiones altas puede molestar el chorro de aire directo en la nariz.',
        [['Máscara Pillow nasal Yuwell YP-01', 'U$S 42']]],
    ['Pediátricas',
        'Diseñadas con medidas y materiales para bebés y chicos, no son máscaras de adulto en talle chico.',
        'Lactantes y niños con indicación de ventilación, habitualmente en atrofia muscular espinal, parálisis cerebral y cuadros neuromusculares.',
        'La Philips Wisp pediátrica es la que más eligen los padres, y se reconoce por su funda con estampado de jirafa: en un nene, que acepte la máscara es la mitad del tratamiento, y una máscara que no le da miedo se tolera mucho mejor noche tras noche. Tiene armazón compacto y almohadilla de silicona hipoalergénica que apoya solo sobre la nariz, compatible con CPAP y BiPAP. La línea pediátrica es difícil de conseguir en el país; tenemos tres opciones y talles desde neonatal, y el talle no se elige por catálogo: se asesora según la edad, la anatomía del paciente y la indicación médica.',
        [['Máscara Nasal Pediátrica HSINER Cirri Mini', 'U$S 105'], ['Máscara Nasal Pediátrica Philips Wisp (jirafa)', 'U$S 227'], ['Infant CPAP Kit neonatal (talles 00 a 5)', 'U$S 97']]],
    ['Sin fuga (terapia intensiva)',
        'Máscara NO ventilada: no tiene los orificios de fuga que sí traen las de uso domiciliario.',
        'Para respiradores de terapia intensiva y ventilación no invasiva con circuito de doble rama o válvula espiratoria.',
        'NO sirve para un CPAP o BiPAP domiciliario común: sin la fuga controlada se reinhala el aire exhalado. Es un producto de uso profesional.',
        [['Máscara Buconasal BMC F2 codo azul', '$68.000']]],
];

// Links internos a las landing SEO locales (discovery + PageRank desde el home)
const LOCAL_LINKS = [
    ['/alquiler-equipos-respiratorios-cordoba', 'Alquiler de equipos respiratorios en Córdoba'],
    ['/comprar-cpap-cordoba', 'Comprar CPAP en Córdoba'],
    ['/alquiler-cpap-cordoba', 'Alquiler de CPAP en Córdoba'],
    ['/bipap-cordoba', 'BiPAP en Córdoba'],
    ['/oxigeno-a-domicilio-cordoba', 'Oxígeno a domicilio en Córdoba'],
    ['/alquiler-concentrador-oxigeno-cordoba', 'Alquiler de concentrador de oxígeno en Córdoba'],
    ['/concentrador-oxigeno-portatil-cordoba', 'Concentrador de oxígeno portátil en Córdoba'],
    ['/estudio-del-sueno-cordoba', 'Estudio del sueño a domicilio en Córdoba'],
    ['/oximetria-nocturna-cordoba', 'Oximetría nocturna a domicilio en Córdoba'],
    ['/comprar-cpap-argentina', 'Comprar CPAP en Argentina (envío a todo el país)'],
    ['/comprar-bipap-argentina', 'Precio de BiPAP y compra con envío a todo el país'],
    ['/comprar-concentrador-oxigeno-argentina', 'Comprar concentrador de oxígeno en Argentina (envío)'],
    ['/concentrador-oxigeno-10-litros', 'Concentrador de oxígeno de 10 litros (alto flujo)'],
    ['/mascaras-cpap', 'Máscaras para CPAP y BiPAP (nasales, nasobucales y pediátricas)'],
    ['/mascaras-pediatricas', 'Máscaras pediátricas para CPAP y BiPAP (Philips Wisp, Cirri Mini, Infant Kit)'],
    ['/equipamiento-rehabilitacion-pulmonar', 'Equipamiento para centros de rehabilitación pulmonar'],
    ['/comprar-concentrador-oxigeno-portatil-argentina', 'Comprar concentrador de oxígeno portátil (envío a todo el país)'],
    ['/ventilador-stellar-150', 'Ventilador ResMed STELLAR 150'],
    ['/comprar-poligrafo-argentina', 'Comprar polígrafo respiratorio (estudios del sueño)'],
    ['/cough-assist-asistente-de-tos', 'Cough Assist — asistente de tos mecánico'],
    ['/ventilacion-no-invasiva-domiciliaria-cordoba', 'Ventilación no invasiva (VNI) domiciliaria en Córdoba'],
    ['/mascaras-buconasales-cpap', 'Máscaras buconasales (nasobucales) para CPAP y BiPAP'],
    // Guias para pacientes (dic 2026)
    ['/como-saber-si-tengo-apnea-del-sueno', 'Guía: ¿cómo saber si tengo apnea del sueño?'],
    ['/diferencia-cpap-autocpap-bipap', 'Guía: diferencias entre CPAP, AutoCPAP y BiPAP'],
    ['/concentrador-o-tubo-de-oxigeno', 'Guía: concentrador o tubo de oxígeno'],
    ['/reintegro-obra-social-cpap-oxigeno', 'Guía: cómo pedir el reintegro a tu obra social o prepaga'],
];

// Cursos PUBLICADOS de la Academia (paginas estaticas en public/academia/ebook/<slug>), con la
// etiqueta corta del pie del home. Enlaces directos desde el home: los cursos nuevos recibian casi
// ningun enlace interno. MANTENER SINCRONIZADO con academiaCursos de LandingPage.jsx (footer React)
// y con las URLs /academia/ebook/<slug> del sitemap (buildSitemap, mas abajo).
const ACADEMIA_CURSOS = [
    ['ventilacion-mecanica', 'Ventilación mecánica'],
    ['ventilacion-no-invasiva', 'VNI'],
    ['alto-flujo', 'Alto flujo'],
    ['oxigenoterapia', 'Oxigenoterapia'],
    ['extubacion-decanulacion-deglucion', 'Extubación y deglución'],
    ['rehabilitacion-pulmonar', 'Rehabilitación pulmonar'],
    ['ventilacion-neuromuscular', 'Ventilación neuromuscular'],
    ['apnea-del-sueno', 'Apnea del sueño'],
    ['imagenes-respiratorias', 'Imágenes respiratorias'],
];

const DEFINITIONS = [
    ['¿Qué es un CPAP?', 'Un CPAP entrega una presión de aire fija y continua que mantiene abiertas las vías respiratorias durante el sueño. Es el tratamiento estándar de la apnea obstructiva del sueño.'],
    ['¿Qué es un AutoCPAP?', 'El AutoCPAP (APAP) funciona como un CPAP pero ajusta la presión automáticamente noche a noche según la respiración del paciente, ofreciendo mayor comodidad.'],
    ['¿Qué es un BiPAP?', 'Un BiPAP entrega dos presiones: una mayor al inhalar (IPAP) y otra menor al exhalar (EPAP). Se usa en EPOC, enfermedades neuromusculares e hipoventilación, y puede tener frecuencia respiratoria de respaldo.'],
    ['¿Qué es la oxigenoterapia?', 'Es el aporte de oxígeno suplementario mediante concentradores de oxígeno (estacionarios para el hogar o portátiles para salir) o tubos, indicado cuando la saturación de oxígeno en sangre es baja.'],
    ['¿Qué es un concentrador de oxígeno?', 'Un equipo que filtra el aire del ambiente y entrega oxígeno concentrado (≥93%). Estacionario para uso continuo en el hogar, o portátil con batería para viajar.'],
    ['¿Máscara nasal o nasobucal?', 'La máscara nasal cubre solo la nariz (cómoda y liviana, para quienes respiran por la nariz). La nasobucal o full face cubre nariz y boca, ideal para quienes respiran por la boca o necesitan presiones altas (DreamWear, ResMed AirFit F20/F30, BMC F6).'],
];

// Datos clinicos por patologia para el schema MedicalCondition
const PATH_SCHEMA = {
    'apnea-del-sueno': { alt: ['SAOS', 'Síndrome de apnea obstructiva del sueño'], tx: ['CPAP', 'AutoCPAP'], spec: 'Pulmonary' },
    'epoc': { alt: ['Enfermedad Pulmonar Obstructiva Crónica'], tx: ['Oxigenoterapia', 'BiPAP'], spec: 'Pulmonary' },
    'fibrosis-pulmonar': { alt: ['Fibrosis pulmonar idiopática'], tx: ['Oxigenoterapia', 'Ventilación no invasiva'], spec: 'Pulmonary' },
    'esclerosis-lateral-amiotrofica': { alt: ['ELA', 'Enfermedad de la motoneurona'], tx: ['BiPAP', 'Ventilación no invasiva', 'Cough Assist'], spec: 'Neurologic' },
    'atrofia-muscular-espinal': { alt: ['AME'], tx: ['BiPAP', 'Cough Assist'], spec: 'Neurologic' },
    'paralisis-cerebral': { alt: ['Parálisis cerebral infantil'], tx: ['BiPAP', 'Ventilación no invasiva'], spec: 'Neurologic' },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

// ── Fotos reales de producto para las subpaginas ─────────────────────────────
// Las landings (localPages.js) y las patologias (pathologyData.js) nombran cada
// producto con un texto distinto. Este resolvedor lleva ese nombre a la MISMA
// foto que declara el OfferCatalog del home en index.html, para que las 24
// subpaginas dejen de servirse sin una sola <img> (antes la unica imagen de su
// HTML era el logo del og:image).
// Reglas ordenadas por especificidad: gana la primera cuyos tokens esten TODOS
// en el nombre normalizado. Si ninguna matchea NO se emite imagen: preferimos
// una pagina sin foto antes que una foto equivocada.
const PRODUCT_IMAGES = [
    [['infant cpap kit'], '/artifacts/products/7ed94670-d1a4-4454-8f1a-71ce4cf90af6.jpg'],
    [['cirri mini'], '/artifacts/products/0714643b-30ed-48d5-bf66-1d41dbfd5805.jpg'],
    [['wisp'], '/artifacts/products/876bc618-e07c-4007-8341-8660f0226cb4.jpg'],
    [['codo azul'], '/artifacts/products/bmc_f2_codo_azul_2.jpg'],
    [['f6'], '/artifacts/products/bmc_f2_1.jpg'],
    [['dreamwear', 'nasobucal'], '/artifacts/products/1752247435824-666541bd-3849-490c-bb8b-efd84470de78.jpg'],
    [['dreamwear', 'full face'], '/artifacts/products/1752247435824-666541bd-3849-490c-bb8b-efd84470de78.jpg'],
    [['dreamwear'], '/artifacts/products/1751037116992-1000306910.jpg'],
    [['rescomf'], '/artifacts/products/1751037583753-1000306949.jpg'],
    [['tubuladura'], '/artifacts/products/tubuladura_cpap_bipap.jpg'],
    [['poligrafo'], '/artifacts/products/1752508033704-poligrafobmc.jpg'],
    [['cough assist'], '/artifacts/products/a44d34ae-c159-4f83-8c8d-41c2fcfc4e49.jpg'],
    [['asistente de tos'], '/artifacts/products/a44d34ae-c159-4f83-8c8d-41c2fcfc4e49.jpg'],
    [['stellar'], '/artifacts/products/b3205a47-2021-4f73-b11a-a48ac33e29ce.jpg'],
    [['bipap', 'g3'], '/artifacts/products/2cffdc89-7433-4bcb-80cd-7f2862733ec0.jpg'],
    [['autocpap', 'g2s'], '/artifacts/products/autocpap_bmc_g2_2.jpg'],
    [['airsense 10'], '/artifacts/products/resmed_airsense10_3.jpg'],
    [['cpap', 'g2s'], '/artifacts/products/1752160942319-bmcg2.2.jpg'],
    [['dreamstation'], '/artifacts/products/bbb738c4-8671-4228-b86d-6f1ffd179569.jpg'],
    [['p2-s3'], '/artifacts/products/f18cede5-9404-4eee-a751-01f532e715d7.jpg'],
    [['p2-toc'], '/artifacts/products/dbf2f4a8-6dd6-4d06-863f-2a14deaa9086.jpg'],
    [['zen-o'], '/artifacts/products/47b7a3ad-17b0-41c1-a9a9-0b26530f595e.jpg'],
    [['simplygo'], '/artifacts/products/e5627e6c-819d-40b2-8c96-9d96340f5ebc.jpg'],
    [['yuwell', '10 litros'], '/artifacts/products/concentrador_yuwell_10l_2.jpg'],
    [['yuwell', '7f-5b'], '/artifacts/products/concentrador_yuwell_5l.jpg'],
    [['yuwell', 'estacionario'], '/artifacts/products/yuwell_estacionario_ruedas.jpg'],
    [['bmc', 'estacionario'], '/artifacts/products/concentrador_bmc_1.jpg'],
    [['mochila'], '/artifacts/products/c1aa3c71-a9fb-422a-82ac-222625d0bd3a.jpg'],
];

const normalizarNombre = (s) => String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

// Filas que son una CATEGORIA, no un producto concreto ("Máscaras e insumos de
// reposición", "Ventilador domiciliario y asistente de tos"): no llevan foto,
// porque cualquier foto seria la de uno solo de los equipos que agrupan.
const NOMBRES_GENERICOS = ['mascaras ', 'ventilador domiciliario y asistente'];

function resolveProductImage(nombre) {
    const n = normalizarNombre(nombre);
    if (!n) return '';
    if (NOMBRES_GENERICOS.some((g) => n.startsWith(g) || n.includes(g))) return '';
    for (const [tokens, img] of PRODUCT_IMAGES) {
        if (tokens.every((t) => n.includes(t))) return img;
    }
    return '';
}

// Dimensiones reales del archivo (JPEG SOFn / PNG IHDR) para poder emitir
// width/height y no provocar saltos de layout. Si no se puede leer, se omiten.
const _dimCache = new Map();

function leerDimensiones(buf) {
    if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) {
        return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
    }
    if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
        let i = 2;
        while (i + 9 < buf.length) {
            if (buf[i] !== 0xff) { i++; continue; }
            const marker = buf[i + 1];
            if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) { i += 2; continue; }
            const len = buf.readUInt16BE(i + 2);
            if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
                return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
            }
            if (len < 2) break;
            i += 2 + len;
        }
    }
    return null;
}

function imageSize(src) {
    if (_dimCache.has(src)) return _dimCache.get(src);
    let out = null;
    for (const dir of [DIST, resolve(__dirname, '..', 'public')]) {
        try {
            const buf = readFileSync(resolve(dir, src.replace(/^\//, '')));
            out = leerDimensiones(buf);
            if (out) break;
        } catch { /* probar el siguiente directorio */ }
    }
    _dimCache.set(src, out);
    return out;
}

function imgTag(src, alt) {
    if (!src) return '';
    const d = imageSize(src);
    const dim = d ? ` width="${d.w}" height="${d.h}"` : '';
    return `<img src="${attr(src)}" alt="${attr(alt)}"${dim} loading="lazy" decoding="async">`;
}

// Ruta de la copia .webp de una foto de /artifacts si existe (la misma que muestra la app
// via utils/webp.js), o null.
function webpDe(src) {
    if (!src || !/\.(jpe?g|png)$/i.test(src)) return null;
    const w = src.replace(/\.(jpe?g|png)$/i, '.webp');
    return existsSync(resolve(__dirname, '..', 'public', w.replace(/^\//, ''))) ? w : null;
}

// Foto de portada (LCP en celular): <picture> con la .webp que despues muestra React, asi
// el navegador la baja UNA sola vez y con prioridad alta. El <img> sigue apuntando al JPG
// (el mismo que figura en el sitemap de imagenes) para buscadores y crawlers.
function heroTag(src, alt) {
    if (!src) return '';
    const d = imageSize(src);
    const dim = d ? ` width="${d.w}" height="${d.h}"` : '';
    const w = webpDe(src);
    const img = `<img src="${attr(src)}" alt="${attr(alt)}"${dim} fetchpriority="high" decoding="async">`;
    return w ? `<picture><source type="image/webp" srcset="${attr(w)}">${img}</picture>` : img;
}

// Precarga de la foto de portada en el <head>: sin esto el navegador recien la descubre
// cuando llega al <body>, despues de bajar el CSS.
function heroPreload(src) {
    const w = webpDe(src) || src;
    return w ? `  <link rel="preload" as="image" href="${attr(w)}" fetchpriority="high" />\n` : '';
}

// Convierte el precio VISIBLE de la pagina en price + priceCurrency.
// Solo un precio limpio genera Offer: "consultar", "consultar alquiler",
// "desde U$S 97" y cualquier rango devuelven null. Un precio en el schema que no
// coincide con el que se ve en pantalla es peor que no declarar schema.
function parsePrice(raw) {
    const s = String(raw || '').trim();
    const m = s.match(/^(?:también en venta\s+)?(?:U\$S\s*([\d.,]+)|\$\s*([\d.]+))$/i);
    if (!m) return null;
    if (m[1]) {
        const n = m[1].replace(/\./g, '').replace(',', '.');
        return /^\d+(\.\d+)?$/.test(n) ? { price: n, currency: 'USD' } : null;
    }
    const n = m[2].replace(/\./g, '');
    return /^\d+$/.test(n) ? { price: n, currency: 'ARS' } : null;
}

// ItemList corto con SOLO los productos que la pagina muestra en pantalla.
// NO es el OfferCatalog de 44 productos del home (ese se saco a proposito de las
// subpaginas con stripOfferCatalog porque repetia ~38 KB identicos en cada URL).
function buildProductItemList(items, pageUrl, listName) {
    if (!items.length) return null;
    return {
        '@type': 'ItemList',
        '@id': `${pageUrl}#equipos`,
        name: listName,
        numberOfItems: items.length,
        itemListElement: items.map((it, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: {
                '@type': 'Product',
                name: it.nombreSchema || it.name,
                image: SALUD + it.img,
                // Con ficha propia, el producto vive en /producto/<id>: la lista solo lo referencia.
                url: it.ficha ? SALUD + it.ficha : `${pageUrl}#equipos`,
                ...(marcaDe(it.name) ? { brand: marcaDe(it.name) } : {}),
                offers: {
                    '@type': 'Offer',
                    price: it.price,
                    priceCurrency: it.currency,
                    availability: 'https://schema.org/InStock',
                    itemCondition: 'https://schema.org/NewCondition',
                    url: it.ficha ? SALUD + it.ficha : pageUrl,
                    seller: { '@id': 'https://insersalud.com/#organization' },
                    // Envio sin cargo SOLO donde la landing lo declara en la nota del producto.
                    ...(it.envioGratis ? {
                        shippingDetails: {
                            '@type': 'OfferShippingDetails',
                            shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'ARS' },
                            shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'AR' },
                        },
                    } : {}),
                },
            },
        })),
    };
}

// Productos "declarables" de una landing: los que tienen precio limpio Y foto real.
function productosLanding(p) {
    return (p.products || []).map((x) => {
        const pr = parsePrice(x.price);
        if (!pr) return null;
        const img = resolveProductImage(x.name);
        if (!img) return null;
        // Nombre limpio del modelo para schema.org (sin aclaraciones de marketing entre parentesis o tras un guion largo).
        const nombre = x.name.replace(/\s*\([^)]*\)/g, '').replace(/\s+—.*$/, '').replace(/\s+/g, ' ').trim() || x.name;
        return { name: x.name, nombreSchema: nombre, img, price: pr.price, currency: pr.currency, envioGratis: /env[ií]o sin cargo/i.test(x.note || ''), ficha: x.ficha };
    }).filter(Boolean);
}

// Marca del equipo a partir del nombre (para el Product de schema.org). Sin match, no se declara.
const MARCAS = ['BMC', 'ResMed', 'Philips', 'Yuwell', 'GCE', 'HSINER', 'RESCOMF'];
function marcaDe(nombre) {
    const n = normalizarNombre(nombre);
    const m = MARCAS.find((b) => n.includes(b.toLowerCase()));
    return m ? { '@type': 'Brand', name: m } : undefined;
}

// Idem para patologias (pathologyData usa priceARS / priceUSD y trae su propio img).
function productosPatologia(p) {
    return (p.products || []).map((x) => {
        const pr = parsePrice(x.priceARS || x.priceUSD);
        if (!pr) return null;
        // El resolvedor manda sobre x.img para no repetir fotos cruzadas del origen.
        const img = resolveProductImage(x.name) || x.img || '';
        if (!img) return null;
        return { name: x.name, img, price: pr.price, currency: pr.currency };
    }).filter(Boolean);
}

// Quita hasOfferCatalog (los 45 productos, ~38 KB) del bloque de negocio en las SUBPAGINAS.
// El catalogo completo pertenece al home; repetirlo en las 23 URLs gastaba casi 1 MB del
// presupuesto de rastreo de Google en contenido identico. Los datos del negocio (nombre,
// telefono, direccion, areaServed, sameAs) se conservan en todas las paginas.
function stripOfferCatalog(html) {
    const re = /<script type="application\/ld\+json">((?:(?!<\/script>)[\s\S])*?"hasOfferCatalog"(?:(?!<\/script>)[\s\S])*?)<\/script>/;
    const m = html.match(re);
    if (!m) return html;
    let obj;
    try {
        obj = JSON.parse(m[1]);
    } catch {
        return html; // ante la duda, dejar el bloque intacto
    }
    delete obj.hasOfferCatalog;
    const nuevo = '<script type="application/ld+json">\n' + JSON.stringify(obj, null, 2) + '\n</script>';
    return html.replace(re, () => nuevo);
}

// Quita el bloque JSON-LD del home que contiene un @type dado (para no duplicar en subpaginas)
// Preguntas frecuentes del home (fuente unica: src/features/landing/homeFaq.js). Se cargan en main().
let HOME_FAQ = [];
function homeFaqHtml() {
    return HOME_FAQ.map((f) => `<h3>${esc(f.q)}</h3>\n<p>${esc(f.a)}</p>`).join('\n');
}
function homeFaqLd() {
    if (!HOME_FAQ.length) return '';
    const ld = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    };
    return `<script type="application/ld+json">\n${JSON.stringify(ld, null, 2)}\n</script>\n`;
}

function removeLdBlock(html, typeName) {
    const re = new RegExp('<script type="application/ld\\+json">(?:(?!</script>)[\\s\\S])*?"' + typeName + '"(?:(?!</script>)[\\s\\S])*?</script>\\s*', '');
    return html.replace(re, '');
}

// JSON-LD MedicalWebPage + MedicalCondition + BreadcrumbList por patologia
// Fecha de ultima revision clinica del contenido de patologias.
// Actualizar cuando un profesional matriculado vuelva a revisar los textos.
const REVISION_CLINICA = '2026-08-21';
// Ultima revision del contenido COMERCIAL (home + 18 landings): auditoria completa y
// decisiones resueltas con el titular el 25-ago-2026. Actualizar cuando vuelva a revisarlas.
const REVISION_LANDINGS = '2026-08-25';

function buildPathologySchema(p, base) {
    const cfg = PATH_SCHEMA[p.slug] || { alt: [], tx: ['CPAP', 'BiPAP', 'Oxigenoterapia'], spec: 'Pulmonary' };
    const url = `${base}/patologia/${p.slug}`;
    const graph = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'MedicalWebPage',
                '@id': `${url}#webpage`,
                url,
                name: p.metaTitleSalud || p.metaTitle || `${p.title} | INSER SALUD`,
                description: p.description || p.subtitle || '',
                inLanguage: 'es-AR',
                isPartOf: { '@id': 'https://insersalud.com/#website' },
                about: { '@id': `${url}#condition` },
                publisher: { '@id': 'https://insersalud.com/#organization' },
                // E-E-A-T: la salud es YMYL y Google pide autor identificable.
                // El Person con la matricula 2123 vive en index.html (#sergiogiorda).
                author: { '@id': 'https://insersalud.com/#sergiogiorda' },
                reviewedBy: { '@id': 'https://insersalud.com/#sergiogiorda' },
                lastReviewed: REVISION_CLINICA,
            },
            {
                '@type': 'MedicalCondition',
                '@id': `${url}#condition`,
                name: p.title,
                alternateName: cfg.alt,
                description: p.description || p.subtitle || '',
                relevantSpecialty: cfg.spec,
                possibleTreatment: cfg.tx.map(t => ({ '@type': 'MedicalTherapy', name: t })),
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${base}/` },
                    { '@type': 'ListItem', position: 2, name: 'Patologías', item: `${base}/#patologias` },
                    { '@type': 'ListItem', position: 3, name: p.title, item: url },
                ],
            },
        ],
    };
    // FAQ propia de la patologia (reemplaza a la del home, que era sobre comprar CPAP en Cordoba)
    if (p.faq && p.faq.length) {
        graph['@graph'].push({
            '@type': 'FAQPage',
            '@id': `${url}#faq`,
            mainEntity: p.faq.map(f => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: conPesos(sinMarkdown(f.a)) },
            })),
        });
    }
    // Product/Offer de los equipos que la patologia muestra, con su precio visible.
    const lista = buildProductItemList(productosPatologia(p), url, `Equipos para ${p.title}`);
    if (lista) graph['@graph'].push(lista);
    return `<script type="application/ld+json">\n${JSON.stringify(graph, null, 2)}\n</script>\n`;
}

// Enlaces internos inline estilo markdown: [texto](/ruta) -> <a href="/ruta">texto</a>
// Se aplica DESPUES de esc() para no escapar las etiquetas que generamos.
// OJO: funcion de reemplazo, nunca template string (ver regla de $1/$2 en applyMeta).
// Quita la sintaxis [texto](/ruta) para textos que van en atributos (meta, title)
function sinMarkdown(s) {
    return String(s || '').replace(/\[([^\]]+)\]\(\/[^)\s]*\)/g, (m, texto) => texto);
}

function inlineLinks(htmlEscapado) {
    return htmlEscapado.replace(
        /\[([^\]]+)\]\((\/[^)\s]*)\)/g,
        (m, texto, href) => '<a href="' + href + '">' + texto + '</a>'
    );
}

// Convierte el texto multilinea de pathologyData en HTML (parrafos + saltos)
function textToHtml(text) {
    if (!text) return '';
    return String(text)
        .trim()
        .split(/\n\s*\n/)
        .map(block => `<p>${inlineLinks(esc(block.trim())).replace(/\n/g, '<br>')}</p>`)
        .join('\n');
}

function applyMeta(tpl, { title, desc, url }) {
    let html = tpl;
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${attr(title)}<\/title>`);
    // OJO: usar SIEMPRE funcion de reemplazo, nunca template string. Con `$1${desc}$2` cualquier
    // precio que empiece con $1 o $2 ($223.000, $2.800.000) se interpreta como grupo de captura
    // y corta el atributo a la mitad. Rompio 3 meta descriptions hasta jul 2026.
    html = html.replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, (m, a, b) => a + attr(desc) + b);
    html = html.replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, (m, a, b) => a + attr(title) + b);
    html = html.replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, (m, a, b) => a + attr(desc) + b);
    html = html.replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, (m, a, b) => a + attr(url) + b);
    html = html.replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, (m, a, b) => a + attr(title) + b);
    html = html.replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, (m, a, b) => a + attr(desc) + b);
    if (/<link\s+rel="canonical"/.test(html)) {
        html = html.replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, (m, a, b) => a + attr(url) + b);
    } else {
        html = html.replace(/<\/head>/, `  <link rel="canonical" href="${attr(url)}" />\n</head>`);
    }
    return html;
}

// Inyecta contenido real dentro de <div id="root"> (React lo reemplaza al montar)
// Precarga del chunk de la pagina (JS + CSS) que App.jsx carga en diferido (src/routes.js).
// Sin estas pistas el navegador recien pide el chunk cuando termina de ejecutar el bundle
// principal (cascada). Lee el manifest de Vite; si no esta, no agrega nada.
const RUTA_CHUNK = {
    landing: 'src/features/landing/LandingPage.jsx',
    patologia: 'src/features/pathologies/PathologyPage.jsx',
    local: 'src/features/seo/LocalPage.jsx',
};
let _manifest;
function viteManifest() {
    if (_manifest !== undefined) return _manifest;
    try { _manifest = JSON.parse(readFileSync(resolve(DIST, '.vite', 'manifest.json'), 'utf8')); }
    catch { _manifest = null; }
    return _manifest;
}
function withRouteHints(html, tipo) {
    const m = viteManifest();
    const raiz = m && m[RUTA_CHUNK[tipo]];
    if (!raiz) return html;
    const js = new Set(), css = new Set(), vistos = new Set();
    const recorrer = (clave) => {
        const e = m[clave];
        if (!e || vistos.has(clave) || e.isEntry) return;
        vistos.add(clave);
        js.add(e.file);
        (e.css || []).forEach((c) => css.add(c));
        (e.imports || []).forEach(recorrer);
    };
    recorrer(RUTA_CHUNK[tipo]);
    const yaEsta = (f) => html.includes(`href="/${f}"`); // vendors que Vite ya precarga
    const links = [...js].filter((f) => !yaEsta(f)).map((f) => `  <link rel="modulepreload" crossorigin href="/${attr(f)}" />`)
        .concat([...css].map((f) => `  <link rel="preload" as="style" href="/${attr(f)}" />`))
        .join('\n');
    return links ? html.replace('</head>', links + '\n</head>') : html;
}

function injectBody(html, contentHtml) {
    return html.replace(/<div id="root">\s*<\/div>/, () => `<div id="root">${conPesos(contentHtml)}</div>`);
}

function write(dir, html) {
    mkdirSync(dir, { recursive: true });
    writeFileSync(resolve(dir, 'index.html'), html, 'utf8');
}

function buildHomeBody(variant) {
    const isSalud = variant === 'salud';
    const h1 = isSalud
        ? 'INSER SALUD — Terapias respiratorias domiciliarias en Córdoba'
        : 'INSER SALUD — Equipos respiratorios CPAP, BiPAP y oxígeno en Córdoba';
    const intro = isSalud
        ? 'Alquiler y venta de equipos de terapia respiratoria con instalación y seguimiento profesional a domicilio en Córdoba, Argentina. CPAP, BiPAP y oxigenoterapia. Aparatología aprobada por ANMAT.'
        : 'Venta y alquiler de equipos respiratorios en Córdoba, Argentina: CPAP, AutoCPAP, BiPAP, máscaras, oxigenoterapia y concentradores de oxígeno. Aparatología aprobada por ANMAT.';

    const defs = DEFINITIONS.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n');


    const mascaras = `
<h2>Guía de máscaras para CPAP y BiPAP: cuál te corresponde</h2>
<p>La máscara es donde más pacientes abandonan el tratamiento, y casi siempre es por una máscara mal elegida, no por el equipo. Estos son los 5 tipos que vendemos, para quién es cada uno y a qué precio.</p>
${MASK_GUIDE.map(([tipo, queEs, paraQuien, ojo, modelos]) => `<h3>Máscara ${esc(tipo)}</h3><p>${esc(queEs)}</p><p><strong>Para quién:</strong> ${esc(paraQuien)}</p><p><strong>A tener en cuenta:</strong> ${esc(ojo)}</p><ul>${modelos.map(([n, pr]) => `<li>${esc(n)}${pr ? ' — ' + esc(pr) : ''}</li>`).join('')}</ul>`).join('\n')}
<p>El talle importa tanto como el tipo: una máscara del talle equivocado pierde aire y te despierta. Ver todas en <a href="/mascaras-cpap">máscaras para CPAP y BiPAP</a>.</p>`;



    const equipo = `
<h2>Quiénes estamos detrás de INSER SALUD</h2>
<h3>Lic. Sergio Giorda</h3>
<p>Kinesiólogo y Fisioterapeuta · Matrícula Profesional 2123 · Director de INSER SALUD.</p>
<ul>
<li>Jefe del Servicio de Kinesiología y Fisioterapia del Hospital Rawson, con 25 años de trabajo en su Servicio de Terapia Intensiva.</li>
<li>Director y docente del Curso de Postgrado en Terapia Intensiva y Rehabilitación Pulmonar del Colegio Profesional de Kinesiólogos de Córdoba junto al Hospital Rawson (2007-2018).</li>
<li>Asesor en ventilación mecánica y ventilación no invasiva del Instituto de Rehabilitación Neurológica Rita Bianchi.</li>
<li>Instructor docente en la Escuela de Kinesiología y Fisioterapia de la Universidad Nacional de Córdoba.</li>
<li>Autor de trabajos sobre rehabilitación respiratoria en EPOC presentados en el Congreso Argentino de Medicina Respiratoria, y primer premio en las Jornadas Integrales de Kinesiología del Centro del País.</li>
</ul>
<p>Por eso cuando decimos que el equipo se entrega configurado según la indicación de tu médico, hay alguien que sabe leer esa indicación.</p>`;

    const servicio = `
<h2>No te entregamos una caja</h2>
<p>Tu equipo llega configurado según la indicación de tu médico (presión, flujo, modo), listo para usar desde la primera noche. No tenés que aprender a programarlo ni adivinar valores.</p>
<p>La instalación la hace personal profesional especializado, que te explica cómo usarlo, cómo limpiarlo y qué esperar los primeros días. Te quedás con el equipo funcionando y sabiendo usarlo, no con un manual.</p>
<p>En Córdoba la instalación la hace personal profesional en tu domicilio. Al resto del país el equipo llega ya configurado según tu indicación médica y te guiamos la puesta en marcha por WhatsApp.</p>
<p>Esto vale tanto si comprás como si alquilás. Es la diferencia entre recibir un aparato y empezar un tratamiento.</p>
<p>Y si dudás entre alquilar y comprar: alquilá un CPAP o AutoCPAP, probalo en tu casa, y si después lo comprás te descontamos ese primer mes del precio de venta.</p>`;

    const compare = `
<h2>CPAP vs AutoCPAP vs BiPAP</h2>
<table>
<thead><tr><th>Equipo</th><th>Cómo funciona</th><th>Para qué</th><th>Desde</th></tr></thead>
<tbody>
<tr><td>CPAP</td><td>Presión fija continua</td><td>Apnea del sueño estándar</td><td>$520.000</td></tr>
<tr><td>AutoCPAP</td><td>Presión automática</td><td>Apnea, mayor confort</td><td>$630.000</td></tr>
<tr><td>BiPAP</td><td>Dos presiones (inhala/exhala)</td><td>EPOC, neuromusculares, apnea compleja</td><td>$1.300.000</td></tr>
</tbody>
</table>`;

    const prods = `
<h2>Productos destacados (precios de referencia)</h2>
<ul>
${PRODUCTS.map(([n, p, d]) => `<li><strong>${esc(n)}</strong> — ${esc(p)} — ${esc(d)}</li>`).join('\n')}
</ul>`;

    const services = `
<h2>Servicios</h2>
<ul>
<li>Venta de equipos respiratorios aprobados por ANMAT, con envío a todo el país</li>
<li>Alquiler de CPAP, BiPAP y concentradores de oxígeno (en Córdoba)</li>
<li>Oxigenoterapia domiciliaria con instalación y seguimiento</li>
<li><a href="/estudio-del-sueno-cordoba">Poligrafía respiratoria a domicilio</a> en Córdoba: el estudio del sueño en tu casa, una noche y sin internación, con informe de IAH para tu médico</li>
<li><a href="/oximetria-nocturna-cordoba">Oximetría nocturna a domicilio</a> en Córdoba: tu oxígeno en sangre medido toda la noche con un sensor en el dedo, con informe para tu médico</li>
<li>Adaptación y seguimiento de equipos con profesionales</li>
<li>Servicio técnico de equipos respiratorios</li>
<li>Presupuesto formal y factura oficial para gestionar el reintegro con tu obra social o prepaga (venta particular)</li>
<li>Financiación: cuotas fijas con Banco Galicia en todos los equipos (3 cuotas +17%, 6 cuotas +29%, 9 cuotas +44%, recargo incluido en la cuota)</li>
</ul>`;

    const paths = `
<h2>Patologías que tratamos</h2>
<ul>
<li><a href="/patologia/apnea-del-sueno">Apnea del sueño</a></li>
<li><a href="/patologia/epoc">EPOC</a></li>
<li><a href="/patologia/fibrosis-pulmonar">Fibrosis pulmonar</a></li>
<li><a href="/patologia/esclerosis-lateral-amiotrofica">ELA (Esclerosis Lateral Amiotrófica)</a></li>
<li><a href="/patologia/atrofia-muscular-espinal">Atrofia Muscular Espinal</a></li>
<li><a href="/patologia/paralisis-cerebral">Parálisis cerebral</a></li>
</ul>`;

    const serviciosLocales = `
<h2>Servicios en Córdoba</h2>
<ul>
${LOCAL_LINKS.map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`).join('\n')}
</ul>
<p><a href="/sobre-nosotros">Quiénes somos</a> · <a href="/contacto">Contacto</a> · <a href="/politica-de-privacidad">Política de privacidad</a> · <a href="/politica-de-devoluciones">Política de devoluciones</a> · <a href="/politica-de-devoluciones#arrepentimiento">Botón de arrepentimiento</a> · <a href="/tarjeta">Tarjeta digital de contacto</a> · <a href="/academia">Academia: formación gratuita para profesionales (9 cursos gratuitos de terapia respiratoria, ebooks interactivos)</a></p>
<p>Cursos gratuitos de la Academia: ${ACADEMIA_CURSOS.map(([slug, label]) => `<a href="/academia/ebook/${slug}">${esc(label)}</a>`).join(' · ')}</p>`;

    const proceso = `
<h2>Cómo trabajamos</h2>
<ol>
<li><strong>Nos contactás</strong>: por WhatsApp, teléfono, formulario o con Santi. Atendemos por WhatsApp y teléfono todos los días de 8 a 20 hs.</li>
<li><strong>Te asesoramos</strong>: elegimos juntos el equipo correcto según tu prescripción médica y tu presupuesto.</li>
<li><strong>Entregamos e instalamos</strong>: en Córdoba a domicilio en el día; al resto del país, envío con puesta en marcha guiada.</li>
<li><strong>Te acompañamos</strong>: adaptación, soporte técnico, repuestos y factura con presupuesto formal para el reintegro de tu obra social.</li>
</ol>`;

    const about = `
<h2>Sobre INSER SALUD</h2>
<p>Empresa cordobesa con más de 5 años de experiencia y más de 500 pacientes atendidos. Aparatología aprobada por ANMAT. La venta de equipos se realiza con envío a todo el país (cualquier provincia de Argentina); el alquiler está disponible en Córdoba, con entrega en el día y soporte técnico continuo. Atención por WhatsApp ${esc(WA)} y asesoramiento con el agente Santi.</p>`;

    return `<div id="ssr-content"><main>
<h1>${esc(h1)}</h1>
<p>${esc(intro)}</p>
${servicio}
${equipo}
<h2>Preguntas frecuentes</h2>
${homeFaqHtml()}
${defs}
${compare}
${mascaras}
${prods}
${services}
${serviciosLocales}
${proceso}
${paths}
${about}
<p>Contacto: <a href="https://wa.me/5493512065320?text=${encodeURIComponent('Hola, vengo de insersalud.com y quiero hacer una consulta.')}">WhatsApp ${esc(WA)}</a> · <a href="tel:+5493512065320">Llamar</a> · inser.salud@gmail.com · Córdoba, Argentina</p>
</main></div>`;
}

function buildPathologyBody(p, isSalud) {
    const sufijo = isSalud ? ' — Tratamiento Domiciliario' : '';
    const secs = (p.sections || []).map(s =>
        `<section><h2>${esc(s.title)}</h2>${textToHtml(s.content)}</section>`
    ).join('\n');
    const faqs = (p.faq && p.faq.length)
        ? `<section><h2>Preguntas frecuentes sobre ${esc(p.title)}</h2>\n` +
          p.faq.map(f => `<h3>${esc(f.q)}</h3><p>${inlineLinks(esc(f.a))}</p>`).join('\n') +
          `\n</section>`
        : '';
    // Equipos con FOTO REAL y precio visible: hasta agosto de 2026 el HTML estatico
    // de las patologias no traia ni una <img> ni un solo precio de producto.
    const equipos = (p.products && p.products.length)
        ? `<section><h2 id="equipos">Equipos para ${esc(p.title)}</h2>\n<ul>\n` +
          p.products.map(x => {
              const precio = x.priceARS || x.priceUSD || '';
              const foto = resolveProductImage(x.name) || x.img || '';
              return `<li>${foto ? imgTag(foto, x.name) + ' ' : ''}${esc(x.name)}${precio ? ' — ' + esc(precio) : ''}</li>`;
          }).join('\n') +
          `\n</ul>\n</section>`
        : '';
    // Material gratuito de la Academia para el profesional que trata la patologia (relatedLinks de pathologyData).
    const profesionales = (p.relatedLinks && p.relatedLinks.length)
        ? `<section><h2>Para profesionales: formación gratuita sobre ${esc(p.title)}</h2>\n<p>Si sos kinesiólogo, médico o parte del equipo que trata esta patología, la Academia INSER SALUD tiene material gratuito, sin registro, escrito por el Lic. Sergio Giorda (MP 2123):</p>\n<ul>\n` +
          p.relatedLinks.map(l => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`).join('\n') +
          `\n</ul>\n</section>`
        : '';
    return `<div id="ssr-content"><main>
<nav><a href="/">Inicio</a> › <a href="/patologia/${esc(p.slug)}">${esc(p.title)}</a></nav>
<h1>${esc(p.title)}${esc(sufijo)}</h1>
${p.headline ? `<p><strong>${esc(p.headline)}</strong></p>` : ''}
${p.subtitle ? `<p>${esc(p.subtitle)}</p>` : ''}
${p.intro ? `<p>${inlineLinks(esc(p.intro))}</p>` : ''}
${p.description ? `<p>${esc(p.description)}</p>` : ''}
${secs}
${equipos}
${faqs}
${profesionales}
<section><h2>Revisión profesional</h2>
<p>Contenido revisado por el <strong>Lic. Sergio Giorda</strong>, kinesiólogo y fisioterapeuta, Matrícula Profesional 2123, director de INSER SALUD y Jefe del Servicio de Kinesiología y Fisioterapia del Hospital Rawson.</p>
<p>Última revisión: ${REVISION_CLINICA}.</p>
<p>Esta información es orientativa y no reemplaza la consulta médica. El equipo y los parámetros de uso los indica tu médico tratante.</p>
</section>
<p>INSER SALUD — equipos y asesoramiento para ${esc(p.title)} en Córdoba. <a href="https://wa.me/5493512065320?text=${encodeURIComponent(`Hola, estoy viendo la página de ${p.title} en insersalud.com y quiero hacer una consulta.`)}">WhatsApp ${esc(WA)}</a> · <a href="tel:+5493512065320">Llamar</a>.</p>
</main></div>`;
}

// ── Landing pages SEO locales (alta intencion, Cordoba) ───────────────────────
// ---------- Markdown para agentes de IA ----------
// Cada pagina publica se emite TAMBIEN como markdown (misma URL + .md) y todas juntas
// en /llms-full.txt. Se convierte desde el MISMO HTML que va al body, asi el markdown
// nunca puede decir algo distinto de la pagina. middleware.js sirve el .md cuando el
// cliente pide Accept: text/markdown (y agrega Vary: Accept).
const MD_AUTOR = 'Lic. Sergio Giorda, Kinesiólogo y Fisioterapeuta, MP 2123 (director de INSER SALUD)';
// Etiquetas reales solamente (<letra...>): asi un "<90%" o "<5 cmH2O" del texto clinico no se come.
const TAG_RE = /<\/?[a-zA-Z][^>]*>/g;

function decodeEntities(s) {
    return String(s)
        .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#x27;/g, "'")
        .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}
function absUrl(href) {
    if (!href) return '';
    if (/^(https?:|mailto:|tel:)/i.test(href)) return href;
    if (href.startsWith('/')) return SALUD + href;
    return href;
}
function mdInline(frag) {
    let s = String(frag);
    s = s.replace(/<img\b[^>]*>/gi, (tag) => {
        const src = (tag.match(/\bsrc="([^"]*)"/i) || [])[1] || '';
        const alt = (tag.match(/\balt="([^"]*)"/i) || [])[1] || '';
        return src ? `![${decodeEntities(alt)}](${absUrl(decodeEntities(src))})` : '';
    });
    s = s.replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (m, href, txt) => `[${mdInline(txt)}](${absUrl(decodeEntities(href))})`);
    s = s.replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (m, t, txt) => `**${mdInline(txt)}**`);
    s = s.replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, (m, t, txt) => `*${mdInline(txt)}*`);
    s = s.replace(/<br\s*\/?>/gi, '\n');
    s = s.replace(TAG_RE, '');
    return decodeEntities(s).replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').trim();
}
function htmlToMarkdown(html) {
    let s = String(html);
    s = s.replace(/<nav\b[\s\S]*?<\/nav>/gi, '');
    s = s.replace(/<table\b[\s\S]*?<\/table>/gi, (t) => {
        const rows = [...t.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)]
            .map((m) => [...m[1].matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/gi)]
                .map((c) => mdInline(c[1]).replace(/\|/g, '\\|').replace(/\n/g, ' ')));
        if (!rows.length) return '';
        const out = [`| ${rows[0].join(' | ')} |`, `| ${rows[0].map(() => '---').join(' | ')} |`,
            ...rows.slice(1).map((r) => `| ${r.join(' | ')} |`)];
        return `\n\n${out.join('\n')}\n\n`;
    });
    s = s.replace(/<ol\b[^>]*>([\s\S]*?)<\/ol>/gi, (m, inner) => {
        let n = 0;
        return '\n\n' + inner.replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (mm, li) => `${++n}. ${mdInline(li)}\n`) + '\n';
    });
    s = s.replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (m, li) => `\n- ${mdInline(li)}`);
    s = s.replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (m, n, txt) => `\n\n${'#'.repeat(+n)} ${mdInline(txt)}\n\n`);
    s = s.replace(/<p\b[^>]*>([\s\S]*?)<\/p>/gi, (m, txt) => `\n\n${mdInline(txt)}\n\n`);
    s = s.replace(TAG_RE, '\n');
    return decodeEntities(s).replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}
function yamlStr(s) { return '"' + String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\s+/g, ' ').trim() + '"'; }
// meta.author: undefined = MD_AUTOR (paginas propias del sitio); null = no se declara (politicas,
// tarjeta). meta.reviewed vacio = no se declara: mejor sin fecha que con una inventada.
// cuerpoMd: markdown ya convertido (paginas estaticas de public/); si falta, se convierte bodyHtml.
function buildMarkdownPage(meta, bodyHtml, cuerpoMd) {
    const fm = [
        '---',
        `title: ${yamlStr(meta.title)}`,
        `description: ${yamlStr(sinMarkdown(meta.description || ''))}`,
        `url: ${meta.url}`,
        `canonical: ${meta.canonical || meta.url}`,
        ...(meta.author === null ? [] : [`author: ${yamlStr(meta.author || MD_AUTOR)}`]),
        ...(meta.reviewed ? [`last_reviewed: ${meta.reviewed}`] : []),
        'language: es-AR',
        'publisher: INSER SALUD (https://insersalud.com)',
        '---',
    ].join('\n');
    const pie = `Índice del sitio para agentes: https://insersalud.com/llms.txt · Contenido completo: https://insersalud.com/llms-full.txt`;
    return `${fm}\n\n${conPesos(cuerpoMd ?? htmlToMarkdown(bodyHtml))}\n\n---\n\n${pie}\n`;
}
// <link rel="alternate" type="text/markdown"> en el <head>: asi un agente descubre el .md sin adivinar.
function withMdLink(html, mdPath) {
    return html.replace('</head>', `  <link rel="alternate" type="text/markdown" href="${attr(SALUD + mdPath)}" />\n</head>`);
}
function writeMd(rel, md) {
    const abs = resolve(DIST, rel);
    mkdirSync(dirname(abs), { recursive: true });
    writeFileSync(abs, md, 'utf8');
}

// ---------- Markdown de las paginas ESTATICAS (Academia y sus cursos, politicas, tarjeta) ----------
// Estas no salen de un .js como las landings: son HTML escritos a mano o el build de cada ebook, que
// Vite copia de public/ a dist/. El markdown se saca del MISMO HTML que se sirve, quedandose con el
// texto de lectura y quitando lo que no lo es: scripts, estilos, SVG, los controles de los simuladores
// (button/select/input/output), los dialogos, lo oculto (hidden, aria-hidden, regiones aria-live/
// role=status que llena el JS) y las hojas imprimibles (aria-label "...imprimible..."), que en
// pantalla no se ven.
const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const STATIC_DROP_TAGS = new Set(['script', 'style', 'svg', 'template', 'noscript', 'canvas', 'dialog', 'iframe', 'object', 'video', 'audio', 'button', 'select', 'textarea', 'output', 'meter', 'progress', 'datalist']);

function esElementoNoLeible(tag, attrs) {
    // El atributo hidden se busca en la lista de atributos SIN los valores entre comillas:
    // si no, la palabra "hidden" dentro de un class="... hidden" contaba como atributo.
    const sinValores = attrs.replace(/"[^"]*"|'[^']*'/g, '');
    return STATIC_DROP_TAGS.has(tag)
        || /\shidden(?=[\s=/]|$)/i.test(sinValores)
        || /\saria-hidden="true"/i.test(attrs)
        || /\saria-live="/i.test(attrs)
        || /\srole="(dialog|alertdialog|status|alert)"/i.test(attrs)
        || /\saria-label="[^"]*imprimible/i.test(attrs);
}

// Quita cada elemento (con todo su contenido) cuya etiqueta de apertura cumple debeIrse.
// Cuenta la anidacion de la MISMA etiqueta para cerrar en el lugar correcto; si no encuentra el
// cierre, quita solo la etiqueta de apertura (nunca se come el resto de la pagina).
function dropElements(html, debeIrse) {
    const openRe = /<([a-zA-Z][a-zA-Z0-9-]*)\b((?:[^>"']|"[^"]*"|'[^']*')*)>/g;
    let out = '';
    let i = 0;
    for (;;) {
        openRe.lastIndex = i;
        let m;
        let hit = null;
        while ((m = openRe.exec(html))) {
            if (debeIrse(m[1].toLowerCase(), m[2])) { hit = m; break; }
        }
        if (!hit) { out += html.slice(i); break; }
        out += html.slice(i, hit.index);
        const tag = hit[1].toLowerCase();
        const finApertura = hit.index + hit[0].length;
        let end = finApertura;
        if (!VOID_TAGS.has(tag) && !/\/\s*$/.test(hit[2])) {
            const re = new RegExp(`<(/?)${tag}\\b(?:[^>"']|"[^"]*"|'[^']*')*>`, 'gi');
            re.lastIndex = finApertura;
            let depth = 1;
            let t;
            while (depth && (t = re.exec(html))) {
                if (t[1]) depth--;
                else if (!/\/\s*>$/.test(t[0])) depth++;
                end = t.index + t[0].length;
            }
            if (depth) end = finApertura;
        }
        i = end;
    }
    return out;
}

// <body> de una pagina estatica -> HTML simple que htmlToMarkdown sabe convertir.
function staticBodyToHtml(html, pageUrl) {
    let body = (String(html).match(/<body\b[^>]*>([\s\S]*)<\/body>/i) || [])[1] || '';
    body = body.replace(/<!--[\s\S]*?-->/g, '');
    body = body.replace(/<(script|style|template|noscript)\b[\s\S]*?<\/\1\s*>/gi, '');
    // En HTML un salto de linea del fuente es un espacio: la estructura la dan solo las etiquetas.
    // (Tambien normaliza "</a\n>", que algunos ebooks traen y el conversor no reconoceria.)
    body = body.replace(/\s+/g, ' ').replace(/<\/([a-zA-Z][a-zA-Z0-9-]*) >/g, '</$1>');
    body = dropElements(body, esElementoNoLeible);
    body = body.replace(/<(input|option)\b[^>]*>/gi, '');
    body = body.replace(/<a\b[^>]*class="skip[^"]*"[^>]*>[\s\S]*?<\/a>/gi, ''); // "Saltar al contenido"
    // Imagenes: fuera las decorativas (alt="") y las incrustadas en base64 (data:), que pesan KB de basura.
    body = body.replace(/<img\b[^>]*>/gi, (tag) => (/\ssrc="(data:|")/i.test(tag) || !/\ssrc="/i.test(tag) || /\salt=""/i.test(tag) ? '' : tag));
    // Anclas internas (#seccion) -> URL absoluta de la pagina: el .md no tiene esos anclajes.
    body = body.replace(/\shref="#([^"]*)"/gi, (m, h) => ` href="${pageUrl}${h ? '#' + h : ''}"`);
    // Piezas inline que en pantalla van en lineas distintas ("Ventilación mecánica" + "de la perilla"): con espacio.
    body = body.replace(/<(span|small)\b/gi, ' <$1');
    // Un <br> dentro de un titulo partiria el encabezado markdown en dos lineas.
    body = body.replace(/<(h[1-6])\b([^>]*)>([\s\S]*?)<\/\1>/gi, (m, t, a, txt) => `<${t}${a}>${txt.replace(/<br\s*\/?>/gi, ' ')}</${t}>`);
    // Los <nav> se vuelven listas de enlaces (htmlToMarkdown los borraria): en la tarjeta digital los
    // enlaces de contacto SON el contenido, y en los ebooks el nav es el indice de capitulos.
    body = body.replace(/<nav\b[^>]*>([\s\S]*?)<\/nav>/gi, (m, inner) => {
        const links = [...inner.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/gi)].map((x) => `<li>${x[0]}</li>`);
        return links.length ? `<ul>${links.join('')}</ul>` : '';
    });
    body = body.replace(/<(figcaption|summary|dt|dd|blockquote|caption)\b[^>]*>([\s\S]*?)<\/\1>/gi, (m, t, txt) => `<p>${txt}</p>`);
    return body;
}

// Los simuladores dejan en el HTML su pantalla inicial (rotulos, unidades, valores: "SpO₂", "98",
// "%", ...). En markdown eso es una tira de bloques cortos sin sentido: se quitan las rachas de 6 o
// mas bloques cortos seguidos, y despues los titulos que quedaron sin contenido debajo.
function limpiarRelleno(md) {
    const bloques = md.replace(/^[ \t]+/gm, '').split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
    const corto = (b) => b.length <= 40 && !/^(#|- |\d+\. |\|)/.test(b);
    let res = [];
    for (let i = 0; i < bloques.length;) {
        if (!corto(bloques[i])) { res.push(bloques[i]); i++; continue; }
        let j = i;
        while (j < bloques.length && corto(bloques[j])) j++;
        if (j - i < 6) res.push(...bloques.slice(i, j));
        i = j;
    }
    for (let cambio = true; cambio;) {
        cambio = false;
        const sigue = [];
        for (let k = 0; k < res.length; k++) {
            const h = res[k].match(/^(#{1,6}) /);
            const hs = res[k + 1] && res[k + 1].match(/^(#{1,6}) /);
            if (h && (!res[k + 1] || (hs && hs[1].length <= h[1].length))) { cambio = true; continue; }
            sigue.push(res[k]);
        }
        res = sigue;
    }
    return res.join('\n\n');
}

// Front matter de una pagina estatica, leido de su propio <head>.
function staticPageMeta(html, path) {
    const url = SALUD + path;
    const leer = (re) => decodeEntities((String(html).match(re) || [])[1] || '').replace(/\s+/g, ' ').trim();
    const autor = leer(/<meta\s+name="author"\s+content="([^"]*)"/i);
    const esAcademia = path === '/academia' || path.startsWith('/academia/');
    // Fecha declarada por la propia pagina en su JSON-LD (lastReviewed manda sobre dateModified).
    const fecha = (String(html).match(/"lastReviewed"\s*:\s*"(\d{4}-\d{2}-\d{2})/)
        || String(html).match(/"dateModified"\s*:\s*"(\d{4}-\d{2}-\d{2})/) || [])[1] || '';
    return {
        title: leer(/<title>([\s\S]*?)<\/title>/i),
        description: leer(/<meta\s+name="description"\s+content="([^"]*)"/i),
        url,
        canonical: leer(/<link\s+rel="canonical"\s+href="([^"]*)"/i) || url,
        // La Academia la escribe el Lic. Giorda; politicas y tarjeta son de la empresa (publisher).
        author: (esAcademia || /Giorda/i.test(autor)) ? MD_AUTOR : null,
        reviewed: fecha,
    };
}

function buildLocalBody(p) {
    // Foto opcional por seccion (img: { src, alt }), igual que LocalPage.jsx.
    const secs = (p.sections || []).map(s =>
        `<section><h2>${esc(s.title)}</h2>${s.img ? `<p>${imgTag(s.img.src, s.img.alt)}</p>` : ''}${textToHtml(s.content)}</section>`
    ).join('\n');
    // Foto real por producto. La imagen NO depende del precio: una landing cuyos
    // equipos se cotizan ("consultar") igual tiene que mostrar el equipo.
    const prods = (p.products && p.products.length)
        ? `<h2 id="equipos">Equipos relacionados</h2>\n<ul>\n${p.products.map(x => {
            const foto = resolveProductImage(x.name);
            const nombre = x.ficha ? `<a href="${attr(x.ficha)}">${esc(x.name)}</a>` : esc(x.name);
            return `<li>${foto ? imgTag(foto, x.name) + ' ' : ''}${nombre} — ${esc(x.price)}</li>`;
        }).join('\n')}\n</ul>`
        : '';
    const faq = (p.faq || []).map(f => `<h3>${esc(f.q)}</h3><p>${inlineLinks(esc(f.a))}</p>`).join('\n');
    const rel = (p.related || []).map(r => `<li><a href="${attr(r.href)}">${esc(r.label)}</a></li>`).join('\n');
    return `<div id="ssr-content"><main>
<nav><a href="/">Inicio</a> › <span>${esc(p.h1)}</span></nav>
<h1>${esc(p.h1)}</h1>
${p.aviso ? `<p><a href="${attr(p.aviso.href)}">${esc(p.aviso.texto)}</a></p>\n` : ''}${p.heroImg ?`<p>${heroTag(p.heroImg, p.h1)}</p>\n` : ''}<p>${inlineLinks(esc(p.intro))}</p>
${p.waPrecio ? `<p><a href="https://wa.me/5493512065320?text=${encodeURIComponent(p.waPrecio)}">${esc(p.waPrecioLabel || 'Ver precio por WhatsApp')}</a></p>\n` : ''}${p.guia ? `<p>INSER SALUD, Córdoba · <a href="/sobre-nosotros">Dirige: Lic. Sergio Giorda, kinesiólogo (MP 2123)</a>.</p>` : `<p>Aparatología aprobada por ANMAT · ${p.national ? 'Envío a todo el país' : 'Entrega a domicilio en el día en Córdoba'}${p.garantia ? ' · ' + esc(p.garantia) : ''} · +500 pacientes · <a href="/sobre-nosotros">Dirige: Lic. Sergio Giorda, kinesiólogo (MP 2123)</a>.</p>`}
${secs}
${prods}
<h2>Preguntas frecuentes</h2>
${faq}
<h2>También te puede servir</h2>
<ul>
${rel}
</ul>
<p>INSER SALUD — Córdoba, Argentina. <a href="https://wa.me/5493512065320?text=${encodeURIComponent(`Hola, estoy viendo "${p.h1}" en insersalud.com y quiero hacer una consulta.`)}">WhatsApp ${esc(WA)}</a> · <a href="tel:+5493512065320">Llamar</a> · inser.salud@gmail.com</p>
</main></div>`;
}

// JSON-LD WebPage + BreadcrumbList + FAQPage por landing local
function buildLocalSchema(p, base) {
    const url = `${base}/${p.slug}`;
    const graph = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebPage',
                '@id': `${url}#webpage`,
                url,
                name: p.metaTitleSalud || p.metaTitle,
                description: p.description,
                inLanguage: 'es-AR',
                isPartOf: { '@id': 'https://insersalud.com/#website' },
                publisher: { '@id': 'https://insersalud.com/#organization' },
                // E-E-A-T: son las paginas que reciben la busqueda de COMPRA y no declaraban
                // autor, a diferencia de las patologias. El Person (MP 2123) vive en index.html.
                // Las guias (p.guia) y las landings nuevas (p.sinRevision) no declaran autor ni revision hasta que el titular las revise y se
                // cargue `reviewed` en localPages.js: no se le atribuye un texto que todavia no leyo.
                ...(((p.guia || p.sinRevision) && !p.reviewed) ? {} : {
                    author: { '@id': 'https://insersalud.com/#sergiogiorda' },
                    reviewedBy: { '@id': 'https://insersalud.com/#sergiogiorda' },
                    lastReviewed: p.reviewed || REVISION_LANDINGS,
                }),
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${base}/` },
                    { '@type': 'ListItem', position: 2, name: p.h1, item: url },
                ],
            },
            {
                '@type': 'FAQPage',
                '@id': `${url}#faq`,
                mainEntity: (p.faq || []).map(f => ({
                    '@type': 'Question',
                    name: f.q,
                    acceptedAnswer: { '@type': 'Answer', text: conPesos(sinMarkdown(f.a)) },
                })),
            },
        ],
    };
    // Product/Offer SOLO de los equipos que esta landing muestra en pantalla, con
    // el precio EXACTO que se ve en el texto. Las landings no declaraban ninguno.
    const soloVenta = (p.products || []).length > 0 && (p.products || []).every((x) => /en venta/i.test(x.price || '') || !/\d/.test(x.price || ''));
    const lista = buildProductItemList(productosLanding(p), url, soloVenta ? `Equipos también en venta (${p.h1})` : `Equipos en ${p.h1}`);
    if (lista) graph['@graph'].push(lista);
    return `<script type="application/ld+json">\n${JSON.stringify(graph, null, 2)}\n</script>\n`;
}

try {
    const indexPath = resolve(DIST, 'index.html');
    if (!existsSync(indexPath)) {
        console.warn('[prerender] dist/index.html no existe, se omite.');
        process.exit(0);
    }
    const tpl = readFileSync(indexPath, 'utf8');

    let pathologies = [];
    try {
        const mod = await import(pathToFileURL(resolve(__dirname, '..', 'src', 'features', 'pathologies', 'pathologyData.js')).href);
        pathologies = mod.pathologies || [];
    } catch (e) {
        console.warn('[prerender] no pude importar pathologyData.js:', e?.message);
    }

    try {
        const mod = await import(pathToFileURL(resolve(__dirname, '..', 'src', 'features', 'landing', 'homeFaq.js')).href);
        HOME_FAQ = mod.homeFaq || [];
    } catch (e) {
        console.warn('[prerender] no pude importar homeFaq.js:', e?.message);
    }
    // El FAQPage del home sale de la misma lista que se muestra en la pagina.
    const tplHome = HOME_FAQ.length ? removeLdBlock(tpl, 'FAQPage').replace('</head>', homeFaqLd() + '</head>') : tpl;

    let localPages = [];
    try {
        const mod = await import(pathToFileURL(resolve(__dirname, '..', 'src', 'features', 'seo', 'localPages.js')).href);
        localPages = mod.localPages || [];
    } catch (e) {
        console.warn('[prerender] no pude importar localPages.js:', e?.message);
    }

    let count = 0;

    // FICHAS DE PRODUCTO (/producto/<id>): paginas estaticas propias, fuera de la SPA. Salen del
    // feed de Merchant (textos y fotos) y del catalogo del home (precio y especificaciones).
    // Si falta alguna ficha el build se corta (ver mas abajo): pasar a "consultar" el precio de un
    // producto con ficha, o borrar su foto principal, exige sacarlo antes de FICHAS (product-pages.mjs).
    let fichas = [];
    let fichasEsperadas = null;
    try {
        const { construirFichas, FICHAS } = await import('./product-pages.mjs');
        const { leerCatalogo, FEED } = await import('./merchant-feed.mjs');
        const catalogoFichas = leerCatalogo(readFileSync(resolve(__dirname, '..', 'src', 'features', 'landing', 'LandingPage.jsx'), 'utf8'));
        const existe = (ruta) => [DIST, resolve(__dirname, '..', 'public')]
            .some((dir) => existsSync(resolve(dir, decodeURIComponent(ruta).replace(/^\//, ''))));
        fichas = construirFichas({
            FEED, catalogo: catalogoFichas, SALUD, esc, attr, imageSize, webpDe, existeArchivo: existe,
            avisar: (m) => console.warn(`[prerender] fichas: ${m}`),
        });
        for (const f of fichas) {
            write(resolve(DIST, 'producto', f.id), withMdLink(f.html, `${f.ruta}.md`));
            count++;
        }
        console.log(`[prerender] fichas de producto: ${fichas.length} paginas en /producto/`);
        fichasEsperadas = FICHAS.length;
    } catch (e) {
        fichas = [];
        console.error('[prerender] fichas de producto no generadas:', e?.message);
    }
    // Las landings, el bundle de React y llms.txt enlazan a las fichas con rutas fijas: si falta
    // alguna (un precio que paso a "consultar", una foto borrada) esos enlaces darian 404. Se corta
    // el build y Vercel deja publicada la version anterior.
    if (fichas.length !== fichasEsperadas) {
        console.error(`[prerender] ERROR: se esperaban ${fichasEsperadas ?? 'todas las'} fichas de producto y se generaron ${fichas.length}. Build cancelado: revisar el aviso de arriba (precio, foto o fila del catalogo).`);
        process.exit(1);
    }
    // Toda landing tiene que estar en el matcher de middleware.js: si falta, en produccion se sirve
    // la variante dormida (canonical a inser.ar) en vez de la de insersalud.com.
    try {
        const mw = readFileSync(resolve(__dirname, '..', 'middleware.js'), 'utf8');
        // Solo cuentan las lineas activas del matcher (una comentada no sirve).
        const activos = new Set([...mw.matchAll(/^\s*'(\/[^']*)',/gm)].map((m) => m[1]));
        const sinMatcher = localPages.filter((p) => !activos.has(`/${p.slug}`)).map((p) => p.slug);
        if (sinMatcher.length) {
            console.error(`[prerender] ERROR: faltan en el matcher de middleware.js: ${sinMatcher.join(', ')}. Build cancelado.`);
            process.exit(1);
        }
    } catch (e) {
        console.warn('[prerender] no pude controlar middleware.js:', e?.message);
    }
    // Una landing no puede enlazar a una ficha que no se genero (daria 404).
    const rutasFicha = new Set(fichas.map((f) => f.ruta));
    for (const p of localPages) {
        for (const x of (p.products || [])) {
            if (x.ficha && !rutasFicha.has(x.ficha)) { console.warn(`[prerender] ${p.slug}: la ficha ${x.ficha} no existe, se quita el enlace`); delete x.ficha; }
        }
    }

    // dist/index.html: ademas de la variante inser.ar (dormida, el dominio redirige 308), este archivo
    // es el que Vercel sirve como fallback para CUALQUIER URL inexistente. Por eso su canonical debe
    // apuntar a insersalud.com: asi los soft-404 se consolidan en el home real y no en un dominio que redirige.
    write(DIST, withRouteHints(withMdLink(injectBody(applyMeta(tplHome, { ...INSER_HOME, url: SALUD + '/' }), buildHomeBody('inser')), '/index.md'), 'landing'));
    count++;
    // HOME insersalud.com
    write(resolve(DIST, 'insersalud'), withRouteHints(withMdLink(injectBody(applyMeta(tplHome, { ...SALUD_HOME, url: SALUD + '/' }), buildHomeBody('salud')), '/index.md'), 'landing'));
    count++;

    // Markdown por pagina (solo la variante que se sirve, insersalud.com) + acumulado para llms-full.txt
    const mdPages = [];
    const mdUrls = new Set(); // URLs que ya tienen .md: el sitemap se recorre despues para cubrir el resto
    const addMd = (rel, meta, bodyHtml, cuerpoMd) => {
        const md = buildMarkdownPage(meta, bodyHtml, cuerpoMd);
        writeMd(rel, md);
        mdPages.push(md);
        mdUrls.add(meta.url);
    };
    addMd('index.md', { title: SALUD_HOME.title, description: SALUD_HOME.desc, url: SALUD + '/', reviewed: REVISION_LANDINGS }, buildHomeBody('salud'));

    // PATOLOGIAS (inser.ar + insersalud.com)
    const buildPathologyPage = (p, base, title, desc, isSalud) => {
        let h = applyMeta(tpl, { title, desc, url: `${base}/patologia/${p.slug}` });
        h = removeLdBlock(h, 'BreadcrumbList'); // quitar breadcrumb generico del home
        h = removeLdBlock(h, 'FAQPage');        // la FAQ del home es sobre comprar CPAP, no sobre la patologia
        h = stripOfferCatalog(h);               // el catalogo de 45 productos va solo en el home
        h = h.replace('</head>', buildPathologySchema(p, base) + '</head>'); // schema medico propio
        h = injectBody(h, buildPathologyBody(p, isSalud)); // contenido real
        h = withMdLink(h, `/patologia/${p.slug}.md`);
        return withRouteHints(h, 'patologia');
    };
    for (const p of pathologies) {
        const baseTitle = p.metaTitle || `${p.title} | INSER SALUD`;
        const desc = sinMarkdown(p.subtitle || p.intro || '');
        // inser.ar
        write(resolve(DIST, 'patologia', p.slug), buildPathologyPage(p, INSER, baseTitle, desc, false));
        count++;
        // insersalud.com
        const saludTitle = p.metaTitleSalud || baseTitle.replace('| INSER SALUD', '· Tratamiento Domiciliario | INSER SALUD');
        write(resolve(DIST, 'insersalud', 'patologia', p.slug), buildPathologyPage(p, SALUD, saludTitle, desc, true));
        count++;
        addMd(`patologia/${p.slug}.md`, { title: saludTitle, description: desc, url: `${SALUD}/patologia/${p.slug}`, reviewed: REVISION_CLINICA }, buildPathologyBody(p, true));
    }

    // LANDING SEO LOCALES (inser.ar + insersalud.com)
    const buildLocalPage = (p, base, title) => {
        let h = applyMeta(tpl, { title, desc: p.description, url: `${base}/${p.slug}` });
        h = removeLdBlock(h, 'BreadcrumbList');   // quitar breadcrumb generico del home
        h = removeLdBlock(h, 'FAQPage');          // reemplazar FAQ del home por la de la pagina
        h = stripOfferCatalog(h);                 // el catalogo de 45 productos va solo en el home
        h = h.replace('</head>', buildLocalSchema(p, base) + (p.heroImg ? heroPreload(p.heroImg) : '') + '</head>');
        h = injectBody(h, buildLocalBody(p));
        h = withMdLink(h, `/${p.slug}.md`);
        return withRouteHints(h, 'local');
    };
    for (const p of localPages) {
        // inser.ar
        write(resolve(DIST, p.slug), buildLocalPage(p, INSER, p.metaTitle));
        count++;
        // insersalud.com
        write(resolve(DIST, 'insersalud', p.slug), buildLocalPage(p, SALUD, p.metaTitleSalud || p.metaTitle));
        count++;
        addMd(`${p.slug}.md`, { title: p.metaTitleSalud || p.metaTitle, description: p.description, url: `${SALUD}/${p.slug}`, reviewed: p.reviewed || ((p.guia || p.sinRevision) ? '' : REVISION_LANDINGS), ...(((p.guia || p.sinRevision) && !p.reviewed) ? { author: null } : {}) }, buildLocalBody(p));
    }

    // SITEMAPS generados desde la MISMA fuente que las paginas (localPages.js y
    // pathologyData.js). Antes eran dos archivos estaticos editados a mano y se
    // desincronizaron: la misma URL declaraba dos lastmod distintos y ninguna
    // pagina nueva entraba si te olvidabas de tocar los dos archivos.
    //
    // <lastmod> REAL por pagina (dic 2026). Antes no se emitia porque el build no podia saber
    // cuando cambio cada pagina (en un clon limpio todas las fechas son la del checkout) y un
    // lastmod que cambia en cada deploy es peor que no ponerlo. Ahora la fecha sale de
    // src/data/lastmod.json: guarda, por URL, una huella del contenido visible y el dia en que
    // esa huella cambio por ultima vez. La huella ignora lo que cambia sin que cambie la pagina
    // (nombres de assets con hash, pesos convertidos al dolar del dia).
    //  - Build local (asi se trabaja siempre antes de un push): si la huella cambio, la fecha
    //    pasa a hoy y el archivo se reescribe; hay que commitearlo junto con el cambio.
    //  - Build de Vercel: no escribe nada y no inventa fechas. Si la huella de una pagina no
    //    coincide con la guardada (alguien subio contenido sin correr el build local) o falta el
    //    archivo, esa URL sale SIN <lastmod> hasta el proximo build local: mejor sin fecha que
    //    con una que cambia en cada deploy.
    // La huella mira el texto visible y a donde apuntan los enlaces; un cambio que solo toca
    // el JSON-LD o una foto no mueve la fecha. Las fechas iniciales (dic 2026) son las del
    // ultimo commit del archivo fuente de cada pagina.
    // El aviso a IndexNow lo hace api/indexnow.js (cron diario) leyendo este mismo lastmod del
    // sitemap ya publicado.
    // <changefreq> no va: Google declaro publicamente que lo ignora.
    const LASTMOD_FILE = resolve(__dirname, '..', 'src', 'data', 'lastmod.json');
    const HOY = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Argentina/Cordoba' });
    const htmlPublicado = (loc) => {
        const ruta = loc.slice(SALUD.length).replace(/\/$/, '');
        for (const f of [resolve(DIST, 'insersalud', '.' + ruta, 'index.html'), resolve(DIST, '.' + ruta, 'index.html'), resolve(DIST, '.' + ruta + '.html')]) {
            if (ruta === '' && !f.includes('insersalud')) continue; // el home de insersalud.com es dist/insersalud/index.html
            try { if (existsSync(f)) return readFileSync(f, 'utf8'); } catch { /* sigue */ }
        }
        return null;
    };
    const huellaDe = (html) => {
        const title = (html.match(/<title>([^<]*)<\/title>/i) || [])[1] || '';
        const desc = (html.match(/<meta name="description" content="([^"]*)"/i) || [])[1] || '';
        const cuerpo = html.replace(/<head[\s\S]*?<\/head>/i, ' ').replace(/<script[\s\S]*?<\/script>/gi, ' ')
            .replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<a\s[^>]*?href="([^"]*)"[^>]*>/gi, ' [$1] ').replace(/<[^>]+>/g, ' ');
        const texto = `${title} ${desc} ${cuerpo}`.replace(/\(?≈\s*\$\s?[\d.]+\)?/g, '')
            .replace(/BNA del día \(\$[\d.,]+\)/g, 'BNA del día').replace(/\s+/g, ' ').trim();
        return createHash('sha256').update(texto).digest('hex').slice(0, 16);
    };
    let lastmodPrevio = {};
    try { lastmodPrevio = JSON.parse(readFileSync(LASTMOD_FILE, 'utf8')); } catch { /* primera vez */ }
    const lastmodNuevo = {};
    const sinFecha = [];
    const fechaDe = (loc) => {
        const clave = loc.slice(SALUD.length) || '/';
        if (lastmodNuevo[clave]) return lastmodNuevo[clave].d;
        const html = htmlPublicado(loc);
        if (!html) return null;
        const h = huellaDe(html);
        const previo = lastmodPrevio[clave];
        if (previo && previo.h === h) {
            lastmodNuevo[clave] = { h, d: previo.d };
        } else if (process.env.VERCEL) {
            sinFecha.push(clave);
            return null;
        } else {
            lastmodNuevo[clave] = { h, d: HOY };
        }
        return lastmodNuevo[clave].d;
    };
    const buildSitemap = () => {
        // Cada <url> declara ademas SUS imagenes con la extension de Google.
        // Sin esto Google Images no puede asociar las fotos de producto con la
        // pagina donde estan, y las busquedas por imagen de equipos no nos
        // encuentran. Solo se declaran fotos que la pagina REALMENTE muestra
        // (las mismas que emite imgTag): una imagen de sitemap que no esta en
        // la pagina, Google la ignora.
        // El home va sin imagenes a proposito: su HTML estatico no tiene <img>.
        const escXml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
            .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
        // Sin repetidas: la portada suele ser tambien una foto de producto de la misma pagina.
        const imgs = (lista) => lista.filter((it, i) => lista.findIndex((o) => o.img === it.img) === i).slice(0, 20).map((it) =>
            `    <image:image>\n      <image:loc>${escXml(SALUD + it.img)}</image:loc>\n      <image:title>${escXml(it.name)}</image:title>\n    </image:image>`
        ).join('\n');
        const u = (loc, priority, lista) => {
            const bloque = (lista && lista.length) ? '\n' + imgs(lista) : '';
            const fecha = fechaDe(loc);
            return `  <url>\n    <loc>${loc}</loc>\n${fecha ? `    <lastmod>${fecha}</lastmod>\n` : ''}    <priority>${priority}</priority>${bloque}\n  </url>`;
        };
        const items = [
            u(`${SALUD}/`, '1.0'),
            ...localPages.map((p) => u(`${SALUD}/${p.slug}`, '0.9', [
                // Foto de portada (heroImg): tambien va en el HTML estatico, despues del <h1>.
                ...(p.heroImg ? [{ img: p.heroImg, name: p.h1 }] : []),
                ...(p.sections || []).filter((s) => s.img).map((s) => ({ img: s.img.src, name: s.img.alt })),
                ...productosLanding(p),
            ])),
            ...pathologies.map((p) => u(`${SALUD}/patologia/${p.slug}`, '0.8', productosPatologia(p))),
            // Fichas de producto: cada una declara sus propias fotos.
            ...fichas.map((f) => u(`${SALUD}${f.ruta}`, '0.6', f.imagenes.map((img) => ({ img, name: f.nombre })))),
            u(`${SALUD}/tarjeta`, '0.3'),
            u(`${SALUD}/politica-de-privacidad`, '0.2'),
            u(`${SALUD}/politica-de-devoluciones`, '0.3'),
            // Paginas de confianza (quienes somos y contacto): HTML estatico en public/, fuera de la SPA
            u(`${SALUD}/sobre-nosotros`, '0.5'),
            u(`${SALUD}/contacto`, '0.5'),
            // Academia: paginas estaticas en public/academia (fuera de la SPA, como /tarjeta)
            u(`${SALUD}/academia`, '0.6'),
            u(`${SALUD}/academia/ebook`, '0.6'),
            u(`${SALUD}/academia/ebook/ventilacion-mecanica`, '0.7', [
                { img: '/academia/ebook/ventilacion-mecanica/images/hero-evaluacion.webp', name: 'Ebook interactivo de ventilación mecánica - Academia INSER SALUD' },
            ]),
            // Capitulo avanzado del ebook de VM (HTML estatico; rewrite sin .html en vercel.json)
            u(`${SALUD}/academia/ebook/ventilacion-mecanica/driving-pressure`, '0.6', [
                { img: '/academia/ebook/ventilacion-mecanica/images/modo-volumen.webp', name: 'Driving pressure, 4ΔP + FR y monitoreo en presión de soporte - Academia INSER SALUD' },
            ]),
            u(`${SALUD}/academia/ebook/ventilacion-no-invasiva`, '0.7', [
                { img: '/academia/ebook/ventilacion-no-invasiva/images/vni-hfnc.webp', name: 'Ebook interactivo de ventilación no invasiva (CPAP y BiPAP) - Academia INSER SALUD' },
            ]),
            u(`${SALUD}/academia/ebook/alto-flujo`, '0.7', [
                { img: '/academia/ebook/alto-flujo/images/01-portada-alto-flujo.webp', name: 'Ebook interactivo de oxigenoterapia nasal de alto flujo (CNAF) - Academia INSER SALUD' },
            ]),
            u(`${SALUD}/academia/ebook/extubacion-decanulacion-deglucion`, '0.7', [
                { img: '/academia/ebook/extubacion-decanulacion-deglucion/images/soporte-destete.webp', name: 'Guía interactiva de extubación, decanulación y deglución en adultos - Academia INSER SALUD' },
            ]),
            u(`${SALUD}/academia/ebook/rehabilitacion-pulmonar`, '0.7', [
                { img: '/academia/ebook/rehabilitacion-pulmonar/images/portada.webp', name: 'Ebook interactivo de rehabilitación pulmonar para adultos - Academia INSER SALUD' },
            ]),
            u(`${SALUD}/academia/ebook/oxigenoterapia`, '0.7', [
                { img: '/academia/ebook/oxigenoterapia/images/portada.webp', name: 'Ebook ilustrado de oxigenoterapia en adultos y niños, de la guardia a casa - Academia INSER SALUD' },
            ]),
            u(`${SALUD}/academia/ebook/ventilacion-neuromuscular`, '0.7', [
                { img: '/academia/ebook/ventilacion-neuromuscular/assets/evaluacion-respiratoria-neuromuscular.webp', name: 'Ebook interactivo de ventilación en enfermedades neuromusculares - Academia INSER SALUD' },
            ]),
            u(`${SALUD}/academia/ebook/apnea-del-sueno`, '0.7', [
                { img: '/academia/ebook/apnea-del-sueno/images/01-portada.webp', name: 'Ebook interactivo de apnea del sueño en adultos: STOP-Bang, Epworth, CPAP/APAP y máscaras - Academia INSER SALUD' },
            ]),
            u(`${SALUD}/academia/ebook/imagenes-respiratorias`, '0.7', [
                { img: '/academia/ebook/imagenes-respiratorias/images/rx-normal.jpg', name: 'Ebook interactivo de diagnóstico por imágenes respiratorias: RX, TC y ecografía - Academia INSER SALUD' },
            ]),
        ];
        return `<?xml version="1.0" encoding="UTF-8"?>\n`
            + `<!-- Generado por scripts/prerender-meta.mjs. NO editar a mano: se reescribe en cada build. -->\n`
            + `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${items.join('\n')}\n</urlset>\n`;
    };
    const sitemapXml = buildSitemap();
    const nUrls = (sitemapXml.match(/<loc>/g) || []).length;
    if (sinFecha.length) console.warn(`[prerender] lastmod: ${sinFecha.length} URLs sin fecha porque su contenido no coincide con src/data/lastmod.json (falta correr el build local y commitearlo): ${sinFecha.slice(0, 8).join(', ')}${sinFecha.length > 8 ? '…' : ''}`);
    // El archivo de huellas solo se reescribe en un build local (ver el comentario de arriba).
    if (!process.env.VERCEL) {
        const ordenado = Object.fromEntries(Object.keys(lastmodNuevo).sort().map((k) => [k, lastmodNuevo[k]]));
        const txt = JSON.stringify(ordenado, null, 1) + '\n';
        try { if (!existsSync(LASTMOD_FILE) || readFileSync(LASTMOD_FILE, 'utf8') !== txt) writeFileSync(LASTMOD_FILE, txt, 'utf8'); } catch { /* no romper el build */ }
    }
    // Los dos nombres llevan el MISMO contenido: ambos estan enviados a Search
    // Console y borrar uno romperia esa propiedad. Ahora no pueden divergir.
    // Se escriben en dist/ (lo que se sirve) y en public/ (la copia del repo),
    // para que el archivo commiteado sea siempre igual al publicado.
    for (const dir of [DIST, resolve(__dirname, '..', 'public')]) {
        for (const name of ['sitemap.xml', 'sitemap-insersalud.xml']) {
            try { writeFileSync(resolve(dir, name), sitemapXml, 'utf8'); } catch { /* no romper el build */ }
        }
    }

    // FEED DE GOOGLE MERCHANT CENTER (/merchant-center-feed.tsv, Merchant lo lee solo cada dia).
    // Los datos para Google viven en scripts/merchant-feed.mjs; el PRECIO sale del catalogo de
    // LandingPage.jsx y se verifica contra el texto de la pagina del link generada aca mismo.
    // Import dinamico y try propio: si algo falla, queda el feed del build anterior (Vite ya
    // copio public/merchant-center-feed.tsv a dist/) y el resto del prerender sigue.
    try {
        const { leerCatalogo, generarFeed } = await import('./merchant-feed.mjs');
        const catalogo = leerCatalogo(readFileSync(resolve(__dirname, '..', 'src', 'features', 'landing', 'LandingPage.jsx'), 'utf8'));
        const cuerpoDe = (ruta) => {
            if (ruta === '/') return buildHomeBody('salud');
            const ficha = fichas.find((x) => x.ruta === ruta);
            if (ficha) return ficha.cuerpo;
            const pat = pathologies.find((x) => `/patologia/${x.slug}` === ruta);
            if (pat) return buildPathologyBody(pat, true);
            const loc = localPages.find((x) => `/${x.slug}` === ruta);
            return loc ? buildLocalBody(loc) : '';
        };
        const existeArchivo = (ruta) => [DIST, resolve(__dirname, '..', 'public')]
            .some((dir) => existsSync(resolve(dir, decodeURIComponent(ruta).replace(/^\//, ''))));
        const feed = generarFeed({ catalogo, localPages, cuerpoDe, existeArchivo, conFicha: new Set(fichas.map((x) => x.id)) });
        for (const o of feed.omitidos) console.warn(`[prerender] merchant feed: queda afuera ${o.id}: ${o.motivo}`);
        for (const a of feed.avisos) console.warn(`[prerender] merchant feed: ${a}`);
        if (feed.incluidos < feed.total * 0.8) {
            console.warn(`[prerender] merchant feed NO reescrito: solo ${feed.incluidos} de ${feed.total} productos pasaron los controles`);
        } else {
            for (const dir of [DIST, resolve(__dirname, '..', 'public')]) {
                try { writeFileSync(resolve(dir, 'merchant-center-feed.tsv'), feed.tsv, 'utf8'); } catch { /* no romper el build */ }
            }
            console.log(`[prerender] merchant feed: ${feed.incluidos} de ${feed.total} productos -> merchant-center-feed.tsv`);
        }
    } catch (e) {
        console.warn('[prerender] merchant feed no generado (queda el del build anterior):', e?.message);
    }

    // Precios de venta de la web para la app de gestion (aplicacion-beta.vercel.app): la app los
    // copia en Equipos nuevos y Mascarillas (precio en pesos; los de dolares, al dolar BNA del dia).
    // Pedido del dueño 27-nov-2026: la web manda, la app copia. Sale de las mismas fichas que el home.
    try {
        const dolar = JSON.parse(readFileSync(new URL('../src/data/dolar.json', import.meta.url), 'utf8'));
        const { leerCatalogo } = await import('./merchant-feed.mjs');
        const fichasCat = leerCatalogo(readFileSync(resolve(__dirname, '..', 'src', 'features', 'landing', 'LandingPage.jsx'), 'utf8'));
        const productos = {};
        for (const f of fichasCat) {
            if (!f.slug || productos[f.slug]) continue;
            const txt = String(f.price || '').trim();
            const usd = txt.match(/^U\$S\s*([\d.]+(?:,\d{1,2})?)$/i), ars = txt.match(/^\$\s*([\d.]+)$/);
            if (!usd && !ars) { console.warn(`[prerender] precios-web.json: ${f.slug} sin precio legible ("${txt}"), la app no lo copia`); continue; }
            const monto = Number((usd || ars)[1].replace(/\./g, '').replace(',', '.'));
            if (!(monto > 0)) continue;
            productos[f.slug] = { nombre: f.name, texto: txt, moneda: usd ? 'USD' : 'ARS', monto, pesos: Math.round(usd ? monto * dolar.bnaVenta : monto) };
        }
        const cuerpo = { dolar: dolar.bnaVenta, fechaDolar: dolar.fecha, productos };
        const version = Object.keys(productos).sort().map((k) => k + ':' + productos[k].pesos).join('|');
        let h = 0; for (let i = 0; i < version.length; i++) h = (h * 31 + version.charCodeAt(i)) >>> 0;
        writeFileSync(resolve(DIST, 'precios-web.json'), JSON.stringify({ version: h.toString(36), generado: new Date().toISOString(), ...cuerpo }), 'utf8');
        console.log(`[prerender] precios-web.json: ${Object.keys(productos).length} productos para la app de gestion`);
    } catch (e) {
        console.warn('[prerender] precios-web.json no generado:', e?.message);
    }

    // Markdown de las fichas de producto: version limpia (sin botones ni iconos).
    for (const f of fichas) {
        addMd(`producto/${f.id}.md`, { title: f.titulo, description: f.descripcion, url: SALUD + f.ruta }, f.cuerpoMd);
    }

    // Markdown de las paginas ESTATICAS del sitemap (Academia y sus cursos, politicas, tarjeta).
    // Se recorre el sitemap recien generado: toda URL publicada que todavia no tiene .md lo recibe,
    // asi ninguna URL del sitemap da 404 al pedir su .md. Solo entran los cursos PUBLICADOS (los del
    // sitemap): un borrador que este en public/academia/ebook/ sin estar en el sitemap no se publica.
    const estaticas = [];
    for (const [, loc] of sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
        if (mdUrls.has(loc) || !loc.startsWith(SALUD + '/')) continue;
        const path = loc.slice(SALUD.length);
        let html = '';
        for (const dir of [DIST, resolve(__dirname, '..', 'public')]) {
            try { html = readFileSync(resolve(dir, path.slice(1), 'index.html'), 'utf8'); break; } catch { /* probar el siguiente */ }
        }
        if (!html) { console.warn(`[prerender] sin HTML para generar ${path}.md`); continue; }
        estaticas.push({ path, html });
    }
    // La Academia primero (es lo que un agente viene a buscar); despues politicas y tarjeta.
    estaticas.sort((a, b) => Number(!a.path.startsWith('/academia')) - Number(!b.path.startsWith('/academia')));
    const mdEstaticas = [];
    for (const { path, html } of estaticas) {
        try {
            const meta = staticPageMeta(html, path);
            addMd(`${path.slice(1)}.md`, meta, '', limpiarRelleno(htmlToMarkdown(staticBodyToHtml(html, meta.url))));
            mdEstaticas.push(path);
        } catch (e) {
            console.warn(`[prerender] no pude generar ${path}.md:`, e?.message);
        }
    }
    // Guardia: el pie del home enlaza los cursos de ACADEMIA_CURSOS; tienen que ser los mismos del sitemap.
    const cursosSitemap = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
        .filter((loc) => loc.startsWith(`${SALUD}/academia/ebook/`)).map((loc) => loc.slice(`${SALUD}/academia/ebook/`.length));
    const cursosPie = ACADEMIA_CURSOS.map(([slug]) => slug);
    const faltanEnPie = cursosSitemap.filter((s) => !cursosPie.includes(s));
    const sobranEnPie = cursosPie.filter((s) => !cursosSitemap.includes(s));
    if (faltanEnPie.length || sobranEnPie.length) {
        console.warn(`[prerender] ACADEMIA_CURSOS (pie del home) no coincide con el sitemap: faltan [${faltanEnPie.join(', ')}], sobran [${sobranEnPie.join(', ')}]`);
    }

    const nCursos = mdEstaticas.filter((p) => p.startsWith('/academia/ebook/')).length;
    const nAcademia = mdEstaticas.filter((p) => p.startsWith('/academia')).length - nCursos;
    const nInstitucionales = mdEstaticas.length - nAcademia - nCursos;

    // llms-full.txt: TODO el contenido publico en un archivo de texto plano, para que un
    // agente lo lea de una vez sin rastrear. Misma fuente que las paginas: no puede desfasarse.
    const llmsFullHeader = `# INSER SALUD — contenido completo del sitio en texto plano

> Generado en cada build por scripts/prerender-meta.mjs desde la misma fuente que las páginas HTML, así que nunca queda desfasado del sitio. El índice corto y la guía de cuándo recomendar INSER están en https://insersalud.com/llms.txt. Cada página del sitio existe también en markdown en su misma URL más \`.md\` (el home, en /index.md). El home, las páginas de compra y alquiler y las patologías responden además markdown en su URL normal si se pide con \`Accept: text/markdown\`.
>
> Venta de equipos de terapia respiratoria con envío a todo el país y precio publicado. Alquiler con entrega e instalación a domicilio en Córdoba Capital. Contacto: WhatsApp ${WA}.

Páginas incluidas: ${mdPages.length} (home, ${localPages.filter((p) => !p.guia).length} páginas de compra y alquiler, ${localPages.filter((p) => p.guia).length} guías para pacientes, ${pathologies.length} patologías, ${nAcademia} páginas de la Academia con sus ${nCursos} cursos gratuitos, ${fichas.length} fichas de producto y ${nInstitucionales} páginas institucionales: quiénes somos, contacto, políticas y tarjeta digital).`;
    const llmsFull = [llmsFullHeader, ...mdPages].join('\n\n---\n\n') + '\n';
    for (const dir of [DIST, resolve(__dirname, '..', 'public')]) {
        try { writeFileSync(resolve(dir, 'llms-full.txt'), llmsFull, 'utf8'); } catch { /* no romper el build */ }
    }

    console.log(`[prerender] ${count} páginas con CONTENIDO en el body (inser.ar + insersalud.com)`);
    console.log(`[prerender] markdown: ${mdPages.length} paginas .md (${mdEstaticas.length} estaticas: Academia, politicas, tarjeta) + llms-full.txt (${llmsFull.length} bytes)`);
    console.log(`[prerender] sitemaps regenerados: ${nUrls} URLs`);

} catch (err) {
    console.warn('[prerender] error no fatal, se omite:', err?.message);
}
process.exit(0);
