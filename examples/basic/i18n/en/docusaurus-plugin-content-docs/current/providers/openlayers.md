---
title: "OpenLayers"
description: "Draw the map with OpenLayers. Apart from the map view's name and design, the block is written the same way as for MapLibre."
sidebar_position: 11
---

# OpenLayers

Install `@mapconductor/docusaurus-for-openlayers` to use `OpenLayersMapView`. The map is drawn by the MapConductor React SDK (`@mapconductor/react-for-openlayers`).
Everything inside the map, such as markers and bubbles, is written the same way as for MapLibre.

No API key is needed.

```sh
npm install @mapconductor/docusaurus-for-openlayers
```

```mapconductor show-code
OpenLayersMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = OpenLayersDesign.OpenStreetMap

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
