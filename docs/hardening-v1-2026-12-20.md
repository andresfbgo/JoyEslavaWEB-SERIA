# Cambios de estabilidad sobre la V1 real

**Fecha:** 2026-12-20  
**Rama:** `codex/hardening-radio-chat`

La fuente editable unida está en `web/joy-eslava-editable.html`. Se generó concatenando los ocho bloques de `web-real-bloques/COMO-UNIR.md`. Los ocho bloques originales no se modificaron; siguen siendo la referencia íntegra de la exportación de Muse. Esta copia es el punto de trabajo editable para proponer los siguientes cambios sobre la V1.

## Ajustes incluidos

- **Radio:** Spotify requiere HTTPS, host exacto `open.spotify.com` e ID de 22 caracteres. YouTube acepta hosts oficiales exactos y IDs de vídeo de 11 caracteres; los embeds se reconstruyen en `youtube-nocookie.com`. Los campos de título/artista se recortan a 120 caracteres, las URL a 2.048 y las pistas locales a 150 por estación. El almacenamiento local excesivo se descarta y se recuperan las listas semilla.
- **Chat:** límite de 500 caracteres tanto en el campo como en el envío.
- **Vídeos:** se invalidan respaldos Blob pendientes al cambiar de vídeo, se revocan las Blob URL al liberar el vídeo y se limpian al salir de la página.

## Revisión

Se comprobó estáticamente que las funciones están en el HTML unido y que la nueva copia quedó subida a esta rama. No se publicó en Muse ni se alteraron los bloques fuente. Queda pendiente comprobar reproducción real en navegadores, sobre todo Safari móvil y los embeds de Spotify/YouTube, antes de integrar o republicar.


## Aligerado del HTML para móvil

- La copia unida bajó de 31.046.489 a 9.289.235 caracteres al sacar los ocho MP4 incrustados (unos 21,8 MB de Base64) del documento.
- Los ocho vídeos están en `web/assets/media/video-*.txt`. Los fragmentos se piden y unen solo cuando se pulsa reproducir; se mantienen los pósteres y la liberación de Blob URL.
- La página sigue teniendo imágenes Base64 incrustadas. Se pueden optimizar después como segunda pasada, con especial cuidado para el hero, la radio, la galería y las previsualizaciones.
- Para un hosting estático se debe publicar la carpeta `web/` completa, incluidos sus medios; no solo el HTML.

La exportación original de `web-real-bloques/` permanece intacta. Esta versión ligera está en una rama de revisión y aún no se ha conectado ni publicado en Netlify.


## Preparación de hosting propio

- `netlify.toml` sirve la carpeta `web/` y dirige la raíz a `joy-eslava-editable.html`; no ejecuta compilación ni publica por sí solo.
- `web/_headers` ahora coincide con los servicios que usa esta V1 (scripts/estilos inline, CDN, fuentes, tiles, Spotify/YouTube y mapa) y conserva las cabeceras de protección.
- Queda un clip de audio de unos 250 KB y las imágenes incrustados en el HTML; una segunda pasada puede aligerarlos. El ahorro principal ya aplicado corresponde a los ocho vídeos de la galería.
- No se ha conectado una cuenta Netlify, publicado allí ni cambiado la dirección pública de Muse.


## Primera pasada visual

- Se añadió `web/assets/css/joy-editorial-refine.css`, enlazada desde la copia de trabajo HTML.
- La agenda usa filas editoriales horizontales y las zonas/pasos VIP eliminan paneles cuadrados; se compactan en móvil para reducir desplazamiento.
- Se retiró `web/assets/media/video-02.mp4.txt`, duplicado completo no referenciado por el reproductor.
- La rama se mantiene como borrador para revisión. La publicación y la comprobación en dispositivos reales quedan pendientes.

- La raíz de Netlify sirve ahora `web/index.html`: portada con degradado, CTA y cuatro accesos a agenda, radio, sala y VIP. Los accesos apuntan por ahora a las secciones reales de la página completa `joy-eslava-editable.html`; no se ha duplicado la radio ni inventado contenido.

- Se crearon páginas interiores independientes: `agenda.html` (eventos y calendario), `radio.html`, `sala.html` (fotos y vídeos) y `vip.html` (selector, plano y solicitud). Comparten cabecera y enlaces de navegación; la portada enlaza a estas rutas.
- El selector ES/EN de la portada guarda preferencia local y cambia el idioma del texto de inicio. Se redujo el espacio superior en móvil.
- El calendario reutiliza los flyers ya incrustados en las tarjetas; así no depende de rutas de flyers que no existen en el repositorio.

- Se amplió la navegación con páginas de Diseño tu noche/Pase privado, Carta e Información (normas, ubicación, FAQ y legal). Agenda tiene salto visible a calendario; Sala enlaza fotos y vídeos; VIP enlaza el plano oficial y el plano 2D. La portada mantiene los cuatro destinos principales y ofrece los accesos secundarios debajo.
- La vista previa local incluye las 28 piezas de vídeo, por lo que los botones no quedan apuntando a recursos ausentes.

- Pase privado: `plan.html` incorpora las sesiones futuras de Agenda como fuente de datos; antes el selector quedaba vacío al no existir `#eventGrid` en esa página.

- Pase privado: cada sesión transporta la imagen de su flyer al canvas. Si no tiene imagen, o falla al cargar, se conserva el fondo genérico; los cambios rápidos de sesión invalidan la imagen anterior para evitar que aparezca el flyer equivocado.
