---
title: "Marker mit Bild"
description: "Mit ImageIcon wird eine Bilddatei zum Symbol eines Markers."
sidebar_position: 3
---

# Marker mit Bild

`ImageIcon` erhält das Bild, das der Marker verwendet.

- Bilder im Ordner `static/` der Website werden mit dem Pfad der Website angegeben, etwa `"/img/pin-red.png"` (Pfade relativ zum Markdown funktionieren noch nicht).
- Auch `https://`-URLs sind möglich. Dann muss der Server des Bildes das Laden per CORS erlauben.
- Das Bild wird als Quadrat in der Größe `iconSize` gezeichnet. Bilder mit anderem Seitenverhältnis vorher mit transparentem Rand quadratisch machen.
- `anchor` legt fest, welcher Punkt des Bildes auf der Kartenposition liegt. Die Angabe ist ein Anteil an Breite und Höhe des Bildes; `Offset(0.5, 1.0)` ist die Mitte der Unterkante (die Spitze der Nadel).
- Mit `label` wird Text über das Bild gelegt.

Ein Klick auf die rote Nadel wechselt nacheinander die Farbe.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    var station = ImageIcon("/img/pin-red.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
    var color = "red"

    ResetButton {}

    Marker {
        id = "station"
        position = (35.6812, 139.7671)
        icon = station
        onClick {
            if (color == "red") {
                color = "blue"
                station = ImageIcon("/img/pin-blue.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            } else if (color == "blue") {
                color = "green"
                station = ImageIcon("/img/pin-green.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            } else {
                color = "red"
                station = ImageIcon("/img/pin-red.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            }
        }
    }
    Marker {
        position = (35.6852, 139.7528)
        icon = ImageIcon("/img/pin-blue.png", iconSize = 40.dp, anchor = Offset(0.5, 1.0), label = "Kaiserpalast", labelPosition = "center bottom")
    }
    Marker {
        position = (35.6745, 139.7700)
        icon = ImageIcon("/img/pin-green.png", iconSize = 40.dp, anchor = Offset(0.5, 1.0), label = "Ginza", labelPosition = "center bottom")
    }
}
```
