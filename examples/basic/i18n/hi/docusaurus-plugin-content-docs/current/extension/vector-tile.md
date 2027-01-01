---
title: "Vector tiles"
description: "MapLibre style (style.json) से vector tiles बनाएँ। डेटा सीधे PMTiles फ़ाइल से पढ़ा जाता है।"
sidebar_position: 8
---

# Vector tiles

`VectorTileLayer`, MapLibre style (`style.json`) के अनुसार vector tiles को मैप के ऊपर बनाता है।
Style साइट के `static/` में रखी फ़ाइल (`/data/florence.style.json`) है, और रंग और लाइन की मोटाई वहीं तय होती है।

```sh
npm install @mapconductor/docusaurus-vectortile
```

डेटा Protomaps का प्रकाशित Florence का मैप (PMTiles) है, और style के अंदर `pmtiles://` के बाद उसकी जगह लिखी गई है। Tile server की ज़रूरत नहीं है।

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (43.7696, 11.2558), zoom = 14)

    VectorTileLayer {
        style = "/data/florence.style.json"
    }
}
```

Style के `sources` ऐसे लिखे गए हैं:

```json
"sources": {
  "protomaps": {
    "type": "vector",
    "url": "pmtiles://https://pmtiles.io/protomaps(vector)ODbL_firenze.pmtiles"
  }
}
```

डेटा: © OpenStreetMap contributors (Protomaps)।
