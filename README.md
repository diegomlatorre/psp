# DiVE Community Portal · Edición Digital IVE

Portal web editorial y comunitario dedicado al grupo femenino surcoreano **IVE** (Starship Entertainment), desarrollado en HTML5, CSS3 y JavaScript modular bajo metodología **Proceso de Software Personal (PSP)**.

## Módulos principales

- **Portada Editorial GQ × Vogue (`index.html`):** Historia de portada automática con video oficial embebido, columna *Última Hora*, selección editorial sin duplicados, tira fotográfica *The Roster* con los retratos de la alfombra roja MMA 2026 y hub multimedia unificado de **Radio Spotify** + **Instagram `@ivestarship`**.
- **Noticias y Lectura Editorial (`news.html`, `article.html`):** Archivo histórico con búsqueda en vivo y filtros por categoría (`Premios`, `Lanzamientos`, `Moda y Redes`, `Eventos`), artículos en formato revista con fotografías en proporción original, videos oficiales embebidos y sección *"Otras noticias"*.
- **Conoce a las Integrantes (`members.html`):** Perfiles clicables de An Yu-jin, Gaeul, Rei, Jang Wonyoung, Liz y Leeseo con filtros por rol artístico, momentos icónicos y visualizador oficial de Instagram integrado en cada ficha.
- **Estadísticas y Discografía (`stats.html`):** *Data Desk* interactivo con rankings **Top Global** (*Spotify / Billboard Global 200*) y **Top Corea** (*Circle Digital / iChart PAK*), catálogo de álbumes filtrable por formato, palmarés de premios y gráficos dinámicos en **HTML5 Canvas** (reproducciones y ventas físicas por era + balance de trofeos).
- **Foro Comunitario DiVE (`forum.html`, `forum-register.html`):** Publicación de hilos, comentarios, reacciones y registro de miembros con persistencia local en `localStorage` y validación modular (`js/validator.js`).

## Cómo ejecutarlo localmente

Para que los videos embebidos de YouTube, la Radio de Spotify y los visualizadores de Instagram carguen con encabezado HTTP válido (`http://localhost`), inicia un servidor local desde la raíz del proyecto:

```bash
python3 -m http.server 8080
```

Luego abre `http://localhost:8080/index.html` en tu navegador.

También puedes usar el servidor de desarrollo de Webpack incluido en `package.json`:

```bash
npm install
npm start
```

## Publicación en GitHub Pages

1. Ve a **Settings → Pages** en tu repositorio de GitHub.
2. En **Build and deployment → Source**, elige **Deploy from a branch**.
3. Selecciona la rama **`main`** y la carpeta **`/ (root)`**, luego guarda.
4. En unos minutos tu portal quedará en línea en `https://<tu-usuario>.github.io/<nombre-del-repo>/`.
