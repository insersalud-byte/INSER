-- Índices para las claves foráneas que marcó el control de rendimiento de Supabase (14/12/2026).
create index if not exists foro_foros_propuesto_por_idx on public.foro_foros (propuesto_por);
create index if not exists foro_foros_revisado_por_idx on public.foro_foros (revisado_por);
create index if not exists foro_moderacion_moderador_idx on public.foro_moderacion (moderador_id);
create index if not exists foro_reportes_respuesta_idx on public.foro_reportes (respuesta_id);
create index if not exists foro_reportes_resuelto_por_idx on public.foro_reportes (resuelto_por);
create index if not exists foro_reportes_tema_idx on public.foro_reportes (tema_id);
create index if not exists foro_temas_marcada_idx on public.foro_temas (respuesta_marcada_id);
