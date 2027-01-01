---
title: "Varios globos de información"
description: "Cada uno de 3 lugares tiene su propio globo. Se abren y cierran con el marcador, y al hacer clic en el mapa se cierran todos."
sidebar_position: 3
---

# Varios globos de información

Colocamos un globo en cada uno de 3 lugares de San Francisco. Al principio están todos abiertos.
Cada globo tiene su propio `var`, y con `if` se decide cuál se muestra.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (37.7955, -122.4300), zoom = 12)

    var bridgeOpen = true
    var towerOpen = true
    var pierOpen = true

    Marker {
        id = "golden-gate-bridge"
        position = (37.8199, -122.4783)
        icon = DefaultMarkerIcon(fillColor = "#dc2626", label = "1")
        onClick {
            if (bridgeOpen) { bridgeOpen = false } else { bridgeOpen = true }
        }
    }
    Marker {
        id = "coit-tower"
        position = (37.8024, -122.4058)
        icon = DefaultMarkerIcon(fillColor = "#2563eb", label = "2")
        onClick {
            if (towerOpen) { towerOpen = false } else { towerOpen = true }
        }
    }
    Marker {
        id = "pier-39"
        position = (37.8087, -122.4098)
        icon = DefaultMarkerIcon(fillColor = "#16a34a", label = "3")
        onClick {
            if (pierOpen) { pierOpen = false } else { pierOpen = true }
        }
    }

    onMapClick {
        bridgeOpen = false
        towerOpen = false
        pierOpen = false
    }

    if (bridgeOpen) {
        InfoBubble {
            marker = "golden-gate-bridge"
            content { **Golden Gate Bridge** }
        }
    }
    if (towerOpen) {
        InfoBubble {
            marker = "coit-tower"
            content { **Coit Tower** }
        }
    }
    if (pierOpen) {
        InfoBubble {
            marker = "pier-39"
            content { **Pier 39** }
        }
    }
}
```
