# Rescate web ChatGPT Joy Eslava — auditoría 20 dic 2026

Fuente: `~/workspace/user/files/index.html` = `Joy-Eslava-Preview-FINAL.html` (idénticos, 41 KB, 770 líneas).
El paquete completo está en `~/workspace/user/files/JoyChatGPT.rar` (4,1 MB): `assets/css/styles.css` (50 KB),
`assets/js/app.js` (76 KB), `assets/js/sala3d.js` (25 KB), `assets/js/mapa.js`, imágenes webp y 8 flyers jpg.
Sin esos assets el HTML solo es carcasa: agenda, calendario, carta, chat y 3D se pintan desde `app.js`.
Auditoría sobre el HTML + inventario del RAR; el interior de `app.js` no se pudo extraer en esta sesión
(sin descompresor RAR), así que chat/agenda se juzgan por su estructura y textos visibles.

## Qué tiene
- Hero foto teatro, ticker sesiones, sesiones Bellaqueo/Latido con enlace a sus webs oficiales.
- Agenda con filtros por sesión + calendario diciembre con flyer por día (JS).
- Sección sala/teatro con datos fijos, zonas VIP (Escenario/Pista/Palcos/Anfiteatro).
- Mapa 3D reservados: vistas por planta, 54 mesas, selección, solicitud VIP por WhatsApp,
  copiar solicitud y compartir plan al grupo. Nota honesta: suele haber más mesas que en el plano.
- Carta botellas con filtros/buscador, combinados 14/18/28/48 €, chupitos 8/14, shishas 50,
  refresco 8, ropero 3, Red Bull +1: datos fijos correctos.
- Cómo llegar con metro Sol/Ópera/Callao y parking Descalzas, mapa OpenFreeMap con fallback.
- Chat ayuda con chips, dock móvil, WhatsApp flotante, SEO/OG/JSON-LD, Cinzel+Manrope.

## Correcto según reglas Joy
- Siempre «Joy Eslava», nunca EnJoy. Sin precios de entradas ni mesas.
- WhatsApp 658 275 490, C/ Arenal 11, horario 00:00-06:00, carta con precios (excepción permitida).
- Diseño elegante romano/dorado, sin degradados morados ni plantilla genérica.

## Incorrecto / flojo
1. **Fourvenues genérico**: 12 enlaces a la página del RRPP, ninguno a ficha directa de evento.
   Sin O5OS principal en Nochevieja ni códigos por sesión: se pierde la venta directa por noche.
2. **Estimador de grupo VIP visible** dividiendo botellas por cabeza: Andres lo mandó retirar
   de la vista pública el 18 dic. En la V1 está fuera; aquí sigue.
3. **Dominio placeholder** `joyeslava.example` en canonical/OG/JSON-LD (17 veces): SEO roto si se publica tal cual.
4. Sin ES/EN, sin Radio Joy, sin vídeos, sin fotos/lightbox, sin agenda de domingos ni sesiones
   nuevas (Cocoteo, La Beata, Million Dollar, tardeos), sin FAQ visible.
5. «Lista gratis» prometida en meta/agenda sin la coletilla de días excepcionales.
6. Dependencias externas: Google Fonts y Three.js por CDN; la V1 evita rastreadores y carga mapa al tocar.

## Qué tiene que la V1 no tenga / mejor
- **Compartir plan al grupo** y **copiar solicitud** en la solicitud VIP: útil y no consta en V1.
- Filtros de agenda por sesión y botón mostrar fechas pasadas.
- Enlaces a webs oficiales de BellaqueoLab y Latido Latino desde sesiones.
- Ticker de sesiones y cuenta atrás en barra superior.
- Mapa con fallback imagen si no carga.

## Lista de rescate priorizada (sin tocar V1 todavía)
1. Botones «Compartir plan al grupo» + «Copiar solicitud» en solicitud VIP.
2. Filtros por sesión en agenda.
3. Enlaces oficiales Bellaqueo/Latido en tarjetas de sesión.
4. Ticker sesiones + cuenta atrás próxima noche.
5. Fallback de mapa y textos de sala («un teatro de verdad»).
6. NO rescatar: estimador por cabeza, enlaces Fourvenues genéricos, dominio .example, CDN sin revisar.
