# Jeddah & Dubái · Guía de Arquitectura, Arte y Viaje (26 Dic 2026 – 2 Ene 2027)

Web estática interactiva preparada para **GitHub Pages**, diseñada como cuaderno de viaje para:
- **Jeddah (Arabia Saudí):** 26 – 29 de diciembre de 2026
- **Dubái (Emiratos Árabes Unidos):** 29 de diciembre de 2026 – 2 de enero de 2027

## Estructura de páginas
- `index.html` — Portada selector de destino e hilos arquitectónicos que conectan ambas ciudades.
- `jeddah.html` — Página de **Jeddah (26–29 Dic)** encabezada por su mapa interactivo con pines numerados y cálculo de proximidad.
- `dubai.html` — Página de **Dubái (29 Dic – 2 Ene)** encabezada por su mapa interactivo, fichas, itinerario y especial Fin de Año.

## Características
- **Curaduría con foco en Arquitectura y Arte:** Hilos arquitectónicos que conectan ambas ciudades (*Serie Architects*, *SOM*, arquitectura vernácula en piedra de coral) y fichas técnicas con arquitectos, años y claves espaciales.
- **Catálogo interactivo filtrable:** Filtro por ciudad, categoría, buscador por arquitecto o barrio, filtro "Solo Arquitectura & Arte" y lista personal de **★ Favoritos** guardada en `localStorage`.
- **Mapa interactivo (Leaflet):** Pines codificados por categoría para Jeddah y Dubái con salto directo desde cualquier ficha y enlaces a Google Maps.
- **Itinerario día a día (8 días) con checklist:** Progreso guardado localmente en el navegador.
- **Especial Fin de Año en Dubái (31 Dic):** Zonas de fuegos artificiales, rooftops y cronograma de cortes de tráfico y Metro.
- **Modo claro / oscuro** y diseño responsive sin dependencias de compilación.

## Publicar en GitHub Pages

1. Crea un repositorio vacío en GitHub (por ejemplo `viaje-jeddah-dubai`).
2. Conecta tu repositorio local y sube la rama `main`:

```bash
git remote add origin https://github.com/TU_USUARIO/viaje-jeddah-dubai.git
git push -u origin main
```

3. En GitHub, ve a **Settings → Pages → Build and deployment → Source: Deploy from a branch**, selecciona `main` y carpeta `/ (root)`, y guarda. En 1–2 minutos tendrás tu web publicada en `https://TU_USUARIO.github.io/viaje-jeddah-dubai/`.
