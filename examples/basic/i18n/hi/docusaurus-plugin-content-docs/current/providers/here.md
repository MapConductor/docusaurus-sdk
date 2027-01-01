---
title: "HERE"
description: "HERE से मैप बनाएँ। ब्लॉक लिखने का तरीका MapLibre जैसा ही है, बस मैप व्यू का नाम और डिज़ाइन अलग हैं।"
sidebar_position: 4
---

# HERE

`@mapconductor/docusaurus-for-here` इंस्टॉल करने पर `HereMapView` इस्तेमाल किया जा सकता है। मैप MapConductor के React SDK (`@mapconductor/react-for-here`) से बनता है।
Marker, बबल वगैरह मैप के अंदर की चीज़ें लिखने का तरीका MapLibre जैसा ही है।

API key को Markdown में न लिखें, उसे साइट के environment variable `PUBLIC_HERE_API_KEY` में रखें (`.env` में लिखने पर build उसे पेज में डाल देता है)।
key पेज में लिख दी जाती है, इसलिए ऐसी key इस्तेमाल करें जो आपकी साइट के domain तक सीमित हो।

```sh
npm install @mapconductor/docusaurus-for-here
```

```mapconductor show-code
HereMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = HereMapDesign.NormalDay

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

HERE Maps API for JavaScript मैप दिखाते समय HERE के CDN से लोड होता है।
