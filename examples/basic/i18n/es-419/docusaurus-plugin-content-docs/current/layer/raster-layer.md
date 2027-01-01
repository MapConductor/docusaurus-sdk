---
title: "Capa ráster"
description: "Superpone teselas de mapa de la Autoridad de Información Geoespacial de Japón (GSI) y agrega la atribución."
sidebar_position: 1
---

# Capa ráster

En `source` de `RasterLayer` se escribe la plantilla de URL de las teselas (`{z}/{x}/{y}`).
Las fuentes escritas en `attributionRules` aparecen en la atribución, abajo a la derecha del mapa. El texto es Markdown de una sola línea y admite enlaces.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.3606, 138.7274), zoom = 11)

    RasterLayer {
        source = RasterLayerSource.UrlTemplate(
            template = "https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png",
            tileSize = 256,
            maxZoom = 18,
            attributionRules = [
                AttributionRule(attribution = "Fuente: [GSI Japón](https://maps.gsi.go.jp/development/ichiran.html)"),
            ],
        )
        opacity = 0.8
    }
}
```

Con `opacity` se deja ver el mapa de abajo. Aquí usamos 0.8.
