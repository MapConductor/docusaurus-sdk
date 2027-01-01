---
title: "HERE"
description: "Karten mit HERE darstellen. Der Block wird wie bei MapLibre geschrieben, nur Kartenansicht und Design sind anders."
sidebar_position: 4
---

# HERE

Nach der Installation von `@mapconductor/docusaurus-for-here` steht `HereMapView` zur Verfügung. Die Karte wird mit dem React SDK von MapConductor (`@mapconductor/react-for-here`) gezeichnet.
Marker, Infoblasen und alles andere innerhalb der Karte werden wie bei MapLibre geschrieben.

Der API-Schlüssel gehört nicht ins Markdown, sondern in die Umgebungsvariable `PUBLIC_HERE_API_KEY` der Website (steht er in `.env`, fügt der Build ihn in die Seite ein).
Da der Schlüssel in der Seite landet, sollte er auf die Domain der Website beschränkt sein.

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
            content { **Bahnhof Tokio** }
        }
    }
}
```

Die HERE Maps API for JavaScript wird beim Anzeigen der Karte vom CDN von HERE geladen.
