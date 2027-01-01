---
title: "Cesium"
description: "Cesium से मैप बनाएँ। ब्लॉक लिखने का तरीका MapLibre जैसा ही है, बस मैप व्यू का नाम और डिज़ाइन अलग हैं।"
sidebar_position: 13
---

# Cesium

`@mapconductor/docusaurus-for-cesium` इंस्टॉल करने पर `CesiumMapView` इस्तेमाल किया जा सकता है। मैप MapConductor के React SDK (`@mapconductor/react-for-cesium`) से बनता है।
Marker, बबल वगैरह मैप के अंदर की चीज़ें लिखने का तरीका MapLibre जैसा ही है।

API key की ज़रूरत नहीं है।

```sh
npm install @mapconductor/docusaurus-for-cesium
```

```mapconductor show-code
CesiumMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = CesiumDesign.Default

    var selected = null

    Marker {
        id = "tokyo-station"
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { **टोक्यो स्टेशन** }
        }
    }
}
```

Cesium के Workers जैसी फ़ाइलें, इंस्टॉल किए गए `cesium` के उसी version की, Cesium के CDN से लोड होती हैं।
