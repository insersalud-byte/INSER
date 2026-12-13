-- Foros iniciales: el general y el de Ventilación mecánica abren primero (piloto).
-- Los otros 8 quedan programados en estado "proximo" (no se ven) hasta que Sergio los abra
-- desde el panel de moderación (botón "Abrir foro", solo admin).
insert into public.foro_foros (slug, tipo, ebook_slug, titulo, descripcion, estado, orden) values
 ('general', 'general', null, 'Foro general de la Academia',
  'Preguntas y charlas que no son de un ebook en particular: formación, guías, organización del servicio.', 'activo', 1),
 ('ventilacion-mecanica', 'ebook', 'ventilacion-mecanica', 'Ventilación mecánica',
  'Dudas y casos sobre el ebook de ventilación mecánica.', 'activo', 10),
 ('ventilacion-no-invasiva', 'ebook', 'ventilacion-no-invasiva', 'Ventilación no invasiva',
  'Dudas y casos sobre el ebook de ventilación no invasiva.', 'proximo', 11),
 ('alto-flujo', 'ebook', 'alto-flujo', 'Oxigenoterapia nasal de alto flujo',
  'Dudas y casos sobre el ebook de alto flujo.', 'proximo', 12),
 ('oxigenoterapia', 'ebook', 'oxigenoterapia', 'Oxigenoterapia',
  'Dudas y casos sobre el ebook de oxigenoterapia.', 'proximo', 13),
 ('apnea-del-sueno', 'ebook', 'apnea-del-sueno', 'Apnea del sueño',
  'Dudas y casos sobre el ebook de apnea del sueño.', 'proximo', 14),
 ('ventilacion-neuromuscular', 'ebook', 'ventilacion-neuromuscular', 'Ventilación en enfermedades neuromusculares',
  'Dudas y casos sobre el ebook de ventilación neuromuscular.', 'proximo', 15),
 ('extubacion-decanulacion-deglucion', 'ebook', 'extubacion-decanulacion-deglucion', 'Extubación, decanulación y deglución',
  'Dudas y casos sobre el ebook de extubación, decanulación y deglución.', 'proximo', 16),
 ('rehabilitacion-pulmonar', 'ebook', 'rehabilitacion-pulmonar', 'Rehabilitación pulmonar',
  'Dudas y casos sobre el ebook de rehabilitación pulmonar.', 'proximo', 17),
 ('imagenes-respiratorias', 'ebook', 'imagenes-respiratorias', 'Diagnóstico por imágenes respiratorias',
  'Dudas y casos sobre el ebook de imágenes respiratorias.', 'proximo', 18)
on conflict (slug) do nothing;
