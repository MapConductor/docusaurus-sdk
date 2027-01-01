---
title: "Vector tiles"
description: "Draw vector tiles with a MapLibre style (style.json). The data is read directly from a PMTiles file."
sidebar_position: 8
---

# Vector tiles

`VectorTileLayer` draws vector tiles on the map according to a MapLibre style (`style.json`).
The style is a file placed in the site's `static/` folder (`/data/florence.style.json`), and it sets the colors and line widths.

```sh
npm install @mapconductor/docusaurus-vectortile
```

The data is a map of Florence (PMTiles) published by Protomaps, and the style gives its location after `pmtiles://`. No tile server is needed.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (43.7696, 11.2558), zoom = 14)

    VectorTileLayer {
        style = "/data/florence.style.json"
    }
}
```

The style's `sources` is written like this.

```json
"sources": {
  "protomaps": {
    "type": "vector",
    "url": "pmtiles://https://pmtiles.io/protomaps(vector)ODbL_firenze.pmtiles"
  }
}
```

Data: © OpenStreetMap contributors (Protomaps).
