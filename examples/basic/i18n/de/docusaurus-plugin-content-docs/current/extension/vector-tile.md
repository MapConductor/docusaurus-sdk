---
title: "Vektorkacheln"
description: "Vektorkacheln mit einem MapLibre-Stil (style.json) zeichnen. Die Daten werden direkt aus einer PMTiles-Datei gelesen."
sidebar_position: 8
---

# Vektorkacheln

`VectorTileLayer` zeichnet Vektorkacheln nach einem MapLibre-Stil (`style.json`) über die Karte.
Der Stil ist eine Datei im Ordner `static/` der Website (`/data/florence.style.json`) und legt Farben und Linienstärken fest.

```sh
npm install @mapconductor/docusaurus-vectortile
```

Die Daten sind eine von Protomaps veröffentlichte Karte von Florenz (PMTiles); im Stil folgt ihr Ort auf `pmtiles://`. Ein Kachelserver ist nicht nötig.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (43.7696, 11.2558), zoom = 14)

    VectorTileLayer {
        style = "/data/florence.style.json"
    }
}
```

Die `sources` des Stils sehen so aus.

```json
"sources": {
  "protomaps": {
    "type": "vector",
    "url": "pmtiles://https://pmtiles.io/protomaps(vector)ODbL_firenze.pmtiles"
  }
}
```

Daten: © OpenStreetMap contributors (Protomaps).
