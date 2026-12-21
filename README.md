# README — Web Joy Eslava V1 (para ChatGPT)

> Documento de traspaso escrito por Muse el 2026-12-20 a petición de Andres, para que ChatGPT continúe el trabajo sin perder contexto. Todo lo que sigue está verificado en la web, en Fourvenues o dado por Andres; lo no verificado va marcado como pendiente. No contiene secretos ni precios internos.

## 1. Qué es y quién manda

- Web promocional de **Joy Eslava (Teatro Eslava)**, C/ del Arenal 11, Madrid, Metro Sol. Parking Plaza de las Descalzas. Club 00:00–06:00 tras el teatro.
- Propietario del proyecto: **Andres** (promoción, reservas VIP, listas y entradas anticipadas). Habla español, tono directo y breve. Decide él; la IA propone y ejecuta.
- Objetivo comercial: cerrar grupos y mesas, empujar **lista y entrada anticipada** (en taquilla es más caro y Andres no factura ahí), no solo VIP: también público general.
- Contacto que muestra la web: WhatsApp/teléfono **658 275 490**, correo joyeslavareservas@gmail.com, Instagram **@joyeslavareservas**, entradas en `site.fourvenues.com/es/andresfbgo`.

## 2. Reglas duras (no romper nunca)

1. La discoteca es **Joy Eslava**, nunca «EnJoy Eslava» en piezas creadas por la IA («EnJoy» es juego de palabras de flyers originales de la sala).
2. Se trabaja siempre la **V1** (espacio `joy-eslava`). La V2 editorial (`joy-eslava-v2-editorial`) solo si Andres la pide expresamente.
3. **Sin precios de entradas ni de mesas** en la web ni en Instagram, tampoco «desde X €». Botones: «Entradas aquí» a la ficha Fourvenues de cada sesión y «Mesas por WhatsApp». Única excepción: la carta de botellas sí lleva precios.
4. No inventar precios, promociones, edad mínima ni dress code si no están en el flyer o no los da Andres. Edad mínima sin confirmar (Fourvenues mezcla +21/+18): la web dice «confírmala por WhatsApp antes de comprar».
5. Nochevieja enlaza principalmente a la ficha Bellaqueo **O5OS** (la barata) y secundariamente a **VSI9**, sin mostrar precios ni borrar ninguna ficha.
6. Diseño fino/elegante, nada de plantilla genérica de IA: sin degradados morados/azules, sin héroe genérico, sin tarjetas idénticas, sin emojis. Tipografía romana (Cinzel/Trajan/Cormorant, como el logo JOY/ESLAVA) solo en títulos; cuerpo en sans limpia (Manrope). Paleta: obsidiana/negro, marfil, dorado en líneas finas.
7. Foto de gente/fiesta primero; flyer solo para evento clave. Si una tarjeta no tiene flyer exacto de ese día, lleva la pieza elegante negra/dorada «JOY / Joy Eslava», nunca el flyer de otro día.
8. Distribución: enlace directo en el perfil de Instagram, no Google. Sin cookies/CMP ni rastreadores al abrir; el mapa de Google carga solo al tocar.
9. Estimador/divisor de grupo con importes: fuera de la vista pública desde el 2026-12-18 hasta que Andres diga otra cosa.
10. Cada historia de Instagram lleva texto impreso «TICKETS · site.fourvenues.com/es/andresfbgo» en pastilla negra y sticker clicable directo a la ficha del día, sin tapar fecha ni texto clave.

## 3. Enlace público y estado de publicación

- Enlace público V1: https://muse.ai/s/joy-eslava-xlg6xeigyxp0yxv/ziAdW1Qk4KjKsJ2gVIzlFH4vegNJTZ-0xuSsmlb8hE8
- Está en las biografías de **@joyeslavareservas** (comercial) y **@andresfbgo** (personal) como «JOY ESLAVA · WEB», conservando los demás enlaces (Fourvenues y, en la personal, SIXT).
- El enlace sirve la última versión compartida; las ediciones solo llegan al público cuando se vuelve a compartir en la misma URL, y cada publicación necesita aprobación de Andres.
- Estado a 2026-12-20 noche: la agenda de domingos y los vídeos sí están publicados en el enlace. La **Radio Joy** y el arreglo del botón «Reproducir» de vídeos están hechos y probados en la copia de trabajo, **pendientes de que Andres diga «publícalo»**.
- Andres preguntó si la web puede mostrarse sin la franja de Muse: en un enlace de Muse no se puede quitar; la alternativa es exportar a hosting propio con enlace limpio. Decisión pendiente.

## 4. Estructura actual de la V1 (secciones)

1. **Hero** oscuro elegante (palcos dorados en penumbra, velo negro tras el texto) con bloque «próxima noche» dinámico según la agenda.
2. **Agenda / sesiones**: tarjetas por sesión con flyer exacto o pieza JOY, filtros y buscador, botón «Entradas aquí» a su ficha y «Mesas por WhatsApp». Calendario mensual legible en móvil.
3. **Radio Joy** (nuevo 2026-12-20, ver sección 6).
4. **Vídeos**: 8 vídeos promocionales verticales con portada, sin autoplay, botón grande «Reproducir» (arreglo 2026-12-20: en iPhone tocar la portada no arrancaba; ahora el botón pone src directo, load() y play(), con descarga de respaldo si el streaming no arranca y reintento si falla). Solo suena un vídeo a la vez. ES/EN.
5. **Fotos**: galería con vista ampliada (lightbox), fotos reales sin etiquetar sesión; preparada para añadir las mejores de cada sesión.
6. **VIP en 4 pasos** + vista desde tu mesa (POV 3D) + WhatsApp estructurado con la mesa elegida.
7. **Mapas de mesas**: 2D de zona, «Mapa de la sala 2D» y mapa **3D** con 54 mesas según plano oficial (planta baja escenario/pista, Planta 1 mesas 1xx, Planta 2 mesas 2xx, sala oval). Ojo: suele haber más mesas que las del plano; nunca presentar 54 como total exacto. Sin precios en los mapas.
8. **Carta de botellas** con precios: 74 referencias. Combinados orientativos: Nacional 14 €, Reserva 18 €, Gran Reserva 28 €, Extra Premium 48 €. Chupitos 8/14 €, shishas 50 €. Fuente: `workspace/joy-eslava/carta-botellas-precios.md`. Pendiente: Andres debe confirmar si «Santa Teresa 1976» y «Don Julio Silver Reposado» son erratas de la carta.
9. **Chat de ayuda** determinista, **54 intents** ES/EN, botón «Ayuda» dorado visible en el dock móvil. Solo responde datos verificados; si no sabe, deriva a WhatsApp 658 275 490.
10. **FAQ** visible ES/EN con datos verificados y datos estructurados Schema.org (NightClub + eventos + FAQ).
11. **Concierge «Diseña tu noche»** en 3 toques ES/EN, **pase privado** 9:16 descargable con .ics, **lookbook «Estilo de acceso»** (Aprobado/Evitar) y cápsula sonora solo donde hay audio real (Bellaqueo).
12. **«Cómo llegar»**: Metro Sol, parking Plaza de las Descalzas, mapa que carga al tocar.
13. **ES/EN total** con un botón que traduce toda la web sin bloques duplicados. Pueden quedar aria-labels sin traducir en EN (pendiente menor).
14. Legal breve sin [COMPLETAR]; sin banner de cookies (retirado el 2026-12-15 a orden de Andres).

### Datos fijos de ayuda que usa la web
- Lista gratis todos los días excepto días excepcionales/especiales.
- Copa básica 14 €; refresco/agua 8 €; suplemento 1 € si lleva Red Bull; ropero 3 €, tarjeta y efectivo.
- Dress code formal/elegante: prohibidos pantalones cortos o rotos, chándal, ropa deportiva y zapatillas de correr; evitar gorras puestas.

## 5. Agenda verificada en Fourvenues (2026-12-20)

Comprobado en la página pública de Andres (`site.fourvenues.com/es/andresfbgo/events`): **15 fichas, 14 sesiones distintas** hasta el 2027-01-07. Nochebuena tiene dos fichas (J069 y 81KG) para la misma sesión; la web usa J069 y no duplica. **Ahora abren los domingos**, pero no hay domingo 27 dic ni 3 ene publicados: no inventarlos.

| Fecha | Sesión | Horario | Ficha |
|---|---|---|---|
| Dom 20 dic 2026 | Tardeo Million Dollar Retro | 17:00–23:00 | 0E7P |
| Dom 20 dic 2026 | Domingo La Beata | 23:00–05:30 | AQ4E |
| Mar 22 dic 2026 | Martes Joy Eslava | 00:00–05:30 | AH3U |
| Mié 23 dic 2026 | Miércoles Joy Eslava | 23:00–05:30 | NR5C |
| Jue 24 dic 2026 | Nochebuena | 01:00–05:30 | J069 (duplicada 81KG) |
| Vie 25 dic 2026 | Tardeo de Navidad 80s/90s | 18:30–23:30 | E1DC |
| Vie 25 dic 2026 | Viernes Joy Eslava | 00:00–05:30 | 6ETF |
| Vie 25 dic 2026 | BellaqueoLab | 00:00–05:30 | UNG9 |
| Sáb 26 dic 2026 | Sábado Joy Eslava | 00:00–05:30 | 87CQ |
| Mié 30 dic 2026 | Miércoles Joy Eslava | 23:00–05:30 | QXVH |
| Jue 31 dic 2026 | Nochevieja | 01:00–07:00 | O5OS principal, VSI9 secundaria |
| Vie 1 ene 2027 | Viernes Joy Eslava | 00:00–05:30 | 8MYT |
| Jue 7 ene 2027 | Jueves Joy Eslava | 00:00–05:30 | KKB1 |

URL de cada ficha: `https://site.fourvenues.com/es/andresfbgo/events/<CÓDIGO>`.
Flyers exactos ya en la web: Million Dollar y La Beata del 20, Nochevieja dorado. Los flyers nuevos de Fourvenues no siempre se pueden descargar (su CDN devolvió 404 el 20 dic); si falta el exacto, pieza JOY negra/dorada.

Códigos históricos de diciembre ya pasados (referencia): 15 Chargerrr 6SES, 16 CZ0P, 17 Cocoteo L33L, 18 8ZWP + Bellaqueo VN46, 19 827J + Latido RJ9M.

## 6. Radio Joy (emisora funcional, 2026-12-20)

Idea de Andres, estilo dial de radio de GTA VI: **no es un vídeo**, es una emisora funcional dentro de la web.

- Fondo: imagen del teatro con palcos y letrero JOY ESLAVA que pasó Andres; dial funcional montado encima con VEHÍCULO/RADIO/ON DEMAND, APAGAR, L1/R1 y nombre de emisora debajo.
- **5 estaciones** con su logo: Cocoteo FM, BellaqueoLab, Latido Latino, La Ola y La Beata.
- Canciones con **embed oficial de Spotify**: 152 px en escritorio y 168 px en móvil. Al añadir, el formulario recomienda Spotify y acepta enlace de compartir, embed y URI `spotify:track:…`.
- Se pueden **añadir y borrar canciones por estación** y restablecer listas. Guardado en **localStorage del navegador de cada visitante**, por estación, con migración que no duplica ni borra lo añadido.
- **Decisión pendiente de Andres**: si las canciones que él añada desde su navegador deben verse para todo el mundo. La semilla editorial sí se despliega para todas las personas al actualizar la web; las adiciones manuales siguen en el `localStorage` de cada navegador. Sin integrar Spotify API ni sincronización automática de playlists.
- Temas base identificados en sesiones y feeds (separados de las sugerencias editoriales):
  - Cocoteo FM: «Todo de Ti» — Rauw Alejandro.
  - BellaqueoLab: «Siente el Boom» — Tito El Bambino ft. Randy; «Pa' que retozen» — Tego Calderón; «Como Antes» — Yandel ft. Wisin.
  - Latido Latino: «BbY WOW» — Karol G, Judeline, rusowsky; «La Mudanza (Tech House)» — Tom Gasco.
  - La Beata: «Masud» — Aaar, Dj Jean Paredes; «Taka Ta» — GOLDBAUM; «Mirror» — PaulWetz; «AYE AYA» — Travmkind.
- Sugerencias editoriales añadidas para completar el dial (no atribuidas a feeds): Cocoteo FM: «Desesperados», «DILUVIO»; BellaqueoLab: «Rakata», «Noche de Entierro»; Latido Latino: «Si Antes Te Hubiera Conocido», «La Bachata»; La Ola: «Take on Me», «Sweet Dreams», «Everybody Wants To Rule The World», «Blue Monday», «A Little Respect»; La Beata: «Where You Are», «Rhyme Dust».
- Los 13 temas editoriales se insertan una sola vez en las listas guardadas existentes mediante una marca de versión por lote; no reaparecen si el visitante los elimina. Los enlaces admiten solo URI de canción de Spotify válidas.
- Material relacionado fuera de la web: reel dial GTA v2 (70 s, 10 estaciones), dial ajustado v3 (30 s, 5 estaciones), 5 vídeos «click» por sesión y pack de publicación, en `workspace/instagram/reels/gta-radio-joy/`. Sin publicar; Andres valida canciones y orden.

## 7. Historial resumido

- **2026-12-09**: auditoría aplicada (mapa 3D 54 mesas, chat por palabra completa, menú móvil, cuenta atrás). ZIP modular de Gemini guardado sin tocar hasta que Andres diga (assets/flyers vacía, dominio placeholder en 17 sitios).
- **2026-12-14**: Sprint web + Upgrade Pro aplicados a la V1 a orden de Andres: sin precios, hero próxima noche, VIP 4 pasos, chat 54 intents, carta 74 referencias, Fotos, 5 piezas de diferenciación, FAQ ES/EN, tipografía elegante. V2 editorial creada como propuesta independiente, sin el bloque funcional.
- **2026-12-15**: regla «siempre V1»; pieza JOY en tarjetas sin flyer; fuera cookies/CMP; hero oscuro; mesas 3D más separadas; enlace en perfil, no Google.
- **2026-12-18**: ES/EN total, «Cómo llegar», mapas 2D, calendario móvil legible, estimador fuera de la vista pública, enlace publicado y puesto en ambas biografías. Sin franja de cumpleaños (rechazada).
- **2026-12-20**: domingos en agenda desde Fourvenues, flyers exactos y apartado Vídeos publicados; Radio Joy funcional con Spotify fino y canciones de los feeds; arreglo botón «Reproducir» de vídeos. Radio y arreglo pendientes de publicar.

## 8. Archivos y rutas

- Web V1: espacio/artifact `joy-eslava` (Muse). V2: `joy-eslava-v2-editorial` (no tocar salvo orden expresa).
- Respaldo V1: `~/workspace/joy-eslava-v1-backup` y `~/workspace/joy-eslava/backup-v1/` (anterior a los últimos cambios).
- Carta: `~/workspace/joy-eslava/carta-botellas-precios.md`.
- Sprints: `~/workspace/joy-eslava/sprint-dic2026/`, `~/workspace/joy-eslava/upgrade-pro/` (cookies v2 guardadas en `upgrade-pro/cookies-v2/`).
- ZIP Gemini sin tocar: `~/workspace/joy-eslava/joy-eslava-web-produccion.zip` y `~/workspace/joy-eslava/gemini-produccion/`.
- Drive: «Material para Muse» (ahí sube Andres flyers y vídeos), carpetas Sprint Web y Upgrade Pro con auditorías, parches, JSON de eventos/carta/chat y LOG_VERIFICACION.md.
- Radio/reels GTA: `~/workspace/instagram/reels/gta-radio-joy/` (scripts reproducibles build_v2.py, build_ajustado_v3.py, build_clicks.py).

## 9. Pendientes y próximos pasos para ChatGPT

1. Publicar Radio Joy + arreglo de vídeos en el enlace cuando Andres lo apruebe; verificar después en el enlace público y en móvil.
2. Decisión de Andres: canciones de la radio visibles para todos (meterlas en la web o playlists Spotify por estación) o guardado por visitante como ahora.
3. Confirmar edad mínima oficial y, si hay dominio propio, titular legal, OG/canonical, _headers/security.txt y autoalojar fuentes/librerías (hoy CDN; CSP bloquearía GA4/Meta si se pusieran IDs).
4. Fechas según Europe/Madrid (hoy en parte hora del visitante), overflow en tablet, aria-labels EN, y evitar deriva de datos duplicados entre agenda/calendario/chat/JSON-LD.
5. Flyers exactos que falten por tarjeta y audio real para cápsulas de sesiones que no sean Bellaqueo.
6. Actualizar agenda desde Fourvenues cada semana (domingos incluidos) sin inventar sesiones no publicadas.
7. Confirmar erratas de carta (Santa Teresa 1976, Don Julio Silver Reposado).
8. Si Andres decide hosting propio: exportar, enlace limpio en ambas biografías y verificar.

## 10. Cómo trabajar con Andres

- Español, directo, breve, en lista, sin relleno. Recoge su ráfaga completa de mensajes antes de actuar; su última orden manda.
- En diseño corrige con referencia visual en la mano: aplica, enseña y verifica en móvil; no defiendas la versión anterior.
- No inventes datos variables; marca lo pendiente. Distingue lo que dice la fuente de lo que infieres.
- Verifica en la cuenta/enlace antes de afirmar que algo se publicó.
- Su cuenta personal @andresfbgo no se toca sin petición expresa para un cambio concreto. En @joyeslavareservas hay permiso permanente de publicación promocional, verificando siempre.

## 11. Código: dónde vive y cómo está organizado

### 11.1 Procedencia honesta de los fragmentos
La V1 viva es un artifact/space de Muse (`joy-eslava`); su fuente no es un repo en el workspace.
Los fragmentos de abajo son código real de las copias y sprints que alimentaron la V1:
`joy-eslava/joy-eslava-codigo-limpio.html` (2.537 líneas, 143 KB, versión legible sin base64),
`joy-eslava/sprint-dic2026/` (chat, JSON, auditorías), `joy-eslava/upgrade-pro/` (seguridad/legal/cookies),
`joy-eslava/gemini-produccion/` (paquete modular de Gemini/ChatGPT, sin tocar) y los scripts
`instagram/reels/gta-radio-joy/build_*.py`. La lógica descrita de Radio Joy/vídeos es la implementada
y probada en la V1 el 2026-12-20, reconstruida fielmente para traspaso.

