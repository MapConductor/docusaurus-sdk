---
title: "Teselas de imagen PMTiles"
description: "Muestra teselas reunidas en un solo archivo (PMTiles), leyéndolas directamente del servidor."
sidebar_position: 4
---

# Teselas de imagen PMTiles

Al instalar `@mapconductor/docusaurus-pmtiles`, pueden usar `PMTilesRasterLayer`.
En `url` se escribe el archivo PMTiles (una URL `http(s)://` o la ruta de un archivo ubicado en `static/` del sitio).
No hace falta preparar un servidor de teselas: basta con colocar el archivo para superponerlo en el mapa.

```sh
npm install @mapconductor/docusaurus-pmtiles
```

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (36.5785, -118.2923), zoom = 13)

    PMTilesRasterLayer {
        url = "https://pmtiles.io/usgs-mt-whitney-8-15-webp-512.pmtiles"
        attribution = "[USGS](https://www.usgs.gov/)"
    }
}
```

Es el mapa topográfico del USGS del monte Whitney (California).
