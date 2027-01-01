---
title: "Grundlagen der Infoblase"
description: "Ein Marker mit einer reinen Text-Infoblase. Sie ist von Anfang an geöffnet, der Marker öffnet sie, die Karte schließt sie."
sidebar_position: 1
---

# Grundlagen der Infoblase

In San Francisco steht ein Marker mit einer Infoblase, die nur Text enthält. Die Infoblase ist von Anfang an geöffnet.
Dafür wird `var selected` mit der `id` (einem String) des Markers initialisiert.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (37.7749, -122.4194), zoom = 10)

    var selected = "simple-text-bubble"

    ResetButton {}

    Marker {
        id = "simple-text-bubble"
        position = (37.7749, -122.4194)
        icon = DefaultMarkerIcon(fillColor = "#2563eb", label = "SF", labelTextColor = Color.White)
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { San Francisco - The Golden Gate City }
        }
    }
}
```

- Ein Klick auf den Marker öffnet die Infoblase.
- Ein Klick auf eine andere Stelle der Karte schließt sie.

## So liest sich der Code

Der Code unter der Karte ist der Markdown-Codeblock, aus dem diese Karte entstanden ist.

- `var selected` merkt sich, welche Infoblase welches Markers geöffnet ist. Ändert sich der Wert, wird die Karte neu gezeichnet.
- `onClick { marker -> selected = marker }` speichert den angeklickten Marker, `onMapClick { selected = null }` leert den Wert.
- Das `InfoBubble` in `if (selected != null)` erscheint nur auf der Karte, solange `selected` nicht leer ist.