### 11.2 Arquitectura V1
- HTML/CSS/JS vanilla en una página, sin framework. Secciones por `id`: `#eventos #sesiones
  #calendario #carta #reservados #sala #sala3d #vip #ubicacion`, chat `#chatFab #chatPanel
  #chatMsgs #chatForm #chatInput #chatChips`.
- Datos embebidos en JS: agenda (sesiones con código Fourvenues), `ZONES` (zonas/mesas),
  carta (74 referencias), intents del chat (54), diccionario ES/EN.
- Librerías: Three.js para mapa 3D (carga diferida), mapa de ubicación solo al tocar.
- Sin cookies/CMP/rastreadores al abrir (retirados 2026-12-15); CSP del enlace de Muse
  permite embeds oficiales de Spotify/YouTube para la radio.

### 11.3 Agenda y filtros (código real, codigo-limpio)
```js
function applyFilter(f){
  buttons.forEach(function(b){ b.setAttribute('aria-pressed',
    b.getAttribute('data-filter') === f ? 'true' : 'false'); });
  cards.forEach(function(c){
    var cats = (c.getAttribute('data-cat') || '').split(' ');
    c.hidden = !(f === 'all' || cats.indexOf(f) !== -1);
  });
}
```
Mejora posterior en V1: cada tarjeta enlaza a su ficha directa
`https://site.fourvenues.com/es/andresfbgo/events/<CÓDIGO>` (no a la página general),
Nochevieja a O5OS principal/VSI9 secundaria, eventos pasados fuera de la vista,
domingos incluidos desde el 2026-12-20 y pieza JOY negra/dorada si falta flyer exacto.

### 11.4 Mapas de mesas 2D/3D
- Datos: `ZONES[]` con `id, name, color, tables[{code}]`; chips por mesa con
  `aria-pressed`, selección múltiple, contadores libres/elegidas y solicitud por WhatsApp.
- 54 mesas del plano oficial: planta baja escenario/pista, Planta 1 códigos 1xx,
  Planta 2 códigos 2xx, sala oval. Nunca presentar 54 como total exacto.
- 3D (Three.js): rotación automática hasta primer toque (`pointerdown` una vez para parar
  el giro), tooltip por mesa, resize/orientationchange con debounce, vistas por planta.
- Errores corregidos: mesas 3D demasiado juntas (separadas 2026-12-15), mapa de ubicación
  que cargaba rastreadores (ahora solo al tocar, con fallback de imagen).

### 11.5 Chat determinista 54 intents (código real, sprint 09)
Sin IA generativa: matching por palabra completa ES/EN, gana la keyword más larga,
fallback a WhatsApp con el texto del usuario pre-rellenado.
```js
function normalizar(s){return (s||'').toLowerCase().normalize('NFD')
  .replace(/[\u0300-\u036f]/g,'');}
function contienePalabraCompleta(texto,keyword){
  const t=' '+normalizar(texto).replace(/[^a-z0-9 ]/g,' ')+' ';
  const k=normalizar(keyword).trim();
  return t.includes(' '+k+' ')||t.includes(' '+k+'s ');
}
function detectarIntent(texto,intents){
  let mejor=null,mejorLargo=0;
  for(const intent of intents)
    for(const kw of [...(intent.keywords_es||[]),...(intent.keywords_en||[])])
      if(contienePalabraCompleta(texto,kw)&&kw.length>mejorLargo){
        mejor=intent;mejorLargo=kw.length;}
  return mejor;
}
```
Intents en 4 JSON del sprint: VIP/mapa3D 15 + entradas/listas 15 + especiales dic/ene 12
+ logística 12 = 54. Cada intent: `id, keywords_es/en, respuesta_es/en, variantes,
quick_replies, cta_whatsapp, URL_Fuente_Verificada`. Error corregido el 2026-12-09:
antes matcheaba por subcadena y respondía mal; ahora palabra completa.
Regla: solo datos verificados; si no sabe, WhatsApp 658 275 490. Nunca precios de
entradas/mesas ni edad inventada.

### 11.6 ES/EN total
Un botón alterna `lang` y un diccionario traduce toda la web sin bloques duplicados
(antes había duplicados ES/EN que derivaban). Pendiente menor: aria-labels en EN.
Al añadir texto nuevo hay que añadir su clave ES y EN o quedará sin traducir.

### 11.7 Vídeos: botón «Reproducir» (arreglo 2026-12-20)
Diagnóstico: los 8 MP4 están sanos (H.264, faststart); con `preload="none"` y controles
nativos, tocar la portada en iPhone/WKWebView no arrancaba. Solución implementada:
```js
btn.addEventListener('click', async () => {
  video.src = video.dataset.src; video.load();
  try { await video.play(); }
  catch(e){ /* watchdog 5s: si no arranca, descarga blob y reproduce de memoria */ }
});
// solo un vídeo suena a la vez; estado «Cargando…»; error con reintento ES/EN
```
Sin JS quedan los controles nativos. Probado en móvil pulsando «Reproducir».

### 11.8 Radio Joy: dial, Spotify fino y localStorage (2026-12-20)
Estructura de datos por estación (semillas verificadas, ver sección 6):
```js
const RADIO = {
  cocoteo:      { nombre:'Cocoteo FM',    temas:[{titulo:'Todo de Ti', artista:'Rauw Alejandro', spotify:'3rdAz1fbUfZxYgaCviYhRo'}] },
  bellaqueolab: { nombre:'BellaqueoLab',  temas:[/* Siente el Boom, Pa' que retozen, Como Antes */] },
  latido:       { nombre:'Latido Latino', temas:[/* BbY WOW, La Mudanza */] },
  laola:        { nombre:'La Ola',        temas:[] },
  labeata:      { nombre:'La Beata',      temas:[/* Masud, Taka Ta, Mirror, AYE AYA */] },
};
```
Embed fino oficial de Spotify (152 px), como pidió Andres:
```html
<iframe src="https://open.spotify.com/embed/track/<ID>?utm_source=generator"
  width="100%" height="152" frameborder="0" loading="lazy"
  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>
```
Normalización de enlaces al añadir (acepta compartir, embed y URI):
```js
function spotifyId(url){
  const m = String(url).match(/(?:track[/:])([A-Za-z0-9]{22})/);
  return m ? m[1] : null; // spotify:track:ID y open.spotify.com/track/ID
}
```
Persistencia por visitante y migración sin duplicar ni resucitar borrados:
```js
// localStorage: lista por estación + registro de semillas ya entregadas/borradas
// - primera visita: semillas La Beata 4 / BellaqueoLab 3 / Latido 2 / Cocoteo 1 / La Ola 0
// - listas antiguas (YouTube) se migran a Spotify conservando lo añadido por el visitante
// - tema semilla borrado a mano no reaparece al recargar
```
Dial: casillas cuadradas con logo, seleccionada con marco de esquinas, L1/R1 para
moverse, VEHÍCULO/RADIO/ON DEMAND, APAGAR, fondo teatro con palcos de Andres.
Errores corregidos en el camino: casillas estiradas (`height:auto`), nombre de emisora
ilegible por regla global `aria-pressed`, YouTube sustituido por Spotify fino en todo.
Decisión pendiente: visibilidad global de canciones (sección 6).

### 11.9 Seguridad y cabeceras (rescate ChatGPT/Gemini)
El paquete de ChatGPT se centró mucho en seguridad; esto es lo rescatable para hosting propio:
```text
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
/index.html  Cache-Control: public, max-age=0, must-revalidate
/assets/img/* Cache-Control: public, max-age=31536000, immutable
```
Enlaces externos siempre `target="_blank" rel="noopener noreferrer"`.
Ojo: un banner de cookies básico chocaba con la CSP; por eso se retiró y la web no
pone cookies. GA4/Meta necesitarían IDs y ajuste de CSP + consentimiento (pendiente).

## 12. Historial detallado de cambios 9–20 dic 2026

- **2026-12-09** — Auditoría aplicada: mapa 3D 54 mesas, chat a palabra completa,
  menú móvil, cuenta atrás. Carta transcrita de foto de Andres. ZIP modular de Gemini
  guardado sin tocar (assets/flyers vacía, dominio placeholder en 17 sitios).
- **2026-12-14** — Sprint web + Upgrade Pro a orden de Andres: fuera precios de
  entradas/mesas, hero «próxima noche», VIP 4 pasos, chat 54 intents, carta 74
  referencias, Fotos con lightbox, FAQ ES/EN, Schema.org, tipografía romana elegante,
  5 piezas de diferenciación (concierge, pase privado, lookbook, cápsula sonora, POV).
  V2 editorial creada como propuesta separada sin bloque funcional.
- **2026-12-15** — Regla «siempre V1». Pieza JOY negra/dorada en tarjetas sin flyer
  exacto. Fuera cookies/CMP y rastreadores. Hero oscuro. Mesas 3D separadas.
  Enlace en perfil, no Google. Edad: «confírmala por WhatsApp».
- **2026-12-18** — ES/EN total sin duplicados, «Cómo llegar», mapas 2D zona/sala,
  calendario móvil legible, estimador de grupo fuera de la vista pública,
  franja de cumpleaños rechazada por Andres, enlace publicado y en ambas biografías.
- **2026-12-20 mañana** — Fourvenues revisado: domingos abiertos (Million Dollar +
  La Beata hoy), martes 22, miércoles 23 y 7 ene nuevos; agenda actualizada y
  publicada; flyers exactos donde se pudieron descargar (CDN 404 en otros).
- **2026-12-20 tarde** — Apartado Vídeos (8 vídeos, portada, sin autoplay) publicado.
- **2026-12-20 noche** — Radio Joy funcional (dial GTA, 5 estaciones, añadir/borrar,
  localStorage), fondo teatro de Andres, Spotify fino en todo, relleno con canciones
  verificadas de los feeds @soylabeata/@bellaqueolab/@latidolatino.es y arreglo del
  botón «Reproducir» de vídeos. Pendiente de publicar en el enlace público.

Decisiones y errores que no repetir: flyer de otro día en una tarjeta (corregido
2026-12-19, el sábado no era Latido); «segundo tramo» de Nochevieja inferido de dos
fichas (distinguir fuente de inferencia); publicar sin verificar en la cuenta;
programar contenido que sale tarde y choca con otra publicación del día.

## 13. Rescate de la web de ChatGPT (auditoría 2026-12-20)
Informe completo: `~/workspace/joy-eslava/rescate-chatgpt-20dic.md`.
- Su HTML (41 KB) es solo carcasa; el paquete está en `JoyChatGPT.rar` (CSS 50 KB,
  app.js 76 KB, sala3d.js 25 KB, flyers, webp). Seguridad muy cuidada (sección 11.9).
- Bien: Joy Eslava siempre, sin precios, datos fijos y carta correctos, diseño elegante,
  titulares «Un teatro de verdad» / «La fiesta no termina».
- Mal: 12 enlaces Fourvenues a página general (ninguno a ficha ni a O5OS), estimador
  por cabeza visible contra orden de Andres, dominio `joyeslava.example` placeholder,
  sin ES/EN, Radio, vídeos, domingos ni FAQ.
- Rescatable para V1, por prioridad: 1) compartir plan al grupo + copiar solicitud VIP,
  2) filtros de agenda por sesión, 3) enlaces oficiales Bellaqueo/Latido,
  4) ticker + cuenta atrás, 5) fallback de mapa. NO rescatar: estimador, enlaces
  genéricos, dominio .example, CDN sin revisar.

## 14. Registro de la noche del 2026-12-20 (append, tras la ampliación)
Todo lo siguiente ocurrió después de cerrar las secciones 11–13. Se añade sin
borrar ni reescribir nada anterior. Sin secretos, sin precios internos VIP,
sin datos personales de Andres.

### 14.1 Rescate completo de la web de ChatGPT
- Andres subió los archivos donde ChatGPT trabajó unas 4 horas:
  `index.html` y `Joy-Eslava-Preview-FINAL.html` (idénticos byte a byte,
  41 KB, mismo MD5) y `headers.bin` con cabeceras de seguridad/caché.
- Auditoría entera en `~/workspace/joy-eslava/rescate-chatgpt-20dic.md`:
  secciones (sesiones, próximos, diciembre, «Un teatro de verdad», elige tu
  mesa, mapa 3D, botellas, cómo llegar, «La fiesta no termina»), chat y
  mapa 3D montados, diseño elegante, Joy Eslava siempre (nunca EnJoy),
  sin precios de entradas/mesas, datos fijos y carta de botellas correctos.
- Seguridad, su punto más fuerte: 24 enlaces externos con
  `noopener`/`noreferrer`; cabeceras `X-Frame-Options: DENY`,
  `X-Content-Type-Options: nosniff`,
  `Referrer-Policy: strict-origin-when-cross-origin`,
  `Permissions-Policy: camera=(), microphone=(), geolocation=()`; caché por
  tipo de archivo (HTML `must-revalidate`, imágenes/flyers/CSS/JS con
  `max-age` largo e `immutable`/`stale-while-revalidate`).
- Fallos que NO se rescatan: los 12 enlaces Fourvenues van a la página
  general del RRPP, ninguno a la ficha directa del día ni a la ficha
  Bellaqueo O5OS (la barata) en Nochevieja; el estimador por cabeza sigue
  visible pese a la orden de Andres de retirarlo de la vista pública;
  dominio placeholder `joyeslava.example`; sin ES/EN, sin Radio Joy, sin
  apartado Vídeos, sin domingos en agenda, sin FAQ.
- El HTML es solo la carcasa: el paquete completo vive en `JoyChatGPT.rar`
  (CSS ~50 KB, `app.js` ~76 KB, `sala3d.js` ~25 KB, flyers, imágenes webp).
  Sin ese paquete la página no funciona; no se ha integrado código del RAR
  en la V1, solo ideas auditadas.
- Lista priorizada de rescate: 1) compartir plan al grupo y copiar
  solicitud VIP, 2) filtros de agenda por sesión, 3) enlaces oficiales a
  las webs de BellaqueoLab y Latido Latino, 4) ticker y cuenta atrás,
  5) fallback de mapa. Explícitamente fuera: estimador, enlaces genéricos,
  dominio `.example` y cualquier CDN sin revisar.

### 14.2 Mejora de la web V1 en curso (orden de Andres: «haz la mejora»)
- Edición en marcha sobre la V1 (no V2) integrando solo lo rescatable del
  punto 14.1: compartir plan al grupo, copiar solicitud VIP, filtros de
  agenda por sesión, enlaces oficiales Bellaqueo/Latido, ticker y cuenta
  atrás, y endurecer enlaces externos con `noopener`/`noreferrer`.
- Restricciones que la edición debe respetar: sin estimador por cabeza,
  sin precios de entradas ni mesas (ni «desde X €»), botones «Entradas
  aquí» siempre a la ficha Fourvenues directa de cada sesión, Nochevieja
  enlazada primero a Bellaqueo O5OS, ES/EN completo sin duplicados,
  Radio Joy y apartado Vídeos intactos, móvil sin desbordamiento.
- Estado al cerrar este registro: edición lanzada y en curso; resultado y
  verificación móvil pendientes. El enlace público sigue sirviendo la
  versión anterior hasta que Andres diga «publícalo» (ver 14.6).

### 14.3 Radio Joy rellenada con canciones de los feeds
- Búsqueda en Instagram (cuenta comercial, sin publicar ni seguir a
  nadie): perfiles exactos @soylabeata (miércoles en Joy Eslava),
  @bellaqueolab (viernes) y @latidolatino.es (sábados). Solo constan
  canciones cuando el reel lleva audio licenciado identificable; el resto
  es audio original de la sala sin título y no se inventa. Las historias
  de cuentas ajenas no son legibles por esta vía: la fuente es el feed.
- La Beata, que estaba vacía, queda con 4 temas verificados en su feed,
  embed oficial de Spotify fino: «Masud» — Aaar, Dj Jean Paredes
  (reel 18 dic); «Taka Ta» — GOLDBAUM (reels 27 y 16 nov); «Mirror» —
  PaulWetz (5 nov); «AYE AYA» — Travmkind (29 oct). Descartados:
  «Smooth» de LAVLO (sin embed Spotify verificado) y un mix Afro House
  de 37 min de AFRIORA (demasiado largo para la estación).
