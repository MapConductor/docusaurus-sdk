---
title: "Ein Bild auf den Boden legen"
description: "Zwei Ecken (Südwest und Nordost) festlegen und ein Luftbild auf den Boden legen."
sidebar_position: 2
---

# Ein Bild auf den Boden legen

`GroundImage` legt ein Bild auf ein Rechteck (`bounds`) auf der Karte. Das Bild liegt im Ordner `static/` der Website, und in `imageUrl` steht der Pfad der Website, etwa `"/img/…"` (Pfade relativ zum Markdown funktionieren noch nicht).
Hier liegt ein Luftbild der University of Eswatini, dessen Rahmen mit einer Linie umrandet ist.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (-26.4792, 31.3062), zoom = 15)

    GroundImage {
        bounds = GeoRectBounds(southWest = (-26.484901, 31.299598), northEast = (-26.473569, 31.312881))
        imageUrl = "/img/university_of_eswatini.png"
        opacity = 1.0
    }

    Polyline {
        points = [(-26.473569, 31.312881), (-26.473569, 31.299598), (-26.484901, 31.299598), (-26.484901, 31.312881), (-26.473569, 31.312881)]
        strokeColor = "#ff0000"
        strokeWidth = 2.dp
    }
}
```
