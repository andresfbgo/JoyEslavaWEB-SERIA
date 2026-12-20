# joy-eslava.html en bloques

La web real exportada del espacio Muse (1 archivo HTML, 31.047.021 bytes,
7.187 líneas, 45 assets incrustados) no cabe entera en una subida al repo.
Se partió en 4 bloques de ~7,5 MB, y cada bloque en dos mitades de ~3,9 MB
porque la subida rechazaba los de 7,5 MB (HTTP 413). En el repo van 8 archivos:

- joy-eslava.html.00.0.part / joy-eslava.html.00.1.part
- joy-eslava.html.01.0.part / joy-eslava.html.01.1.part
- joy-eslava.html.02.0.part / joy-eslava.html.02.1.part
- joy-eslava.html.03.0.part / joy-eslava.html.03.1.part

## Unirlos

Mac/Linux:
cat joy-eslava.html.00.0.part joy-eslava.html.00.1.part joy-eslava.html.01.0.part joy-eslava.html.01.1.part joy-eslava.html.02.0.part joy-eslava.html.02.1.part joy-eslava.html.03.0.part joy-eslava.html.03.1.part > joy-eslava.html

Windows (cmd):
copy /b joy-eslava.html.00.0.part+joy-eslava.html.00.1.part+joy-eslava.html.01.0.part+joy-eslava.html.01.1.part+joy-eslava.html.02.0.part+joy-eslava.html.02.1.part+joy-eslava.html.03.0.part+joy-eslava.html.03.1.part joy-eslava.html

## Verificación

SHA-256 del archivo unido, comprobado el 2026-12-20:
786341a25e49b833cbd2da21285b64bde16703167a1c1b76b3b7d8bbe69fa309