- BellaqueoLab suma «Como Antes (feat. Wisin)» — Yandel (reel 11 nov) a
  las dos de Andres («Siente el Boom» y «Pa' que retozen»): 3 canciones.
  Su feed también usa «BbY WOW», pero ya está en Latido Latino y no se
  duplica entre estaciones.
- Latido Latino suma «La Mudanza - Tech House Latin House» — Tom Gasco
  (reel 30 sep) a «BbY WOW» de Karol G: 2 canciones. Sus captions hablan
  de hits, despecho y old school sin nombrar temas concretos.
- Cocoteo FM sigue con «Todo de Ti» de Rauw Alejandro; La Ola sigue sin
  canción asignada (no se inventa tema). Total semillas: Cocoteo 1,
  BellaqueoLab 3, Latido Latino 2, La Ola 0, La Beata 4.
- Migración de listas ya guardadas en el navegador: los temas nuevos
  entran una sola vez, sin duplicar los que el visitante ya tuviera
  (aunque los hubiera añadido vía YouTube), sin borrar los añadidos por
  el visitante, y un tema nuevo borrado a mano no reaparece al recargar.
  Probado extrayendo el código real de la radio y en móvil (La Beata
  muestra «4 canciones», embed fino se crea y marca reproducción; el
  audio dentro del iframe de Spotify no se puede oír en el entorno de
  auditoría por bloqueo de red externa, la validez del embed sí quedó
  verificada por oEmbed y catálogo oficial).

### 14.4 Vídeos del dial GTA: reel, clicks e imagen
- Idea de Andres (GTA VI de moda): dial de radio pasando por las
  estaciones/sesiones de Joy, 7 s por estación, canción top de cada una
  para que él valide si encaja. Regla permanente: música nunca incrustada
  en el vídeo; Andres elige el audio oficial en Instagram (multipista
  hasta 20 pistas en el editor, tabla de segundos preparada).
- Reel v2 (sin publicar): 70 s, 10 estaciones × 7 s, dial horizontal con
  logos cuadrados, seleccionada en el centro con borde blanco, L1/R1,
  estación + canción + artista debajo, pastilla de tickets. Andres lo
  aprobó («me gusta mucho») y ordenó no cambiarlo.
- Imagen del dial para la web, iterada con referencias de Andres (La Ola
  neón, Cocoteo FM de los cocos, logo rojo BellaqueoLab, flyer La Beata,
  captura del dial GTA): v1 montaje rápido; v2 con su foto limpia de
  BellaqueoLab (sala en rojo); Gemini hizo una versión mejor (fondo de
  pista real desenfocado, dial pequeño y fino) pero con «Bellaqueo Lab»
  deformado; v3 nuestra a ese nivel con textos perfectos; versión final
  de Andres con fondo del teatro, palcos y letrero JOY ESLAVA en romano,
  aprobada por él como fondo de la emisora en la web (sección Radio Joy,
  dial funcional montado sobre la foto tapando el dial impreso).
- Vídeo del dial en movimiento que mandó Andres: saltaba cada segundo y
  solapaba textos en transiciones. Rehecho con calma como
  `dial-ajustado-v3.mp4`: 30 s, 5 estaciones × 6 s, marco deslizándose
  suave (1,4 s), textos con fundido sin solapes, canciones corregidas
  (Cocoteo «Todo de Ti» Rauw, no El Alfa; BellaqueoLab «Pa' que retozen»
  Tego Calderón; Latido «BbY WOW» Karol G; La Ola sin tema inventado;
  La Beata «Masud» tecnohouse), fondo teatro con zoom muy lento.
- 5 vídeos «click», uno por sesión, en
  `~/workspace/instagram/reels/gta-radio-joy/clicks/`: el dial hace click
  sonoro paso a paso hasta la sesión destino y para ahí ~4,2 s con la
  gente bailando detrás. Solo sonido de clicks, sin canciones
  incrustadas. Verticales 1080×1920: Cocoteo 5,72 s/1 click,
  BellaqueoLab 5,72 s/1, Latido Latino 6,60 s/2, La Ola 7,44 s/3,
  La Beata 8,28 s/4. Script reproducible `build_clicks.py`.
- Marca de agua «Picsart» retirada de un vídeo de Andres con parche
  interpolado en la esquina inferior derecha, sin recorte ni deformación,
  audio conservado: `dial-sin-picsart.mp4` (720×1280, 11,4 s).
- Nada de esto está publicado; todo guardado en
  `~/workspace/instagram/reels/gta-radio-joy/`.

### 14.5 Apartado Vídeos: arreglo del botón «Reproducir»
- Andres detectó que al pulsar un vídeo no cargaba. Diagnóstico: los 8 MP4
  están sanos (H.264, faststart) y no había overlays interceptando; el
  fallo era `preload="none"` con controles nativos, que en iPhone no
  arranca al tocar la portada.
- Arreglo: botón grande «Reproducir» por tarjeta que al primer toque pone
  `src` directo, `load()` y `play()`, indicador «Cargando…», watchdog de
  5 s que pasa a descarga blob si el streaming no arranca, error con
  reintento, textos ES/EN, solo un vídeo sonando a la vez. Probado en
  móvil. Pendiente que Andres confirme que ya le cargan en su iPhone.

### 14.6 Decisiones pendientes de Andres (no decidir por él)
1. **Publicar el enlace**: la Radio Joy con fondo teatro, el relleno de
   feeds, el arreglo de vídeos y la mejora en curso (14.2) están solo en
   su copia; el enlace público de las biografías sirve la versión
   anterior hasta que diga «publícalo» y apruebe la tarjeta de compartir.
2. **Guardado de canciones de la radio**: tal como está, lo que añada se
   guarda solo en su navegador (localStorage por estación); el público
   del enlace no lo vería y cada visitante tendría su lista. Opciones
   planteadas: a) Andres dice las canciones y se meten en la web para
   todo el mundo, b) playlist de Spotify por estación y la web se
   actualiza sola al añadir temas en Spotify (su Spotify está conectado),
   c) dejarlo como está. Sin respuesta todavía.
3. **Pack de publicación Radio Joy**: dial v3 como reel el lunes 21 dic a
   las 13:00 (sin chocar con la encuesta Nochebuena/Nochevieja de las
   18:00) y los 5 vídeos click como historia el día de cada sesión con
   sticker a su ficha, caption y audios oficiales preparados en
   `~/workspace/proactivity/gta-radio-joy/pack-publicacion-clicks-20dic.md`.
   Pendiente su sí; nada programado ni publicado.
4. **La Ola sin canción**: sigue sin tema asignado en radio, reel y
   clicks; no inventar hasta que Andres lo diga.
5. **Historia de hoy domingo La Beata** (23:00–05:30): pieza preparada
   con sticker a su ficha AQ4E; la de Million Dollar quedó borrada por
   orden de Andres y no se toca. Sin decisión registrada al cierre.

## 15. Ampliación enciclopédica (2026-12-20 noche)

Esta ampliación detalla pantalla a pantalla todo lo construido durante aproximadamente un mes de trabajo. Lo marcado [NO VERIFICADO] no debe publicarse como hecho.

### 15.1 Hero / primera pantalla

- Fondo oscuro elegante, palcos dorados en penumbra, velo negro para legibilidad.
- Titular romano Cinzel marfil; etiquetas doradas; botones marfil/contorno dorado.
- Bloque próxima noche dinámico desde agenda; CTA Entradas aquí y Mesas por WhatsApp.
- Error histórico: focos blancos hacían letras ilegibles; corregido 15 dic.
- En móvil verificar titular, CTA y dock sin solapes.

### 15.2 Navegación y dock móvil

- Secciones agenda, sesiones, calendario, Radio, vídeos, fotos, carta, reservados, sala 2D/3D, VIP, ubicación, FAQ.
- Dock móvil con Ayuda dorado visible; antes solo DUDAS y Andres no lo encontraba.
- Menú móvil corregido en auditoría 9 dic.
- ES/EN accesible; al traducir no duplicar bloques.

### 15.3 Agenda de sesiones

- Tarjeta por sesión: fecha, nombre, horario, flyer exacto o pieza JOY, Entradas aquí a ficha directa, Mesas por WhatsApp.
- Filtros por sesión y buscador; eventos pasados fuera de vista.
- Nunca flyer de otro día; 13 flyers exactos y 9 pieza JOY el 15 dic.
- Domingos desde 20 dic; no inventar 27 dic/3 ene.
- Nochevieja O5OS principal, VSI9 secundaria, sin precios.

### 15.4 Calendario mensual

- Legible en móvil desde 18 dic; días con sesión enlazan a ficha.
- Calendario v5 imagen no publicar/fijar por orden Andres.
- Sin distintivos +1/+2: Andres no sabe qué son.
- Fechas: pendiente forzar Europe/Madrid frente hora visitante.

### 15.5 Radio Joy pantalla

- Fondo teatro palcos/letrero; dial funcional encima tapando dial impreso.
- 5 estaciones logos cuadrados, marco selección, L1/R1, APAGAR, VEHÍCULO/RADIO/ON DEMAND.
- Spotify embed fino 152px; añadir/borrar/restablecer; localStorage por visitante.
- Migración sin duplicar/resucitar; La Ola vacía sin inventar.
- Pendiente decisión visibilidad global/playlists Spotify.

### 15.6 Vídeos

- 8 vídeos promocionales verticales, portada, sin autoplay/preload agresivo, ES/EN.
- Botón Reproducir grande arreglo iPhone; watchdog blob 5s; un vídeo a la vez.
- Entradas aquí en La Beata/Million Dollar/Nochebuena; Mesas WhatsApp.
- Pendiente confirmación Andres en su iPhone.

### 15.7 Fotos

- Galería lightbox, arrancó 5 fotos reales sin etiquetar sesión.
- Preparada assets/fotos + miniaturas por sesión con fecha.
- Foto gente/fiesta primero; no fotos feas de fondo rechazadas.

### 15.8 VIP 4 pasos y concierge

- Flujo elegir noche, zona/mesa, grupo, WhatsApp estructurado.
- Concierge Diseña tu noche 3 toques ES/EN.
- Pase privado 9:16 descargable con .ics.
- Lookbook Estilo de acceso Aprobado/Evitar.
- Sin precios mesas; estimador fuera vista pública.

### 15.9 Mapas 2D

- Mapa zona y Mapa de la sala 2D, 54 mesas plano oficial, sin precios.
- Chips mesa aria-pressed, selección múltiple, contadores, WhatsApp.
- Planta baja escenario/pista; P1 1xx; P2 2xx; sala oval.

### 15.10 Mapa 3D

- Three.js carga diferida, 54 coordenadas, rotación hasta primer toque.
- Vistas Planta Baja/1/2 y Escenario; tooltip mesa; resize debounce.
- Mesas separadas 15 dic; etiquetas planta +40% móvil.
- Nunca total exacto: suele haber más mesas.

### 15.11 Carta

- 74 referencias, única zona con precios botellas.
- Fuente fotos carta Andres 9 dic; botellas desde 200 fuera carta por WhatsApp (dato interno de carta, no mesa).
- Erratas pendientes Santa Teresa 1976 y Don Julio Silver Reposado.

### 15.12 Chat ayuda

- 54 intents deterministas ES/EN, palabra completa, keyword más larga.
- Fallback WhatsApp texto pre-rellenado; solo datos verificados.
- No precios entradas/mesas ni edad inventada.

### 15.13 FAQ y Schema

- FAQ visible ES/EN; JSON-LD NightClub coords 40.41713,-3.70648, eventos y FAQ.
- Mantener sincronía agenda/calendario/chat/JSON-LD: riesgo deriva.

### 15.14 Cómo llegar

- C/ Arenal 11, Metro Sol, parking Plaza Descalzas.
- Mapa Google/OpenFreeMap solo al tocar, fallback imagen, sin rastreadores al abrir.

### 15.15 ES/EN

- Toggle total sin duplicados; cada texto nuevo clave ES+EN.
- Pendiente aria-labels EN.

### 15.16 Diseño

- Obsidiana #0A0A0B, panel #121214, marfil #F4F0E8, dorado #C6A86B líneas 1px (V2; V1 estilo adoptado).
- Cinzel títulos, Manrope cuerpo; nada degradados morados, emojis, tarjetas genéricas.
- Foto real primero, flyer evento clave.

### 15.17 Seguridad

- Sin cookies/CMP/rastreadores; legal breve.
- noopener/noreferrer; cabeceras hosting propio DENY/nosniff/referrer/permissions.
- CSP bloquearía GA4/Meta sin ajuste; CDN fuentes/3D pendiente autoalojar.
- Banner cookies chocaba CSP: retirado.

### 15.18 Rendimiento

- 3D/mapa lazy; HTML único con librerías ~2,9MB riesgo fuera artifact.
- Overflow tablet pendiente; QA móvil sin desbordamiento verificado 14 dic.

## 16. Plano oficial de mesas detallado

- ESCENARIO arriba ESC 01-07, DEEJAY, PISTA central, PISTA 01-06 planta baja.
- Planta 1 rojo: PALCO 100-103,105,107; VIP 101,103,103 CHILL,104 CHILL,105,107,108; ANF 101-104.
- Planta 2 amarillo: PALCO 201-207; VIP 201-209; ANF 201-204; GHOST 2 y 3.
- GHOST 1 mixto VIP108 P1/VIP209 P2. Palcos/VIP laterales balcones altura, no planta baja.
- 54 mesas plano; más mesas reales posibles, no total cerrado.

## 17. Carta completa transcrita (fuente Andres 2026-12-09)

# Carta de botellas — Teatro Eslava / Joy Eslava
Fuente: fotos de la carta pasadas por Andres, 2026-12-09 03:01. Precios en euros.
Nota de Andres: hay botellas desde 200 € que no están en carta, consultar por WhatsApp 658 275 490.

## VODKA
- Belvedere Pure 300
- Ciroc 300
- Grey Goose 300
- Belvedere Luminous Magnum 1,75 L 500
- Belvedere Luminous Jeroboam 3 L 1.000
- Belvedere Luminous Mathusalem 6 L 2.000
- Grey Goose 1,75 L 550
- Grey Goose 3 L 950
- Grey Goose 6 L 1.950
- Ciroc 1,75 L 500

## CHAMPAGNE — MOËT & CHANDON
Blanco:
- Moët & Chandon Impérial 0,75 L 250
- Moët & Chandon Impérial Magnum 1,5 L 500
- Moët & Chandon Impérial Jeroboam 3 L 1.100
- Moët & Chandon Impérial Mathusalem 6 L 2.400
Rosé:
- Moët & Chandon Rosé Impérial 0,75 L 280
- Moët & Chandon Rosé Impérial Magnum 1,5 L 600
- Moët & Chandon Rosé Impérial Jeroboam 3 L 1.500
On Ice:
- Moët & Chandon N.I.R. 0,75 L 300
- Moët & Chandon N.I.R. Magnum 1,5 L 800
- Moët & Chandon N.I.R. Jeroboam 3 L 1.800
- Moët & Chandon N.I.R. Mathusalem 6 L 3.300
- Moët & Chandon ICE Impérial 0,75 L 250
- Moët & Chandon ICE Impérial Magnum 1,5 L 600
- Moët & Chandon ICE Impérial Jeroboam 3 L 1.500

## CHAMPAGNE — DOM PÉRIGNON
Blanco:
- Dom Pérignon Vintage Luminous 0,75 L 600
- Dom Pérignon Vintage Luminous Magnum 1,5 L 1.600
- Dom Pérignon Vintage Luminous Jeroboam 3 L 4.800
- Dom Pérignon Vintage Luminous Mathusalem 6 L 12.000
Rosé:
- Dom Pérignon Vintage Rosé Luminous 0,75 L 900
- Dom Pérignon Vintage Rosé Luminous Magnum 1,5 L 2.600
- Dom Pérignon Vintage Rosé Luminous Jeroboam 3 L 8.700

## CHAMPAGNE — ARMAND DE BRIGNAC
Blanco:
- Armand de Brignac Brut Gold 0,75 L 750
- Armand de Brignac Brut Magnum 1,5 L 1.700
- Armand de Brignac Brut Jeroboam 3 L 5.500
- Armand de Brignac Brut Mathusalem 6 L 16.500
Rosé:
- Armand de Brignac Brut Rosé 0,75 L 1.300
- Armand de Brignac Brut Rosé Magnum 1,5 L 2.700
- Armand de Brignac Brut Rosé Jeroboam 3 L 8.000
- Armand de Brignac Brut Rosé Mathusalem 6 L 22.000
On Ice:
- Armand de Brignac Demi-sec 0,75 L 800

## TEQUILA
- Patrón Silver 300
- Patrón Reposado 320
- Patrón Añejo 320
- Don Julio Silver Reposado 300
- Don Julio Reposado 300
- Don Julio 70 500
- Don Julio 1942 600
- Clase Azul Reposado 700
- Maestro Dobel Diamante 350

## WHISKY
- Johnnie Walker Black Label 280
- Johnnie Walker Gold Label 300
- Johnnie Walker Blue Label 700
- Buchanan Deluxe, 1 L 290
- Macallan 12 Years 300
- Macallan 15 Years 500
- Macallan 18 Years 700
- Jack Daniel's 240
- Cardhu 12 years 220

## RON
- Santa Teresa Gran Reserva 220
- Barceló Añejo 250
- Santa Teresa 1976 250
- Zacapa 23 250
- Bacardi Carta Blanca 1 L 240
- Brugal 1888 250
- Barceló Imperial 300
- Havana 7 Años 280
- Zacapa 23 Years 250
- Zacapa XO 700

## GIN
- Bombay Sapphire 280
- Tanqueray Ten 300
- Puerto de Indias 220
- Martin Miller's 300
- Hendrick's 300
- G'Vine 300

## COMBINADO / CHUPITOS / SHISHAS
- Combinado Nacional 14 | Reserva 18 | Gran Reserva 28 | Extra Premium 48
- Chupitos: Shot 8 | Shot Premium 14
- Shishas 50

## Otros precios dados por Andres 2026-12-09
- Copa básica 14 €, refresco o agua 8 €, suplemento 1 € alcohol con Red Bull
- Ropero 3 €, tarjeta y efectivo
- Lista gratis todos los días, excepto días excepcionales/especiales
- Dress code formal/elegante; prohibido pantalones cortos, rotos, chándal, ropa deportiva, zapatillas de correr; evitar gorras puestas

## 18. Chat: los 54 intents enumerados

### 05_chat_intents_vip_mapa3d.json

- `vip_precio_mesa` — keywords ES: mesa, reservado, vip, precio mesa, cuanto cuesta una mesa; EN: table, booth, vip table, table price
- `vip_zonas_mapa3d` — keywords ES: mapa, zonas, planta, palco, escenario, donde esta la mesa; EN: map, areas, floor, balcony, stage, where is the table
- `vip_minimo_consumo` — keywords ES: minimo, consumo minimo, que incluye, botella incluida; EN: minimum spend, what is included, bottle included
- `vip_dividir_pago` — keywords ES: dividir, entre amigos, cada uno, pagar entre todos, bizum; EN: split, share the cost, per person, split the bill
- `vip_grupo_grande` — keywords ES: grupo grande, cumpleaños, empresa, cena de empresa, somos 15, somos 20; EN: large group, birthday, company party, we are 15, we are 20
- `vip_escenario` — keywords ES: escenario, cerca del dj, primera fila; EN: stage, near the dj, front row
- `vip_palco` — keywords ES: palco, balcon, planta alta, vistas; EN: balcony box, upper floor, views
- `vip_botellas_carta` — keywords ES: carta, botellas, moet, grey goose, don julio, champagne; EN: menu, bottles, moet, grey goose, don julio, champagne
- `vip_disponibilidad` — keywords ES: disponibilidad, queda mesa, hay mesas, libre; EN: availability, any tables left, available
- `vip_reserva_como` — keywords ES: como reservo, reservar mesa, quiero reservar; EN: how to book, book a table, i want to book
- `vip_llegada_mesa` — keywords ES: a que hora llegar mesa, hora mesa, hasta cuando guardan; EN: what time table, arrival time table, how long held
- `vip_cumpleanos` — keywords ES: cumple, celebrar, tarta, sorpresa; EN: birthday, celebrate, cake, surprise
- `vip_premium_entrada` — keywords ES: premium, pulsera vip, fast pass, zona vip sin mesa; EN: premium ticket, vip wristband, fast pass, vip area no table
- `vip_shisha` — keywords ES: shisha, cachimba, hookah; EN: shisha, hookah
- `vip_factura_empresa` — keywords ES: factura, empresa paga, ticket empresa; EN: invoice, company pays, receipt

