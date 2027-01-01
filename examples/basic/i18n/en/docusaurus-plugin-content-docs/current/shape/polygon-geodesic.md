---
title: "Geodesic polygons"
description: "Draw the same triangle with straight edges (blue) and geodesic edges (orange). Click one to show its name."
sidebar_position: 2
---

# Geodesic polygons

Two triangles join the same three points and are drawn on top of each other: one with straight edges (blue) and one with geodesic edges (orange, `geodesic = true`).
Clicking one shows a bubble where you clicked.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (50.0, -20.0), zoom = 2)

    var clickedAt = null
    var clickedPolygon = null

    Polygon {
        id = "straight"
        points = [(51.4700, -0.4543), (40.6413, -73.7781), (64.1466, -21.9426)]
        fillColor = "#2563eb33"
        strokeColor = "#2563eb"
        strokeWidth = 3.dp
        onClick { event ->
            clickedAt = event.clicked
            clickedPolygon = event.state.id
        }
    }

    Polygon {
        id = "geodesic"
        points = [(51.4700, -0.4543), (40.6413, -73.7781), (64.1466, -21.9426)]
        geodesic = true
        fillColor = "#ea580c33"
        strokeColor = "#ea580c"
        strokeWidth = 3.dp
        onClick { event ->
            clickedAt = event.clicked
            clickedPolygon = event.state.id
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        if (clickedPolygon == "geodesic") {
            InfoBubble {
                position = clickedAt
                content { **Geodesic polygon** (orange) }
            }
        } else {
            InfoBubble {
                position = clickedAt
                content { **Straight polygon** (blue) }
            }
        }
    }
}
```

Where the two overlap, a click picks the one drawn on top.
