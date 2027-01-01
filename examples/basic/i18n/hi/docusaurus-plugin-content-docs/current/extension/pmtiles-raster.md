---
title: "PMTiles इमेज tiles"
description: "एक फ़ाइल में रखी tiles (PMTiles) को server से सीधे पढ़कर दिखाएँ।"
sidebar_position: 4
---

# PMTiles इमेज tiles

`@mapconductor/docusaurus-pmtiles` इंस्टॉल करने पर `PMTilesRasterLayer` इस्तेमाल किया जा सकता है।
`url` में PMTiles फ़ाइल (`http(s)://` URL, या साइट के `static/` में रखी फ़ाइल का path) लिखें।
Tile server तैयार किए बिना, सिर्फ़ फ़ाइल रख देने से उसे मैप पर दिखाया जा सकता है।

```sh
npm install @mapconductor/docusaurus-pmtiles
```

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (36.5785, -118.2923), zoom = 13)

    PMTilesRasterLayer {
        url = "https://pmtiles.io/usgs-mt-whitney-8-15-webp-512.pmtiles"
        attribution = "[USGS](https://www.usgs.gov/)"
    }
}
```

यह Mount Whitney (California) का USGS topographic map है।