### 06_chat_intents_entradas_listas_accesos.json

- `acc_edad_minima` — keywords ES: edad, años, menor, 18, 21, puedo entrar con; EN: age, years old, underage, 18, 21, can i get in
- `acc_dress_code` — keywords ES: dress code, ropa, vestir, zapatillas, gorra, pantalon corto; EN: dress code, wear, trainers, sneakers, cap, shorts
- `acc_lista_gratis` — keywords ES: lista, gratis, guest list, apuntarme; EN: guest list, free entry, free list, sign up
- `acc_entrada_precio` — keywords ES: entrada, precio entrada, cuanto vale entrar, tickets; EN: ticket, ticket price, how much entry, tickets
- `acc_horario` — keywords ES: horario, a que hora abre, a que hora cierra, hasta que hora; EN: opening hours, what time open, what time close
- `acc_que_hay_hoy` — keywords ES: hoy, esta noche, que hay, manana; EN: today, tonight, whats on, tomorrow
- `acc_reentrada` — keywords ES: reentrar, salir y volver, sello, puedo salir; EN: re-entry, leave and come back, stamp, go out
- `acc_objetos` — keywords ES: mochila, objetos, prohibido llevar, camara; EN: backpack, items, not allowed, camera
- `acc_copa_precio` — keywords ES: copa, precio copa, combinado, cerveza, refresco, agua, red bull; EN: drink price, mixed drink, beer, soft drink, water, red bull
- `acc_ropero` — keywords ES: ropero, guardarropa, abrigo; EN: cloakroom, coat check, coat
- `acc_pago_tarjeta` — keywords ES: tarjeta, efectivo, pagar, contactless; EN: card, cash, pay, contactless
- `acc_cola_fastpass` — keywords ES: cola, fila, esperar, fast pass, sin cola; EN: queue, line, wait, fast pass, skip the line
- `acc_invitacion_chicas` — keywords ES: chicas, invitacion copa, copa gratis chicas; EN: girls, free drink girls, ladies
- `acc_descuento_toda_noche` — keywords ES: descuento, 20 toda la noche, oferta segunda hora; EN: discount, 20 all night, late offer
- `acc_grupo_entradas` — keywords ES: entradas grupo, somos 10 entradas, pack grupo; EN: group tickets, 10 tickets, group pack

### 07_chat_intents_especiales_dic_ene.json

- `esp_nochebuena` — keywords ES: nochebuena, 24 diciembre, 24 dic, christmas eve; EN: christmas eve, dec 24, december 24
- `esp_nochevieja` — keywords ES: nochevieja, 31 diciembre, fin de ano, uvas, cotillon; EN: new years eve, dec 31, nye, grapes, party pack
- `esp_reyes` — keywords ES: reyes, 5 enero, 6 enero, roscon; EN: three kings, jan 5, january 5, epiphany
- `esp_tardeo_navidad` — keywords ES: tardeo, 25 diciembre tarde, 80s, 90s, welcome; EN: tardeo, dec 25 afternoon, 80s, 90s
- `esp_chargerrr` — keywords ES: chargerrr, martes, frances, barra libre; EN: chargerrr, tuesday, french, open bar
- `esp_la_beata` — keywords ES: beata, miercoles, afro house; EN: beata, wednesday, afro house
- `esp_bellaqueo` — keywords ES: bellaqueo, perreo, reggaeton viernes; EN: bellaqueo, perreo, reggaeton friday
- `esp_latido` — keywords ES: latido latino, sabado latino, salsa; EN: latido latino, latin saturday
- `esp_cocoteo` — keywords ES: cocoteo, jueves 17, chapter, erasmus; EN: cocoteo, thursday 17, chapter, erasmus
- `esp_turistas` — keywords ES: turista, visito madrid, de fuera, hotel, english; EN: tourist, visiting madrid, from abroad, hotel
- `esp_cena_empresa` — keywords ES: cena empresa, navidad empresa, equipo trabajo; EN: company dinner, office party, work team
- `esp_ano_nuevo_1ene` — keywords ES: 1 enero, ano nuevo, viernes 1; EN: january 1, new years day, jan 1

### 08_chat_intents_logistica.json

- `log_direccion` — keywords ES: direccion, donde esta, ubicacion, calle; EN: address, where is it, location, street
- `log_metro` — keywords ES: metro, sol, opera, linea; EN: metro, sol station, opera, line
- `log_parking` — keywords ES: parking, aparcar, coche, descalzas; EN: parking, park the car, car
- `log_taxi_vtc` — keywords ES: taxi, uber, cabify, vtc, volver a casa; EN: taxi, uber, cabify, ride home
- `log_bus` — keywords ES: bus, autobus, buho, nocturno; EN: bus, night bus
- `log_accesibilidad` — keywords ES: silla de ruedas, accesibilidad, movilidad; EN: wheelchair, accessibility, mobility
- `log_perdido` — keywords ES: perdi, olvide, objeto perdido, movil perdido; EN: lost, forgot, lost property, lost phone
- `log_contacto` — keywords ES: telefono, whatsapp, contacto, instagram, correo; EN: phone, whatsapp, contact, instagram, email
- `log_cumple_lista` — keywords ES: lista cumpleanos, cumple lista gratis; EN: birthday guest list, free birthday
- `log_musica` — keywords ES: musica, que ponen, dj, estilo; EN: music, what music, dj, style
- `log_aforo_soldout` — keywords ES: sold out, agotado, aforo completo, sin entradas; EN: sold out, full, no tickets
- `log_idioma_en` — keywords ES: english, do you speak english, ingles; EN: english, speak english

Total intents enumerados: 54.

## 19. Eventos invierno JSON (sprint 14 dic, histórico)

- 2026-12-15 CHARGERRR JOY ESLAVA — La Fête de la Musique 00:00-05:30 ficha 6SES https://site.fourvenues.com/es/andresfbgo/events/6SES
- 2026-12-16 MIERCOLES JOY ESLAVA — La Beata (afro house) 23:00-05:30 ficha CZ0P https://site.fourvenues.com/es/andresfbgo/events/CZ0P
- 2026-12-17 JUEVES JOY ESLAVA — Chapter III: Cocoteo FM Party 00:00-05:30 ficha L33L https://site.fourvenues.com/es/andresfbgo/events/L33L
- 2026-12-18 VIERNES JOY ESLAVA 02:00-06:00 ficha 8ZWP https://site.fourvenues.com/es/andresfbgo/events/8ZWP
- 2026-12-18 Bellaqueolab x JOY ESLAVA 02:00-05:30 ficha VN46 https://site.fourvenues.com/es/andresfbgo/events/VN46
- 2026-12-19 SABADO JOY ESLAVA 00:00-05:30 ficha 827J https://site.fourvenues.com/es/andresfbgo/events/827J
- 2026-12-19 Latido Latino x JOY ESLAVA 00:00-05:30 ficha RJ9M https://site.fourvenues.com/es/andresfbgo/events/RJ9M
- 2026-12-23 MIERCOLES JOY ESLAVA — La Beata 23:00-05:30 ficha NR5C https://site.fourvenues.com/es/andresfbgo/events/NR5C
- 2026-12-24 NOCHEBUENA JOY ESLAVA 01:00-05:30 ficha J069 https://site.fourvenues.com/es/andresfbgo/events/J069
- 2026-12-25 Tardeo de Navidad: WELCOME 80s 90s 18:30-23:30 ficha E1DC https://site.fourvenues.com/es/andresfbgo/events/E1DC
- 2026-12-25 VIERNES JOY ESLAVA (Navidad) 00:00-05:30 ficha 6ETF https://site.fourvenues.com/es/andresfbgo/events/6ETF
- 2026-12-25 Bellaqueolab x JOY ESLAVA (Navidad) 00:00-05:30 ficha UNG9 https://site.fourvenues.com/es/andresfbgo/events/UNG9
- 2026-12-26 SABADO JOY ESLAVA 00:00-05:30 ficha 87CQ https://site.fourvenues.com/es/andresfbgo/events/87CQ
- 2026-12-30 MIERCOLES JOY ESLAVA — La Beata (previa Nochevieja) 23:00-05:30 ficha QXVH https://site.fourvenues.com/es/andresfbgo/events/QXVH
- 2026-12-31 NOCHEVIEJA JOY ESLAVA 01:00-07:00 ficha VSI9 https://site.fourvenues.com/es/andresfbgo/events/VSI9
- 2026-12-31 NOCHEVIEJA JOY ESLAVA BELLAQUEO 01:00-07:00 ficha O5OS https://site.fourvenues.com/es/andresfbgo/events/O5OS
- 2027-01-01 VIERNES JOY ESLAVA (Año Nuevo) Por confirmar ficha 8MYT https://site.fourvenues.com/es/andresfbgo/events/8MYT
- 2027-01-05 Reyes — SIN evento publicado en Joy Eslava None ficha REYES-2027 None
- 2027-01-08 Plantilla fin de semana enero — SIN CONFIRMAR Por confirmar ficha PLANTILLA-2027-01-08 None
- 2027-01-09 Plantilla fin de semana enero — SIN CONFIRMAR Por confirmar ficha PLANTILLA-2027-01-09 None
- 2027-01-15 Plantilla fin de semana enero — SIN CONFIRMAR Por confirmar ficha PLANTILLA-2027-01-15 None
- 2027-01-16 Plantilla fin de semana enero — SIN CONFIRMAR Por confirmar ficha PLANTILLA-2027-01-16 None
- 2027-01-22 Plantilla fin de semana enero — SIN CONFIRMAR Por confirmar ficha PLANTILLA-2027-01-22 None
- 2027-01-23 Plantilla fin de semana enero — SIN CONFIRMAR Por confirmar ficha PLANTILLA-2027-01-23 None
- 2027-01-29 Plantilla fin de semana enero — SIN CONFIRMAR Por confirmar ficha PLANTILLA-2027-01-29 None
- 2027-01-30 Plantilla fin de semana enero — SIN CONFIRMAR Por confirmar ficha PLANTILLA-2027-01-30 None

Nota: precios orientativos del JSON histórico NO se muestran en web por regla sin precios.

## 20. Inventario de archivos del proyecto

- `workspace/joy-eslava/carta-botellas-precios.md` (3457 bytes)
- `workspace/joy-eslava/gemini-joy-eslava-preview.html` (4315806 bytes)
- `workspace/joy-eslava/joy-eslava-codigo-limpio.html` (143226 bytes)
- `workspace/joy-eslava/joy-eslava-web-produccion.zip` (1096052 bytes)
- `workspace/joy-eslava/rescate-chatgpt-20dic.md` (3483 bytes)
- `workspace/joy-eslava/gemini-produccion/_headers` (565 bytes)
- `workspace/joy-eslava/gemini-produccion/index.html` (41721 bytes)
- `workspace/joy-eslava/gemini-produccion/assets/flyers/LEEME-FLYERS.txt` (325 bytes)
- `workspace/joy-eslava/gemini-produccion/assets/img/apple-touch-icon.png` (1157 bytes)
- `workspace/joy-eslava/gemini-produccion/assets/img/evento-confeti.webp` (75412 bytes)
- `workspace/joy-eslava/gemini-produccion/assets/img/evento-directo.webp` (86322 bytes)
- `workspace/joy-eslava/gemini-produccion/assets/img/evento-palcos.webp` (64510 bytes)
- `workspace/joy-eslava/gemini-produccion/assets/img/favicon.svg` (539 bytes)
- `workspace/joy-eslava/gemini-produccion/assets/img/hero-1600.webp` (234466 bytes)
- `workspace/joy-eslava/gemini-produccion/assets/img/hero-800.webp` (88018 bytes)
- `workspace/joy-eslava/gemini-produccion/assets/img/mapa-fallback.webp` (36732 bytes)
- `workspace/joy-eslava/gemini-produccion/assets/img/og-joy-eslava.jpg` (218972 bytes)
- `workspace/joy-eslava/gemini-produccion/assets/img/sesion-bellaqueo.webp` (119074 bytes)
- `workspace/joy-eslava/gemini-produccion/assets/img/sesion-latido.webp` (121432 bytes)
- `workspace/joy-eslava/gemini-produccion/assets/js/app.js` (77672 bytes)
- `workspace/joy-eslava/gemini-produccion/assets/js/mapa.js` (1425 bytes)
- `workspace/joy-eslava/gemini-produccion/assets/js/sala3d.js` (25179 bytes)
- `workspace/joy-eslava/gemini-produccion/assets/css/styles.css` (50475 bytes)
- `workspace/joy-eslava/material-nuevo/1--iabcene7y_3AKSelox1lhLAmO_7t2L.jpg` (211265 bytes)
- `workspace/joy-eslava/material-nuevo/10dq9Vh_SJ3KJEJFLd5oetEbtlJRj-iJ_.jpg` (166961 bytes)
- `workspace/joy-eslava/material-nuevo/178YH6UZM9EVf4DJxhCjR9gf7tqhg2XhW.jpg` (210736 bytes)
- `workspace/joy-eslava/material-nuevo/18FEBatqUp78Jx4aJ3lP-82UFOBLUv3UW.jpg` (235691 bytes)
- `workspace/joy-eslava/material-nuevo/1E8yZ2uSDtbn6dPr0NkrHtR8yMKxDPbJB.jpg` (453106 bytes)
- `workspace/joy-eslava/material-nuevo/1GrU_VIShpoNJ0J__etVp8viJ2Viow6fg.jpg` (345802 bytes)
- `workspace/joy-eslava/material-nuevo/1HWzzSZWOy-FdQ4_bi8tErmGThvnAQs37.jpg` (322921 bytes)
- `workspace/joy-eslava/material-nuevo/1Q3rhDHTJOP1nB7LESixJCumoq3EvHJhH.jpg` (408042 bytes)
- `workspace/joy-eslava/material-nuevo/1ThVHSA5b_fxRaAQo3tBB6WZE7MQvutAD.jpg` (262032 bytes)
- `workspace/joy-eslava/material-nuevo/1ZYUugNr3CYNWwZn49WNucQjqN91-22ml.jpg` (521965 bytes)
- `workspace/joy-eslava/material-nuevo/1_4tM80QhCHuSVQ7TT32h-_Js9XtDHwc2.jpg` (384494 bytes)
- `workspace/joy-eslava/material-nuevo/1eMeVvUzIlCrTdBxWggh8hSV7bOorScI3.jpg` (135263 bytes)
- `workspace/joy-eslava/material-nuevo/1gFP9JZzUU7V67uG-2NH9590ivLYXA9DT.jpg` (390349 bytes)
- `workspace/joy-eslava/material-nuevo/1iHUQFWZaTHJZOGM4ylH8yEBi1ijVky2z.jpg` (592821 bytes)
- `workspace/joy-eslava/material-nuevo/1klbDRQcqPfTRQQewKSfcxCOYQbUyf0O9.jpg` (334881 bytes)
- `workspace/joy-eslava/material-nuevo/1lfZHio3E9SmRZkOUAsORF8ddCYQFuAVe.jpg` (199546 bytes)
- `workspace/joy-eslava/material-nuevo/1owtf6JlMT3xHlm-lq9Ne0FJInY0PCJr9.jpg` (481875 bytes)
- `workspace/joy-eslava/material-nuevo/1rzRzyXnvRPUU1IhdSbyiq68055uMsYN-.jpg` (367247 bytes)
- `workspace/joy-eslava/material-nuevo/1x4lv3T-9VTKk3Lv_DUnpx-kRS6fHWYoQ.jpg` (310876 bytes)
- `workspace/joy-eslava/material-nuevo/1xyhOtz35KYYsiBcybIeZJLr9wqumrTZC.mp4` (10155348 bytes)
- `workspace/joy-eslava/material-nuevo/1zRDJLBksr5TeyQreqVj2YoU9QSgkvuyO.jpg` (152241 bytes)
- `workspace/joy-eslava/material-nuevo/frame-01.jpg` (39347 bytes)
- `workspace/joy-eslava/material-nuevo/frame-02.jpg` (58662 bytes)
- `workspace/joy-eslava/material-nuevo/frame-03.jpg` (51821 bytes)
- `workspace/joy-eslava/material-nuevo/frame-04.jpg` (90909 bytes)
- `workspace/joy-eslava/material-nuevo/frame-05.jpg` (97581 bytes)
- `workspace/joy-eslava/material-nuevo/frame-06.jpg` (145015 bytes)
- `workspace/joy-eslava/material-nuevo/joy-eslava-2026-12-09-video-bellaqueo-pantalla-roja.mp4` (478434 bytes)
- `workspace/joy-eslava/material-nuevo/reel-chicas-bailando-cover.jpg` (65353 bytes)
- `workspace/joy-eslava/chatgpt/JoyChatGPT/assets/css/styles.css` (50475 bytes)
- `workspace/joy-eslava/chatgpt/JoyChatGPT/assets/flyers/LEEME-FLYERS.txt` (553 bytes)
- `workspace/joy-eslava/chatgpt/JoyChatGPT/assets/flyers/beata.jpg` (344067 bytes)
- `workspace/joy-eslava/chatgpt/JoyChatGPT/assets/flyers/bellaqueo18.jpg` (287388 bytes)
- `workspace/joy-eslava/chatgpt/JoyChatGPT/assets/flyers/bellaqueo25.jpg` (215083 bytes)
- `workspace/joy-eslava/chatgpt/JoyChatGPT/assets/flyers/chargerrr.jpg` (520779 bytes)
- `workspace/joy-eslava/chatgpt/JoyChatGPT/assets/flyers/latido.jpg` (243150 bytes)
- `workspace/joy-eslava/chatgpt/JoyChatGPT/assets/flyers/match.jpg` (446839 bytes)
- `workspace/joy-eslava/chatgpt/JoyChatGPT/assets/flyers/nochebuena.jpg` (349019 bytes)
- `workspace/joy-eslava/chatgpt/JoyChatGPT/assets/flyers/nochevieja.jpg` (326774 bytes)
- `workspace/joy-eslava/chatgpt/JoyChatGPT/assets/flyers/projectx.jpg` (0 bytes)
- `workspace/joy-eslava/campana-navidad-2026/Banco de contenido y kit VIP Navidad 2026.docx` (42646 bytes)
- `workspace/joy-eslava/campana-navidad-2026/bloque2.md` (10280 bytes)
- `workspace/joy-eslava/campana-navidad-2026/bloque3.md` (5423 bytes)
- `workspace/joy-eslava/campana-navidad-2026/build_docx.py` (1439 bytes)
- `workspace/joy-eslava/campana-navidad-2026/radar_rows.py` (14005 bytes)
- `workspace/joy-eslava/campana-navidad-2026/__pycache__/radar_rows.cpython-312.pyc` (11835 bytes)
- `workspace/joy-eslava/sprint-dic2026/01_auditoria_rendimiento_3d.md` (4248 bytes)
- `workspace/joy-eslava/sprint-dic2026/02_auditoria_conversion_ux_movil.md` (2337 bytes)
- `workspace/joy-eslava/sprint-dic2026/03_auditoria_carta_calculadora.md` (2064 bytes)
- `workspace/joy-eslava/sprint-dic2026/04_parches_propuestos.md` (7190 bytes)
- `workspace/joy-eslava/sprint-dic2026/05_chat_intents_vip_mapa3d.json` (40171 bytes)
- `workspace/joy-eslava/sprint-dic2026/06_chat_intents_entradas_listas_accesos.json` (39771 bytes)
- `workspace/joy-eslava/sprint-dic2026/07_chat_intents_especiales_dic_ene.json` (31568 bytes)
- `workspace/joy-eslava/sprint-dic2026/08_chat_intents_logistica.json` (29675 bytes)
- `workspace/joy-eslava/sprint-dic2026/09_chat_agente_determinista.js` (1853 bytes)
- `workspace/joy-eslava/sprint-dic2026/10_schema_org_joy_eslava.jsonld` (18456 bytes)
- `workspace/joy-eslava/sprint-dic2026/11_landing_nochevieja_vip.html` (4993 bytes)
- `workspace/joy-eslava/sprint-dic2026/12_qa_movil_netlify_cloudflare.md` (2446 bytes)
- `workspace/joy-eslava/sprint-dic2026/LOG_VERIFICACION.md` (4848 bytes)
- `workspace/joy-eslava/sprint-dic2026/carta_botellas.json` (33776 bytes)
- `workspace/joy-eslava/sprint-dic2026/eventos_invierno.json` (35075 bytes)
- `workspace/joy-eslava/sprint-dic2026/generar.py` (15662 bytes)
- `workspace/joy-eslava/sprint-dic2026/generar2.py` (39032 bytes)
- `workspace/joy-eslava/sprint-dic2026/generar3.py` (35608 bytes)
- `workspace/joy-eslava/upgrade-pro/01_Benchmark_Nivel_Fitz.md` (30550 bytes)
- `workspace/joy-eslava/upgrade-pro/02_Arquitectura_Informativa_VIP.md` (24097 bytes)
- `workspace/joy-eslava/upgrade-pro/03_Ciberseguridad_y_Hardening.md` (34676 bytes)
- `workspace/joy-eslava/upgrade-pro/04_Legal_RGPD_LSSI_Espana.md` (39435 bytes)
- `workspace/joy-eslava/upgrade-pro/05_Roadmap_Implementacion.md` (48459 bytes)
- `workspace/joy-eslava/upgrade-pro/_headers` (11075 bytes)
- `workspace/joy-eslava/upgrade-pro/banner_cookies.html` (3924 bytes)
- `workspace/joy-eslava/upgrade-pro/log-master-context.txt` (895 bytes)
- `workspace/joy-eslava/upgrade-pro/security.txt` (1354 bytes)
- `workspace/joy-eslava/upgrade-pro/cookies-v2/config-cookies.js` (484 bytes)
- `workspace/joy-eslava/upgrade-pro/cookies-v2/integracion.md` (1178 bytes)
- `workspace/joy-eslava/upgrade-pro/cookies-v2/politica-cookies-3-2.md` (5659 bytes)
- `workspace/joy-eslava/upgrade-pro/cookies-v2/css/cookies.css` (4641 bytes)
- `workspace/joy-eslava/upgrade-pro/cookies-v2/js/cookies.js` (23490 bytes)
- `workspace/joy-eslava/backup-v1/joy-eslava-v1-backup-2026-12-14.html` (10240937 bytes)

