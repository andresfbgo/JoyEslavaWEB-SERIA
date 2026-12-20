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
