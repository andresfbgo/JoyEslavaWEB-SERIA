# Radio Joy: selección musical, experiencia móvil y publicación en Netlify

**Fecha:** 2026-12-21  
**Repositorio:** [JoyEslavaWEB-SERIA](https://github.com/andresfbgo/JoyEslavaWEB-SERIA)  
**Rama:** `codex/hardening-radio-chat`  
**PR de trabajo:** [#1](https://github.com/andresfbgo/JoyEslavaWEB-SERIA/pull/1)  
**Estado de publicación:** desplegada en Netlify Drop el 2026-12-21; primero privada y después pública por autorización expresa de Andres.

## Resumen

Esta entrega completa la selección editorial de Radio Joy en las cinco emisoras, mejora los controles en móvil y deja registrada la publicación de la web. Los temas añadidos son recomendaciones curadas por estilo; no se atribuyen a sesiones o feeds oficiales. La página desplegada se comprobó en la URL de Netlify y sus rutas principales abren la página esperada.

La web está en [https://resonant-jelly-145d69.netlify.app/](https://resonant-jelly-145d69.netlify.app/). La visibilidad empezó como privada y el 2026-12-21 Andres autorizó cambiar el proyecto a público. Netlify confirmó “Your project is public”; la portada cargó al recargar.

## Archivos de código afectados

### `web/radio.html`

Es la página autónoma de Radio Joy que se entregó en el paquete estático de Netlify. Se añadieron 13 canciones a `STATIONS`, con su URL canónica `https://open.spotify.com/track/<id>`, y metadatos de lote:

```js
{ title: "DILUVIO", artist: "Rauw Alejandro",
  url: "https://open.spotify.com/track/2kz1YOhJiNubjigR1gB1VX",
  fresh: true, feedBatch: 2 }
```

El lote se combina con las listas locales una sola vez. La página usa el marcador `je-radio-feed-seeds-v2`; conserva `je-radio-v1` como almacén de listas de la versión monolítica. El número del lote se mantiene en `FEED_SEED_BATCH`, para poder introducir una futura tanda sin reutilizar un marcador permanente que bloquee canciones nuevas.

La identidad de una canción se compara primero por ID de Spotify. Si no hay IDs válidos, se compara título y artista normalizados (minúsculas, sin diacríticos y sin conectores comunes como “feat.”). Así se evita duplicar una sugerencia que ya estaba en la lista con título o créditos ligeramente distintos.

- **Primera visita / sin lista guardada:** se crea la lista base, se incorpora el lote 2 y se guarda el marcador.
- **Visitante con lista previa:** se cargan sus temas guardados; se agrega cada tema del lote 2 que no exista y se conserva el resto.
- **Visitas posteriores:** el marcador evita volver a incorporar el lote.
- **Tema eliminado manualmente:** no reaparece en visitas posteriores porque el lote ya está marcado como procesado.
- **Límite y fallos de almacenamiento:** se mantiene el almacenamiento local; las excepciones de `localStorage` no detienen el reproductor.

La validación de enlaces solo admite URI `spotify:track:<22 caracteres>` o HTTPS en el host exacto `open.spotify.com`, con rutas `/track/<id>` o `/embed/track/<id>` (incluyendo prefijo `intl-...`). Se rechazan credenciales en URL, otros hosts y esquemas arbitrarios. Para el reproductor se construye el embed desde el ID validado; no se introduce HTML aportado por la persona usuaria en el iframe.

### `web/data/stations.json` y `web/js/radio.js`

La variante modular tiene el mismo catálogo de cinco emisoras y los mismos 13 IDs. El JSON marca las canciones nuevas como `seedBatch: 2`. El módulo usa su propio esquema de almacenamiento (`radio-joy-v1` heredado y `radio-joy-v2` actual) y un marcador `radio-joy-seeds-v2`; estos nombres son independientes de los de la página monolítica. La función `spotifyId()` valida el host y la forma de la URL; `cleanTrack()` limita los campos a 120 caracteres y exige un ID de pista.

El reproductor modular reconstruye el iframe como `https://open.spotify.com/embed/track/<id>`. Las listas se normalizan y deduplican por ID antes de guardarlas. El código de la página Netlify usa la implementación monolítica; el módulo se mantiene actualizado como fuente alternativa editable y no se carga desde esa página.

## Canciones añadidas

Todas las canciones listadas aquí son **sugerencias editoriales añadidas para completar el dial**. No se presentan como canciones confirmadas en reels, sesiones o playlists oficiales.

| Emisora | Título | Artista | ID de Spotify |
| --- | --- | --- | --- |
| Cocoteo FM | Desesperados | Rauw Alejandro, Chencho Corleone | `6ZOcbKub95XSDESsKKuH41` |
| Cocoteo FM | DILUVIO | Rauw Alejandro | `2kz1YOhJiNubjigR1gB1VX` |
| BellaqueoLab | Rakata | Wisin & Yandel | `6G0UhxbDja4XhPN6ULxLEA` |
| BellaqueoLab | Noche de Entierro | Daddy Yankee, Wisin & Yandel, Zion, Héctor “El Father”, Tonny Tun Tun | `6ksWMnPcHNyNoNf3y1BQCO` |
| Latido Latino | Si Antes Te Hubiera Conocido | KAROL G | `6WatFBLVB0x077xWeoVc2k` |
| Latido Latino | La Bachata | Manuel Turizo | `5ww2BF9slyYgNOk37BlC4u` |
| La Ola | Take on Me | a-ha | `3aNOawvuX2zhTue38CfItP` |
| La Ola | Sweet Dreams (Are Made of This) — 2005 Remaster | Eurythmics, Annie Lennox, Dave Stewart | `1TfqLAPs4K3s2rJMoCokcS` |
| La Ola | Everybody Wants To Rule The World | Tears For Fears | `549uy0XS5ENJYUW8I2cWCL` |
| La Ola | Blue Monday — 2016 Remaster | New Order | `7GxbWy5vhNxm3pBddf8rmA` |
| La Ola | A Little Respect | Erasure | `2RVQIq7bLi4Eu6xHPyQ46t` |
| La Beata | Where You Are | John Summit, HAYLA | `3pUz2qJe5nqZemi3hhIxMk` |
| La Beata | Rhyme Dust | MK, Dom Dolla | `59QDyqLww2pxyg9ijOPO7f` |

Los temas existentes de la radio no se reemplazaron. Tras el lote, los conteos de la página son Cocoteo FM: 3; BellaqueoLab: 5; Latido Latino: 4; La Ola: 5; La Beata: 6.

## Ajustes responsive

En el bloque `@media (max-width:560px)` de `web/radio.html`:

- La fila de emisoras pasa a desplazamiento horizontal táctil con `scroll-snap-type: x mandatory`, inercia de desplazamiento móvil y tarjetas de ancho fijo. L1/R1 siguen permitiendo cambiar de emisora.
- Apagar, L1 y R1 reciben un área mínima de 44 × 44 px.
- La altura de Spotify pasa de 152 a 168 px en móvil; el estado sin canción usa la misma altura.
- Los controles de pista pasan a una cuadrícula: “Escuchar la emisora” ocupa la primera fila completa; anterior y siguiente quedan en la segunda.
- Las canciones de la lista reciben más área táctil y sus botones de reproducción pasan a 40 × 40 px.
- Los campos del formulario se elevan a 44 px de altura mínima.
- Se conserva el formato y diseño de escritorio fuera del breakpoint móvil.

La modificación es CSS responsive; no cambia el modelo de datos, el orden del dial ni el comportamiento de teclado/escritorio.

## Paquete de Netlify y publicación

El proyecto existente `resonant-jelly-145d69` se publicó con **Netlify Drop**, no mediante un enlace Git continuo. Se generó un directorio estático con los ocho HTML de la web (`index`, `agenda`, `carta`, `informacion`, `plan`, `radio`, `sala`, `vip`), la carpeta `assets/` y `_headers`. El ZIP de despliegue tiene las páginas en la raíz del archivo, no dentro de una carpeta superior. Se excluyeron el borrador editorial de portada y el informe interno de revisión.

El paquete preparado localmente fue `outputs/netlify-site/`; el archivo de transferencia fue `outputs/joy-eslava-site.zip`. Son artefactos locales de publicación, no se añadieron al repositorio. La página inicial y las rutas `/agenda`, `/radio`, `/plan`, `/sala`, `/vip`, `/carta` e `/informacion` se abrieron tras el despliegue y mostraron el contenido esperado. En `/radio` se observaron las cinco emisoras y sus conteos nuevos.

La regla `web/_headers` se incluyó como `_headers` en la raíz del paquete. Contiene X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy y una CSP con los hosts de Spotify, YouTube y Google Maps que la web necesita. La comprobación de rutas no demuestra por sí sola que todas las cabeceras estén activas en las respuestas; antes de afirmar eso como verificado hay que inspeccionar una respuesta HTTP real en el despliegue. Esta diferencia queda registrada para no confundir “archivo incluido” con “cabecera comprobada”.

Para repetir una publicación manual desde el panel: actualizar el paquete estático, comprimir **el contenido** del directorio (no el directorio padre), abrir el proyecto de Netlify, ir a la zona de carga «Already built it?» y seleccionar el ZIP o la carpeta. Netlify Drop publica el artefacto recibido. Como el proyecto no está conectado a GitHub, los siguientes commits del repo no se despliegan automáticamente. Para habilitar despliegue continuo habría que configurar la conexión del proyecto con el repositorio y escoger explícitamente la rama correcta. La rama de esta entrega es `codex/hardening-radio-chat`; el PR #1 no se debe confundir con una fusión a `main`.

## Netlify y sus funciones de IA

El panel mostrado durante la publicación tenía un bloque “Work with an AI agent” con **Google Antigravity (Gemini 3.8 Flash)** seleccionado. El mismo bloque indicaba que el agente publica cambios en un preview y que la versión live no cambia con esa acción. Por tanto:

- Netlify ofrece herramientas de IA en el dashboard, según la cuenta/plan y la configuración del equipo.
- El agente de Netlify puede ayudar a crear o modificar código y presentar un preview.
- La web publicada no contiene un chatbot ni una llamada a Gemini por tener Netlify AI disponible.
- El despliegue de esta entrega se hizo con Netlify Drop; no se ejecutó el agente de Gemini de Netlify.

## Comprobaciones y límites

- Los 13 IDs nuevos aparecen tanto en el HTML autónomo como en `web/data/stations.json`.
- Se parsearon los tres scripts inline de `web/radio.html` con `node:vm.Script`: cero errores de sintaxis.
- Se comprobó en el navegador la portada, Radio Joy y las siete rutas listadas arriba; ninguna mostró una página 404 y la página de radio reflejó los temas añadidos.
- No se ejecutó una suite automatizada de pruebas.
- La reproducción efectiva de cada tema en una cuenta Spotify no se comprobó con audio; la verificación fue de estructura, IDs, embeds configurados y contenido renderizado.
- Los headers se incluyeron pero faltó consultar una respuesta HTTP para confirmar su aplicación efectiva.
- El proyecto es público y Netlify sigue usando un deploy manual. No hay un dominio propio conectado ni despliegue continuo por commit.

## Referencias

- [Radio Joy autónoma](../web/radio.html)
- [Catálogo modular](../web/data/stations.json)
- [Módulo modular](../web/js/radio.js)
- [Cabeceras para hosting estático](../web/_headers)
- [Crear despliegues en Netlify](https://docs.netlify.com/deploy/create-deploys/)
- [Funciones de IA de Netlify](https://docs.netlify.com/build/build-with-ai/manage-ai-for-your-team/manage-ai-features/)
