---
title: "deck.gl"
description: "Karten mit deck.gl darstellen. Der Block wird wie bei MapLibre geschrieben, nur Kartenansicht und Design sind anders."
sidebar_position: 12
---

# deck.gl

Nach der Installation von `@mapconductor/docusaurus-for-deckgl` steht `DeckGLMapView` zur Verfügung. Die Karte wird mit dem React SDK von MapConductor (`@mapconductor/react-for-deckgl`) gezeichnet.
Marker, Infoblasen und alles andere innerhalb der Karte werden wie bei MapLibre geschrieben.

Ein API-Schlüssel ist nicht nötig.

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
            content { **Bahnhof Tokio** }
        }
    }
}
```
