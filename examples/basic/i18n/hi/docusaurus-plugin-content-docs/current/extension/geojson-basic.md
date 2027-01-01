---
title: "GeoJSON की बुनियादी बातें"
description: "साइट पर रखी GeoJSON फ़ाइल लोड करके, छेद वाला polygon बनाएँ।"
sidebar_position: 1
---

# GeoJSON की बुनियादी बातें

`@mapconductor/docusaurus-geojson` इंस्टॉल करने पर `GeoJSONLayer` इस्तेमाल किया जा सकता है। `docusaurus.config.js` में कुछ जोड़ने की ज़रूरत नहीं है (इंस्टॉल किए गए packages अपने आप मिल जाते हैं)।
`source` में GeoJSON फ़ाइल लिखें। फ़ाइल को साइट के `static/` में रखें और `/data/…` की तरह साइट के path से लिखें (Markdown से relative path काम नहीं करता)।
यहाँ Dubai का 2 छेदों वाला polygon (`/data/dubai.geojson`) बनाया गया है।

```sh
npm install @mapconductor/docusaurus-geojson
```

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (25.255377, 55.3089185), zoom = 13)

    GeoJSONLayer {
        source = "/data/dubai.geojson"
        fillColor = "#3bb2d07f"
        strokeColor = "#1d7082"
        strokeWidth = 2
    }
}
```

रंग `"#rrggbbaa"` के आख़िरी 2 अंक opacity हैं (`7f` यानी लगभग आधा पारदर्शी)।
