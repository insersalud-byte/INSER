-- =====================================================================
-- FOROS DE LA ACADEMIA INSER SALUD  (migración 001)
-- =====================================================================
-- Plan aprobado por Sergio (dic 2026): foro propio en cada ebook + foro general
-- + foros propuestos por participantes. Leer sin cuenta; escribir con cuenta.
--
-- Modelo de seguridad:
--  * LECTURA: anon y authenticated solo pueden SELECT y la RLS decide qué filas.
--    Lo que está en revisión, oculto, rechazado o borrado lo ve solo su autor.
--  * ESCRITURA: anon y authenticated NO tienen INSERT/UPDATE/DELETE en ninguna tabla.
--    Toda escritura pasa por /api/foro (Vercel), que verifica Turnstile y la sesión, y
--    llama a funciones SECURITY DEFINER ejecutables SOLO por service_role.
--    Las reglas (moderación previa, filtro de datos de pacientes, límites, sanciones)
--    viven acá, en la base, para que nadie las saltee aunque llame directo a la API REST.
--  * Los perfiles NO son públicos: nombre y profesión se copian en cada publicación.
--  * Ningún mail se guarda en estas tablas (los maneja Supabase Auth).
--
-- Todas las tablas llevan prefijo foro_ para no chocar con tablas viejas del proyecto
-- (profiles, user_roles, etc. de la app de pacientes). No se toca nada existente.
-- =====================================================================

begin;

-- ---------------------------------------------------------------------
-- 1. TABLAS
-- ---------------------------------------------------------------------

create table public.foro_perfiles (
    id                  uuid primary key references auth.users(id) on delete cascade,
    nombre_publico      text not null check (char_length(nombre_publico) between 3 and 60),
    profesion           text not null check (profesion in ('medico','kinesiologo','enfermero','estudiante')),
    rol                 text not null default 'participante' check (rol in ('participante','moderador','admin')),
    avisos_mail         boolean not null default true,
    reglas_version      text not null check (char_length(reglas_version) between 1 and 20),
    reglas_aceptadas_at timestamptz not null,
    aprobadas           integer not null default 0 check (aprobadas >= 0),
    sancion             text not null default 'ninguna' check (sancion in ('ninguna','revision_previa','suspendido')),
    sancion_hasta       timestamptz,
    sancion_motivo      text check (char_length(sancion_motivo) <= 500),
    created_at          timestamptz not null default now(),
    updated_at          timestamptz not null default now()
);

create table public.foro_foros (
    id                    uuid primary key default gen_random_uuid(),
    slug                  text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 70),
    tipo                  text not null check (tipo in ('ebook','general','comunidad')),
    ebook_slug            text check (ebook_slug is null or ebook_slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
    titulo                text not null check (char_length(titulo) between 3 and 80),
    descripcion           text check (char_length(descripcion) <= 400),
    pregunta_disparadora  text check (char_length(pregunta_disparadora) <= 400),
    -- propuesto: espera aprobación | proximo: preparado, todavía no abierto
    -- activo: se lee y se escribe   | cerrado: solo lectura | rechazado: propuesta rechazada
    estado                text not null check (estado in ('propuesto','proximo','activo','cerrado','rechazado')),
    propuesto_por         uuid references public.foro_perfiles(id) on delete set null,
    revisado_por          uuid references public.foro_perfiles(id) on delete set null,
    revisado_at           timestamptz,
    orden                 integer not null default 100,
    created_at            timestamptz not null default now()
);

create table public.foro_temas (
    id                    uuid primary key default gen_random_uuid(),
    foro_id               uuid not null references public.foro_foros(id) on delete cascade,
    capitulo              text check (char_length(capitulo) <= 80),
    autor_id              uuid references public.foro_perfiles(id) on delete set null,
    autor_nombre          text not null check (char_length(autor_nombre) <= 60),
    autor_profesion       text not null,
    autor_rol             text not null,
    tipo                  text not null check (tipo in ('pregunta','charla')),
    titulo                text not null,
    cuerpo                text not null,
    retirado              boolean not null default false,  -- el autor lo borró pero tiene respuestas de otros
    estado                text not null check (estado in ('revision','publicado','oculto','rechazado','borrado')),
    motivo_revision       text[],          -- por qué quedó en revisión (lo ve solo el autor)
    nota_moderador        text check (char_length(nota_moderador) <= 500),
    respuesta_marcada_id  uuid,
    marcada_por           text check (marcada_por in ('autor','moderador')),
    fijado                boolean not null default false,
    cerrado               boolean not null default false,
    respuestas_count      integer not null default 0 check (respuestas_count >= 0),
    created_at            timestamptz not null default now(),
    publicado_at          timestamptz,
    editado_at            timestamptz,
    actividad_at          timestamptz not null default now(),
    constraint foro_temas_textos check (
        retirado or (char_length(titulo) between 8 and 140 and char_length(cuerpo) between 20 and 8000)
    )
);

create table public.foro_respuestas (
    id                uuid primary key default gen_random_uuid(),
    tema_id           uuid not null references public.foro_temas(id) on delete cascade,
    autor_id          uuid references public.foro_perfiles(id) on delete set null,
    autor_nombre      text not null check (char_length(autor_nombre) <= 60),
    autor_profesion   text not null,
    autor_rol         text not null,
    cuerpo            text not null check (char_length(cuerpo) between 5 and 8000),
    estado            text not null check (estado in ('revision','publicado','oculto','rechazado','borrado')),
    motivo_revision   text[],
    nota_moderador    text check (char_length(nota_moderador) <= 500),
    votos             integer not null default 0 check (votos >= 0),
    created_at        timestamptz not null default now(),
    publicado_at      timestamptz,
    editado_at        timestamptz
);

alter table public.foro_temas
    add constraint foro_temas_respuesta_marcada_fk
    foreign key (respuesta_marcada_id) references public.foro_respuestas(id) on delete set null;

create table public.foro_votos (
    respuesta_id  uuid not null references public.foro_respuestas(id) on delete cascade,
    usuario_id    uuid not null references public.foro_perfiles(id) on delete cascade,
    created_at    timestamptz not null default now(),
    primary key (respuesta_id, usuario_id)
);

create table public.foro_reportes (
    id             uuid primary key default gen_random_uuid(),
    tema_id        uuid references public.foro_temas(id) on delete cascade,
    respuesta_id   uuid references public.foro_respuestas(id) on delete cascade,
    reportado_por  uuid references public.foro_perfiles(id) on delete set null,
    motivo         text not null check (motivo in ('datos_paciente','agresion','publicidad','spam','informacion_peligrosa','otro')),
    detalle        text check (char_length(detalle) <= 500),
    estado         text not null default 'abierto' check (estado in ('abierto','resuelto','descartado')),
    resuelto_por   uuid references public.foro_perfiles(id) on delete set null,
    resuelto_at    timestamptz,
    created_at     timestamptz not null default now(),
    constraint foro_reportes_un_objetivo check ((tema_id is null) <> (respuesta_id is null))
);
create unique index foro_reportes_uno_por_tema on public.foro_reportes (reportado_por, tema_id) where tema_id is not null;
create unique index foro_reportes_uno_por_resp on public.foro_reportes (reportado_por, respuesta_id) where respuesta_id is not null;

create table public.foro_moderacion (
    id             bigint generated always as identity primary key,
    moderador_id   uuid references public.foro_perfiles(id) on delete set null,
    accion         text not null,
    objetivo_tipo  text not null,
    objetivo_id    uuid,
    detalle        text,
    created_at     timestamptz not null default now()
);

-- Conteo de mails enviados (sin direcciones): tope diario y anti-repetición.
create table public.foro_mails (
    id               bigint generated always as identity primary key,
    tipo             text not null,
    destinatario_id  uuid,
    objetivo_id      uuid,
    created_at       timestamptz not null default now()
);

-- Registro de ediciones (solo para el límite por hora).
create table public.foro_ediciones (
    id          bigint generated always as identity primary key,
    usuario_id  uuid not null references public.foro_perfiles(id) on delete cascade,
    created_at  timestamptz not null default now()
);
create index foro_ediciones_usuario_idx on public.foro_ediciones (usuario_id, created_at desc);

