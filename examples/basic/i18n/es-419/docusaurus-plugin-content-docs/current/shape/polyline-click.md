---
title: "Hacer clic en una línea"
description: "Una geodésica (rojo) y una línea recta (azul). Al hacer clic en una línea, se coloca un marcador de su color en el lugar del clic."
sidebar_position: 1
---

# Hacer clic en una línea

Unimos Haneda → San Francisco → Honolulu con una geodésica (`geodesic = true`, rojo) y con una línea recta (azul).
El `onClick` de la línea recibe la información del clic (`event`). `event.clicked` es el lugar del clic y `event.state` es la línea en la que se hizo clic (con `event.state.id` se obtiene el `id` de esa línea).

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.5489, 139.7841), zoom = 4)

    var clickedAt = null
    var clickedLine = null

    Polyline {
        id = "geodesic"
        points = [(35.5494, 139.7798), (37.6213, -122.3790), (21.3187, -157.9225)]
        geodesic = true
        strokeColor = Color.Red
        strokeWidth = 4.dp
        onClick { event ->
            clickedAt = event.clicked
            clickedLine = event.state.id
        }
    }

    Polyline {
        id = "straight"
        points = [(35.5494, 139.7798), (37.6213, -122.3790), (21.3187, -157.9225)]
        strokeColor = Color.Blue
        strokeWidth = 4.dp
        onClick { event ->
            clickedAt = event.clicked
            clickedLine = event.state.id
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        if (clickedLine == "geodesic") {
            Marker { id = "clicked"; position = clickedAt; icon = DefaultMarkerIcon(fillColor = Color.Red) }
        } else {
            Marker { id = "clicked"; position = clickedAt; icon = DefaultMarkerIcon(fillColor = Color.Blue) }
        }
    }
}
```

La geodésica es el camino más corto sobre la Tierra. En el mapa se ve como una curva que se arquea hacia las latitudes altas.
