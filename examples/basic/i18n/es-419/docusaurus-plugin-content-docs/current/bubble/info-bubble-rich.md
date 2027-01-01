---
title: "Markdown en el globo de información"
description: "Un globo con título, descripción, calificación (★), enlace e imagen escritos en Markdown."
sidebar_position: 2
---

# Markdown en el globo de información

Lo que va dentro de `content { … }` del globo es Markdown. Se pueden usar títulos, énfasis, listas, enlaces e imágenes.
Las imágenes se colocan en `static/` del sitio y se escriben con la ruta del sitio, como `/img/golden-gate-park.png` (no se pueden usar rutas relativas al Markdown).

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (37.7950, -122.4700), zoom = 13)

    var selected = "golden-gate-park"

    Marker {
        id = "golden-gate-park"
        position = (37.7694, -122.4862)
        icon = DefaultMarkerIcon(fillColor = "#16a34a", label = "🌲")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                ### Golden Gate Park

                <img src="/img/golden-gate-park.png" height="88" alt="Golden Gate Park">

                Parque urbano de 5 km de este a oeste, con museos y un jardín botánico.

                **Calificación** ★★★★☆ (4.6)

                - Inauguración: 1870
                - [Sitio oficial](https://goldengatepark.com/)
            }
        }
    }
}
```

## HTML permitido

También se puede escribir HTML en el texto, pero solo pasan las etiquetas que GitHub muestra en un README (`<br>`, `<kbd>`, `<details>`, etc.).
Los atributos como `style` u `onclick`, y `<script>`, se eliminan. El tamaño de la imagen de arriba se define con `<img height="88">`. La imagen está en `static/` del sitio y se escribe como `/img/golden-gate-park.png`.
