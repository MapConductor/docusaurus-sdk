---
title: "Posición de la etiqueta del marcador"
description: "Con labelPosition de DefaultMarkerIcon, la etiqueta se coloca arriba, abajo, a la izquierda o a la derecha del pin."
sidebar_position: 2
---

# Posición de la etiqueta del marcador

`labelPosition` de `DefaultMarkerIcon` indica dónde va la etiqueta con dos palabras, `"horizontal vertical"`.
La horizontal es `left` / `center` / `right` y la vertical es `top` / `center` / `bottom`.
Colocamos las 9 combinaciones alrededor de la Universidad de Shinshu (Matsumoto).

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (36.2526, 137.9828), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Marker { position = (36.2566, 137.9758); icon = DefaultMarkerIcon(label = "left top", labelPosition = "left top") }
    Marker { position = (36.2566, 137.9828); icon = DefaultMarkerIcon(label = "center top", labelPosition = "center top") }
    Marker { position = (36.2566, 137.9898); icon = DefaultMarkerIcon(label = "right top", labelPosition = "right top") }
    Marker { position = (36.2526, 137.9758); icon = DefaultMarkerIcon(label = "left center", labelPosition = "left center") }
    Marker { position = (36.2526, 137.9828); icon = DefaultMarkerIcon(label = "S", labelPosition = "center center") }
    Marker { position = (36.2526, 137.9898); icon = DefaultMarkerIcon(label = "right center", labelPosition = "right center") }
    Marker { position = (36.2486, 137.9758); icon = DefaultMarkerIcon(label = "left bottom", labelPosition = "left bottom") }
    Marker { position = (36.2486, 137.9828); icon = DefaultMarkerIcon(label = "center bottom", labelPosition = "center bottom") }
    Marker { position = (36.2486, 137.9898); icon = DefaultMarkerIcon(label = "right bottom", labelPosition = "right bottom") }
}
```

Solo con `"center center"` (el valor predeterminado) la etiqueta va dentro del pin. Dentro caben, como referencia, 1 o 2 caracteres.
