---
title: "Azure Maps"
description: "Karten mit Azure Maps darstellen. Der Block wird wie bei MapLibre geschrieben, nur Kartenansicht und Design sind anders."
sidebar_position: 8
---

# Azure Maps

Nach der Installation von `@mapconductor/docusaurus-for-azuremaps` steht `AzureMapsMapView` zur Verfügung. Die Karte wird mit dem React SDK von MapConductor (`@mapconductor/react-for-azuremaps`) gezeichnet.
Marker, Infoblasen und alles andere innerhalb der Karte werden wie bei MapLibre geschrieben.

Der API-Schlüssel gehört nicht ins Markdown, sondern in die Umgebungsvariable `PUBLIC_AZURE_MAPS_SUBSCRIPTION_KEY` der Website (steht er in `.env`, fügt der Build ihn in die Seite ein).
Da der Schlüssel in der Seite landet, sollte er auf die Domain der Website beschränkt sein.

```sh
npm install @mapconductor/docusaurus-for-azuremaps
```

```mapconductor show-code
AzureMapsMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = AzureMapsDesign.Road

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
