---
title: "Polígono geodésico"
description: "El mismo triángulo, con lados rectos (azul) y lados geodésicos (naranja). Al hacer clic, se muestra su nombre."
sidebar_position: 2
---

# Polígono geodésico

Superponemos dos triángulos que unen los mismos 3 puntos: uno con lados rectos (azul) y otro con lados geodésicos (naranja, `geodesic = true`).
Al hacer clic, aparece un globo en el lugar del clic.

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
                content { **Polígono geodésico** (naranja) }
            }
        } else {
            InfoBubble {
                position = clickedAt
                content { **Polígono de lados rectos** (azul) }
            }
        }
    }
}
```

Si hacen clic donde los dos se superponen, se selecciona el que está dibujado encima.
