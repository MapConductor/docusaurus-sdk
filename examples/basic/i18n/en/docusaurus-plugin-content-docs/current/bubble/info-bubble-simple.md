---
title: "Bubble basics"
description: "Attach a text-only bubble to a marker. It starts open, opens when you click the marker, and closes when you click the map."
sidebar_position: 1
---

# Bubble basics

Place one marker in San Francisco and attach a text-only bubble. The bubble starts open.
Setting the initial value of `var selected` to the marker's `id` (a string) makes it open from the start.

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

- Click the marker to open the bubble.
- Click anywhere else on the map to close it.

## Reading the code

The code below the map is the Markdown code block that wrote this map.

- `var selected` remembers which marker's bubble is open. When the value changes, the map is redrawn.
- `onClick { marker -> selected = marker }` stores the clicked marker, and `onMapClick { selected = null }` clears it.
- The `InfoBubble` inside `if (selected != null)` appears on the map only while `selected` is not empty.