-- Índices de lectura y de límites
create index foro_temas_foro_idx       on public.foro_temas (foro_id, estado, fijado desc, actividad_at desc);
create index foro_temas_autor_idx      on public.foro_temas (autor_id, created_at desc);
create index foro_temas_revision_idx   on public.foro_temas (estado) where estado in ('revision','oculto');
create index foro_resp_tema_idx        on public.foro_respuestas (tema_id, estado, created_at);
create index foro_resp_autor_idx       on public.foro_respuestas (autor_id, created_at desc);
create index foro_resp_revision_idx    on public.foro_respuestas (estado) where estado in ('revision','oculto');
create index foro_votos_usuario_idx    on public.foro_votos (usuario_id, created_at desc);
create index foro_reportes_abiertos    on public.foro_reportes (estado) where estado = 'abierto';
create index foro_reportes_autor_idx   on public.foro_reportes (reportado_por, created_at desc);
create index foro_foros_estado_idx     on public.foro_foros (estado, orden);
create index foro_mails_fecha_idx      on public.foro_mails (created_at desc);

-- ---------------------------------------------------------------------
-- 2. PERMISOS DE TABLAS (Supabase da ALL a anon/authenticated por defecto: se saca)
-- ---------------------------------------------------------------------

revoke all on public.foro_perfiles, public.foro_foros, public.foro_temas, public.foro_respuestas,
              public.foro_votos, public.foro_reportes, public.foro_moderacion, public.foro_mails, public.foro_ediciones
       from public, anon, authenticated;
revoke all on sequence public.foro_moderacion_id_seq, public.foro_mails_id_seq, public.foro_ediciones_id_seq
       from public, anon, authenticated;

grant select on public.foro_foros, public.foro_temas, public.foro_respuestas to anon, authenticated;
grant select on public.foro_perfiles, public.foro_votos to authenticated;
grant all on public.foro_perfiles, public.foro_foros, public.foro_temas, public.foro_respuestas,
             public.foro_votos, public.foro_reportes, public.foro_moderacion, public.foro_mails, public.foro_ediciones
      to service_role;

-- ---------------------------------------------------------------------
-- 3. RLS
-- ---------------------------------------------------------------------

alter table public.foro_perfiles   enable row level security;
alter table public.foro_foros      enable row level security;
alter table public.foro_temas      enable row level security;
alter table public.foro_respuestas enable row level security;
alter table public.foro_votos      enable row level security;
alter table public.foro_reportes   enable row level security;  -- sin políticas: nadie salvo service_role
alter table public.foro_moderacion enable row level security;  -- sin políticas
alter table public.foro_mails      enable row level security;  -- sin políticas
alter table public.foro_ediciones  enable row level security;  -- sin políticas

create policy foro_perfiles_propio on public.foro_perfiles
    for select to authenticated
    using (id = (select auth.uid()));

create policy foro_foros_visibles on public.foro_foros
    for select to anon, authenticated
    using (estado in ('activo','cerrado') or propuesto_por = (select auth.uid()));

create policy foro_temas_visibles on public.foro_temas
    for select to anon, authenticated
    using (
        (estado = 'publicado' and exists (
            select 1 from public.foro_foros f
            where f.id = foro_temas.foro_id and f.estado in ('activo','cerrado')))
        or (autor_id = (select auth.uid()) and estado <> 'borrado')
    );

create policy foro_respuestas_visibles on public.foro_respuestas
    for select to anon, authenticated
    using (
        (estado = 'publicado' and exists (
            select 1 from public.foro_temas t
            join public.foro_foros f on f.id = t.foro_id
            where t.id = foro_respuestas.tema_id and t.estado = 'publicado' and f.estado in ('activo','cerrado')))
        or (autor_id = (select auth.uid()) and estado <> 'borrado')
    );

create policy foro_votos_propios on public.foro_votos
    for select to authenticated
    using (usuario_id = (select auth.uid()));

-- ---------------------------------------------------------------------
-- 4. FILTRO DE DATOS DE PACIENTES
-- ---------------------------------------------------------------------
-- Devuelve los motivos encontrados. Si hay alguno, la publicación va a revisión.
-- Prefiere frenar de más (revisión) que dejar pasar un dato identificatorio.

create or replace function public.foro_detectar_datos(p_texto text)
returns text[]
language plpgsql
immutable
set search_path = ''
as $$
declare
    t text := coalesce(p_texto, '');
    m text[] := '{}';
    v_juntos text;
    meses text := '(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)';
begin
    -- normaliza: dígitos de ancho completo y otras formas (NFKC), dígitos arábigos, espacios raros
    t := normalize(t, NFKC);
    t := translate(t, '٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९০১২৩৪৫৬৭৮৯',
                      '0123456789012345678901234567890123456789');
    t := regexp_replace(t, '[\u00ad\u034f\u115f\u1160\u180e\u200b-\u200f\u2060-\u2064\u3164\uffa0\ufeff]', '', 'g');
    t := regexp_replace(t, '[\u00a0\u2007\u202f]', ' ', 'g');
    -- copia con los dígitos pegados (30-123-456, 30 123 456, 30,123,456 -> 30123456) para buscar números largos
    v_juntos := regexp_replace(t, '(\d)[\s.,_/-](?=\d)', '\1', 'g');

    if t ~* '(\mdni\M|d\.n\.i\.?|\mdocumento\M)\s*(n[°ºo.]*\s*|nro\.?\s*|numero\s*|número\s*)?:?\s*\d'
       or t ~ '\m\d{1,2}[\s.,_/-]\d{3}[\s.,_/-]\d{3}\M'
       or t ~ '(^|[^\d.,])\d{7,8}(?!\d|[.,]\d)'
       or v_juntos ~ '(^|[^\d])\d{7,8}(?!\d)' then
        m := array_append(m, 'dni');
    end if;

    if t ~* '\m(cuil|cuit)\M' or t ~ '\m\d{2}-\d{8}-\d\M' then
        m := array_append(m, 'cuil');
    end if;

    if t ~* '\m(tel|tel[eé]fono|cel|celular|whatsapp|wsp|wpp)\M\.?\s*:?\s*\+?\(?\d'
       or t ~ '(\+?54[\s-]*)?(9[\s-]*)?\(?0?\d{2,4}\)?[\s-]*(15[\s-]*)?\d{3,4}[\s-]\d{4}([^\d]|$)'
       or t ~ '(^|[^\d.,])\+?\d{10,13}(?!\d|[.,]\d)'
       or v_juntos ~ '(^|[^\d])\+?\d{10,13}(?!\d)' then
        m := array_append(m, 'telefono');
    end if;

    if t ~* '[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}' then
        m := array_append(m, 'mail');
    end if;

    if t ~* 'historia\s+cl[ií]nica\s*(n[°ºo.]*|numero|número|nro\.?)?\s*:?\s*\d'
       or t ~* '\m(hc|h\.c\.)\s*(n[°ºo.]*|nro\.?)?\s*:?\s*\d'
       or t ~* '(n[°º]|nro\.?|numero|número)\s*de\s*historia' then
        m := array_append(m, 'historia_clinica');
    end if;

    if t ~* '\m(cama|habitaci[oó]n|hab\.)\s*(n[°ºo.]*|nro\.?)?\s*:?\s*\d' then
        m := array_append(m, 'cama');
    end if;

    if t ~* '\m(afiliad[oa]|credencial)\M\s*(n[°ºo.]*|nro\.?|numero|número)?\s*:?\s*\d' then
        m := array_append(m, 'afiliado');
    end if;

    if t ~* 'paciente\s+(de\s+nombre|llamad[oa])'
       or t ~* '\m(nombre|apellido)\s*(y\s+apellido\s*)?(del\s+paciente|de\s+la\s+paciente)?\s*:\s*\S'
       or t ~ '\m([Ss]e llama|[Ss]r\.|[Ss]ra\.|[Ss]rta\.|[Dd]on|[Dd]oña)\s+[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+'
       or t ~* '\miniciales\M'
       or t ~ '(^|[\s(])[A-ZÁÉÍÓÚÑ]\.\s?[A-ZÁÉÍÓÚÑ]\.' then
        m := array_append(m, 'nombre');
    end if;

    if t ~ '\m\d{1,2}[/.-]\d{1,2}[/.-](\d{4}|\d{2})\M'
       or t ~* ('\m\d{1,2}\s+de\s+' || meses || '\s+(de|del)\s+\d{4}\M')
       or t ~* '(fecha\s+de\s+nacimiento|\mnaci[oó]\s+el\M|\mnacid[oa]\s+el\M|\mf\.\s?nac)' then
        m := array_append(m, 'fecha');
    end if;

    return m;
end;
$$;

create or replace function public.foro_tiene_enlace(p_texto text)
returns boolean
language sql
immutable
set search_path = ''
as $$
    select coalesce(p_texto, '') ~* '(https?://|www\.|\m[a-z0-9-]+\.(com|net|org|ar|io|info|xyz|ly|me|co|app|site|online|link|shop|ru|biz|click|top|store|club|live|pro|tv|cc|es|br|uk|us|cl|uy|mx|pe|ai|gg|website|space|fun|icu|buzz)(\.[a-z]{2})?(/|\M))';
