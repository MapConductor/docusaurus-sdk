---
title: "Marker-Animationen"
description: "Herunterfallen (Drop) und Hüpfen (Bounce). Ein Klick auf einen Marker spielt seine Animation ab."
sidebar_position: 1
---

# Marker-Animationen

Steht in `animation` `MarkerAnimation.Drop` oder `MarkerAnimation.Bounce`, bewegt sich der Marker, wenn er auf der Karte erscheint.
Wird `animation` beim Klick auf den Marker erneut zugewiesen, läuft die Animation noch einmal.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 15)

    Marker {
        id = "drop"
        position = (35.6830, 139.7650)
        icon = DefaultMarkerIcon(fillColor = "#2563eb", label = "Drop")
        animation = MarkerAnimation.Drop
        onClick { marker -> marker.animation = MarkerAnimation.Drop }
    }

    Marker {
        id = "bounce"
        position = (35.6795, 139.7692)
        icon = DefaultMarkerIcon(fillColor = "#dc2626", label = "Bounce")
        animation = MarkerAnimation.Bounce
        onClick { marker -> marker.animation = MarkerAnimation.Bounce }
    }
}
```
