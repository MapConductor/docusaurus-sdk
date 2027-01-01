---
title: "Rasterebene"
description: "Kartenkacheln der Geospatial Information Authority of Japan über die Karte legen und mit einer Quellenangabe versehen."
sidebar_position: 1
---

# Rasterebene

In `source` von `RasterLayer` steht die URL-Vorlage der Kacheln (`{z}/{x}/{y}`).
Die in `attributionRules` angegebenen Quellen erscheinen in der Quellenangabe unten rechts auf der Karte. Der Text ist einzeiliges Markdown, Links sind möglich.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.3606, 138.7274), zoom = 11)

    RasterLayer {
        source = RasterLayerSource.UrlTemplate(
            template = "https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png",
            tileSize = 256,
            maxZoom = 18,
            attributionRules = [
                AttributionRule(attribution = "Quelle: [Geospatial Information Authority of Japan](https://maps.gsi.go.jp/development/ichiran.html)"),
            ],
        )
        opacity = 0.8
    }
}
```

Mit `opacity` scheint die darunterliegende Karte durch. Hier ist der Wert 0,8.
