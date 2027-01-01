---
title: "Mapbox"
description: "Karten mit Mapbox darstellen. Der Block wird wie bei MapLibre geschrieben, nur Kartenansicht und Design sind anders."
sidebar_position: 3
---

# Mapbox

Nach der Installation von `@mapconductor/docusaurus-for-mapbox` steht `MapboxMapView` zur Verfügung. Die Karte wird mit dem React SDK von MapConductor (`@mapconductor/react-for-mapbox`) gezeichnet.
Marker, Infoblasen und alles andere innerhalb der Karte werden wie bei MapLibre geschrieben.

Der API-Schlüssel gehört nicht ins Markdown, sondern in die Umgebungsvariable `PUBLIC_MAPBOX_ACCESS_TOKEN` der Website (steht er in `.env`, fügt der Build ihn in die Seite ein).
Da der Schlüssel in der Seite landet, sollte er auf die Domain der Website beschränkt sein.

```sh
npm install @mapconductor/docusaurus-for-mapbox
```

```mapconductor show-code
MapboxMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapboxMapDesign.Streets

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

`MapboxMapView2D` steht ebenfalls zur Verfügung.