$$;

-- ---------------------------------------------------------------------
-- 5. FUNCIONES INTERNAS
-- ---------------------------------------------------------------------

-- Perfil listo para publicar (o error). Levanta sanciones vencidas.
create or replace function public._foro_perfil_activo(p_usuario uuid)
returns public.foro_perfiles
language plpgsql
security definer
set search_path = ''
as $$
declare
    p public.foro_perfiles;
begin
    if p_usuario is null then
        raise exception 'FORO:SIN_SESION';
    end if;
    select * into p from public.foro_perfiles where id = p_usuario for update;
    if not found then
        raise exception 'FORO:SIN_PERFIL';
    end if;
    if p.sancion <> 'ninguna' and p.sancion_hasta is not null and p.sancion_hasta <= now() then
        update public.foro_perfiles
           set sancion = 'ninguna', sancion_hasta = null, sancion_motivo = null, updated_at = now()
         where id = p.id
        returning * into p;
    end if;
    if p.sancion = 'suspendido' then
        raise exception 'FORO:SUSPENDIDO';
    end if;
    return p;
end;
$$;

-- Decide si una publicación sale directo o va a revisión.
create or replace function public._foro_decidir(p public.foro_perfiles, p_texto text, out estado text, out motivos text[])
language plpgsql
stable
set search_path = ''
as $$
begin
    motivos := public.foro_detectar_datos(p_texto);
    if p.rol = 'participante' and p.aprobadas < 2 and public.foro_tiene_enlace(p_texto) then
        raise exception 'FORO:ENLACE_NUEVO';
    end if;
    if cardinality(motivos) > 0 then
        estado := 'revision';
    elsif p.sancion = 'revision_previa' then
        estado := 'revision';
        motivos := array['revision_previa'];
    elsif p.rol in ('moderador','admin') then
        estado := 'publicado';
    elsif p.aprobadas < 2 then
        estado := 'revision';
        motivos := array['primeras_publicaciones'];
    else
        estado := 'publicado';
    end if;
end;
$$;

create or replace function public._foro_es_moderador(p_usuario uuid)
returns public.foro_perfiles
language plpgsql
security definer
set search_path = ''
as $$
declare
    p public.foro_perfiles;
begin
    select * into p from public.foro_perfiles where id = p_usuario;
    if not found or p.rol not in ('moderador','admin') then
        raise exception 'FORO:NO_MODERADOR';
    end if;
    if p.sancion = 'suspendido' and (p.sancion_hasta is null or p.sancion_hasta > now()) then
        raise exception 'FORO:SUSPENDIDO';
    end if;
    return p;
end;
$$;

create or replace function public._foro_limpiar(p_texto text)
returns text
language sql
immutable
set search_path = ''
as $$
    -- saca caracteres de control (deja salto de línea y tab), espacios de ancho cero y bordes
    select btrim(regexp_replace(regexp_replace(normalize(coalesce(p_texto, ''), NFKC),
             '[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u00ad\u034f\u115f\u1160\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2069\u3164\uffa0\ufeff]', '', 'g'),
             '\n{4,}', E'\n\n\n', 'g'));
$$;

create or replace function public._foro_registrar_accion(p_moderador uuid, p_accion text, p_tipo text, p_id uuid, p_detalle text)
returns void
language sql
security definer
set search_path = ''
as $$
    insert into public.foro_moderacion (moderador_id, accion, objetivo_tipo, objetivo_id, detalle)
    values (p_moderador, p_accion, p_tipo, p_id, left(p_detalle, 1000));
$$;

-- ---------------------------------------------------------------------
-- 6. FUNCIONES QUE LLAMA /api/foro (solo service_role)
-- ---------------------------------------------------------------------

-- Alta o actualización del perfil. p_usuario viene de la sesión verificada en el servidor.
create or replace function public.foro_registrar(
    p_usuario uuid, p_nombre text, p_profesion text, p_reglas_version text, p_avisos boolean)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    v_nombre text := regexp_replace(public._foro_limpiar(p_nombre), '\s+', ' ', 'g');
    v_previo public.foro_perfiles;
    v_perfil public.foro_perfiles;
begin
    if p_usuario is null or not exists (select 1 from auth.users where id = p_usuario) then
        raise exception 'FORO:SIN_SESION';
    end if;
    if char_length(v_nombre) not between 3 and 60
       or v_nombre !~ '^[A-Za-zÀ-ÖØ-öø-ÿ'' .-]+$'
       or public.foro_tiene_enlace(v_nombre) then
        raise exception 'FORO:NOMBRE_INVALIDO';
    end if;
    if p_profesion not in ('medico','kinesiologo','enfermero','estudiante') then
        raise exception 'FORO:PROFESION_INVALIDA';
    end if;
    if p_reglas_version is null or char_length(p_reglas_version) not between 1 and 20 then
        raise exception 'FORO:REGLAS';
    end if;

    select * into v_previo from public.foro_perfiles where id = p_usuario for update;

    -- nadie se hace pasar por el equipo (salvo moderadores ya nombrados)
    if (not found or v_previo.rol = 'participante')
       and (replace(lower(translate(v_nombre, 'áéíóúüàèìòùâêîôûÁÉÍÓÚÜÀÈÌÒÙÂÊÎÔÛ', 'aeiouuaeiouaeiouAEIOUUAEIOUAEIOU')), 'l', 'i')
              ~ '(inser|moderad|moderaci|administra|admin\M|soporte|academia|equipo)'
            or exists (select 1 from public.foro_perfiles o
                        where o.id <> p_usuario and o.rol in ('moderador','admin')
                          and lower(o.nombre_publico) = lower(v_nombre))) then
        raise exception 'FORO:NOMBRE_RESERVADO';
    end if;

    if found and v_previo.sancion = 'suspendido' and (v_previo.sancion_hasta is null or v_previo.sancion_hasta > now()) then
        raise exception 'FORO:SUSPENDIDO';
    end if;

    insert into public.foro_perfiles as fp (id, nombre_publico, profesion, avisos_mail, reglas_version, reglas_aceptadas_at)
    values (p_usuario, v_nombre, p_profesion, coalesce(p_avisos, true), p_reglas_version, now())
    on conflict (id) do update
        set nombre_publico = excluded.nombre_publico,
            profesion = excluded.profesion,
            avisos_mail = excluded.avisos_mail,
            reglas_aceptadas_at = case when fp.reglas_version = excluded.reglas_version
                                       then fp.reglas_aceptadas_at else now() end,
            reglas_version = excluded.reglas_version,
            updated_at = now()
    returning * into v_perfil;

    -- si cambió el nombre o la profesión, se actualiza en lo que publicó
    if v_previo.id is not null and (v_previo.nombre_publico <> v_perfil.nombre_publico or v_previo.profesion <> v_perfil.profesion) then
        update public.foro_temas set autor_nombre = v_perfil.nombre_publico, autor_profesion = v_perfil.profesion
         where autor_id = p_usuario and not retirado;
        update public.foro_respuestas set autor_nombre = v_perfil.nombre_publico, autor_profesion = v_perfil.profesion
         where autor_id = p_usuario;
    end if;

    return jsonb_build_object('nombre_publico', v_perfil.nombre_publico, 'profesion', v_perfil.profesion,
                              'rol', v_perfil.rol, 'avisos_mail', v_perfil.avisos_mail,
                              'reglas_version', v_perfil.reglas_version);
end;
$$;