## 21. Historial completo y decisiones

- 9 dic auditoría Gemini aplicada: 3D 54, chat palabra completa, menú/enlaces, OpenFreeMap, WhatsApp 3D, cuenta atrás.
- 9 dic carta foto transcrita; plano oficial corregido plantas.
- 9 dic ZIP Gemini modular sin tocar: flyers vacía, placeholder 17 sitios.
- 14 dic Sprint+Upgrade Pro aplicados orden Andres.
- 14 dic V2 editorial independiente sin bloque funcional; respaldo V1 47 archivos MANIFEST.
- 14 dic Nochevieja O5OS principal.
- 14 dic Fotos y flyers exactos 13/22.
- 15 dic siempre V1, pieza JOY, fuera cookies, hero oscuro, mesas separadas.
- 18 dic ES/EN total, cómo llegar, mapas 2D, calendario móvil, estimador fuera, bios enlace.
- 20 dic domingos Fourvenues, vídeos, Radio, Spotify fino, feeds, Reproducir.
- 20 dic rescate ChatGPT y mejora en curso.

## 22. Errores que no repetir

- Flyer otro día en tarjeta/historia.
- Inferir segundo tramo Nochevieja de dos fichas.
- Publicar sin verificar cuenta/enlace.
- Programar tarde chocando otra publicación.
- Precios entradas/mesas o desde X.
- EnJoy en piezas IA.
- Edad/dress/promoción inventados.
- Estimador visible.
- Enlaces Fourvenues genéricos.
- Música incrustada en vídeos.
- Tocar @andresfbgo sin orden expresa.
- Tocar V2/ZIP Gemini sin orden.

## 23. Instrucciones para ChatGPT que continúe

1. Lee reglas duras sección 2 antes de tocar nada.
2. Trabaja V1; confirma estado publicación antes afirmar.
3. Actualiza agenda desde Fourvenues semanal, ficha directa.
4. Añade ES+EN a todo texto.
5. Verifica móvil 390px y enlace público tras publicar con aprobación Andres.
6. Marca [NO VERIFICADO] lo no confirmado; nunca inventes.
7. Sin secretos, precios internos ni datos personales en documentos.
8. Explica jerga en llano; Andres decide negocio, tú técnica.
9. Registra cambios fechados append-only en este README.
10. Pregunta antes hosting, gasto, cuenta personal o publicar fuera alcance.

## 24. Pendientes priorizados

- Publicar Radio+vídeos+mejora cuando Andres apruebe.
- Guardado canciones radio global vs local vs playlists.
- Edad mínima oficial.
- Dominio/hosting, titular legal, OG/canonical, headers/security.txt, autoalojar CDN.
- Europe/Madrid fechas, tablet overflow, aria EN, deriva datos.
- Flyers exactos faltantes, audio cápsulas no Bellaqueo.
- Erratas carta.
- La Ola canción.
- Confirmación vídeos iPhone Andres.

## 25. Checklist QA exhaustiva antes de cada publicación

- [ ] Hero legible móvil: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.
- [ ] CTA Entradas ficha correcta: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.
- [ ] CTA WhatsApp número correcto: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.
- [ ] Agenda fecha/horario/flyer: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.
- [ ] Calendario enlace día: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.
- [ ] Radio cada estación: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.
- [ ] Spotify embed fino: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.
- [ ] Añadir/borrar canción: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.
- [ ] Vídeos Reproducir iPhone: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.
- [ ] Fotos lightbox: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.
- [ ] VIP WhatsApp estructurado: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.
- [ ] Mapa 2D selección: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.
- [ ] Mapa 3D plantas: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.
- [ ] Carta precios solo botellas: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.
- [ ] Chat 54 intents muestra: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.
- [ ] FAQ ES/EN: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.
- [ ] Cómo llegar mapa al tocar: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.
- [ ] Sin precios entradas/mesas: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.
- [ ] Sin EnJoy: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.
- [ ] Sin estimador: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.
- [ ] ES/EN sin duplicados: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.
- [ ] Sin overflow 390px: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.
- [ ] Enlace público verificado: comprobar en móvil y escritorio, ES y EN, antes y después de publicar; anotar fecha y resultado.

## 26. Apéndice A — Sesiones semanales y estaciones Radio
- Cocoteo FM: jueves Chapter III/Cocoteo, canción Todo de Ti Rauw Alejandro, Spotify 3rdAz1fbUfZxYgaCviYhRo.
- BellaqueoLab: viernes reggaetón, Siente el Boom Tito El Bambino ft Randy 4BW9qfC4Gf81ph5BTJt062.
- BellaqueoLab: Pa' que retozen Tego Calderón 5YJ4BVvTFmVCxUyhKejHfR.
- BellaqueoLab: Como Antes Yandel ft Wisin 5YzA563GXTuwQaRq24z1k5, feed 11 nov.
- Latido Latino: sábados, BbY WOW Karol G/Judeline/rusowsky 11vsbIlxLB1ojx2sNqhU0Q.
- Latido Latino: La Mudanza Tech House Tom Gasco 5ZJhKQIP77l8bMWgKcXPET, feed 30 sep.
- La Ola: estación GTA, sin canción [NO VERIFICADO/no asignada].
- La Beata: miércoles tecnohouse, Masud Aaar/Dj Jean Paredes 0NHmcKIeA1Pr29WY8cNIW5.
- La Beata: Taka Ta GOLDBAUM 5ExpFaq7M55O2ZtPrh6TWD.
- La Beata: Mirror PaulWetz 4bH6TFMxBh38mBJ1RLqGVf.
- La Beata: AYE AYA Travmkind 4fqJYkizds1duJzvqLdJs4.
- Million Dollar Retro: domingos tardeo remember 17-23, entradas bpmtickets en flyer 20 dic, no confundir Fourvenues 0E7P.
- Domingo La Beata 20 dic 23-05:30 AQ4E.
- Chargerrr martes 15 dic 6SES barra libre discrepancia flyer 00-1:30 vs ficha 00-01:00 [SIN RESOLVER].

## 27. Apéndice B — Códigos Fourvenues históricos y vigentes
- 15 dic Chargerrr 6SES.
- 16 dic Miércoles CZ0P.
- 17 dic Cocoteo L33L.
- 18 dic Viernes 8ZWP.
- 18 dic Bellaqueo VN46.
- 19 dic Sábado 827J.
- 19 dic Latido RJ9M.
- 20 dic Million Dollar 0E7P.
- 20 dic La Beata AQ4E.
- 22 dic Martes AH3U.
- 23 dic Miércoles NR5C.
- 24 dic Nochebuena J069, duplicada 81KG no usar.
- 25 dic Tardeo E1DC.
- 25 dic Viernes 6ETF.
- 25 dic Bellaqueo UNG9.
- 26 dic Sábado 87CQ.
- 30 dic Miércoles QXVH.
- 31 dic Nochevieja VSI9 secundaria.
- 31 dic Nochevieja Bellaqueo O5OS principal.
- 1 ene Viernes 8MYT.
- 7 ene Jueves KKB1.
- Base: https://site.fourvenues.com/es/andresfbgo/events/ + código.
- Fourvenues Pro equipo equipo-joy-eslava-madrid; claves nunca por chat.

## 28. Apéndice C — Sprints e investigación que alimentan la web
- Sprint dic2026 Drive: auditorías rendimiento/3D, conversión UX móvil, carta/calculadora, parches P-01 a P-14.
- Chat JSON 4 bloques 54 intents y JS determinista.
- eventos_invierno.json 17 sesiones + Reyes sin evento + plantillas enero.
- carta_botellas.json 74 referencias.
- Schema JSON-LD NightClub + 11 Event + FAQ 15.
- Landing Nochevieja ES/EN 4.993 bytes.
- QA móvil 20 puntos y LOG_VERIFICACION.md.
- Upgrade Pro: benchmark Fitz/Kapital/Opium/Shôko/Lula, 15 mejoras.
- Upgrade Pro arquitectura VIP ES/EN.
- Upgrade Pro ciberseguridad _headers/security.txt CSP sin unsafe-inline/eval.
- Upgrade Pro legal RGPD/LSSI/AEPD y cookies 3.924 bytes, retirado después.
- Upgrade Pro roadmap 4 fases 85KB sobre límite 125KB.
- Campaña Navidad: radar 12 salas x 3 fechas 36 filas, banco 15 reels/15 stories/6 ads/kit VIP.
- Booking artistas no forma parte web pública; no contactar nadie desde web.

## 29. Apéndice D — Instagram conectado a la web
- @joyeslavareservas comercial, permiso permanente promocional verificando cuenta.
- @andresfbgo personal, no tocar sin orden expresa concreta.
- Bio ambas JOY ESLAVA · WEB mismo enlace, conservar Fourvenues/SIXT.
- Historia: TICKETS impreso + sticker ficha día sin tapar fecha.
- Caption: gancho urgencia, info limpia, CTA DM/WhatsApp/link bio, 5-8 hashtags.
- Sin precios; precio solo gancho DM, nunca cifra.
- Reel dial v2 no cambiar por orden Andres; v3/clicks sin publicar.
- Pack lunes 21 13:00 pendiente sí.
- Encuesta 21 18:00 Nochebuena/Nochevieja programada según registro.
- Últimas entradas 22/23/24/26/27/29/30/31 según plan, verificar cada una.
- Million Dollar historia borrada, no resucitar.
- Latido reel rechazado aparcado; Match reel aparcado.

## 30. Apéndice E — Glosario para ChatGPT
- RRPP: relaciones públicas, Andres vende lista/anticipada/mesas con su enlace.
- Ficha: página Fourvenues de una sesión con código corto.
- Lista: acceso gratis/condiciones según día, excepcional puede no aplicar.
- Reservado/mesa/palco: zona VIP, precio solo WhatsApp.
- Tardeo: sesión tarde, Million Dollar domingos / Navidad.
- Cápsula sonora: audio corto sesión solo si real.
- Pase privado: imagen 9:16 + calendario .ics para grupo.
- Concierge: asistente 3 toques diseña noche.
- Dial: interfaz radio GTA.
- Embed fino: Spotify 152px oficial.
- localStorage: guardado solo navegador visitante.
- Artifact/space: copia Muse de la web; publicar = compartir mismo enlace.
- V1: web principal; V2 editorial propuesta no principal.

## 31. Apéndice F — Encabezados reales de auditorías y sprints

### workspace/joy-eslava/campana-navidad-2026/bloque2.md
- # Banco de contenido y kit VIP — Navidad 2026
- ## Sección 1 — Banco de contenido Joy Eslava
- ### 1.1 Quince guiones cortos de Reels
- #### Reel 1 — Nochebuena, decisión cerrada
- #### Reel 2 — Nochevieja sin cola
- #### Reel 3 — El teatro que se convierte en club
- #### Reel 4 — Grupo de empresa
- #### Reel 5 — Lista gratis, días normales
- #### Reel 6 — Tardeo de Navidad
- #### Reel 7 — Mesa VIP, sin pelear la barra
- #### Reel 8 — Cumpleaños en diciembre
- #### Reel 9 — Metro Sol, cero excusas
- #### Reel 10 — Viernes de Bellaqueo
- #### Reel 11 — Sábado Latido Latino
- #### Reel 12 — Dress code claro
- #### Reel 13 — Últimas mesas
- #### Reel 14 — Plan completo de noche
- #### Reel 15 — Año Nuevo, primera noche
- ### 1.2 Quince textos listos para Stories de venta directa
- #### Story 1 — Nochebuena, anticipada
- #### Story 2 — Nochebuena, grupo
- #### Story 3 — Nochevieja, anticipada
- #### Story 4 — Nochevieja, últimas mesas
- #### Story 5 — Tardeo de Navidad
- #### Story 6 — Tardeo, grupo
- #### Story 7 — Viernes Bellaqueo
- #### Story 8 — Sábado Latido Latino
- #### Story 9 — Miércoles entre semana
- #### Story 10 — Chargerrr martes
- #### Story 11 — Cena de empresa
- #### Story 12 — Cumpleaños
- #### Story 13 — Dress code y acceso
- #### Story 14 — Últimas entradas finde
- #### Story 15 — Reyes y primera semana de enero
- ### 1.3 Seis variantes de copy para Meta Ads
- #### Ads 1 — Público local Madrid (Nochevieja)
- #### Ads 2 — Público local Madrid (grupos y empresas)
- #### Ads 3 — Universitarios (lista y anticipada)
- #### Ads 4 — Universitarios (Nochebuena/Nochevieja)
- #### Ads 5 — Turistas y Erasmus (EN/ES)

### workspace/joy-eslava/campana-navidad-2026/bloque3.md
- ## Sección 2 — Kit de cierre VIP para Fitz
- ### 2.1 Ocho plantillas de WhatsApp/DM
- #### Plantilla 1 — Primer contacto (lead frío)
- #### Plantilla 2 — Envío de mapa y precios
- #### Plantilla 3 — Objeción de precio
- #### Plantilla 4 — Urgencia por últimas mesas
- #### Plantilla 5 — Confirmación el día del evento
- #### Plantilla 6 — Seguimiento sin respuesta
- #### Plantilla 7 — Grupo grande / empresa
- #### Plantilla 8 — Cierre con señal de reserva
- ### 2.2 Diez copys para Stories/difusión — Reservados VIP Fitz
- #### Copy 1
- #### Copy 2
- #### Copy 3
- #### Copy 4
- #### Copy 5
- #### Copy 6
- #### Copy 7
- #### Copy 8
- #### Copy 9
- #### Copy 10

### workspace/joy-eslava/carta-botellas-precios.md
- # Carta de botellas — Teatro Eslava / Joy Eslava
- ## VODKA
- ## CHAMPAGNE — MOËT & CHANDON
- ## CHAMPAGNE — DOM PÉRIGNON
- ## CHAMPAGNE — ARMAND DE BRIGNAC
- ## TEQUILA
- ## WHISKY
- ## RON
- ## GIN
- ## COMBINADO / CHUPITOS / SHISHAS
- ## Otros precios dados por Andres 2026-12-09

### workspace/joy-eslava/rescate-chatgpt-20dic.md
- # Rescate web ChatGPT Joy Eslava — auditoría 20 dic 2026
- ## Qué tiene
- ## Correcto según reglas Joy
- ## Incorrecto / flojo
- ## Qué tiene que la V1 no tenga / mejor
- ## Lista de rescate priorizada (sin tocar V1 todavía)

