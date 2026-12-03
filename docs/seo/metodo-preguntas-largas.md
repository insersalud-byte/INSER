# Método SEO: preguntas largas (Inser Salud)

Adoptado en diciembre de 2026, a partir del core update de Google de ese mes, que mejora cómo se entienden las búsquedas largas y complejas. Basado en el "prompt maestro" publicado por tododeia.com, adaptado a Inser. No usa plugins externos.

## Cuándo usarlo
- Antes y después de cada core update de Google (guardar el export previo como "antes").
- Cada 3 meses como revisión de contenido.
- Cuando se arme contenido nuevo para la web (productos, alquileres, preguntas frecuentes).

## Entradas
- Export de Search Console (Rendimiento > Consultas, últimos 3 meses) con columnas consulta, clics, impresiones, CTR y posición. Guardarlo en `docs/seo/exports/AAAA-MM-DD-consultas.csv`.
- El código del sitio (este repositorio).
- Negocio: venta y alquiler de equipos médicos respiratorios (CPAP, BiPAP, concentradores de oxígeno, máscaras e insumos). Venta con envío a todo el país y alquiler en Córdoba.

Filtro para consultas de 4+ palabras en Search Console (regex): `^\S+(\s+\S+){3,}$`

## Pasos
1. **Inventario**: cantidad de búsquedas de 4+ palabras, impresiones totales y cuántas están en posición mayor a 10. Si faltan columnas, frenar y avisar.
2. **Agrupar**: juntar las búsquedas que piden lo mismo y escribir cada grupo como lo preguntaría un cliente. Separar intención de compra, alquiler e información.
3. **¿Quién responde?**: revisar las páginas del sitio y marcar cada grupo como RESPONDIDA, A MEDIAS o SIN RESPUESTA. Si una página ya se lleva la mayoría de los clics de esa búsqueda, marcarla NO SE TOCA.
4. **Priorizar y frenar**: tabla con pregunta, impresiones, posición promedio, estado, página destino y motivo. Priorizar posiciones 8 a 30. **Esperar a que Sergio elija los grupos.**
5. **Redactar (solo lo elegido)**: la pregunta como H2/H3; respuesta directa en las primeras 40-60 palabras y después el detalle; indicar dónde va y qué enlace interno lleva. Solo datos del sitio o que dé Sergio; si falta un dato, poner `[TODO: dato]`.
6. **Entrega**: todo en `docs/seo/preguntas-largas-AAAA-MM.md` con la lista de `[TODO]`. Nada se publica sin aprobación.

## Reglas
- No publicar, no editar páginas en vivo, no cambiar títulos ni metas de páginas que ya traen clics.
- No borrar ni fusionar páginas.
- No prometer posiciones ni tráfico.
- Durante el despliegue de un core update (unas 2 semanas) no hacer cambios apurados; medir con Search Console cuando termine.
- Contenido de salud: no inventar precios, requisitos ni indicaciones médicas. Respetar lo que ya responde Santi (la compra de CPAP no trae máscara, el alquiler en Córdoba sí; atención de 8 a 20 hs, sin guardia ni urgencias; precio de alquiler solo por WhatsApp +54 9 351 206-5320).
- Las respuestas nuevas de preguntas frecuentes también pueden alimentar la base de conocimiento de Santi.
