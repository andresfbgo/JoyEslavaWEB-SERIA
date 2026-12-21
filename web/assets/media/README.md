# Media de la V1

Los archivos `video-*.txt` contienen los vídeos originales codificados en Base64 y separados en fragmentos para que GitHub pueda almacenarlos. `joy-eslava-editable.html` solicita los fragmentos de cada vídeo solo cuando la persona pulsa reproducir, los une en el orden indicado y los carga mediante una Blob URL.

Para publicar esta copia, conserva **toda la carpeta `web/`** y su estructura. No copies únicamente el HTML: los vídeos se descargan desde `assets/media/`.

Los bloques originales de `web-real-bloques/` siguen intactos como exportación de referencia.
