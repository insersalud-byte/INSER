# Foros de la Academia

Foro propio en insersalud.com: uno por ebook, uno general y foros propuestos por participantes (se abren con aprobación del admin).

## Piezas

- `supabase/foro/001_foro.sql`: tablas `foro_*`, permisos, RLS y todas las reglas (moderación previa, filtro de datos de pacientes, límites, sanciones, reportes, mails). Todas las funciones son `SECURITY DEFINER` y solo las ejecuta `service_role`.
- `supabase/foro/002_foros_iniciales.sql`: foro general y Ventilación mecánica abiertos; los otros 8 ebooks en estado `proximo` (se abren desde la bandeja de moderación, solo admin).
- `api/foro.js`: escrituras y moderación. Verifica origen, sesión (mail confirmado) y Cloudflare Turnstile.
- `api/foro-pagina.js`: página de cada tema armada en el servidor (`/academia/foro/tema/<id>`), con datos estructurados para Google. Sin caché en la red.
- `public/academia/foro/`: script y estilos del foro, portada (`/academia/foro`), bandeja de moderación (`/academia/foro/moderar`), reglas y privacidad (`/academia/foro/reglas`, borrador para el abogado), copia local de supabase-js.
- En cada ebook se agrega una línea: `<script src="/academia/foro/inser-foro.js?v=20261213" defer data-foro="<slug>" data-antes="#inser"></script>`. Si el foro de ese ebook no está abierto, no se muestra nada. Por ahora solo está en Ventilación mecánica.
- `tests/foro/`: pruebas de seguridad de la base, de la API, del filtro y de la interfaz.

## Variables de entorno en Vercel (proyecto inser)

FORO_SUPABASE_URL, FORO_SUPABASE_ANON_KEY, FORO_SUPABASE_SERVICE_ROLE_KEY,
FORO_TURNSTILE_SITE_KEY, FORO_TURNSTILE_SECRET_KEY,
FORO_RESEND_API_KEY, FORO_MAIL_DESDE (por ejemplo `Academia Inser <foro@insersalud.com>`),
FORO_MODERADOR_EMAIL, FORO_SITIO (`https://insersalud.com`),
FORO_ORIGENES (la dirección de la vista previa, separadas por coma),
CRON_SECRET (para la consulta diaria que evita que Supabase gratis pause el proyecto),
FORO_BORRAR_USUARIO_AUTH=si solo si el proyecto de Supabase queda dedicado al foro.

## Supabase Auth (panel de Supabase)

- Site URL y Redirect URLs: solo las direcciones exactas del sitio y de la vista previa (`https://insersalud.com/academia/**` y la de la vista previa).
- Proveedor Google activado (cliente OAuth gratis de Google Cloud).
- SMTP propio con Resend (dominio insersalud.com verificado en Resend).
- Captcha: Cloudflare Turnstile con la clave secreta.
- Registro con contraseña y entrada anónima: apagados.

## Primer admin

Después de que Sergio entre una vez y complete su perfil, en el editor SQL de Supabase:
`update public.foro_perfiles set rol = 'admin' where id = (select id from auth.users where email = '<su mail>');`

## Pruebas locales

Con un Postgres de prueba: aplicar `tests/foro/supabase-stub.sql`, `001` y `002`, y correr
`node --test tests/foro/db.test.cjs tests/foro/api.test.cjs tests/foro/filtro.test.cjs tests/foro/ui.test.cjs`
(necesitan los paquetes `pg` y `jsdom`, que no son dependencias del sitio).
