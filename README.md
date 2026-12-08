# DiVE Community Portal · Edición Digital IVE

Portal web editorial y comunitario dedicado al grupo femenino surcoreano **IVE** (Starship Entertainment), desarrollado con **HTML5, CSS3 y JavaScript modular** como proyecto personal siguiendo la metodología **Proceso de Software Personal (PSP)**.

**Sitio publicado:** [diegomlatorre.github.io/psp](https://diegomlatorre.github.io/psp/)

## Características

- **Portada editorial:** Historia de portada automática, vídeo oficial, columna `Última Hora`, selección editorial sin duplicados y conexión con `@ivestarship`.
- **Noticias:** Archivo histórico, búsqueda en vivo y filtros por categorías como Premios, Lanzamientos, Moda y Redes, y Eventos.
- **Integrantes:** Perfiles interactivos de An Yu-jin, Gaeul, Rei, Jang Won-young, Liz y Leeseo, con filtros por rol artístico e información visual.
- **Estadísticas y discografía:** Rankings Top Global y Top Corea, catálogo de álbumes filtrable, premios y gráficos dinámicos en HTML5 Canvas.
- **Foro comunitario:** Publicación de hilos y comentarios, reacciones y registro de miembros con persistencia local mediante `localStorage`.
- **Diseño adaptable:** Interfaz responsive y recursos gráficos optimizados para escritorio y dispositivos móviles.

## Tecnologías

- HTML5
- CSS3
- JavaScript
- HTML5 Canvas
- Webpack
- LocalStorage

## Estructura del proyecto

```text
psp/
├── css/                 # Hojas de estilo
├── img/                 # Recursos gráficos
├── js/                  # Módulos JavaScript
├── index.html           # Portada
├── news.html            # Noticias
├── article.html         # Lectura de artículos
├── members.html         # Integrantes
├── stats.html           # Estadísticas y discografía
├── forum.html           # Foro comunitario
├── forum-register.html  # Registro del foro
└── webpack.config.*.js  # Configuración de desarrollo y producción
```

## Ejecutar localmente

### Con Python

Desde la raíz del proyecto:

```bash
python3 -m http.server 8080
```

Abre <http://localhost:8080> en el navegador.

> Se recomienda usar HTTP local en lugar de abrir los archivos directamente para que se carguen correctamente los recursos, vídeos, módulos y visualizadores embebidos.

### Con npm y Webpack

Instala las dependencias:

```bash
npm install
```

Inicia el servidor de desarrollo:

```bash
npm start
```

Crea la versión de producción:

```bash
npm run build
```

Los archivos generados se guardarán según la configuración del proyecto en Webpack.

## Licencia

Este proyecto se distribuye bajo la licencia MIT. Consulta el archivo [LICENSE.txt](LICENSE.txt) para obtener más información.
