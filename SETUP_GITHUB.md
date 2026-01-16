# 🚀 Cómo Subir a GitHub

## Opción 1: Usando GitHub Desktop (Más Fácil)

1. **Descarga GitHub Desktop** si no lo tienes:
   - https://desktop.github.com/

2. **Abre GitHub Desktop**

3. **File → Add Local Repository**
   - Selecciona la carpeta: `c:\Users\alberto\.gemini\antigravity\playground\vector-planetary\chrome-media-downloader`

4. **Publish Repository**
   - Nombre: `video-photo-downloader-extension`
   - Descripción: `Chrome extension to download videos and photos from web pages`
   - ✅ Marca como público o privado según prefieras
   - Click "Publish repository"

¡Listo! Tu proyecto estará en GitHub.

---

## Opción 2: Usando Git en Terminal

### Paso 1: Inicializar Git

Abre PowerShell en la carpeta del proyecto y ejecuta:

```powershell
cd "c:\Users\alberto\.gemini\antigravity\playground\vector-planetary\chrome-media-downloader"
git init
git add .
git commit -m "Initial commit: Chrome Media Downloader Extension"
```

### Paso 2: Crear Repositorio en GitHub

1. Ve a https://github.com/new
2. Nombre del repositorio: `video-photo-downloader-extension`
3. Descripción: `Chrome extension to download videos and photos from web pages`
4. Elige público o privado
5. **NO** marques "Initialize with README" (ya tienes uno)
6. Click "Create repository"

### Paso 3: Conectar y Subir

GitHub te mostrará comandos. Usa estos (reemplaza `TU-USUARIO` con tu usuario de GitHub):

```powershell
git remote add origin https://github.com/TU-USUARIO/video-photo-downloader-extension.git
git branch -M main
git push -u origin main
```

---

## 📝 Información del Proyecto

**Nombre sugerido:** `video-photo-downloader-extension`

**Descripción:**
```
Chrome extension to download videos and photos from web pages with advanced platform-specific extraction for YouTube, Twitter, Instagram, Vimeo, TikTok and more.
```

**Topics/Tags sugeridos:**
- chrome-extension
- video-downloader
- image-downloader
- youtube-downloader
- media-downloader
- javascript
- web-scraping

---

## 🔄 Actualizaciones Futuras

Cuando hagas cambios:

```powershell
git add .
git commit -m "Descripción de los cambios"
git push
```

---

## ⚠️ Nota Legal

Recuerda agregar en el README que:
- Los usuarios son responsables del uso legal de la extensión
- Respetar derechos de autor
- No descargar contenido protegido sin permiso
