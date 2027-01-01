---
title: "Colocar una imagen sobre el terreno"
description: "Definiendo dos esquinas (suroeste y noreste), se coloca una foto aérea sobre el terreno."
sidebar_position: 2
---

# Colocar una imagen sobre el terreno

`GroundImage` coloca una imagen en un rectángulo (`bounds`) sobre el mapa. La imagen va en `static/` del sitio, y en `imageUrl` se escribe la ruta del sitio, como `"/img/…"` (todavía no se pueden usar rutas relativas al Markdown).
Colocamos una foto aérea de la Universidad de Esuatini y marcamos su borde con una línea.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (-26.4792, 31.3062), zoom = 15)

    GroundImage {
        bounds = GeoRectBounds(southWest = (-26.484901, 31.299598), northEast = (-26.473569, 31.312881))
        imageUrl = "/img/university_of_eswatini.png"
        opacity = 1.0
    }

    Polyline {
        points = [(-26.473569, 31.312881), (-26.473569, 31.299598), (-26.484901, 31.299598), (-26.484901, 31.312881), (-26.473569, 31.312881)]
        strokeColor = "#ff0000"
        strokeWidth = 2.dp
    }
}
```
