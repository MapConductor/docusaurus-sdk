---
title: "Teselas vectoriales"
description: "Dibuja teselas vectoriales con un estilo de MapLibre (style.json). Los datos se leen directamente de un archivo PMTiles."
sidebar_position: 8
---

# Teselas vectoriales

`VectorTileLayer` dibuja teselas vectoriales sobre el mapa según un estilo de MapLibre (`style.json`).
El estilo es un archivo ubicado en `static/` del sitio (`/data/florence.style.json`), y ahí se definen los colores y el grosor de las líneas.

```sh
npm install @mapconductor/docusaurus-vectortile
```

Los datos son el mapa de Florencia (PMTiles) que publica Protomaps, y en el estilo su ubicación se escribe después de `pmtiles://`. No se necesita un servidor de teselas.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (43.7696, 11.2558), zoom = 14)

    VectorTileLayer {
        style = "/data/florence.style.json"
    }
}
```

Los `sources` del estilo están escritos así.

```json
"sources": {
  "protomaps": {
    "type": "vector",
    "url": "pmtiles://https://pmtiles.io/protomaps(vector)ODbL_firenze.pmtiles"
  }
}
```

Datos: © OpenStreetMap contributors (Protomaps).
