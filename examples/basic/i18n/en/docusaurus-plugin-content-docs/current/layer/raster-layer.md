---
title: "Raster layers"
description: "Overlay map tiles from the Geospatial Information Authority of Japan (GSI) and add an attribution."
sidebar_position: 1
---

# Raster layers

Write a tile URL template (`{z}/{x}/{y}`) in the `source` of a `RasterLayer`.
Sources written in `attributionRules` are listed in the attribution at the bottom right of the map. The text is one line of Markdown and can contain links.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.3606, 138.7274), zoom = 11)

    RasterLayer {
        source = RasterLayerSource.UrlTemplate(
            template = "https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png",
            tileSize = 256,
            maxZoom = 18,
            attributionRules = [
                AttributionRule(attribution = "Source: [GSI Japan](https://maps.gsi.go.jp/development/ichiran.html)"),
            ],
        )
        opacity = 0.8
    }
}
```

`opacity` lets the map underneath show through. Here it is 0.8.
