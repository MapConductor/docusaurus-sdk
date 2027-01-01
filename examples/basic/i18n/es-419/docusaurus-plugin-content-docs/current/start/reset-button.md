---
title: "Restablecer el mapa"
description: "Con ResetButton se coloca un botón que devuelve el mapa, después de que lo hayan movido, al estado escrito en el documento."
sidebar_position: 3
---

# Restablecer el mapa

Un mapa dentro de un documento va cambiando respecto de cómo se escribió a medida que el lector lo mueve o hace clic en él.
Si colocan un `ResetButton`, aparece sobre el mapa un botón con una flecha circular. Al presionarlo, el mapa vuelve al estado escrito en el documento.

Se restablece lo siguiente:

- La cámara (la posición, el zoom, la orientación y la inclinación escritos en `cameraPosition`)
- El diseño del mapa (`mapDesign`)
- Todos los `var` (vuelven al valor declarado, así que los globos que se muestran u ocultan con `if` también quedan como al principio)
- Las propiedades de los elementos (un marcador que se arrastró también vuelve a la posición escrita)

En el mapa de abajo, arrastren el marcador, hagan clic en él para abrir el globo o muevan el mapa, y luego presionen el botón de arriba a la derecha.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 15)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    ResetButton { position = "right top"; label = "Restablecer el mapa" }

    Marker {
        id = "station"
        position = (35.6812, 139.7671)
        draggable = true
        icon = DefaultMarkerIcon(label = "E")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { **Estación de Tokio** — aunque lo arrastren, el botón lo devuelve a su lugar. }
        }
    }
}
```

## Ubicación del botón

`position` se escribe con dos palabras, `"horizontal vertical"`. La horizontal es `left` / `center` / `right` y la vertical es `top` / `center` / `bottom` (el valor predeterminado es `"right top"`).
Según el proveedor de mapas, algunas esquinas ya tienen botones propios, como los de zoom (en ArcGIS, arriba a la izquierda). Elijan un lugar que no se superponga con ellos.
La fila inferior (`bottom`) se coloca encima de la línea de atribución.

`label` es la descripción que aparece al pasar el mouse sobre el botón y el nombre que leen los lectores de pantalla (el valor predeterminado es `"Reset the map"`, en inglés).
