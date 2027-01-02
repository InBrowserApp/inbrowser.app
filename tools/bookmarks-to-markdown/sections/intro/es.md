## Cómo exportar marcadores de Chrome, Edge o Firefox

En Chrome, abre el Administrador de marcadores y elige **Exportar marcadores** en su menú. En Edge, abre Favoritos y elige **Exportar favoritos**. En Firefox, abre el catálogo de marcadores y usa **Importar y respaldar** para exportarlos en HTML. Las copias de seguridad JSON de Firefox tienen otro formato.

Suelta aquí el archivo HTML. Revisa el código Markdown y cópialo en una nota o descarga `bookmarks.md`. Puedes abrir el archivo en Obsidian o añadir la lista a un README. Para ver cómo queda, pega el texto en la [vista previa de Markdown](/es/tools/markdown-previewer/).

## Cómo se organizan las carpetas en Markdown

Cada carpeta con nombre se convierte en un elemento de la lista en negrita. Sus enlaces aparecen debajo con sangría, en el orden de la exportación. Por ejemplo, un marcador llamado MDN dentro de la carpeta Lectura queda así.

```text
- **Lectura**
  - [MDN](<https://developer.mozilla.org/>)
```

Los enlaces repetidos conservan su posición. Si un enlace no tiene título, se muestra su dirección como texto. Los signos de menor y mayor que rodean la dirección evitan que los paréntesis corten el enlace. Para obtener una hoja de cálculo con las rutas de las carpetas y las fechas, usa el [conversor de marcadores a CSV](/es/tools/bookmarks-to-csv-converter/).

## ¿Qué enlaces se incluyen?

Usa un archivo HTML de marcadores exportado del navegador en UTF-8 de hasta 20 MiB. Las listas muy grandes o con muchos niveles pueden superar el límite de conversión. Solo se incluyen direcciones HTTP y HTTPS sin credenciales de acceso en la URL. Se omiten los marcadores que ejecutan código (bookmarklets), los archivos locales y las páginas de configuración del navegador. También se excluyen los iconos, las descripciones y las fechas.

El conversor lee el archivo en tu navegador sin visitar las páginas guardadas ni descargar iconos. Antes de compartir el Markdown, revisa si contiene enlaces privados o tokens de acceso.
