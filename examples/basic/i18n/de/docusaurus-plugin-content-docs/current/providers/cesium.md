---
title: "Cesium"
description: "Karten mit Cesium darstellen. Der Block wird wie bei MapLibre geschrieben, nur Kartenansicht und Design sind anders."
sidebar_position: 13
---

# Cesium

Nach der Installation von `@mapconductor/docusaurus-for-cesium` steht `CesiumMapView` zur Verfügung. Die Karte wird mit dem React SDK von MapConductor (`@mapconductor/react-for-cesium`) gezeichnet.
Marker, Infoblasen und alles andere innerhalb der Karte werden wie bei MapLibre geschrieben.

Ein API-Schlüssel ist nicht nötig.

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
            content { **Bahnhof Tokio** }
        }
    }
}
```

Dateien wie die Workers von Cesium werden in derselben Version wie das installierte `cesium` vom CDN von Cesium geladen.
