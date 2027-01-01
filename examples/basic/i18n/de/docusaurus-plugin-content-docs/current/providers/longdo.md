---
title: "Longdo Map"
description: "Karten mit Longdo Map darstellen. Der Block wird wie bei MapLibre geschrieben, nur Kartenansicht und Design sind anders."
sidebar_position: 7
---

# Longdo Map

Nach der Installation von `@mapconductor/docusaurus-for-longdo` steht `LongdoMapView` zur Verfügung. Die Karte wird mit dem React SDK von MapConductor (`@mapconductor/react-for-longdo`) gezeichnet.
Marker, Infoblasen und alles andere innerhalb der Karte werden wie bei MapLibre geschrieben.

Der API-Schlüssel gehört nicht ins Markdown, sondern in die Umgebungsvariable `PUBLIC_LONGDO_API_KEY` der Website (steht er in `.env`, fügt der Build ihn in die Seite ein).
Da der Schlüssel in der Seite landet, sollte er auf die Domain der Website beschränkt sein.

```sh
npm install @mapconductor/docusaurus-for-longdo
```

```mapconductor show-code
LongdoMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = LongdoDesign.Normal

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

`LongdoMapView2D` steht ebenfalls zur Verfügung.
