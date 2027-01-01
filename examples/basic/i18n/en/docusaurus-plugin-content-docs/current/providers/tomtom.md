---
title: "TomTom"
description: "Draw the map with TomTom. Apart from the map view's name and design, the block is written the same way as for MapLibre."
sidebar_position: 5
---

# TomTom

Install `@mapconductor/docusaurus-for-tomtom` to use `TomTomMapView`. The map is drawn by the MapConductor React SDK (`@mapconductor/react-for-tomtom`).
Everything inside the map, such as markers and bubbles, is written the same way as for MapLibre.

Don't put the API key in the Markdown. Set it in the site's environment variable `PUBLIC_TOMTOM_API_KEY` instead (put it in `.env` and the build writes it into the page).
Because the key ends up in the page, use a key restricted to your site's domain.

```sh
npm install @mapconductor/docusaurus-for-tomtom
```

```mapconductor show-code
TomTomMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = TomTomMapDesign.Standard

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

`TomTomMapView2D` is also available.