### workspace/joy-eslava/sprint-dic2026/01_auditoria_rendimiento_3d.md
- # 01 · Auditoría rendimiento y mapa 3D — Joy Eslava
- ## Tabla priorizada
- ## Presupuesto ligero propuesto (móvil primero)
- ## FPS/inicialización: cómo medir antes de desplegar

### workspace/joy-eslava/sprint-dic2026/02_auditoria_conversion_ux_movil.md
- # 02 · Auditoría conversión UX móvil — Joy Eslava
- ## Clics desde primer pantallazo (móvil, dock inferior 5 botones)
- ## Hallazgos priorizados

### workspace/joy-eslava/sprint-dic2026/03_auditoria_carta_calculadora.md
- # 03 · Carta de botellas y calculadora por grupo — Joy Eslava
- ## Regla calculadora propuesta (revisión Andres)
- ## Casos borde (probados en papel)

### workspace/joy-eslava/sprint-dic2026/04_parches_propuestos.md
- # 04 · Parches exactos propuestos (listos para pegar, sin desplegar)
- ## P-01 · Lazy-load del 3D por IntersectionObserver
- ## P-02 · Split modular (estructura, sin Base64)
- ## P-03 · Perfil 3D móvil adaptativo (Three.js)
- ## P-04 · Raycast solo puntero fino y con throttle
- ## P-05 · Pausa total fuera de vista / pestaña oculta
- ## P-06 · Imágenes sin CLS
- ## P-07 · Head SEO/OG (rellenar dominio final, no inventarlo)
- ## P-08 · Fuentes
- ## P-09 · Fallback WebGL funcional (selector de zona)
- ## P-10 · WhatsApp con contexto por sección
- ## P-11 · Ficha de mesa táctil con CTA
- ## P-12 · Guardarraíl 24/31 sin lista gratis
- ## P-13 · Copy precio Nochevieja por tramos
- ## P-14 · Calculadora pura + casos borde

### workspace/joy-eslava/sprint-dic2026/12_qa_movil_netlify_cloudflare.md
- # 12 · QA móvil iOS Safari / Android Chrome — 20 comprobaciones exactas
- ## Cabeceras propuestas (_headers)

### workspace/joy-eslava/sprint-dic2026/LOG_VERIFICACION.md
- # LOG_VERIFICACION — Sprint web Joy Eslava (2026-12-14)
- ## Fuentes reales abiertas en esta sesión
- ### Fourvenues Andres (andresfbgo) — lote 1
- ### Lote 2
- ### Lote 3
- ### Lote 4 (parcial)
- ### Venue y técnica
- ## Correcciones de la primera versión / segunda pasada

### workspace/joy-eslava/upgrade-pro/01_Benchmark_Nivel_Fitz.md
- # 01 — Benchmark Nivel Fitz · Web Joy Eslava «Upgrade Pro»
- ## Método y límites honestos
- ## 1. Fitz Madrid
- ### 1.1 Arquitectura de información
- ### 1.2 Flujo de reserva VIP
- ### 1.3 Confianza y estética
- ## 2. Teatro Kapital
- ### 2.1 Arquitectura de información
- ### 2.2 Flujo de reserva VIP
- ### 2.3 Confianza y estética
- ## 3. Opium Madrid
- ### 3.1 Arquitectura de información
- ### 3.2 Flujo de reserva VIP
- ### 3.3 Confianza y estética
- ## 4. Shôko Madrid
- ### 4.1 Arquitectura de información
- ### 4.2 Flujo de reserva VIP
- ### 4.3 Confianza y estética
- ## 5. Lula Club
- ### 5.1 Arquitectura de información
- ### 5.2 Flujo de reserva VIP
- ### 5.3 Confianza y estética
- ## 6. Matriz comparativa
- ## 7. Las 15 mejoras exactas para Joy Eslava (copiar o superar, <125 KB, móvil primero)
- ## 8. URLs abiertas por sala
- ## 9. Datos no verificados

### workspace/joy-eslava/upgrade-pro/02_Arquitectura_Informativa_VIP.md
- # 02 · Arquitectura Informativa VIP — Joy Eslava (Upgrade Pro)
- ## 0. Principio de diseño: todo entendido en 20 segundos
- ## 1. Ficha técnica: experiencia de mesa VIP paso a paso
- ### 1.1 Los 4 pasos
- ### 1.2 Consumo mínimo: cómo funciona
- ### 1.3 Si el grupo llega tarde
- ### 1.4 Fechas especiales
- ## 2. Dress code y admisión (guía elegante)
- ### Qué sí
- ### Qué no (verificado)
- ### Edad y documentación
- ### Derecho de admisión (sin tono agresivo)
- ## 3. Logística y seguridad
- ### 3.1 Cómo llegar — C/ del Arenal 11, Madrid (40.41713, -3.70648)
- ### 3.2 Guardarropa
- ### 3.3 Accesibilidad
- ### 3.4 Seguridad y objetos
- ### 3.5 Fuentes verificadas (abiertas el 14-12-2026)
- ## 4. Copywriting listo para pegar en HTML
- ### 4.1 Español
- ### 4.2 English
- ## 5. Supuestos y datos pendientes de confirmar

### workspace/joy-eslava/upgrade-pro/03_Ciberseguridad_y_Hardening.md
- # 03 · Ciberseguridad y Hardening — Web Joy Eslava
- ### Supuestos y marcadores (resolver antes de desplegar)
- ## 1. Cabeceras HTTP (`_headers`)
- ### 1.1 CSP propuesta (versión principal, CDN + fuentes + analítica)
- ### 1.2 Resto de cabeceras
- ### 1.3 Decisiones CSP clave (y por qué)
- ### 1.4 Despliegue seguro de la CSP (obligatorio, en este orden)
- ## 2. Seguridad JS en el cliente (anti-XSS y validación)
- ### 2.1 Chatbot determinista: renderizar sin `innerHTML`
- ### 2.2 Renderizado de JSON (eventos, carta de botellas, intents)
- ### 2.3 Validación estricta de inputs y parámetros URL
- ### 2.4 Enlaces externos
- ### 2.5 Checklist JS (verificable)
- ## 3. Cadena de suministro (dependencias externas)
- ### 3.1 Si se usa CDN: versión exacta + SRI (obligatorio)
- # La salida se pega tras "sha384-" en el atributo integrity.
- ### 3.2 Auto-alojar vs CDN (para este stack)
- ### 3.3 Higiene de dependencias
- ## 4. Anti-bots, anti-spam y anti-scraping ligero
- ### 4.1 Ofuscar el teléfono 658 275 490 frente a scrapers (1 clic para humanos)
- ### 4.2 `security.txt` (RFC 9116)
- ### 4.3 Borde: Cloudflare / Netlify
- ## 5. Checklist de pruebas verificables (objetivo A+)
- ### Orden de puesta en producción (resumen)

### workspace/joy-eslava/upgrade-pro/04_Legal_RGPD_LSSI_Espana.md
- # 04 — Legal RGPD / LSSI España · Web Joy Eslava (Upgrade Pro)
- ## 0. Fuentes normativas abiertas y verificadas (14-12-2026)
- ## 1. AVISO LEGAL (plantilla publicable)
- ### 1.1 Identificación del titular — art. 10 LSSI-CE [F1]
- ### 1.2 Naturaleza del portal y relación con la sala (anti-confusión de marca)
- ### 1.3 Objeto y uso del portal
- ### 1.4 Precios — art. 10.1.f LSSI-CE [F1]
- ### 1.5 Propiedad intelectual e industrial
- ### 1.6 Enlaces a terceros (Fourvenues, Instagram, WhatsApp, mapas)
- ### 1.7 Responsabilidad y disponibilidad
- ### 1.8 Comunicaciones comerciales — arts. 21-22 LSSI-CE [F1]
- ### 1.9 Legislación aplicable y resolución de conflictos
- ## 2. POLÍTICA DE PRIVACIDAD (plantilla publicable)
- ### 2.1 Responsable del tratamiento
- ### 2.2 Qué datos tratamos y de dónde proceden
- ### 2.3 Finalidades y base jurídica — art. 6 RGPD [F2]
- ### 2.4 Destinatarios y encargados
- ### 2.5 Conservación
- ### 2.6 Derechos de las personas (ARCO+) — arts. 15-22 RGPD, arts. 12-18 LOPDGDD [F2][F3]
- ### 2.7 Menores
- ### 2.8 Seguridad y cambios
- ## 3. POLÍTICA DE COOKIES + BANNER
- ### 3.1 Requisitos aplicados — art. 22.2 LSSI-CE y Guía AEPD [F1][F4][F5]
- ### 3.2 Texto de la Política de Cookies (segunda capa, plantilla publicable)
- ### 3.3 Banner entregado: `banner_cookies.html`
- ### §3.2 Política de Cookies reforzada (CMP v2, 2026-12-14)
- # Política de Cookies
- ## 1. Qué son las cookies y tecnologías similares
- ## 2. Responsable del tratamiento
- ## 3. Categorías de cookies e inventario técnico
- ## 4. Enlaces salientes y servicios externos (Fourvenues, WhatsApp, Instagram, Mapas)
- ## 5. Elaboración de perfiles y decisiones automatizadas
- ## 6. Transferencias internacionales de datos
- ## 7. Cómo aceptar, rechazar, configurar o revocar tu consentimiento
- ## 8. Estado actual de tu consentimiento (bloque HTML interactivo para politica-cookies.html)
- ## 4. CONDICIONES DE RESERVA DE ENTRADAS Y MESAS VIP (plantilla publicable)
- ### 4.1 Canales y perfección de la reserva
- ### 4.2 Edad mínima y acceso
- ### 4.3 Consumo mínimo, señal y pago de mesas VIP
- ### 4.4 Cancelación, cambios y no-show (mesas VIP)

### workspace/joy-eslava/upgrade-pro/05_Roadmap_Implementacion.md
- # 05 · Roadmap de implementación — Upgrade Pro web Joy Eslava
- ## Reglas no negociables
- ## Preparación previa a la Fase 1
- ## Fase 1 · Seguridad y cabeceras
- ### Tareas en orden
- ### Dependencias
- ### Criterios de aceptación verificables
- ### Riesgos y mitigaciones de la fase
- ### Rollback de la Fase 1
- ## Fase 2 · Legal y cookies
- ### Tareas en orden
- ### Dependencias
- ### Criterios de aceptación verificables
- ### Riesgos y mitigaciones de la fase
- ### Rollback de la Fase 2
- ## Fase 3 · Upgrade informativo y UX nivel Fitz
- ### Tareas en orden
- ### Dependencias
- ### Criterios de aceptación verificables
- ### Riesgos y mitigaciones de la fase
- ### Rollback de la Fase 3
- ## Fase 4 · QA en móvil y verificación A+ y PageSpeed
- ### Tareas en orden
- ### Dependencias
- ### Criterios de aceptación verificables
- ### Riesgos y mitigaciones de la fase
- ### Rollback de la Fase 4
- ## Tabla de presupuesto de peso inicial
- ### Línea base modular tras el split
- ### Delta por fase
- ### Recursos diferidos fuera de la carga inicial
- ## Orden de despliegue seguro
- ### Rollback general
- ## Dependencias entre fases, en una vista
- ## Riesgos principales del conjunto
- ## Definición de terminado del Upgrade Pro

### workspace/joy-eslava/upgrade-pro/cookies-v2/integracion.md
- # Integración CMP v2 — Web Joy Eslava (arquitectura modular CSP-strict)
- ## A. Integración en HTML (sin inline JS/CSS)
- ## Archivos del CMP v2

### workspace/joy-eslava/upgrade-pro/cookies-v2/politica-cookies-3-2.md
- # Política de Cookies
- ## 1. Qué son las cookies y tecnologías similares
- ## 2. Responsable del tratamiento
- ## 3. Categorías de cookies e inventario técnico
- ## 4. Enlaces salientes y servicios externos (Fourvenues, WhatsApp, Instagram, Mapas)
- ## 5. Elaboración de perfiles y decisiones automatizadas
- ## 6. Transferencias internacionales de datos
- ## 7. Cómo aceptar, rechazar, configurar o revocar tu consentimiento
- ## 8. Estado actual de tu consentimiento (bloque HTML interactivo para politica-cookies.html)

## 32. Apéndice G — Cronología día a día diciembre 2026

- **2026-12-08**: Permiso permanente @joyeslavareservas; prohibición @andresfbgo; últimas entradas 4 días antes 24/31.
- **2026-12-09**: Plano oficial, carta foto, auditoría Gemini, mapa 3D 54, chat palabra completa, ZIP Gemini sin tocar, calendario v5 no subir.
- **2026-12-13**: Códigos Fourvenues extraídos; Pro entra Andres sin guardar claves.
- **2026-12-14**: Sprint web, Upgrade Pro, V2 editorial, Campaña Navidad, booking, Nochevieja O5OS, Fotos.
- **2026-12-15**: Siempre V1, pieza JOY, fuera cookies, hero oscuro, mesas 3D separadas, flyers semana.
- **2026-12-16**: Correcciones historias Bellaqueo/La Beata; no mezclar pieza-día-enlace.
- **2026-12-17**: Reels/historias tardías verificadas; lección verificar cuenta.
- **2026-12-18**: ES/EN total, cómo llegar, mapas 2D, estimador fuera, enlace bios.
- **2026-12-19**: Flyer Latido corregido; hosting sin marca Muse pendiente; Mercedes minimalista.
- **2026-12-20**: Domingos, vídeos, Radio GTA, Spotify fino, feeds, clicks, rescate ChatGPT, README.

## 33. Apéndice H — Material audiovisual y scripts

### workspace/instagram/reels/gta-radio-joy
- `workspace/instagram/reels/gta-radio-joy/__pycache__/build_v2.cpython-312.pyc` (12912 bytes)
- `workspace/instagram/reels/gta-radio-joy/build_ajustado_v3.py` (5855 bytes)
- `workspace/instagram/reels/gta-radio-joy/build_clicks.py` (6474 bytes)
- `workspace/instagram/reels/gta-radio-joy/build_v2.py` (8060 bytes)
- `workspace/instagram/reels/gta-radio-joy/clicks/01-cocoteo-fm-click.mp4` (1465111 bytes)
- `workspace/instagram/reels/gta-radio-joy/clicks/02-bellaqueolab-click.mp4` (1483231 bytes)
- `workspace/instagram/reels/gta-radio-joy/clicks/03-latido-latino-click.mp4` (1668325 bytes)
- `workspace/instagram/reels/gta-radio-joy/clicks/04-la-ola-click.mp4` (1863164 bytes)
- `workspace/instagram/reels/gta-radio-joy/clicks/05-la-beata-click.mp4` (2043915 bytes)
- `workspace/instagram/reels/gta-radio-joy/dial-ajustado-v3.mp4` (3072630 bytes)
- `workspace/instagram/reels/gta-radio-joy/dial-sin-picsart.mp4` (2542107 bytes)
- `workspace/instagram/reels/gta-radio-joy/dial-web-imagen-v2.jpg` (178761 bytes)
- `workspace/instagram/reels/gta-radio-joy/dial-web-imagen-v3.jpg` (222451 bytes)
- `workspace/instagram/reels/gta-radio-joy/dial-web-imagen.jpg` (181300 bytes)
- `workspace/instagram/reels/gta-radio-joy/estaciones-y-canciones.md` (1298 bytes)
- `workspace/instagram/reels/gta-radio-joy/frames/00.jpg` (140510 bytes)
- `workspace/instagram/reels/gta-radio-joy/frames/01.jpg` (266299 bytes)
- `workspace/instagram/reels/gta-radio-joy/frames/02.jpg` (348023 bytes)
- `workspace/instagram/reels/gta-radio-joy/frames/03.jpg` (334174 bytes)
- `workspace/instagram/reels/gta-radio-joy/frames/04.jpg` (351461 bytes)
- `workspace/instagram/reels/gta-radio-joy/frames/05.jpg` (429283 bytes)
- `workspace/instagram/reels/gta-radio-joy/frames/06.jpg` (485660 bytes)
- `workspace/instagram/reels/gta-radio-joy/frames/07.jpg` (390394 bytes)
- `workspace/instagram/reels/gta-radio-joy/frames/08.jpg` (262651 bytes)
- `workspace/instagram/reels/gta-radio-joy/frames/09.jpg` (292097 bytes)
- `workspace/instagram/reels/gta-radio-joy/gta-radio-joy-reel-v2.mp4` (3019976 bytes)
- `workspace/instagram/reels/gta-radio-joy/gta-radio-joy-reel.mp4` (10874370 bytes)
- `workspace/instagram/reels/gta-radio-joy/list.txt` (170 bytes)
- `workspace/instagram/reels/gta-radio-joy/seg00.mp4` (429110 bytes)
- `workspace/instagram/reels/gta-radio-joy/seg01.mp4` (961086 bytes)
- `workspace/instagram/reels/gta-radio-joy/seg02.mp4` (1290813 bytes)
- `workspace/instagram/reels/gta-radio-joy/seg03.mp4` (1205965 bytes)
- `workspace/instagram/reels/gta-radio-joy/seg04.mp4` (1265833 bytes)
- `workspace/instagram/reels/gta-radio-joy/seg05.mp4` (1305194 bytes)
- `workspace/instagram/reels/gta-radio-joy/seg06.mp4` (1391026 bytes)
- `workspace/instagram/reels/gta-radio-joy/seg07.mp4` (1170466 bytes)
- `workspace/instagram/reels/gta-radio-joy/seg08.mp4` (940228 bytes)
- `workspace/instagram/reels/gta-radio-joy/seg09.mp4` (922029 bytes)

### workspace/proactivity/gta-radio-joy
- `workspace/proactivity/gta-radio-joy/canciones-feed-estaciones.md` (2067 bytes)
- `workspace/proactivity/gta-radio-joy/contacto-10-estaciones.jpg` (86940 bytes)
- `workspace/proactivity/gta-radio-joy/dial-web-animado-contacto.jpg` (67921 bytes)
- `workspace/proactivity/gta-radio-joy/dial-web-animado.mp4` (501671 bytes)
- `workspace/proactivity/gta-radio-joy/pack-publicacion-clicks-20dic.md` (2281 bytes)
- `workspace/proactivity/gta-radio-joy/plan-publicacion.md` (2578 bytes)
- `workspace/proactivity/gta-radio-joy/portada-bellaqueo.jpg` (69920 bytes)