create or replace function public.foro_publicar_tema(
    p_usuario uuid, p_foro_slug text, p_capitulo text, p_tipo text, p_titulo text, p_cuerpo text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    p public.foro_perfiles;
    v_foro public.foro_foros;
    v_titulo text := regexp_replace(public._foro_limpiar(p_titulo), '\s+', ' ', 'g');
    v_cuerpo text := public._foro_limpiar(p_cuerpo);
    v_capitulo text := nullif(left(regexp_replace(public._foro_limpiar(p_capitulo), '\s+', ' ', 'g'), 80), '');
    d record;
    v_id uuid;
begin
    p := public._foro_perfil_activo(p_usuario);

    select * into v_foro from public.foro_foros where slug = p_foro_slug;
    if not found or v_foro.estado <> 'activo' then
        raise exception 'FORO:FORO_CERRADO';
    end if;
    if p_tipo not in ('pregunta','charla') then
        raise exception 'FORO:DATOS_INVALIDOS';
    end if;
    if char_length(v_titulo) not between 8 and 140 or char_length(v_cuerpo) not between 20 and 8000 then
        raise exception 'FORO:LARGO';
    end if;

    if p.rol = 'participante' then
        if (select count(*) from public.foro_temas where autor_id = p.id and created_at > now() - interval '1 hour') >= 5 then
            raise exception 'FORO:LIMITE';
        end if;
        if ((select count(*) from public.foro_temas where autor_id = p.id and estado = 'revision')
          + (select count(*) from public.foro_respuestas where autor_id = p.id and estado = 'revision')) >= 5 then
            raise exception 'FORO:LIMITE_REVISION';
        end if;
    end if;

    select * into d from public._foro_decidir(p, coalesce(v_capitulo, '') || E'\n' || v_titulo || E'\n' || v_cuerpo);

    insert into public.foro_temas (foro_id, capitulo, autor_id, autor_nombre, autor_profesion, autor_rol,
                                   tipo, titulo, cuerpo, estado, motivo_revision, publicado_at)
    values (v_foro.id, v_capitulo, p.id, p.nombre_publico, p.profesion, p.rol,
            p_tipo, v_titulo, v_cuerpo, d.estado,
            case when d.estado = 'revision' then d.motivos end,
            case when d.estado = 'publicado' then now() end)
    returning id into v_id;

    if d.estado = 'publicado' then
        update public.foro_perfiles set aprobadas = aprobadas + 1, updated_at = now() where id = p.id;
    end if;

    return jsonb_build_object('id', v_id, 'estado', d.estado, 'motivos', to_jsonb(coalesce(d.motivos, '{}')),
                              'foro_titulo', v_foro.titulo, 'titulo', v_titulo);
end;
$$;

create or replace function public.foro_publicar_respuesta(p_usuario uuid, p_tema_id uuid, p_cuerpo text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    p public.foro_perfiles;
    v_tema public.foro_temas;
    v_cuerpo text := public._foro_limpiar(p_cuerpo);
    d record;
    v_id uuid;
    v_notificar uuid;
begin
    p := public._foro_perfil_activo(p_usuario);

    select t.* into v_tema from public.foro_temas t
      join public.foro_foros f on f.id = t.foro_id
     where t.id = p_tema_id and t.estado = 'publicado' and f.estado = 'activo'
     for update of t;
    if not found then
        raise exception 'FORO:TEMA_NO_DISPONIBLE';
    end if;
    if v_tema.cerrado then
        raise exception 'FORO:TEMA_CERRADO';
    end if;
    if char_length(v_cuerpo) not between 5 and 8000 then
        raise exception 'FORO:LARGO';
    end if;

    if p.rol = 'participante' then
        if (select count(*) from public.foro_respuestas where autor_id = p.id and created_at > now() - interval '1 hour') >= 20 then
            raise exception 'FORO:LIMITE';
        end if;
        if ((select count(*) from public.foro_temas where autor_id = p.id and estado = 'revision')
          + (select count(*) from public.foro_respuestas where autor_id = p.id and estado = 'revision')) >= 5 then
            raise exception 'FORO:LIMITE_REVISION';
        end if;
    end if;

    select * into d from public._foro_decidir(p, v_cuerpo);

    insert into public.foro_respuestas (tema_id, autor_id, autor_nombre, autor_profesion, autor_rol,
                                        cuerpo, estado, motivo_revision, publicado_at)
    values (v_tema.id, p.id, p.nombre_publico, p.profesion, p.rol, v_cuerpo, d.estado,
            case when d.estado = 'revision' then d.motivos end,
            case when d.estado = 'publicado' then now() end)
    returning id into v_id;

    if d.estado = 'publicado' then
        update public.foro_perfiles set aprobadas = aprobadas + 1, updated_at = now() where id = p.id;
        update public.foro_temas set respuestas_count = respuestas_count + 1, actividad_at = now() where id = v_tema.id;
        if v_tema.autor_id is not null and v_tema.autor_id <> p.id and not v_tema.retirado then
            v_notificar := v_tema.autor_id;
        end if;
    end if;

    return jsonb_build_object('id', v_id, 'estado', d.estado, 'motivos', to_jsonb(coalesce(d.motivos, '{}')),
                              'tema_id', v_tema.id, 'tema_titulo', v_tema.titulo, 'notificar_a', v_notificar);
end;
$$;

create or replace function public.foro_editar(
    p_usuario uuid, p_tipo text, p_id uuid, p_titulo text, p_cuerpo text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    p public.foro_perfiles;
    v_tema public.foro_temas;
    v_resp public.foro_respuestas;
    v_titulo text := regexp_replace(public._foro_limpiar(p_titulo), '\s+', ' ', 'g');
    v_cuerpo text := public._foro_limpiar(p_cuerpo);
    d record;
    v_antes text;
    v_nuevo text;
begin
    p := public._foro_perfil_activo(p_usuario);
    if p.rol = 'participante'
       and (select count(*) from public.foro_ediciones where usuario_id = p.id and created_at > now() - interval '1 hour') >= 20 then
        raise exception 'FORO:LIMITE';
    end if;

    if p_tipo = 'tema' then
        select * into v_tema from public.foro_temas where id = p_id for update;
        if not found or v_tema.autor_id is distinct from p.id or v_tema.retirado or v_tema.estado not in ('revision','publicado') then
            raise exception 'FORO:NO_PERMITIDO';
        end if;
        if char_length(v_titulo) not between 8 and 140 or char_length(v_cuerpo) not between 20 and 8000 then
            raise exception 'FORO:LARGO';
        end if;
        -- misma regla que al publicar: participante nuevo, sanción o filtro -> revisión
        select * into d from public._foro_decidir(p, coalesce(v_tema.capitulo, '') || E'\n' || v_titulo || E'\n' || v_cuerpo);
        v_antes := v_tema.estado;
        v_nuevo := case when v_antes = 'revision' or d.estado = 'revision' then 'revision' else 'publicado' end;
        update public.foro_temas
           set titulo = v_titulo, cuerpo = v_cuerpo, editado_at = now(), estado = v_nuevo,
               motivo_revision = case when v_nuevo = 'revision' then coalesce(nullif(d.motivos, '{}'), motivo_revision) end
         where id = p_id;
    elsif p_tipo = 'respuesta' then
        select * into v_resp from public.foro_respuestas where id = p_id for update;
        if not found or v_resp.autor_id is distinct from p.id or v_resp.estado not in ('revision','publicado') then
            raise exception 'FORO:NO_PERMITIDO';
        end if;
        if char_length(v_cuerpo) not between 5 and 8000 then
            raise exception 'FORO:LARGO';
        end if;
        select * into d from public._foro_decidir(p, v_cuerpo);
        v_antes := v_resp.estado;
        v_nuevo := case when v_antes = 'revision' or d.estado = 'revision' then 'revision' else 'publicado' end;
        update public.foro_respuestas
           set cuerpo = v_cuerpo, editado_at = now(), estado = v_nuevo,
               motivo_revision = case when v_nuevo = 'revision' then coalesce(nullif(d.motivos, '{}'), motivo_revision) end
         where id = p_id;
        if v_antes = 'publicado' and v_nuevo <> 'publicado' then
            update public.foro_temas set respuestas_count = greatest(respuestas_count - 1, 0),
                   respuesta_marcada_id = case when respuesta_marcada_id = p_id then null else respuesta_marcada_id end,
                   marcada_por = case when respuesta_marcada_id = p_id then null else marcada_por end
             where id = v_resp.tema_id;
        end if;
    else
        raise exception 'FORO:DATOS_INVALIDOS';
    end if;

    insert into public.foro_ediciones (usuario_id) values (p.id);
    return jsonb_build_object('id', p_id, 'estado', v_nuevo,
                              'motivos', to_jsonb(case when v_nuevo = 'revision' then coalesce(d.motivos, '{}') else '{}'::text[] end),
                              'paso_a_revision', v_antes = 'publicado' and v_nuevo = 'revision');
end;
$$;

-- El autor borra lo suyo. Una respuesta se borra. Un tema sin respuestas publicadas de otros
-- se borra; si tiene, queda "retirado": sin título ni texto del autor, y las respuestas siguen.
create or replace function public.foro_borrar_propio(p_usuario uuid, p_tipo text, p_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    v_tema public.foro_temas;
    v_resp public.foro_respuestas;
begin
    if p_usuario is null or not exists (select 1 from public.foro_perfiles where id = p_usuario) then
        raise exception 'FORO:SIN_PERFIL';
    end if;
    if exists (select 1 from public.foro_perfiles where id = p_usuario and sancion = 'suspendido'
               and (sancion_hasta is null or sancion_hasta > now())) then
        raise exception 'FORO:SUSPENDIDO';
    end if;
    if p_tipo = 'respuesta' then
        select * into v_resp from public.foro_respuestas where id = p_id and autor_id = p_usuario for update;
        if not found then raise exception 'FORO:NO_PERMITIDO'; end if;
        update public.foro_temas set respuesta_marcada_id = null, marcada_por = null where respuesta_marcada_id = p_id;
        delete from public.foro_respuestas where id = p_id;
        if v_resp.estado = 'publicado' then
            update public.foro_temas set respuestas_count = greatest(respuestas_count - 1, 0) where id = v_resp.tema_id;
        end if;
        return jsonb_build_object('borrado', true);
    elsif p_tipo = 'tema' then
        select * into v_tema from public.foro_temas where id = p_id and autor_id = p_usuario and not retirado for update;
        if not found then raise exception 'FORO:NO_PERMITIDO'; end if;
        update public.foro_temas set respuesta_marcada_id = null, marcada_por = null
         where id = p_id and respuesta_marcada_id in (select id from public.foro_respuestas where tema_id = p_id and autor_id = p_usuario);
        delete from public.foro_respuestas where tema_id = p_id and autor_id = p_usuario;
        if v_tema.estado = 'publicado' and exists (
            select 1 from public.foro_respuestas where tema_id = p_id and estado = 'publicado') then
            update public.foro_temas
               set retirado = true, titulo = 'Tema retirado por su autor', cuerpo = '', capitulo = null,
                   autor_id = null, autor_nombre = 'Participante', autor_profesion = 'retirado', autor_rol = 'participante',
                   editado_at = now(),
                   respuestas_count = (select count(*) from public.foro_respuestas where tema_id = p_id and estado = 'publicado')
             where id = p_id;
            return jsonb_build_object('borrado', true, 'retirado', true);
        end if;
        delete from public.foro_temas where id = p_id;
        return jsonb_build_object('borrado', true);
    end if;
    raise exception 'FORO:DATOS_INVALIDOS';
end;
$$;

create or replace function public.foro_votar(p_usuario uuid, p_respuesta_id uuid, p_voto boolean)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    p public.foro_perfiles;
    v_resp public.foro_respuestas;
    v_total integer;
begin
    p := public._foro_perfil_activo(p_usuario);
    select r.* into v_resp from public.foro_respuestas r
      join public.foro_temas t on t.id = r.tema_id
      join public.foro_foros f on f.id = t.foro_id
     where r.id = p_respuesta_id and r.estado = 'publicado' and t.estado = 'publicado' and f.estado in ('activo','cerrado')
     for update of r;
    if not found then raise exception 'FORO:NO_DISPONIBLE'; end if;
    if v_resp.autor_id = p.id then raise exception 'FORO:VOTO_PROPIO'; end if;

    if p_voto then
        if (select count(*) from public.foro_votos where usuario_id = p.id and created_at > now() - interval '1 hour') >= 60 then
            raise exception 'FORO:LIMITE';
        end if;
        insert into public.foro_votos (respuesta_id, usuario_id) values (p_respuesta_id, p.id) on conflict do nothing;
    else
        delete from public.foro_votos where respuesta_id = p_respuesta_id and usuario_id = p.id;
    end if;
    select count(*) into v_total from public.foro_votos where respuesta_id = p_respuesta_id;
    update public.foro_respuestas set votos = v_total where id = p_respuesta_id;
    return jsonb_build_object('votos', v_total, 'votado', p_voto);
end;
$$;

-- Marca (o desmarca, con p_respuesta_id null) la respuesta útil: el autor de la pregunta o un moderador.
create or replace function public.foro_marcar_respuesta(p_usuario uuid, p_tema_id uuid, p_respuesta_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    p public.foro_perfiles;
    v_tema public.foro_temas;
    v_quien text;
begin
    p := public._foro_perfil_activo(p_usuario);
    select * into v_tema from public.foro_temas where id = p_tema_id and estado = 'publicado' and not retirado for update;
    if not found or v_tema.tipo <> 'pregunta' then raise exception 'FORO:NO_DISPONIBLE'; end if;
    if p.rol in ('moderador','admin') then
        v_quien := 'moderador';
    elsif v_tema.autor_id = p.id then
        v_quien := 'autor';
    else
        raise exception 'FORO:NO_PERMITIDO';
    end if;
    -- el autor no pisa una marca del moderador
    if v_quien = 'autor' and v_tema.marcada_por = 'moderador' then
        raise exception 'FORO:MARCA_MODERADOR';
    end if;
    if p_respuesta_id is not null and not exists (
        select 1 from public.foro_respuestas where id = p_respuesta_id and tema_id = p_tema_id and estado = 'publicado') then
        raise exception 'FORO:NO_DISPONIBLE';
    end if;
    update public.foro_temas
       set respuesta_marcada_id = p_respuesta_id,
           marcada_por = case when p_respuesta_id is null then null else v_quien end
     where id = p_tema_id;
    if v_quien = 'moderador' then
        perform public._foro_registrar_accion(p.id, 'marcar_respuesta', 'tema', p_tema_id, coalesce(p_respuesta_id::text, 'desmarcar'));
    end if;
    return jsonb_build_object('respuesta_marcada_id', p_respuesta_id, 'marcada_por', case when p_respuesta_id is null then null else v_quien end);
end;
$$;

create or replace function public.foro_reportar(
    p_usuario uuid, p_tipo text, p_id uuid, p_motivo text, p_detalle text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    p public.foro_perfiles;
    v_autor uuid;
    v_abiertos integer;
    v_ocultado boolean := false;
    v_tema_id uuid;
begin
    p := public._foro_perfil_activo(p_usuario);
    if p_motivo not in ('datos_paciente','agresion','publicidad','spam','informacion_peligrosa','otro') then
        raise exception 'FORO:DATOS_INVALIDOS';
    end if;
    if (select count(*) from public.foro_reportes where reportado_por = p.id and created_at > now() - interval '1 day') >= 10 then
        raise exception 'FORO:LIMITE';
    end if;

    if p_tipo = 'tema' then
        select autor_id, id into v_autor, v_tema_id from public.foro_temas where id = p_id and estado = 'publicado' for update;
    elsif p_tipo = 'respuesta' then
        select autor_id, tema_id into v_autor, v_tema_id from public.foro_respuestas where id = p_id and estado = 'publicado' for update;
    else
        raise exception 'FORO:DATOS_INVALIDOS';
    end if;
    if v_tema_id is null then raise exception 'FORO:NO_DISPONIBLE'; end if;
    if v_autor = p.id then raise exception 'FORO:REPORTE_PROPIO'; end if;

    begin
        insert into public.foro_reportes (tema_id, respuesta_id, reportado_por, motivo, detalle)
        values (case when p_tipo = 'tema' then p_id end, case when p_tipo = 'respuesta' then p_id end,
                p.id, p_motivo, nullif(left(public._foro_limpiar(p_detalle), 500), ''));
    exception when unique_violation then
        raise exception 'FORO:YA_REPORTADO';
    end;

    -- para ocultar solo cuentan reportes de participantes con 2 o más publicaciones aprobadas
    -- (cuentas recién creadas no alcanzan); lo de moderadores nunca se oculta solo
    select count(distinct r.reportado_por) into v_abiertos
      from public.foro_reportes r join public.foro_perfiles pr on pr.id = r.reportado_por
     where r.estado = 'abierto' and pr.aprobadas >= 2
       and (case when p_tipo = 'tema' then r.tema_id = p_id else r.respuesta_id = p_id end);

    if v_abiertos >= 3 and not exists (
        select 1 from public.foro_perfiles where id = v_autor and rol in ('moderador','admin')) then
        if p_tipo = 'tema' then
            update public.foro_temas set estado = 'oculto', motivo_revision = array['reportes'] where id = p_id;
        else
            update public.foro_respuestas set estado = 'oculto', motivo_revision = array['reportes'] where id = p_id;
            update public.foro_temas set respuestas_count = greatest(respuestas_count - 1, 0),
                   respuesta_marcada_id = case when respuesta_marcada_id = p_id then null else respuesta_marcada_id end,
                   marcada_por = case when respuesta_marcada_id = p_id then null else marcada_por end
             where id = v_tema_id;
        end if;
        v_ocultado := true;
    end if;
    return jsonb_build_object('reportado', true, 'ocultado', v_ocultado, 'motivo', p_motivo);
end;
$$;

create or replace function public.foro_proponer_foro(p_usuario uuid, p_titulo text, p_descripcion text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    p public.foro_perfiles;
    v_titulo text := regexp_replace(public._foro_limpiar(p_titulo), '\s+', ' ', 'g');
    v_desc text := nullif(public._foro_limpiar(p_descripcion), '');
    v_base text;
    v_slug text;
    v_id uuid;
begin
    p := public._foro_perfil_activo(p_usuario);
    if p.rol = 'participante' and p.aprobadas < 2 then
        raise exception 'FORO:PROPONER_REQUISITO';
    end if;
    if char_length(v_titulo) not between 3 and 80 or char_length(coalesce(v_desc, '')) > 400 then
        raise exception 'FORO:LARGO';
    end if;
    if cardinality(public.foro_detectar_datos(v_titulo || E'\n' || coalesce(v_desc, ''))) > 0
       or public.foro_tiene_enlace(v_titulo || ' ' || coalesce(v_desc, '')) then
        raise exception 'FORO:PROPUESTA_DATOS';
    end if;
    if (select count(*) from public.foro_foros where propuesto_por = p.id and created_at > now() - interval '7 days') >= 3 then
        raise exception 'FORO:LIMITE';
    end if;
    v_base := trim(both '-' from regexp_replace(lower(translate(v_titulo, 'áéíóúüñÁÉÍÓÚÜÑ', 'aeiouunaeiouun')), '[^a-z0-9]+', '-', 'g'));
    v_base := trim(both '-' from left(coalesce(nullif(v_base, ''), 'foro'), 50));
    v_slug := v_base || '-' || substr(md5(gen_random_uuid()::text), 1, 5);
    insert into public.foro_foros (slug, tipo, titulo, descripcion, estado, propuesto_por, orden)
    values (v_slug, 'comunidad', v_titulo, v_desc, 'propuesto', p.id, 200)
    returning id into v_id;
    return jsonb_build_object('id', v_id, 'slug', v_slug, 'estado', 'propuesto', 'titulo', v_titulo);
end;
$$;

-- ---------------------------------------------------------------------
-- 7. MODERACIÓN (solo moderadores; p_moderador viene de la sesión verificada)
-- ---------------------------------------------------------------------

create or replace function public.foro_moderar(
    p_moderador uuid, p_accion text, p_tipo text, p_id uuid, p_nota text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    m public.foro_perfiles;
    v_tema public.foro_temas;
    v_resp public.foro_respuestas;
    v_foro public.foro_foros;
    v_nota text := nullif(left(public._foro_limpiar(p_nota), 500), '');
    v_res jsonb := jsonb_build_object('ok', true, 'accion', p_accion);
begin
    m := public._foro_es_moderador(p_moderador);

    if p_tipo = 'tema' then
        -- orden de bloqueo igual al de publicar/editar: primero el perfil del autor, después la fila
        perform 1 from public.foro_perfiles where id = (select autor_id from public.foro_temas where id = p_id) for update;
        select * into v_tema from public.foro_temas where id = p_id for update;
        if not found then raise exception 'FORO:NO_DISPONIBLE'; end if;

        if p_accion = 'aprobar' then
            if v_tema.estado not in ('revision','oculto') then raise exception 'FORO:ESTADO'; end if;
            update public.foro_temas
               set estado = 'publicado', motivo_revision = null, nota_moderador = null,
                   publicado_at = coalesce(publicado_at, now()), actividad_at = now()
             where id = p_id;
            if v_tema.publicado_at is null and v_tema.autor_id is not null then
                update public.foro_perfiles set aprobadas = aprobadas + 1, updated_at = now() where id = v_tema.autor_id;
            end if;
            update public.foro_reportes set estado = 'descartado', resuelto_por = m.id, resuelto_at = now()
             where tema_id = p_id and estado = 'abierto';
            v_res := v_res || jsonb_build_object('autor_id', v_tema.autor_id, 'titulo', v_tema.titulo, 'primera_vez', v_tema.publicado_at is null);
        elsif p_accion = 'rechazar' then
            if v_tema.estado <> 'revision' then raise exception 'FORO:ESTADO'; end if;
            update public.foro_temas set estado = 'rechazado', nota_moderador = v_nota where id = p_id;
            v_res := v_res || jsonb_build_object('autor_id', v_tema.autor_id, 'titulo', v_tema.titulo);
        elsif p_accion = 'ocultar' then
            if v_tema.estado <> 'publicado' then raise exception 'FORO:ESTADO'; end if;
            update public.foro_temas set estado = 'oculto', nota_moderador = v_nota, motivo_revision = array['moderador'] where id = p_id;
            update public.foro_reportes set estado = 'resuelto', resuelto_por = m.id, resuelto_at = now()
             where tema_id = p_id and estado = 'abierto';
        elsif p_accion = 'descartar_reportes' then
            update public.foro_reportes set estado = 'descartado', resuelto_por = m.id, resuelto_at = now()
             where tema_id = p_id and estado = 'abierto';
        elsif p_accion in ('fijar','desfijar') then
            update public.foro_temas set fijado = (p_accion = 'fijar') where id = p_id;
        elsif p_accion in ('cerrar','abrir') then
            update public.foro_temas set cerrado = (p_accion = 'cerrar') where id = p_id;
        else
            raise exception 'FORO:ACCION';
        end if;

    elsif p_tipo = 'respuesta' then
        -- orden de bloqueo igual al de publicar/editar: perfil del autor, respuesta y después tema
        perform 1 from public.foro_perfiles where id = (select autor_id from public.foro_respuestas where id = p_id) for update;
        select * into v_resp from public.foro_respuestas where id = p_id for update;
        if not found then raise exception 'FORO:NO_DISPONIBLE'; end if;
        perform 1 from public.foro_temas where id = v_resp.tema_id for update;

        if p_accion = 'aprobar' then
            if v_resp.estado not in ('revision','oculto') then raise exception 'FORO:ESTADO'; end if;
            update public.foro_respuestas
               set estado = 'publicado', motivo_revision = null, nota_moderador = null,
                   publicado_at = coalesce(publicado_at, now())
             where id = p_id;
            update public.foro_temas set respuestas_count = respuestas_count + 1, actividad_at = now()
             where id = v_resp.tema_id
            returning * into v_tema;
            if v_resp.publicado_at is null and v_resp.autor_id is not null then
                update public.foro_perfiles set aprobadas = aprobadas + 1, updated_at = now() where id = v_resp.autor_id;
            end if;
            update public.foro_reportes set estado = 'descartado', resuelto_por = m.id, resuelto_at = now()
             where respuesta_id = p_id and estado = 'abierto';
            v_res := v_res || jsonb_build_object(
                'autor_id', v_resp.autor_id, 'tema_id', v_resp.tema_id, 'titulo', v_tema.titulo,
                'primera_vez', v_resp.publicado_at is null,
                'notificar_a', case when v_resp.publicado_at is null and v_tema.autor_id is not null
                                         and v_tema.autor_id is distinct from v_resp.autor_id and not v_tema.retirado
                                    then v_tema.autor_id end);
        elsif p_accion = 'rechazar' then
            if v_resp.estado <> 'revision' then raise exception 'FORO:ESTADO'; end if;
            update public.foro_respuestas set estado = 'rechazado', nota_moderador = v_nota where id = p_id;
            select * into v_tema from public.foro_temas where id = v_resp.tema_id;
            v_res := v_res || jsonb_build_object('autor_id', v_resp.autor_id, 'tema_id', v_resp.tema_id, 'titulo', v_tema.titulo);
        elsif p_accion = 'ocultar' then
            if v_resp.estado <> 'publicado' then raise exception 'FORO:ESTADO'; end if;
            update public.foro_respuestas set estado = 'oculto', nota_moderador = v_nota, motivo_revision = array['moderador'] where id = p_id;
            update public.foro_temas set respuestas_count = greatest(respuestas_count - 1, 0),
                   respuesta_marcada_id = case when respuesta_marcada_id = p_id then null else respuesta_marcada_id end,
                   marcada_por = case when respuesta_marcada_id = p_id then null else marcada_por end
             where id = v_resp.tema_id;
            update public.foro_reportes set estado = 'resuelto', resuelto_por = m.id, resuelto_at = now()
             where respuesta_id = p_id and estado = 'abierto';
        elsif p_accion = 'descartar_reportes' then
            update public.foro_reportes set estado = 'descartado', resuelto_por = m.id, resuelto_at = now()
             where respuesta_id = p_id and estado = 'abierto';
        else
            raise exception 'FORO:ACCION';
        end if;

    elsif p_tipo = 'foro' then
        select * into v_foro from public.foro_foros where id = p_id for update;
        if not found then raise exception 'FORO:NO_DISPONIBLE'; end if;
        if p_accion in ('aprobar','abrir','cerrar') and m.rol <> 'admin' then raise exception 'FORO:NO_ADMIN'; end if;
        if p_accion = 'aprobar' and v_foro.estado = 'propuesto' then
            update public.foro_foros set estado = 'activo', revisado_por = m.id, revisado_at = now() where id = p_id;
            v_res := v_res || jsonb_build_object('autor_id', v_foro.propuesto_por, 'titulo', v_foro.titulo);
        elsif p_accion = 'rechazar' and v_foro.estado = 'propuesto' then
            update public.foro_foros set estado = 'rechazado', revisado_por = m.id, revisado_at = now() where id = p_id;
            v_res := v_res || jsonb_build_object('autor_id', v_foro.propuesto_por, 'titulo', v_foro.titulo);
        elsif p_accion = 'cerrar' and v_foro.estado = 'activo' then
            update public.foro_foros set estado = 'cerrado' where id = p_id;
        elsif p_accion = 'abrir' and v_foro.estado in ('cerrado','proximo') then
            update public.foro_foros set estado = 'activo' where id = p_id;
        else
            raise exception 'FORO:ACCION';
        end if;
    else
        raise exception 'FORO:DATOS_INVALIDOS';
    end if;

    perform public._foro_registrar_accion(m.id, p_accion, p_tipo, p_id, v_nota);
    return v_res;
end;
$$;

-- El moderador corrige un texto (por ejemplo, para sacar un dato sensible) antes de aprobarlo.
create or replace function public.foro_moderar_editar(
    p_moderador uuid, p_tipo text, p_id uuid, p_titulo text, p_cuerpo text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    m public.foro_perfiles;
    v_titulo text := regexp_replace(public._foro_limpiar(p_titulo), '\s+', ' ', 'g');
    v_cuerpo text := public._foro_limpiar(p_cuerpo);
    v_n integer;
begin
    m := public._foro_es_moderador(p_moderador);
    if p_tipo = 'tema' then
        if char_length(v_titulo) not between 8 and 140 or char_length(v_cuerpo) not between 20 and 8000 then
            raise exception 'FORO:LARGO';
        end if;
        update public.foro_temas set titulo = v_titulo, cuerpo = v_cuerpo, editado_at = now(),
               motivo_revision = case when estado = 'publicado' then null else motivo_revision end
         where id = p_id and not retirado and estado <> 'borrado';
    elsif p_tipo = 'respuesta' then
        if char_length(v_cuerpo) not between 5 and 8000 then
            raise exception 'FORO:LARGO';
        end if;
        update public.foro_respuestas set cuerpo = v_cuerpo, editado_at = now() where id = p_id and estado <> 'borrado';
    else
        raise exception 'FORO:DATOS_INVALIDOS';
    end if;
    get diagnostics v_n = row_count;
    if v_n = 0 then raise exception 'FORO:NO_DISPONIBLE'; end if;
    perform public._foro_registrar_accion(m.id, 'editar', p_tipo, p_id, null);
    return jsonb_build_object('ok', true, 'detectado', to_jsonb(public.foro_detectar_datos(coalesce(v_titulo, '') || E'\n' || v_cuerpo)));
end;
$$;

-- Sanciones: aviso, revision_previa (N días, todo va a revisión), suspendido (N días), ninguna (levantar).
create or replace function public.foro_sancionar(
    p_moderador uuid, p_usuario uuid, p_sancion text, p_dias integer, p_motivo text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    m public.foro_perfiles;
    u public.foro_perfiles;
    v_motivo text := nullif(left(public._foro_limpiar(p_motivo), 500), '');
begin
    m := public._foro_es_moderador(p_moderador);
    select * into u from public.foro_perfiles where id = p_usuario for update;
    if not found then raise exception 'FORO:SIN_PERFIL'; end if;
    if u.id = m.id or u.rol = 'admin' or (u.rol = 'moderador' and m.rol <> 'admin') then
        raise exception 'FORO:NO_PERMITIDO';
    end if;
    if p_sancion not in ('aviso','revision_previa','suspendido','ninguna') then
        raise exception 'FORO:DATOS_INVALIDOS';
    end if;
    if p_sancion in ('revision_previa','suspendido') and (p_dias is null or p_dias not between 1 and 3650) then
        raise exception 'FORO:DATOS_INVALIDOS';
    end if;
    if p_sancion in ('revision_previa','suspendido','ninguna') then
        update public.foro_perfiles
           set sancion = case when p_sancion = 'ninguna' then 'ninguna' else p_sancion end,
               sancion_hasta = case when p_sancion = 'ninguna' then null else now() + make_interval(days => p_dias) end,
               sancion_motivo = case when p_sancion = 'ninguna' then null else v_motivo end,
               updated_at = now()
         where id = p_usuario;
    end if;
    perform public._foro_registrar_accion(m.id, 'sancion_' || p_sancion, 'usuario', p_usuario,
                                          coalesce(p_dias::text || ' días. ', '') || coalesce(v_motivo, ''));
    return jsonb_build_object('ok', true, 'sancion', p_sancion, 'usuario', p_usuario);
end;
$$;

create or replace function public.foro_nombrar_rol(p_admin uuid, p_usuario uuid, p_rol text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    a public.foro_perfiles;
begin
    select * into a from public.foro_perfiles where id = p_admin;
    if not found or a.rol <> 'admin' then raise exception 'FORO:NO_ADMIN'; end if;
    if p_rol not in ('participante','moderador') or p_usuario = p_admin then raise exception 'FORO:DATOS_INVALIDOS'; end if;
    update public.foro_perfiles set rol = p_rol, updated_at = now() where id = p_usuario and rol <> 'admin';
    if not found then raise exception 'FORO:SIN_PERFIL'; end if;
    perform public._foro_registrar_accion(a.id, 'rol_' || p_rol, 'usuario', p_usuario, null);
    return jsonb_build_object('ok', true);
end;
$$;

-- Bandeja del moderador: lo que espera revisión, reportes abiertos y foros propuestos.
create or replace function public.foro_cola_moderacion(p_moderador uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    m public.foro_perfiles;
begin
    m := public._foro_es_moderador(p_moderador);
    return jsonb_build_object(
        'temas', coalesce((
            select jsonb_agg(x order by x->>'created_at') from (
                select jsonb_build_object(
                    'id', t.id, 'tipo', 'tema', 'estado', t.estado, 'foro', f.titulo, 'foro_slug', f.slug,
                    'capitulo', t.capitulo, 'titulo', t.titulo, 'cuerpo', t.cuerpo, 'tipo_tema', t.tipo,
                    'motivos', to_jsonb(coalesce(t.motivo_revision, '{}')), 'created_at', t.created_at,
                    'autor', jsonb_build_object('id', p.id, 'nombre', t.autor_nombre, 'profesion', t.autor_profesion,
                                                'aprobadas', p.aprobadas, 'sancion', p.sancion, 'sancion_hasta', p.sancion_hasta),
                    'reportes', (select coalesce(jsonb_agg(jsonb_build_object('motivo', r.motivo, 'detalle', r.detalle, 'created_at', r.created_at)), '[]')
                                   from public.foro_reportes r where r.tema_id = t.id and r.estado = 'abierto')
                ) as x
                from public.foro_temas t
                join public.foro_foros f on f.id = t.foro_id
                left join public.foro_perfiles p on p.id = t.autor_id
                where t.estado = 'revision'
                   or (t.estado = 'oculto' and t.motivo_revision @> array['reportes'])
                   or (t.estado = 'publicado' and exists (select 1 from public.foro_reportes r where r.tema_id = t.id and r.estado = 'abierto'))
                order by t.created_at
                limit 200) s), '[]'),
        'respuestas', coalesce((
            select jsonb_agg(x order by x->>'created_at') from (
                select jsonb_build_object(
                    'id', r.id, 'tipo', 'respuesta', 'estado', r.estado, 'foro', f.titulo, 'foro_slug', f.slug,
                    'tema_id', t.id, 'tema_titulo', t.titulo, 'cuerpo', r.cuerpo,
                    'motivos', to_jsonb(coalesce(r.motivo_revision, '{}')), 'created_at', r.created_at,
                    'autor', jsonb_build_object('id', p.id, 'nombre', r.autor_nombre, 'profesion', r.autor_profesion,
                                                'aprobadas', p.aprobadas, 'sancion', p.sancion, 'sancion_hasta', p.sancion_hasta),
                    'reportes', (select coalesce(jsonb_agg(jsonb_build_object('motivo', rp.motivo, 'detalle', rp.detalle, 'created_at', rp.created_at)), '[]')
                                   from public.foro_reportes rp where rp.respuesta_id = r.id and rp.estado = 'abierto')
                ) as x
                from public.foro_respuestas r
                join public.foro_temas t on t.id = r.tema_id
                join public.foro_foros f on f.id = t.foro_id
                left join public.foro_perfiles p on p.id = r.autor_id
                where r.estado = 'revision'
                   or (r.estado = 'oculto' and r.motivo_revision @> array['reportes'])
                   or (r.estado = 'publicado' and exists (select 1 from public.foro_reportes rp where rp.respuesta_id = r.id and rp.estado = 'abierto'))
                order by r.created_at
                limit 200) s), '[]'),
        'foros', coalesce((
            select jsonb_agg(jsonb_build_object('id', f.id, 'titulo', f.titulo, 'descripcion', f.descripcion,
                                                'created_at', f.created_at,
                                                'autor', jsonb_build_object('nombre', p.nombre_publico, 'profesion', p.profesion))
                             order by f.created_at)
              from public.foro_foros f left join public.foro_perfiles p on p.id = f.propuesto_por
             where f.estado = 'propuesto'), '[]'),
        'foros_cerrados', coalesce((
            select jsonb_agg(jsonb_build_object('id', f.id, 'slug', f.slug, 'titulo', f.titulo, 'estado', f.estado) order by f.orden)
              from public.foro_foros f where f.estado in ('proximo','cerrado')), '[]'),
        'rol', m.rol
    );
end;
$$;

-- Datos de la persona (para "bajar mis datos").
create or replace function public.foro_exportar_mis_datos(p_usuario uuid)
returns jsonb
language sql
security definer
set search_path = ''
as $$
    select jsonb_build_object(
        'perfil', (select to_jsonb(p) - 'id' from public.foro_perfiles p where p.id = p_usuario),
        'temas', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'foro', f.titulo, 'titulo', t.titulo, 'cuerpo', t.cuerpo,
                                                               'estado', t.estado, 'created_at', t.created_at))
                             from public.foro_temas t join public.foro_foros f on f.id = t.foro_id
                            where t.autor_id = p_usuario), '[]'),
        'respuestas', coalesce((select jsonb_agg(jsonb_build_object('id', r.id, 'tema_id', r.tema_id, 'cuerpo', r.cuerpo,
                                                                    'estado', r.estado, 'created_at', r.created_at))
                                  from public.foro_respuestas r where r.autor_id = p_usuario), '[]'),
        'votos', coalesce((select jsonb_agg(jsonb_build_object('respuesta_id', v.respuesta_id, 'created_at', v.created_at))
                             from public.foro_votos v where v.usuario_id = p_usuario), '[]'),
        'reportes', coalesce((select jsonb_agg(jsonb_build_object('motivo', r.motivo, 'detalle', r.detalle, 'created_at', r.created_at))
                                from public.foro_reportes r where r.reportado_por = p_usuario), '[]')
    );
$$;

-- Borra todo lo del foro de esa persona. Devuelve si su usuario de Supabase Auth se puede borrar
-- también (no, si tiene datos de la app de pacientes vieja en el mismo proyecto).
create or replace function public.foro_borrar_cuenta(p_usuario uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    v_tema record;
    v_fk record;
    v_otras_tablas boolean := false;
begin
    if p_usuario is null or not exists (select 1 from public.foro_perfiles where id = p_usuario) then
        raise exception 'FORO:SIN_PERFIL';
    end if;
    if exists (select 1 from public.foro_perfiles where id = p_usuario and rol = 'admin') then
        raise exception 'FORO:NO_PERMITIDO';
    end if;
    if exists (select 1 from public.foro_perfiles where id = p_usuario and sancion = 'suspendido'
               and (sancion_hasta is null or sancion_hasta > now())) then
        raise exception 'FORO:BORRAR_SUSPENDIDO';
    end if;
    update public.foro_temas set respuesta_marcada_id = null, marcada_por = null
     where respuesta_marcada_id in (select id from public.foro_respuestas where autor_id = p_usuario);
    for v_tema in select id from public.foro_temas where autor_id = p_usuario and not retirado loop
        perform public.foro_borrar_propio(p_usuario, 'tema', v_tema.id);
    end loop;
    -- respuestas en temas de otros
    update public.foro_temas t set respuestas_count = greatest(t.respuestas_count - x.n, 0)
      from (select tema_id, count(*) n from public.foro_respuestas
             where autor_id = p_usuario and estado = 'publicado' group by tema_id) x
     where t.id = x.tema_id;
    delete from public.foro_respuestas where autor_id = p_usuario;
    update public.foro_respuestas r set votos = (select count(*) from public.foro_votos v where v.respuesta_id = r.id and v.usuario_id <> p_usuario)
     where r.id in (select respuesta_id from public.foro_votos where usuario_id = p_usuario);
    delete from public.foro_votos where usuario_id = p_usuario;
    update public.foro_reportes set reportado_por = null where reportado_por = p_usuario;
    delete from public.foro_perfiles where id = p_usuario;

    -- ¿la misma cuenta tiene datos de otras apps del proyecto? Se revisa toda tabla (fuera de auth y del
    -- foro) con una clave que apunte a auth.users; si hay algo, el usuario de Auth NO se borra.
    for v_fk in
        select c.conrelid::regclass as tabla, a.attname as columna
          from pg_constraint c
          join pg_attribute a on a.attrelid = c.conrelid and a.attnum = c.conkey[1]
          join pg_class k on k.oid = c.conrelid
          join pg_namespace n on n.oid = k.relnamespace
         where c.contype = 'f' and c.confrelid = 'auth.users'::regclass and cardinality(c.conkey) = 1
           and n.nspname not in ('auth','storage','realtime','supabase_functions','extensions','graphql','vault','pgsodium')
           and not (n.nspname = 'public' and k.relname in ('foro_perfiles','foro_foros','foro_temas','foro_respuestas',
                                                           'foro_votos','foro_reportes','foro_moderacion','foro_mails','foro_ediciones'))
    loop
        execute format('select exists (select 1 from %s where %I = $1)', v_fk.tabla, v_fk.columna) into v_otras_tablas using p_usuario;
        exit when v_otras_tablas;
    end loop;
    return jsonb_build_object('borrado', true, 'puede_borrar_auth', not coalesce(v_otras_tablas, false));
end;
$$;

-- Tope diario de mails y anti-repetición. Devuelve true si se puede mandar (y lo anota).
create or replace function public.foro_anotar_mail(p_tipo text, p_destinatario uuid, p_objetivo uuid, p_tope_diario integer)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
    perform pg_advisory_xact_lock(hashtext('foro_mails'));
    if (select count(*) from public.foro_mails where created_at > now() - interval '1 day') >= coalesce(p_tope_diario, 80) then
        return false;
    end if;
    if p_tipo = 'moderador' then
        -- un aviso cada 30 minutos como máximo: el moderador entra a la bandeja y ve todo junto
        if exists (select 1 from public.foro_mails where tipo = 'moderador' and created_at > now() - interval '30 minutes') then
            return false;
        end if;
    elsif (select count(*) from public.foro_mails where tipo <> 'moderador' and created_at > now() - interval '1 day')
          >= greatest(coalesce(p_tope_diario, 80) - 20, 10) then
        -- se reservan 20 mails por día para los avisos al moderador
        return false;
    end if;
    if p_tipo = 'respuesta_nueva' and exists (
        select 1 from public.foro_mails where tipo = p_tipo and destinatario_id = p_destinatario
           and objetivo_id = p_objetivo and created_at > now() - interval '6 hours') then
        return false;
    end if;
    if p_destinatario is not null and p_tipo <> 'moderador' and not exists (
        select 1 from public.foro_perfiles where id = p_destinatario and avisos_mail) then
        return false;
    end if;
    insert into public.foro_mails (tipo, destinatario_id, objetivo_id) values (p_tipo, p_destinatario, p_objetivo);
    delete from public.foro_mails where created_at < now() - interval '30 days';
    return true;
end;
$$;

-- Consulta mínima para que el plan gratis no pause el proyecto por inactividad.
create or replace function public.foro_ping()
returns integer
language sql
security definer
set search_path = ''
as $$ select count(*)::integer from public.foro_foros where estado = 'activo'; $$;

-- ---------------------------------------------------------------------
-- 8. PERMISOS DE FUNCIONES: nadie las ejecuta salvo service_role
-- ---------------------------------------------------------------------
do $$
declare f record;
begin
    for f in
        select p.oid::regprocedure as sig
          from pg_proc p join pg_namespace n on n.oid = p.pronamespace
         where n.nspname = 'public' and (p.proname like 'foro\_%' or p.proname like '\_foro\_%')
    loop
        execute format('revoke all on function %s from public, anon, authenticated', f.sig);
        execute format('grant execute on function %s to service_role', f.sig);
    end loop;
end $$;

commit;
