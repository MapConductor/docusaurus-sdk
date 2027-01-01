---
title: "Google Maps"
description: "Draw the map with Google Maps. Apart from the map view's name and design, the block is written the same way as for MapLibre."
sidebar_position: 2
---

# Google Maps

Install `@mapconductor/docusaurus-for-googlemaps` to use `GoogleMapView`. The map is drawn by the MapConductor React SDK (`@mapconductor/react-for-googlemaps`).
Everything inside the map, such as markers and bubbles, is written the same way as for MapLibre.

Don't put the API key in the Markdown. Set it in the site's environment variable `PUBLIC_GOOGLE_MAPS_API_KEY` instead (put it in `.env` and the build writes it into the page).
Because the key ends up in the page, use a key restricted to your site's domain.

```sh
npm install @mapconductor/docusaurus-for-googlemaps
```

```mapconductor show-code
GoogleMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = GoogleMapDesign.Normal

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

`GoogleMapView2D` is also available.
