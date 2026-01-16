# 📥 Media Downloader - Extensión de Chrome

Una extensión de Chrome moderna y fácil de usar para descargar imágenes y videos desde cualquier página web, con soporte avanzado para múltiples plataformas.

## ✨ Características

### 🔍 Escaneo Rápido
- 🔍 **Escaneo automático** de imágenes y videos en cualquier página web
- 📷 **Detección de imágenes** (incluyendo imágenes de fondo CSS)
- 🎬 **Detección de videos** (elementos `<video>`)
- 🎨 **Interfaz moderna** con diseño gradiente y animaciones suaves
- 🔽 **Descarga individual** o descarga masiva de todos los recursos
- 🎯 **Filtros** para mostrar solo imágenes o solo videos
- 📊 **Estadísticas** de recursos encontrados
- ⚡ **Vista previa** de cada recurso antes de descargar

### 🎬 Videos Avanzados (NUEVO)
- 🎯 **Extracción avanzada** de videos de plataformas específicas
- 📺 **YouTube**: Usa API externa para extraer videos de forma confiable
- 🐦 **Twitter/X**: Extrae videos de tweets
- 📸 **Instagram**: Detecta videos de posts y stories
- 🎥 **Vimeo**: Extrae videos con múltiples calidades
- 🎵 **TikTok**: Detecta videos de TikTok
- 🌐 **Sitios genéricos**: Detecta cualquier video HTML5
- 🏷️ **Badges de plataforma**: Identifica automáticamente la plataforma
- ⚠️ **Advertencias**: Muestra limitaciones específicas de cada plataforma
- 📊 **Información de calidad**: Muestra resolución, FPS y formato

## 📋 Requisitos

- Google Chrome (versión 88 o superior)
- Windows, macOS o Linux

## 🚀 Instalación

### Paso 1: Preparar los archivos

La extensión ya está lista en la carpeta `chrome-media-downloader`. Asegúrate de que contenga todos estos archivos:

```
chrome-media-downloader/
├── manifest.json
├── popup.html
├── popup.css
├── popup.js
├── background.js
├── content.js
└── icons/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

### Paso 2: Cargar la extensión en Chrome

1. **Abre Google Chrome**

2. **Accede a las extensiones:**
   - Escribe en la barra de direcciones: `chrome://extensions/`
   - O ve a: Menú (⋮) → Más herramientas → Extensiones

3. **Activa el Modo de desarrollador:**
   - En la esquina superior derecha, activa el interruptor "Modo de desarrollador"

4. **Carga la extensión:**
   - Haz clic en el botón "Cargar extensión sin empaquetar"
   - Navega hasta la carpeta `chrome-media-downloader`
   - Selecciona la carpeta y haz clic en "Seleccionar carpeta"

5. **¡Listo!** La extensión ahora aparecerá en tu lista de extensiones

### Paso 3: Fijar la extensión (Opcional)

Para acceder fácilmente a la extensión:
- Haz clic en el icono de extensiones (🧩) en la barra de herramientas
- Busca "Media Downloader"
- Haz clic en el icono de pin (📌) para fijarla a la barra de herramientas

## 📖 Cómo usar

### Pestaña "Escaneo Rápido"

1. **Navega a cualquier página web** que contenga imágenes o videos

2. **Haz clic en el icono de la extensión** en la barra de herramientas

3. **Haz clic en "Escanear Página"** para buscar todos los recursos multimedia

4. **Revisa los resultados:**
   - Verás una lista de todas las imágenes y videos encontrados
   - Cada recurso muestra una vista previa, tipo, URL y dimensiones

5. **Descarga recursos:**
   - **Individual:** Haz clic en "⬇️ Descargar" en cada recurso
   - **Masiva:** Haz clic en "Descargar Todo" para descargar todos los recursos filtrados

6. **Usa los filtros:**
   - Marca/desmarca "Imágenes" o "Videos" para filtrar los resultados

### Pestaña "Videos Avanzados" (NUEVO)

1. **Navega a una plataforma soportada:**
   - YouTube, Twitter/X, Instagram, Vimeo, TikTok, o cualquier sitio con videos

2. **Abre la extensión y selecciona la pestaña "🎬 Videos Avanzados"**

