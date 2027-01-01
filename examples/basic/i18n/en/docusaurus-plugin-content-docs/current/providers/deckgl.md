---
title: "deck.gl"
description: "Draw the map with deck.gl. Apart from the map view's name and design, the block is written the same way as for MapLibre."
sidebar_position: 12
---

# deck.gl

Install `@mapconductor/docusaurus-for-deckgl` to use `DeckGLMapView`. The map is drawn by the MapConductor React SDK (`@mapconductor/react-for-deckgl`).
Everything inside the map, such as markers and bubbles, is written the same way as for MapLibre.

No API key is needed.

```sh
npm install @mapconductor/docusaurus-for-deckgl
```

```mapconductor show-code
DeckGLMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = DeckGLDesign.Standard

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
