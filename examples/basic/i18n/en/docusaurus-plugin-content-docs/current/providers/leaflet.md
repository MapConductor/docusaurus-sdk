---
title: "Leaflet"
description: "Draw the map with Leaflet. Apart from the map view's name and design, the block is written the same way as for MapLibre."
sidebar_position: 10
---

# Leaflet

Install `@mapconductor/docusaurus-for-leaflet` to use `LeafletMapView`. The map is drawn by the MapConductor React SDK (`@mapconductor/react-for-leaflet`).
Everything inside the map, such as markers and bubbles, is written the same way as for MapLibre.

No API key is needed.

```sh
npm install @mapconductor/docusaurus-for-leaflet
```

```mapconductor show-code
LeafletMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = LeafletDesign.OpenStreetMap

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