3. **Haz clic en "Detectar Videos"**
   - La extensión identificará automáticamente la plataforma
   - Mostrará un badge con el nombre de la plataforma
   - Extraerá videos usando técnicas específicas para esa plataforma

4. **Revisa los videos encontrados:**
   - Verás información detallada: plataforma, calidad, resolución, FPS
   - Cada video muestra una vista previa
   - Lee las advertencias específicas de la plataforma si aparecen

5. **Descarga videos:**
   - **Individual:** Haz clic en "⬇️ Descargar" en cada video
   - **Todos:** Haz clic en "Descargar Todos"

**Nota:** La extracción avanzada funciona mejor cuando estás logueado en la plataforma.

## ⚠️ Limitaciones

### Escaneo Rápido - Lo que SÍ funciona:
- ✅ Imágenes estándar (`<img>` tags)
- ✅ Imágenes de fondo CSS
- ✅ Videos HTML5 (`<video>` tags)
- ✅ Recursos con URLs directas

### Videos Avanzados - Plataformas Soportadas:

**YouTube** ✅
- Usa API externa (cobalt.tools) para extraer videos
- Funciona de forma confiable
- Puede tardar unos segundos en procesar
- Extrae múltiples calidades cuando están disponibles

**Twitter/X** ✅
- Extrae videos de tweets
- Funciona con videos nativos
- Algunos pueden ser blob URLs

**Instagram** ⚠️
- Requiere estar logueado
- Funciona con posts y stories
- Algunos videos pueden estar protegidos

**Vimeo** ✅
- Funciona muy bien
- Detecta múltiples calidades
- Extrae URLs directas

**TikTok** ⚠️
- Detección básica
- Algunos videos pueden tener protección

**Sitios Genéricos** ✅
- Detecta cualquier `<video>` HTML5
- Busca streams HLS (.m3u8)
- Funciona con la mayoría de sitios

### Lo que NO funciona:
- ❌ Videos con DRM fuerte (Netflix, Amazon Prime, etc.)
- ❌ Videos completamente encriptados
- ❌ Contenido que requiere autenticación especial
- ❌ Streams en vivo (en la mayoría de casos)

## 🔧 Solución de problemas

### La extensión no aparece
- Verifica que el Modo de desarrollador esté activado
- Recarga la extensión desde `chrome://extensions/`

### No se encuentran recursos
- Asegúrate de que la página haya cargado completamente
- Algunas páginas cargan contenido dinámicamente; espera unos segundos y vuelve a escanear
- Verifica que los filtros de "Imágenes" y "Videos" estén activados

### Las descargas no funcionan
- Verifica los permisos de descarga en Chrome
- Algunas páginas pueden bloquear descargas por CORS
- Intenta descargar recursos de una en una en lugar de todas a la vez

### Errores de permisos
- La extensión necesita permisos para acceder a las páginas web
- Si Chrome solicita permisos adicionales, acéptalos

## 🛡️ Privacidad y seguridad

- ✅ La extensión NO recopila ningún dato personal
- ✅ Todo el procesamiento se realiza localmente en tu navegador
- ✅ No se envía información a servidores externos
- ✅ Solo accede a las páginas cuando haces clic en "Escanear Página"

## 📝 Notas legales

- Esta extensión es solo para uso personal y educativo
- Respeta los derechos de autor y las leyes de propiedad intelectual
- No descargues contenido protegido sin permiso
- El desarrollador no se hace responsable del uso indebido de esta herramienta

## 🔄 Actualizaciones

Para actualizar la extensión:
1. Reemplaza los archivos en la carpeta `chrome-media-downloader`
2. Ve a `chrome://extensions/`
3. Haz clic en el botón de recarga (🔄) en la tarjeta de la extensión

## 🐛 Reportar problemas

Si encuentras algún problema o tienes sugerencias:
- Verifica que estés usando la última versión de Chrome
- Intenta desactivar otras extensiones para descartar conflictos
- Recarga la extensión desde `chrome://extensions/`

## 📄 Licencia

Esta extensión es de código abierto y se proporciona "tal cual" sin garantías de ningún tipo.

---

**¡Disfruta descargando tus imágenes y videos favoritos! 🎉**
