---
title: "HERE"
description: "Draw the map with HERE. Apart from the map view's name and design, the block is written the same way as for MapLibre."
sidebar_position: 4
---

# HERE

Install `@mapconductor/docusaurus-for-here` to use `HereMapView`. The map is drawn by the MapConductor React SDK (`@mapconductor/react-for-here`).
Everything inside the map, such as markers and bubbles, is written the same way as for MapLibre.

Don't put the API key in the Markdown. Set it in the site's environment variable `PUBLIC_HERE_API_KEY` instead (put it in `.env` and the build writes it into the page).
Because the key ends up in the page, use a key restricted to your site's domain.

```sh
npm install @mapconductor/docusaurus-for-here
```

```mapconductor show-code
HereMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = HereMapDesign.NormalDay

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

The HERE Maps API for JavaScript is loaded from HERE's CDN when the map is shown.
