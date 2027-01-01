---
title: "Lo básico de GeoJSON"
description: "Carga un archivo GeoJSON del sitio y dibuja un polígono con huecos."
sidebar_position: 1
---

# Lo básico de GeoJSON

Al instalar `@mapconductor/docusaurus-geojson`, pueden usar `GeoJSONLayer`. No hay que agregar nada a `docusaurus.config.js` (los paquetes instalados se detectan automáticamente).
En `source` se escribe el archivo GeoJSON. El archivo va en `static/` del sitio y se escribe con la ruta del sitio, como `/data/…` (no se pueden usar rutas relativas al Markdown).
Aquí dibujamos un polígono de Dubái con 2 huecos (`/data/dubai.geojson`).

```sh
npm install @mapconductor/docusaurus-geojson
```

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (25.255377, 55.3089185), zoom = 13)

    GeoJSONLayer {
        source = "/data/dubai.geojson"
        fillColor = "#3bb2d07f"
        strokeColor = "#1d7082"
        strokeWidth = 2
    }
}
```

En los colores `"#rrggbbaa"`, los dos últimos dígitos son la opacidad (`7f` es aproximadamente semitransparente).
