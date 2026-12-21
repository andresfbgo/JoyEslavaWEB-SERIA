# Plan de pruebas y salida: pre-alpha, alpha, beta y v1

**Actualizado:** 2026-12-21  
**Web pública de pruebas:** https://resonant-jelly-145d69.netlify.app/  
**Código:** rama `codex/hardening-radio-chat`, PR [#1](https://github.com/andresfbgo/JoyEslavaWEB-SERIA/pull/1)

## Estado de hoy

La web está accesible públicamente en Netlify y sus rutas principales se abrieron después del despliegue. Radio Joy muestra cinco emisoras y sus nuevas canciones. Eso permite empezar una **pre-alpha pública**: una primera versión para detectar fallos y recoger comentarios.

Esto todavía no equivale a una beta ni a una v1. Algunas comprobaciones requieren teléfonos reales, confirmar contenido con Joy y revisar cabeceras HTTP en respuestas reales. Además, Netlify Drop publica manualmente un paquete; el repo no tiene despliegue continuo configurado.

## 1. Comprobaciones de Andres

Estas pruebas sirven para confirmar que el contenido representa lo que Joy ofrece y que la experiencia resulta natural. No hace falta saber programar.

### A. Acceso, navegación y aspecto general

- [ ] Abre el enlace desde un móvil **sin iniciar sesión en Netlify**; idealmente prueba tanto Wi-Fi como datos móviles.
- [ ] Comprueba que cargan la portada y los enlaces a Agenda, Radio Joy, La sala, Mesas VIP y Más.
- [ ] Cambia de español a inglés y vuelve a español. Revisa que no queden encabezados o botones principales en el idioma anterior.
- [ ] Prueba el menú, el botón de volver del navegador y los enlaces del pie.
- [ ] Revisa iPhone/Safari y, si está disponible, Android/Chrome. Comprueba que no haya texto cortado, contenido fuera de pantalla o botones demasiado pequeños.
- [ ] Prueba también una pantalla grande; confirma que el hero y el dial conservan el encuadre que te gusta.

### B. Información y conversiones reales

- [ ] Agenda: sesiones, fechas, flyers y enlaces de entradas apuntan a la sesión correcta; confirma también los domingos.
- [ ] Sala: fotos y vídeos corresponden a Joy Eslava, cargan y se pueden reproducir. Comprueba la experiencia desde móvil.
- [ ] Diseña tu noche y Pase privado: recorre cada paso, usa atrás/adelante y confirma que el resultado tiene sentido. No compartas códigos de acceso privados en capturas o comentarios.
- [ ] Mesas VIP: mapa 2D, zonas y botones se entienden en móvil. Comprueba que WhatsApp abre el número correcto y el mensaje previo esperado; no hace falta enviar el mensaje.
- [ ] Carta: nombres, categorías y precios publicados coinciden con la carta aprobada.
- [ ] Información: normas, ubicación, transporte y preguntas frecuentes reflejan lo que la sala quiere comunicar.

### C. Radio Joy

- [ ] Entra en cada emisora y confirma nombre, portada, canciones y orden.
- [ ] Prueba L1/R1, los controles de canción y apagar.
- [ ] En móvil, desliza la fila de emisoras con el dedo y confirma que se entiende que hay más de una.
- [ ] Pulsa temas de Spotify y comprueba que el embed carga. Algunas canciones pueden pedir iniciar sesión o abrir Spotify; apunta cuál falla y desde qué dispositivo.
- [ ] En una ventana privada/incógnito, prueba añadir una canción de prueba, recargar y borrarla. La radio guarda las listas en el navegador; una ventana privada evita tocar las canciones guardadas en tu navegación habitual.
- [ ] Confirma que las sugerencias editoriales encajan con cada emisora y que la web no las atribuye a un flyer o feed cuando son recomendaciones.

### D. Cómo reportar un fallo

Copia esta plantilla y completa lo que sepas:

```text
Página/enlace:
Dispositivo y navegador:
Qué hice:
Qué esperaba:
Qué ocurrió:
¿Pasa siempre o una vez?:
Captura o vídeo (si ayuda):
```

No incluyas teléfonos personales, códigos de pases privados, datos de reservas ni información de acceso.

## 2. Comprobaciones técnicas del equipo de desarrollo

ChatGPT, Gemini, Muse o una persona desarrolladora pueden repartirse estas tareas, pero deben trabajar desde el mismo repo y anotar qué rama/commit probaron.

### A. Reproducibilidad y diferencias entre código y producción

- [ ] Revisar el PR #1 y confirmar la rama exacta que contiene la implementación.
- [ ] Comparar `web/radio.html`, `web/data/stations.json`, `web/js/radio.js` y el paquete desplegado para evitar divergencia de datos.
- [ ] Registrar el commit y los ficheros exactos incluidos en cada despliegue manual.
- [ ] Decidir cómo se desplegará después: continuar con Netlify Drop y checklist repetible, o conectar GitHub a Netlify y configurar explícitamente la rama objetivo. No conectar una rama distinta por defecto.
- [ ] Mantener el ZIP/build fuera de artefactos internos del sitio y no incluir informes de rescate, borradores o documentación no pública.

### B. Pruebas automáticas y de navegador

- [ ] Ejecutar parser/linter HTML, CSS y JavaScript; revisar consola y errores de red.
- [ ] Probar rutas internas y enlaces externos; clasificar 404, redirecciones y destinos de Fourvenues.
- [ ] Añadir casos de prueba para cinco emisoras, orden, IDs duplicados, carga/guardado, lote 2, migración desde almacenamiento viejo, borrar canción, restablecer y almacenamiento corrupto/denegado.
- [ ] Probar formularios con títulos largos, Unicode, HTML como texto, URLs falsas, credenciales en URL, `javascript:`, hosts ajenos y entradas vacías. Confirmar que no se convierten en HTML ejecutable.
- [ ] Medir vista responsive al menos a 320, 360, 390, 768 y 1280 px; revisar overflow, foco visible, teclado y etiquetas accesibles.
- [ ] Probar Safari iOS, Chrome Android y Chrome/Firefox escritorio; los emuladores ayudan, pero no sustituyen al menos una prueba en móvil real.
- [ ] Comprobar embeds de Spotify y vídeos con consentimiento/interacción del visitante, bloqueadores y conexiones lentas.
- [ ] Revisar carga de medios: tamaño, MIME, fallback, reintento, memoria de vídeo y ausencia de autoplay con sonido.
- [ ] Comprobar consola y comportamiento cuando Spotify, mapas o red externa no están disponibles.

### C. Seguridad, privacidad y operación

- [ ] Consultar respuestas HTTP reales de producción con `curl -I` o equivalente y verificar HTTPS, HSTS cuando corresponda, CSP, X-Frame-Options, nosniff, Referrer-Policy y Permissions-Policy.
- [ ] Probar que la CSP permite lo requerido (Spotify, mapas, vídeo, fuentes) y bloquea orígenes no autorizados. No relajarla con comodines para ocultar errores.
- [ ] Verificar que se usa `textContent` para contenido escrito por usuarios, que no hay secretos en el repositorio y que enlaces externos de nueva pestaña llevan `rel` seguro.
- [ ] Comprobar que solo se guarda en `localStorage` la lista de radio, sin datos de reserva, identidad o pago.
- [ ] Confirmar copia y rollback: guardar el último paquete bueno y comprobar cómo volver a ese deploy desde Netlify.
- [ ] Revisar coste, límites de almacenamiento/banda y estado del proyecto en Netlify antes de aumentar tráfico o medios.
- [ ] Revisar títulos, descripción, Open Graph, favicon, enlaces canónicos y cómo aparece la URL al compartirla.
- [ ] No inventar aviso legal, privacidad, edad mínima, titular, políticas de admisión ni condiciones. Andres/Joy debe confirmar los datos oficiales antes de cerrar beta o v1.

El informe técnico de Radio Joy explica una tanda concreta de cambios y sus límites: [actualizacion-radio-joy-netlify-2026-12-21.md](actualizacion-radio-joy-netlify-2026-12-21.md). No sustituye una auditoría de seguridad completa ni una revisión legal.

## 3. Criterios para pasar de fase

### Pre-alpha — estado actual

Objetivo: encontrar problemas evidentes y corregir rumbo.

- [x] La web está publicada y se puede visitar sin cuenta de Netlify.
- [x] Portada, Agenda, Radio, plan, sala, VIP, carta e información cargan en la ruta desplegada.
- [x] Radio Joy muestra las cinco emisoras y las recomendaciones nuevas.
- [ ] Andres completa la revisión de contenido y visual en teléfono.
- [ ] El equipo recopila y resuelve errores bloqueantes de primer uso.

Se puede compartir el enlace con una nota transparente como “estamos probando la nueva web”. La URL de Netlify es temporal/de plataforma; no se ha conectado un dominio propio.

### Alpha

Objetivo: validar las funciones centrales con un grupo pequeño y controlado.

Criterios recomendados:

- Agenda y enlaces de entrada confirmados por Joy.
- Recorridos de Pase privado, Diseña tu noche, VIP y Radio verificados en móviles reales.
- Cero defectos críticos o altos abiertos: una ruta rota, reserva enviada al destino equivocado, información falsa o acción principal inaccesible.
- Errores repetibles descritos con pasos y resueltos; mantener registro de lo pendiente.
- Cabeceras de producción comprobadas en HTTP y rutas revisadas.
- Grupo reducido de personas puede probar y mandar feedback sin esperar que todo sea definitivo.

### Beta

Objetivo: validar la web casi completa con un grupo más amplio antes del lanzamiento estable.

Criterios recomendados:

- Contenido, fechas, precios aprobados y destinos de reserva confirmados por Joy.
- Todas las funciones previstas están presentes; lo pendiente está indicado y no parece roto.
- Pruebas móviles/escritorio, ES/EN, accesibilidad básica, rendimiento y seguridad completadas.
- Cero errores críticos/altos abiertos; errores medios conocidos tienen prioridad, dueño y plan de arreglo.
- Plan de soporte, monitorización, copia y vuelta atrás ensayados.
- Beta puede ser pública, pero debe explicar que aún se están corrigiendo detalles.

### Candidata a lanzamiento y v1.0

- Cerrar cambios de diseño grandes; solo arreglos críticos durante la congelación.
- Pasar lista de aceptación de las rutas y embudos de reserva.
- Confirmar contenidos legales y comerciales.
- Conectar dominio final cuando Andres/Joy lo apruebe, revisar DNS/HTTPS, metadatos y enlaces de Instagram.
- Elegir despliegue continuo o manual documentado; fusionar a `main` cuando el PR esté revisado y aprobado.
- Verificar la versión final publicada desde un navegador sin sesión y conservar rollback.

Después de v1.0 siguen mantenimiento y versiones: monitorización, actualización de sesiones, arreglos, seguridad y mejoras incrementales (por ejemplo `v1.1`). No hace falta prometer un salto a “v2” hasta que haya cambios grandes de producto.

## 4. Enlace y comunicación

Enlace actual: https://resonant-jelly-145d69.netlify.app/

Texto posible para Instagram:

> Estamos probando la nueva web de Joy Eslava ✨  
> Esta es una primera versión pre-alpha. Explora la agenda, la sala y Radio Joy; si encuentras algo raro, cuéntanos qué página y desde qué móvil lo viste.  
> [enlace]

La publicación en Instagram es una acción separada; este documento no publica contenido en redes.
