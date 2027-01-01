---
title: "Raster layer"
description: "Geospatial Information Authority of Japan (GSI) की map tiles को मैप पर रखें और attribution जोड़ें।"
sidebar_position: 1
---

# Raster layer

`RasterLayer` के `source` में tile URL का template (`{z}/{x}/{y}`) लिखें।
`attributionRules` में लिखा स्रोत मैप के नीचे दाईं ओर attribution में दिखता है। टेक्स्ट एक लाइन का Markdown होता है, और उसमें लिंक इस्तेमाल किए जा सकते हैं।

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.3606, 138.7274), zoom = 11)

    RasterLayer {
        source = RasterLayerSource.UrlTemplate(
            template = "https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png",
            tileSize = 256,
            maxZoom = 18,
            attributionRules = [
                AttributionRule(attribution = "स्रोत: [GSI Japan](https://maps.gsi.go.jp/development/ichiran.html)"),
            ],
        )
        opacity = 0.8
    }
}
```

`opacity` से नीचे का मैप झलकाया जा सकता है। यहाँ इसे 0.8 रखा गया है।