### workspace/joy-eslava/material-nuevo
- `workspace/joy-eslava/material-nuevo/1--iabcene7y_3AKSelox1lhLAmO_7t2L.jpg` (211265 bytes)
- `workspace/joy-eslava/material-nuevo/10dq9Vh_SJ3KJEJFLd5oetEbtlJRj-iJ_.jpg` (166961 bytes)
- `workspace/joy-eslava/material-nuevo/178YH6UZM9EVf4DJxhCjR9gf7tqhg2XhW.jpg` (210736 bytes)
- `workspace/joy-eslava/material-nuevo/18FEBatqUp78Jx4aJ3lP-82UFOBLUv3UW.jpg` (235691 bytes)
- `workspace/joy-eslava/material-nuevo/1E8yZ2uSDtbn6dPr0NkrHtR8yMKxDPbJB.jpg` (453106 bytes)
- `workspace/joy-eslava/material-nuevo/1GrU_VIShpoNJ0J__etVp8viJ2Viow6fg.jpg` (345802 bytes)
- `workspace/joy-eslava/material-nuevo/1HWzzSZWOy-FdQ4_bi8tErmGThvnAQs37.jpg` (322921 bytes)
- `workspace/joy-eslava/material-nuevo/1Q3rhDHTJOP1nB7LESixJCumoq3EvHJhH.jpg` (408042 bytes)
- `workspace/joy-eslava/material-nuevo/1ThVHSA5b_fxRaAQo3tBB6WZE7MQvutAD.jpg` (262032 bytes)
- `workspace/joy-eslava/material-nuevo/1ZYUugNr3CYNWwZn49WNucQjqN91-22ml.jpg` (521965 bytes)
- `workspace/joy-eslava/material-nuevo/1_4tM80QhCHuSVQ7TT32h-_Js9XtDHwc2.jpg` (384494 bytes)
- `workspace/joy-eslava/material-nuevo/1eMeVvUzIlCrTdBxWggh8hSV7bOorScI3.jpg` (135263 bytes)
- `workspace/joy-eslava/material-nuevo/1gFP9JZzUU7V67uG-2NH9590ivLYXA9DT.jpg` (390349 bytes)
- `workspace/joy-eslava/material-nuevo/1iHUQFWZaTHJZOGM4ylH8yEBi1ijVky2z.jpg` (592821 bytes)
- `workspace/joy-eslava/material-nuevo/1klbDRQcqPfTRQQewKSfcxCOYQbUyf0O9.jpg` (334881 bytes)
- `workspace/joy-eslava/material-nuevo/1lfZHio3E9SmRZkOUAsORF8ddCYQFuAVe.jpg` (199546 bytes)
- `workspace/joy-eslava/material-nuevo/1owtf6JlMT3xHlm-lq9Ne0FJInY0PCJr9.jpg` (481875 bytes)
- `workspace/joy-eslava/material-nuevo/1rzRzyXnvRPUU1IhdSbyiq68055uMsYN-.jpg` (367247 bytes)
- `workspace/joy-eslava/material-nuevo/1x4lv3T-9VTKk3Lv_DUnpx-kRS6fHWYoQ.jpg` (310876 bytes)
- `workspace/joy-eslava/material-nuevo/1xyhOtz35KYYsiBcybIeZJLr9wqumrTZC.mp4` (10155348 bytes)
- `workspace/joy-eslava/material-nuevo/1zRDJLBksr5TeyQreqVj2YoU9QSgkvuyO.jpg` (152241 bytes)
- `workspace/joy-eslava/material-nuevo/frame-01.jpg` (39347 bytes)
- `workspace/joy-eslava/material-nuevo/frame-02.jpg` (58662 bytes)
- `workspace/joy-eslava/material-nuevo/frame-03.jpg` (51821 bytes)
- `workspace/joy-eslava/material-nuevo/frame-04.jpg` (90909 bytes)
- `workspace/joy-eslava/material-nuevo/frame-05.jpg` (97581 bytes)
- `workspace/joy-eslava/material-nuevo/frame-06.jpg` (145015 bytes)
- `workspace/joy-eslava/material-nuevo/joy-eslava-2026-12-09-video-bellaqueo-pantalla-roja.mp4` (478434 bytes)
- `workspace/joy-eslava/material-nuevo/reel-chicas-bailando-cover.jpg` (65353 bytes)

## 34. Cierre para ChatGPT

Si algo de este README contradice una orden nueva de Andres, manda Andres.
Si algo contradice Fourvenues en directo, verifica Fourvenues y actualiza fechado.
No borres historial: añade append con fecha, qué cambió, por qué y cómo se verificó.
Entrega siempre en español directo y breve a Andres, aunque el README sea largo.


---

## 35. Código y ciberseguridad — ampliación detallada 2026-12-20 23:08

> Esta sección se añade por petición expresa de Andres: «añade sobretodo lo de codigo y cosas de ciberseguridad y demas que has hecho y tal». No sustituye las secciones anteriores. Distingue siempre tres estados: **hecho en la V1**, **preparado/propuesto sin desplegar** y **pendiente**. ChatGPT no debe presentar una propuesta como si ya estuviera activa en producción.

### 35.1 Resumen ejecutivo de seguridad

La web Joy Eslava V1 es, en su forma actual, una web estática de presentación y conversión. No procesa pagos, no tiene login propio, no guarda contraseñas, no ejecuta reservas en un servidor propio y no necesita base de datos para funcionar. La conversión sale hacia servicios externos: Fourvenues para entradas/listas, WhatsApp para mesas VIP e Instagram para DM. Esa arquitectura reduce mucho la superficie de ataque: no hay panel de administración web propio que proteger, no hay sesiones de usuario y no hay datos personales almacenados por la página.

Lo que sí debe protegerse es:

1. La integridad de los enlaces comerciales, especialmente Fourvenues de Andres y WhatsApp 658 275 490.
2. Que ningún texto introducido por un visitante, una canción añadida o un dato futuro se convierta en HTML ejecutable.
3. Que los embeds de Spotify/YouTube solo apunten a dominios oficiales y a IDs validados.
4. Que `localStorage` contenga solo preferencias/listas no sensibles y que un dato corrupto no rompa la web.
5. Que no se filtren precios internos, claves, tokens, datos personales ni información de cuentas.
6. Que al pasar a hosting propio se activen cabeceras HTTP, HTTPS, caché correcta y una CSP probada sin romper Radio, vídeos, mapa 3D, fuentes ni embeds.
7. Que no se añadan cookies, analítica o píxeles sin decisión expresa y sin revisar consentimiento/RGPD/LSSI.

### 35.2 Arquitectura real y límites

#### 35.2.1 Capas

- **Presentación:** HTML semántico, CSS propio, tipografía romana elegante solo en títulos y sans limpia en cuerpo.
- **Interacción:** JavaScript en cliente para agenda/calendario, filtros, ES/EN, chat determinista, mapas 2D/3D, Radio Joy, vídeos, fotos/lightbox, VIP/concierge y acciones de compartir/copiar.
- **Datos:** sesiones, códigos Fourvenues, carta, intents y canciones semilla viven como datos del propio artefacto o archivos del proyecto. No se debe depender de una API pública no verificada para pintar precios, fechas o enlaces.
- **Conversión externa:** enlaces `<a>` a Fourvenues, WhatsApp e Instagram. La CSP no gobierna la navegación normal por enlace; la protección ahí es destino correcto, HTTPS y `rel="noopener noreferrer"`.
- **Persistencia local:** `localStorage` del navegador para listas de Radio y preferencias no sensibles. No es una cuenta, no sincroniza entre dispositivos y no publica canciones para otros visitantes.
- **Medios:** imágenes/vídeos propios o material autorizado; Spotify mediante embed oficial fino; YouTube solo como compatibilidad cuando el usuario pega un enlace válido, con preferencia clara por Spotify.

#### 35.2.2 Lo que no existe y no debe inventarse

- No hay backend propio de reservas.
- No hay pasarela de pago propia.
- No hay login de clientes.
- No hay panel privado en la web pública.
- No hay necesidad de guardar DNI, email, teléfono del visitante ni conversación del chat.
- No hay claves API que deban viajar al navegador. Si una integración futura necesita secreto, debe ir en servidor/función serverless con variables de entorno, nunca en HTML/JS público.
- No hay analítica/píxel activo por defecto en la decisión actual: sin cookies/CMP ni rastreadores al abrir. Si Andres decide medir, se diseña antes el consentimiento y se actualiza legal/CSP.

### 35.3 Principio anti-XSS aplicado

Regla central: **todo dato que no haya escrito el propio código es texto, nunca HTML**. Aplica a:

- Lo que escribe el visitante en el chat.
- Títulos/artistas de canciones añadidas a Radio.
- Enlaces pegados por el visitante.
- Parámetros de URL como idioma o evento.
- JSON futuros de eventos, carta o intents, aunque hoy sean propios.
- Nombres de sesiones/flyers si algún día vienen de Fourvenues, una hoja, un CMS o una IA.

Patrón seguro usado/recomendado para chat y listas:

```js
function addMessage(texto, clase) {
  const div = document.createElement('div');
  div.className = 'msg ' + clase; // clase de lista cerrada
  div.textContent = texto;        // nunca innerHTML con texto externo
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
  return div;
}

function addBotLink(texto, etiqueta, url) {
  const div = addMessage(texto + ' ', 'bot');
  const a = document.createElement('a');
  a.href = urlSegura(url);
  a.textContent = etiqueta;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  div.appendChild(a);
}
```

En el código limpio histórico del proyecto ya aparece el patrón de crear nodos y asignar `textContent` para mensajes y enlaces del chat. Mantenerlo. No volver a concatenar respuestas con `innerHTML +=`.

#### 35.3.1 Zonas históricas a vigilar

En copias históricas se han visto usos de `innerHTML` para calendario, carta, ticker y algunos contenedores. No todos son automáticamente explotables si los datos son constantes internas, pero son deuda de seguridad si mañana esos datos vienen de fuera. Antes de conectar cualquier fuente externa:

- Sustituir renderizado por `createElement` + `textContent`, o escapar sistemáticamente cada campo.
- Validar URL e imagen antes de asignar `href`/`src`.
- No interpolar colores, clases, IDs o estilos desde datos sin lista cerrada.
- No usar `insertAdjacentHTML`, `outerHTML`, `document.write`, `eval` ni `new Function` con datos.
- Si se necesita HTML rico real, usar DOMPurify autoalojado, versión fijada, SRI si va por CDN y lista blanca mínima. Para el chat determinista no hace falta.

### 35.4 Validación de URL y enlaces externos

Todo enlace externo que abra pestaña nueva debe llevar:

```html
<a href="https://site.fourvenues.com/es/andresfbgo/events/CODIGO"
   target="_blank" rel="noopener noreferrer">Entradas aquí</a>
```

- `noopener`: impide que la pestaña destino manipule `window.opener` y redirija la pestaña original.
- `noreferrer`: además no envía `Referer` completo al destino.
- En copias históricas hay enlaces solo con `noopener`; al tocar una zona, normalizar a `noopener noreferrer` salvo motivo medido de atribución aprobado por Andres.
- Nunca construir enlaces Fourvenues desde texto libre del visitante.
- Verificar código por sesión: cada botón a su ficha; Nochevieja principal O5OS, no VSI9; no enlazar a la página general cuando existe ficha directa.
- WhatsApp: usar `https://wa.me/34658275490` y texto prellenado con `encodeURIComponent`. No meter datos sensibles en el texto prellenado.
- Instagram: solo cuentas correctas; comercial `@joyeslavareservas`; no tocar `@andresfbgo` sin orden expresa.

Función base recomendada para cualquier URL que venga de datos:

```js
const HOSTS_ENLACE = new Set([
  'site.fourvenues.com',
  'wa.me',
  'www.instagram.com',
  'bellaqueolab.com',
  'latidolatino.es'
]);

function urlSegura(raw) {
  try {
    const u = new URL(raw, location.origin);
    if (u.protocol !== 'https:') return '#';
    if (u.origin !== location.origin && !HOSTS_ENLACE.has(u.hostname)) return '#';
    return u.href;
  } catch {
    return '#';
  }
}
```

Esto bloquea `javascript:`, `data:text/html`, `http:` y hosts no previstos. Si se añade un host, debe quedar escrito por qué, quién lo controla y qué pasa si ese tercero cambia.

### 35.5 Parámetros de URL, idioma y redirecciones

- Leer parámetros con `URLSearchParams`, nunca con regex caseras sobre `location.href`.
- `lang` solo puede ser `es` o `en`; cualquier otro valor cae a `es`.
- Un parámetro de evento solo puede seleccionar un código de una lista cerrada de sesiones; nunca se refleja sin escapar ni se usa como URL.
- No crear `?next=`, `?redirect=` o `?url=` abiertos. Si una campaña lo exigiera, aceptar solo rutas internas que empiecen por `/` y no por `//`, y probar open-redirect.
- UTM pueden leerse para atribución interna si Andres lo aprueba, pero no deben inyectarse en DOM ni enviarse a terceros sin consentimiento.
- No guardar en `localStorage` parámetros completos de URL: pueden contener datos personales pegados por error.

### 35.6 Chat determinista: seguridad funcional

El chat de ayuda es determinista: clasifica por intents y responde con datos verificados. No es un LLM conectado y no debe fingir que reserva, cobra o confirma disponibilidad en tiempo real.

Reglas:

- Entrada del usuario solo para clasificar; si se refleja, con `textContent`.
- Limitar longitud visible/aceptada, por ejemplo 500 caracteres, y evitar flood visual de mensajes.
- Respuestas desde intents cerrados; si no sabe, deriva a WhatsApp 658 275 490.
- No inventar precios de entradas/mesas, edad mínima, promociones ni dress code fuera de la ficha fija.
- No pedir DNI, tarjeta, contraseña, códigos de verificación ni datos bancarios en el chat.
- No guardar conversación, nombre o teléfono en `localStorage`.
- Enlaces del bot como nodos `<a>` validados, no HTML en la cadena de respuesta.
- Probar payloads: `<img src=x onerror=alert(1)>`, `"><svg onload=...>`, enlaces `javascript:` y texto muy largo. Deben verse como texto o rechazarse, nunca ejecutarse.


### 35.7 Radio Joy: validación Spotify/YouTube

La Radio Joy es funcional, no un vídeo. Cinco estaciones: Cocoteo FM, BellaqueoLab, Latido Latino, La Ola y La Beata. Las canciones semilla verificadas usan embed oficial fino de Spotify, como «Pa' que retozen». Al añadir canciones se recomienda Spotify y se aceptan formatos equivalentes normalizándolos a un ID seguro.

#### 35.7.1 Spotify

Aceptar solo:

- `https://open.spotify.com/track/<ID>`
- `https://open.spotify.com/embed/track/<ID>`
- `spotify:track:<ID>`
- Variantes con locale/query solo si el host sigue siendo `open.spotify.com` y el path termina en `/track/<ID>`.

Validar ID con lista de caracteres cerrada, típicamente alfanumérico de 22 caracteres, y construir el iframe desde cero:

```js
function spotifyTrackId(raw) {
  const s = String(raw || '').trim();
  const uri = s.match(/^spotify:track:([A-Za-z0-9]{22})$/);
  if (uri) return uri[1];
  try {
    const u = new URL(s);
    if (u.protocol !== 'https:' || u.hostname !== 'open.spotify.com') return null;
    const m = u.pathname.match(/\/(?:embed\/)?track\/([A-Za-z0-9]{22})\/?$/);
    return m ? m[1] : null;
  } catch {
    return null;
  }
}

function spotifyEmbedUrl(id) {
  return 'https://open.spotify.com/embed/track/' + encodeURIComponent(id);
}
```

No insertar el HTML de embed que pegue el usuario. No aceptar `iframe` pegado. No aceptar dominios parecidos tipo `open-spotify.example`. El título/artista se pintan con `textContent` y con longitud máxima.

#### 35.7.2 YouTube

YouTube queda como compatibilidad, no como opción preferida. Aceptar solo hosts oficiales (`www.youtube.com`, `youtube.com`, `youtu.be`, `www.youtube-nocookie.com` si se decide) y extraer ID con patrón cerrado `[A-Za-z0-9_-]{11}`. Construir embed propio, preferiblemente `youtube-nocookie`, sin copiar parámetros arbitrarios del enlace pegado.

```js
function youtubeId(raw) {
  try {
    const u = new URL(String(raw || '').trim());
    if (u.protocol !== 'https:') return null;
    let id = null;
    if (u.hostname === 'youtu.be') id = u.pathname.slice(1);
    if (['www.youtube.com', 'youtube.com'].includes(u.hostname)) {
      id = u.searchParams.get('v') || (u.pathname.match(/\/(?:embed|shorts)\/([^/?#]+)/) || [])[1];
    }
    return /^[A-Za-z0-9_-]{11}$/.test(id || '') ? id : null;
  } catch {
    return null;
  }
}
```

Si el enlace no valida, mostrar error claro y no guardar nada. No guardar URL cruda si puede guardarse solo proveedor + ID.

#### 35.7.3 Iframes de terceros

- Crear el `iframe` solo al pulsar reproducir o seleccionar canción, no precargar todos los embeds al abrir la página.
- `loading="lazy"`, título accesible y altura fija del reproductor fino.
- `allow` mínimo necesario para reproducción; no conceder cámara, micrófono, geolocalización ni pago.
- Valorar `referrerpolicy="strict-origin-when-cross-origin"`.
- No usar `sandbox` a ciegas si rompe Spotify; probarlo. Si se usa, conceder solo permisos imprescindibles y documentar por qué.
- En CSP de hosting propio, `frame-src` debe abrir solo `https://open.spotify.com` y, si YouTube sigue permitido, el host exacto de embed elegido. Nada de `frame-src https:`.
- Un embed de Spotify puede poner sus propias cookies/almacenamiento en su dominio al interactuar; explicarlo en privacidad si la web pasa a dominio propio. No cargar embeds antes de interacción reduce exposición y mejora rendimiento.

### 35.8 `localStorage`: uso, riesgos y migración

Uso actual: guardar listas de Radio por estación en el navegador del visitante, incluyendo canciones añadidas, borradas y semillas ya migradas. Decisión pendiente de Andres: si sus canciones deben verse para todo el mundo mediante edición de la web o playlists Spotify por estación. Mientras tanto, no prometer sincronización pública.

Riesgos:

