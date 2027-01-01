---
title: "Marcadores con imagen"
description: "Con ImageIcon, un archivo de imagen se usa como ícono del marcador."
sidebar_position: 3
---

# Marcadores con imagen

A `ImageIcon` se le pasa la imagen que usará el marcador.

- Las imágenes que están en `static/` del sitio se escriben con la ruta del sitio, como `"/img/pin-red.png"` (todavía no se pueden usar rutas relativas al Markdown).
- También se pueden escribir URL `https://`. En ese caso, el servidor de la imagen debe permitir la carga mediante CORS.
- La imagen se dibuja como un cuadrado del tamaño de `iconSize`. Si la imagen tiene otra proporción, conviértanla en cuadrada con márgenes transparentes.
- `anchor` indica qué punto de la imagen se alinea con la posición en el mapa. Es una proporción del ancho y el alto de la imagen: `Offset(0.5, 1.0)` es el centro del borde inferior (la punta del pin).
- Si agregan `label`, el texto se superpone a la imagen.

Al hacer clic en el pin rojo, el color cambia en orden.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    var station = ImageIcon("/img/pin-red.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
    var color = "red"

    ResetButton {}

    Marker {
        id = "station"
        position = (35.6812, 139.7671)
        icon = station
        onClick {
            if (color == "red") {
                color = "blue"
                station = ImageIcon("/img/pin-blue.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            } else if (color == "blue") {
                color = "green"
                station = ImageIcon("/img/pin-green.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            } else {
                color = "red"
                station = ImageIcon("/img/pin-red.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            }
        }
    }
    Marker {
        position = (35.6852, 139.7528)
        icon = ImageIcon("/img/pin-blue.png", iconSize = 40.dp, anchor = Offset(0.5, 1.0), label = "Palacio Imperial", labelPosition = "center bottom")
    }
    Marker {
        position = (35.6745, 139.7700)
        icon = ImageIcon("/img/pin-green.png", iconSize = 40.dp, anchor = Offset(0.5, 1.0), label = "Ginza", labelPosition = "center bottom")
    }
}
```
