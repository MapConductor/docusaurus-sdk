---
title: "Reset the map"
description: "Use ResetButton to add a button that returns a map the reader has changed to the state written in the document."
sidebar_position: 3
---

# Reset the map

A map in a document drifts away from how you wrote it as the reader moves it and clicks on it.
Add a `ResetButton` and a round-arrow button appears on the map. Clicking it returns the map to the state written in the document.

These are reset:

- The camera (the position, zoom, bearing and tilt written in `cameraPosition`)
- The map design (`mapDesign`)
- Every `var` (each returns to its declared value, so bubbles shown or hidden with `if` go back too)
- Element properties (a marker that was dragged returns to its written position)

In the map below, drag the marker, click it to open the bubble, or move the map, then click the button in the top right.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 15)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    ResetButton { position = "right top"; label = "Reset the map" }

    Marker {
        id = "station"
        position = (35.6812, 139.7671)
        draggable = true
        icon = DefaultMarkerIcon(label = "S")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { **Tokyo Station** — even if you drag it, the button puts it back. }
        }
    }
}
```

## Button position

Write `position` as two words, `"horizontal vertical"`. Horizontal is `left` / `center` / `right`, and vertical is `top` / `center` / `bottom` (the default is `"right top"`).
Some map providers already show buttons such as zoom controls in a corner (ArcGIS in the top left). Pick a position that doesn't overlap them.
The bottom row (`bottom`) sits above the attribution line.

`label` is the tooltip shown when the pointer is over the button, and the name screen readers announce (the default is the English `"Reset the map"`).