- `localStorage` es legible por cualquier JS del mismo origen. Si hubiera XSS, el atacante podría leerlo. Por eso nunca guardar secretos, tokens, contraseñas, datos personales ni conversación.
- Persiste hasta que el usuario limpia datos del sitio. No usarlo para consentimiento legal sin diseño RGPD/LSSI y caducidad/versión.
- Puede contener datos viejos o manipulados por el propio usuario/extensiones. Al leer, tratarlo como entrada no fiable.
- Cuota limitada y excepciones en modo privado/navegadores restrictivos: envolver lectura/escritura en `try/catch` y seguir funcionando con semillas en memoria.
- Claves con prefijo y versión, por ejemplo `joy-radio:v2`, para migrar sin romper.
- Guardar estructura mínima: proveedor, ID validado, título/artista recortados, estación de lista cerrada y marcas de borrado/migración. No guardar URL cruda ni HTML.
- Al migrar semillas nuevas: añadir una sola vez, no duplicar si el visitante ya la tenía, no resucitar una semilla borrada a mano y no borrar canciones añadidas por el visitante.
- Botón/restablecer debe borrar solo claves de Radio, no todo el almacenamiento del origen si en el futuro hay idioma/consentimiento.

Patrón de lectura segura:

```js
function leerRadio() {
  try {
    const raw = localStorage.getItem('joy-radio:v2');
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
    return sanearRadio(data); // estaciones cerradas, IDs validados, textos recortados
  } catch {
    return null;
  }
}
```

`sanearRadio` debe construir objetos nuevos campo a campo. No hacer `Object.assign({}, jsonCrudo)` ni fusionar objetos sin filtrar: evita claves inesperadas y contaminación de prototipos (`__proto__`, `constructor`, `prototype`).

### 35.9 Vídeos, mapa y carga bajo demanda

- Vídeos propios: botón «Reproducir» grande por tarjeta; no depender solo de tocar el póster, porque en iPhone/WKWebView con `preload="none"` y controles nativos hubo fallo de arranque. Al pulsar: asignar `src`, `load()`, `play()`, estado «Cargando…», watchdog y reintento/error claro. Solo un vídeo sonando a la vez.
- El fallback a blob, si se mantiene, debe crear `URL.createObjectURL` solo con respuesta del propio origen/asset esperado, revocar el object URL al cambiar/cerrar y no aceptar URL de vídeo pegada por el usuario.
- `media-src 'self' blob:` en CSP propuesta cubre vídeo propio y blob; si los vídeos pasan a CDN, añadir host exacto y motivo.
- Mapa/Google: cargar solo al tocar «Cómo llegar» o abrir mapa. Antes de eso, imagen/fallback local y enlace. Así no se contacta con Google ni se cargan teselas al abrir la página.
- Mapa 2D/3D de mesas: datos internos cerrados, 54 mesas del plano web sin presentar el total como exacto operativo. Selección de mesa no reserva ni bloquea inventario real; deriva a WhatsApp/Fourvenues.
- Three.js/WebGL: no necesita `unsafe-eval`. Si usa decodificadores WASM, valorar solo `'wasm-unsafe-eval'`. Si la geometría es por código y no hay WASM, quitar incluso eso.
- Imágenes: `loading="lazy"` fuera del hero, dimensiones para evitar saltos, `alt` real. No cargar flyers desde CDN que devuelva errores o dominios no controlados sin fallback elegante negro/dorado.

### 35.10 Cookies, rastreadores y privacidad

Decisión actual: abrir sin cookies/CMP ni rastreadores; distribución por enlace de perfil, no Google. Mantener hasta nueva orden.

- No añadir GA4, Meta Pixel, TikTok Pixel, Hotjar, fuentes con tracking innecesario ni iframes sociales precargados sin decisión expresa.
- Si se añade analítica: primero inventario de cookies, banner con aceptar/rechazar/configurar al mismo nivel, no cargar scripts antes de consentimiento, política actualizada, responsable/titular legal `[COMPLETAR]`, retención y derechos.
- La CSP puede permitir dominios de analítica solo cuando el consentimiento ya existe; permitir en CSP no sustituye consentimiento.
- Enlaces salientes a Fourvenues/WhatsApp/Instagram/Spotify/YouTube tienen sus propias políticas al salir o interactuar; la privacidad de Joy debe decirlo si hay dominio propio.
- No fingerprinting. No guardar IP, user-agent completo ni identificadores en cliente.
- Formularios futuros: minimización, finalidad clara, Turnstile/rate limit en borde si hay spam, y nunca pedir tarjeta/DNI en la web de Joy.

### 35.11 Cabeceras HTTP y CSP para hosting propio

En el enlace compartido actual, las cabeceras las controla la plataforma; no afirmar que la CSP propuesta está activa si no se ha verificado en respuesta HTTP. Para hosting propio, el kit Upgrade Pro dejó propuesta detallada en `workspace/joy-eslava/upgrade-pro/03_Ciberseguridad_y_Hardening.md` y `_headers` en paquetes históricos. La web de ChatGPT/Gemini aportó cabeceras simples rescatables:

```text
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
```

Y caché por tipo de recurso:

```text
/index.html
  Cache-Control: public, max-age=0, must-revalidate

/assets/img/*
  Cache-Control: public, max-age=31536000, immutable

/assets/flyers/*
  Cache-Control: public, max-age=604800, stale-while-revalidate=86400

/assets/css/*
  Cache-Control: public, max-age=604800, stale-while-revalidate=86400

/assets/js/*
  Cache-Control: public, max-age=604800, stale-while-revalidate=86400
```

Ajustes obligatorios antes de usar esa caché:

- `immutable` solo para assets con hash en el nombre o contenido que nunca cambia en la misma URL. Flyers que se sustituyen con el mismo nombre no deben cachearse un año.
- HTML revalidando siempre para no servir agenda/enlaces viejos.
- JSON de eventos/carta con TTL corto, por ejemplo 300 s, si se separan en archivos.
- CSS/JS sin hash: TTL moderado o revalidación; con hash: inmutable.
- Vídeos grandes: rango HTTP correcto y caché prudente; probar iPhone.

#### 35.11.1 CSP propuesta, adaptada a Radio/vídeos

La CSP histórica propuesta era estricta, pero anterior a Radio con Spotify. Si se despliega hoy, hay que adaptarla y probarla en Report-Only. Base orientativa, no copiar sin inventario real de dominios:

```text
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; media-src 'self' blob:; worker-src 'self' blob:; child-src blob:; frame-src https://open.spotify.com; object-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; manifest-src 'self'; upgrade-insecure-requests
```

Añadir solo si realmente se usa y con motivo escrito:

- Fuentes Google: `style-src https://fonts.googleapis.com`, `font-src https://fonts.gstatic.com`. Preferible autoalojar fuentes y no abrir.
- Three.js CDN: host exacto y versión fijada + SRI; preferible autoalojar.
- WASM: `'wasm-unsafe-eval'` solo si hay decodificador WASM real.
- Teselas mapa: host exacto en `img-src`/`connect-src`; si el mapa externo solo se abre por enlace/tap, no abrir por defecto.
- YouTube embed: host exacto elegido, por ejemplo `https://www.youtube-nocookie.com`, solo si se mantiene compatibilidad.
- Analítica/píxel: solo tras decisión y consentimiento; borrar dominios si no se usa.

Prohibido como atajo: `script-src 'unsafe-inline' 'unsafe-eval'`, `img-src https:`, `frame-src https:`, comodines `*` o `*.dominio` sin necesidad demostrada. Si algo se rompe, se identifica el recurso legítimo y se abre el host exacto, no toda la política.

#### 35.11.2 Resto de cabeceras recomendadas

- `Strict-Transport-Security`: empezar `max-age=31536000; includeSubDomains` tras verificar HTTPS en dominio y subdominios; `preload` solo después de semanas estable y decisión consciente, porque es casi irreversible.
- `X-Content-Type-Options: nosniff`.
- `X-Frame-Options: DENY` además de `frame-ancestors 'none'`.
- `Referrer-Policy: strict-origin-when-cross-origin`.
- `Permissions-Policy`: cámara, micrófono, geolocalización, USB, pago y sensores apagados salvo necesidad real; `fullscreen=(self)`, `autoplay=(self)` y `picture-in-picture=(self)` si vídeos/Radio lo requieren.
- `Cross-Origin-Opener-Policy: same-origin`.
- `Cross-Origin-Resource-Policy: same-origin` si no se comparten assets con terceros.
- `X-Permitted-Cross-Domain-Policies: none`.
- No activar `Cross-Origin-Embedder-Policy: require-corp` sin necesidad de aislamiento cross-origin; puede romper embeds/teselas/fuentes.
- `/.well-known/security.txt` solo con email de seguridad real vigilado y dominio final; no publicar placeholder.

#### 35.11.3 Despliegue seguro de CSP

1. Inventariar dominios reales en móvil y escritorio: scripts, estilos, fuentes, imágenes, vídeos, mapa, Spotify, YouTube si aplica.
2. Publicar primero `Content-Security-Policy-Report-Only` y revisar violaciones.
3. Separar ruido de extensiones de recursos legítimos olvidados.
4. Pasar a CSP aplicada en hora de bajo tráfico.
5. Probar en iPhone real: agenda, filtros, chat, Radio Spotify, añadir/borrar canción, vídeos, mapa 2D/3D, ES/EN, WhatsApp y Fourvenues.
6. No estrenar CSP aplicada y HSTS preload el mismo día.


### 35.12 Cadena de suministro y dependencias

- Preferir autoalojar JS/CSS/fuentes críticos. Menos terceros, menos fuga de IP, menos riesgo si un CDN cambia o cae.
- Si se usa CDN: versión exacta, nunca `latest`; SRI `integrity="sha384-..."` y `crossorigin="anonymous"` cuando aplique; CSP con host exacto.
- No cargar scripts desde URLs pegadas en documentos, chats o material de terceros sin revisar origen, licencia y hash.
- Paquetes ZIP/RAR de Gemini/ChatGPT: tratar como código no confiable hasta auditar. Revisar archivos ocultos, scripts, enlaces, dominios, formularios, trackers, precios, estimador retirado y enlaces genéricos antes de integrar.
- El HTML suelto de ChatGPT era carcasa; el paquete real estaba en RAR con CSS/JS/3D/flyers. No desplegar un HTML que referencia assets ausentes ni asumir que funciona porque se ve el título.
- Mantener inventario de dependencias: nombre, versión, origen, licencia, motivo, fecha de revisión y cómo actualizar.
- Antes de publicar, buscar en el paquete: `eval`, `innerHTML`, `document.write`, `http://`, dominios desconocidos, `api_key`, `token`, `password`, `secret`, precios internos y «EnJoy Eslava» en piezas creadas por nosotros.

### 35.13 Qué NO hacer nunca

- No pedir ni aceptar contraseñas, claves Fourvenues, tokens, códigos SMS/email o claves API en chat. Acceso por flujo seguro y solo cuando la tarea lo necesita.
- No meter secretos en HTML, JS, JSON, README, GitHub, Drive compartido ni capturas.
- No publicar precios de entradas/mesas ni «desde X €» en web/Instagram. Excepción: carta de botellas aprobada. Precios internos VIP no salen.
- No inventar edad mínima, disponibilidad, aforo, promociones, dress code, canciones de La Ola ni sesiones futuras no publicadas.
- No enlazar Nochevieja a VSI9 como principal; principal O5OS. No usar enlaces genéricos si hay ficha directa.
- No reintroducir estimador/divisor por grupo con importes en vista pública; Andres lo mandó retirar.
- No tocar `@andresfbgo` sin petición expresa para ese cambio concreto.
- No automatizar likes/unfollows ni saltar límites de Instagram.
- No incrustar música con copyright en vídeos; proponer audio oficial de Instagram/Spotify.
- No añadir cookies/trackers/píxeles «por si acaso».
- No abrir CSP con comodines para arreglar un fallo sin diagnosticar.
- No guardar datos personales en `localStorage`.
- No presentar propuestas de seguridad como desplegadas sin verificar cabeceras/respuesta real.
- No borrar historial del README: append fechado con qué cambió, por qué y cómo se verificó.

### 35.14 Checklist de seguridad para ChatGPT antes de entregar cambios

Antes de decir «listo», ChatGPT debe comprobar y reportar:

- [ ] Enlaces Fourvenues directos por sesión, códigos vigentes y O5OS principal en Nochevieja.
- [ ] WhatsApp correcto 658 275 490 y texto prellenado codificado sin datos sensibles.
- [ ] Todo `target="_blank"` externo con `rel="noopener noreferrer"`.
- [ ] Chat: payload XSS se ve como texto; no hay `innerHTML` con entrada del usuario.
- [ ] Radio: Spotify válido entra; dominio falso, iframe pegado y `javascript:` se rechazan; título/artista con HTML se pinta como texto.
- [ ] YouTube, si sigue: solo ID válido y host oficial; enlace con parámetros raros no inyecta nada.
- [ ] `localStorage`: dato corrupto no rompe; migración no duplica ni resucita borradas; restablecer no borra claves ajenas.
- [ ] Parámetros URL: `?lang=<script>` cae a español; no hay open-redirect.
- [ ] Vídeos: reproducen en móvil, solo uno a la vez, error/reintento claro, sin autoplay con sonido.
- [ ] Mapa externo no carga hasta interacción; mapa de mesas no promete reserva real.
- [ ] Sin cookies/trackers nuevos al abrir; embeds de terceros solo tras interacción cuando sea posible.
- [ ] Sin precios de entradas/mesas, sin estimador, sin «EnJoy Eslava» en piezas propias.
- [ ] Búsqueda de secretos en archivos entregados sin resultados.
- [ ] ES/EN completo en lo tocado, incluidos aria-labels y mensajes de error.
- [ ] Móvil 390 px sin overflow, botones tocables y texto legible.
- [ ] Si hay hosting propio: HTTPS, cabeceras verificadas con respuesta real, CSP Report-Only revisada y luego aplicada.
- [ ] README actualizado con append fechado y estado honesto: hecho, propuesto o pendiente.

### 35.15 Hosting propio: orden seguro de migración

Si Andres decide salir del enlace con marca de Muse a hosting propio:

1. Elegir dominio/hosting con su aprobación; no registrar ni pagar sin orden.
2. Exportar V1 completa y verificar assets, vídeos, Radio, fuentes y rutas relativas.
3. Subir a entorno de prueba no enlazado en bios.
4. Activar HTTPS y redirección HTTP→HTTPS.
5. Añadir `_headers` o equivalente: seguridad, caché por ruta y CSP Report-Only.
6. Probar iPhone/Android/escritorio y consola sin errores críticos.
7. Revisar legal: titular `[COMPLETAR]`, aviso legal, privacidad, cookies si aplica, condiciones y edad a confirmar por WhatsApp si sigue sin verificar.
8. Pasar CSP a aplicada y HSTS sin preload.
9. Cambiar bios solo cuando la URL final responda bien y Andres lo apruebe; conservar enlaces Fourvenues existentes.
10. Tras semanas estable, valorar HSTS preload y `security.txt` con contacto real.
11. Mantener copia de seguridad y procedimiento de rollback: volver al enlace anterior si agenda/Radio/vídeos fallan.

### 35.16 Registro de decisiones de código/seguridad ya tomadas

- Web V1 es la versión de trabajo; V2 solo si Andres la pide expresamente.
- Sin precios de entradas/mesas en público; conversión a Fourvenues/WhatsApp.
- Enlace de perfil como distribución principal; sin cookies/CMP/rastreadores al abrir.
- Mapa externo bajo demanda, no precargado.
- Chat determinista con datos verificados y derivación a WhatsApp si no sabe.
- Radio funcional con Spotify fino; canciones semilla verificadas en feeds; La Ola sin tema inventado.
- Guardado Radio en `localStorage` por visitante, con decisión pendiente sobre visibilidad pública.
- Vídeos con botón Reproducir y fallback por fallo iPhone.
- Rescate ChatGPT: aprovechar seguridad/cabeceras/caché y funciones útiles; no rescatar enlaces genéricos, estimador visible, dominio placeholder ni ausencia de ES/EN/Radio/vídeos/domingos.
- Kit Upgrade Pro de ciberseguridad preparado el 2026-12-14, sin desplegar por sí solo: CSP, cabeceras, anti-XSS, SRI/autoalojado, anti-bots ligero y checklist A+ quedan como guía para hosting propio.

### 35.17 Frase de control para quien continúe

Si un cambio toca enlaces, datos, embeds, almacenamiento o terceros, no basta con que «se vea bien»: hay que decir qué destino abre, qué dato guarda, qué dominio nuevo contacta, qué pasa con entrada maliciosa y cómo se probó en móvil. Si no se puede responder, el cambio no está listo.


## 36. Radio Joy y primer despliegue en Netlify — 2026-12-21

- Radio Joy se completó con 13 recomendaciones editoriales de Spotify, marcadas explícitamente como sugerencias y separadas de temas identificados en sesiones/feeds. Se rellenó La Ola con cinco clásicos de synth-pop/pop ochentero.
- Se mejoró el diseño móvil con fila de emisoras deslizable, scroll-snap, blancos táctiles mínimos de 44 px y reproductor/controles reordenados.
- El lote de música se integra una sola vez en las listas locales antiguas y no reaparece tras borrarse. El detalle técnico y los IDs están en [docs/actualizacion-radio-joy-netlify-2026-12-21.md](docs/actualizacion-radio-joy-netlify-2026-12-21.md).
- [Plan para avanzar de pre-alpha a alpha, beta y v1](docs/plan-pruebas-prealpha-alpha-beta.md). La lista separa comprobaciones del dueño de Joy y del equipo técnico.
- La web se desplegó por Netlify Drop en `https://resonant-jelly-145d69.netlify.app/`. El 21 dic Andres autorizó hacerla pública; cualquiera con el enlace puede visitar la producción. El deploy es manual y el repo no está conectado a despliegue continuo. La captura del archivo `web/_headers` en el paquete no prueba que cada cabecera esté activa: falta comprobarlas en una respuesta HTTP.
- En el dashboard de Netlify se observó el agente Google Antigravity (Gemini 3.8 Flash). Es una herramienta del panel y no un chatbot incorporado a la web.
- La nota técnica lista las rutas verificadas, límites de pruebas y procedimiento de carga. La rama de código es `codex/hardening-radio-chat`; no equivale a que el PR #1 esté fusionado en `main`.
