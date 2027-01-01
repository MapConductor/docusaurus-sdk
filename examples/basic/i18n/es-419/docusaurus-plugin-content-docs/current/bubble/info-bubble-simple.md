---
title: "Lo básico del globo de información"
description: "Un globo solo de texto en un marcador. Empieza abierto, se abre con el marcador y se cierra con el mapa."
sidebar_position: 1
---

# Lo básico del globo de información

Colocamos un marcador en San Francisco y le agregamos un globo solo de texto. El globo está abierto desde el principio.
Si el valor inicial de `var selected` es el `id` del marcador (una cadena), el globo empieza abierto.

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
            content { San Francisco - La ciudad del Golden Gate }
        }
    }
}
```

- Al hacer clic en el marcador, se abre el globo.
- Al hacer clic en otra parte del mapa, se cierra.

## Cómo leer el código

El código debajo del mapa es el bloque de código Markdown con el que se escribió este mapa.

- `var selected` es el valor que recuerda qué globo de marcador está abierto. Cuando cambia, el mapa se vuelve a dibujar.
- `onClick { marker -> selected = marker }` guarda el marcador en el que se hizo clic, y `onMapClick { selected = null }` lo vacía.
- El `InfoBubble` dentro de `if (selected != null)` aparece en el mapa solo mientras `selected` no esté vacío.
