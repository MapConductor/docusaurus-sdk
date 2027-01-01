---
title: "OpenLayers"
description: "Karten mit OpenLayers darstellen. Der Block wird wie bei MapLibre geschrieben, nur Kartenansicht und Design sind anders."
sidebar_position: 11
---

# OpenLayers

Nach der Installation von `@mapconductor/docusaurus-for-openlayers` steht `OpenLayersMapView` zur Verfügung. Die Karte wird mit dem React SDK von MapConductor (`@mapconductor/react-for-openlayers`) gezeichnet.
Marker, Infoblasen und alles andere innerhalb der Karte werden wie bei MapLibre geschrieben.

Ein API-Schlüssel ist nicht nötig.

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
            content { **Bahnhof Tokio** }
        }
    }
}
```
