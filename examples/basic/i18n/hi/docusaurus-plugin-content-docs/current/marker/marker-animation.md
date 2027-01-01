---
title: "Marker एनिमेशन"
description: "ऊपर से गिरना (Drop) और उछलना (Bounce)। Marker पर क्लिक करने से उसका एनिमेशन चलता है।"
sidebar_position: 1
---

# Marker एनिमेशन

`animation` में `MarkerAnimation.Drop` या `MarkerAnimation.Bounce` लिखने पर, marker मैप पर दिखते समय हिलता है।
Marker पर क्लिक करते समय `animation` को फिर से assign करने पर वह दोबारा चलता है।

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
