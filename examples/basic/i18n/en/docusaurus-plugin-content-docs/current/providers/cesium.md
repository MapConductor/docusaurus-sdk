---
title: "Cesium"
description: "Draw the map with Cesium. Apart from the map view's name and design, the block is written the same way as for MapLibre."
sidebar_position: 13
---

# Cesium

Install `@mapconductor/docusaurus-for-cesium` to use `CesiumMapView`. The map is drawn by the MapConductor React SDK (`@mapconductor/react-for-cesium`).
Everything inside the map, such as markers and bubbles, is written the same way as for MapLibre.

No API key is needed.

```sh
npm install @mapconductor/docusaurus-for-cesium
```

```mapconductor show-code
CesiumMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = CesiumDesign.Default

    var selected = null

    Marker {
        id = "tokyo-station"
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { **Tokyo Station** }
        }
    }
}
```

Cesium's Workers and other files are loaded from Cesium's CDN, at the same version as the installed `cesium`.
