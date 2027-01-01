---
title: "MapKit JS"
description: "MapKit JS से मैप बनाएँ। ब्लॉक लिखने का तरीका MapLibre जैसा ही है, बस मैप व्यू का नाम और डिज़ाइन अलग हैं।"
sidebar_position: 9
---

# MapKit JS

`@mapconductor/docusaurus-for-mapkit` इंस्टॉल करने पर `MapKitMapView` इस्तेमाल किया जा सकता है। मैप MapConductor के React SDK (`@mapconductor/react-for-mapkit`) से बनता है।
Marker, बबल वगैरह मैप के अंदर की चीज़ें लिखने का तरीका MapLibre जैसा ही है।

API key को Markdown में न लिखें, उसे साइट के environment variable `PUBLIC_MAPKIT_TOKEN` में रखें (`.env` में लिखने पर build उसे पेज में डाल देता है)।
key पेज में लिख दी जाती है, इसलिए ऐसी key इस्तेमाल करें जो आपकी साइट के domain तक सीमित हो।

```sh
npm install @mapconductor/docusaurus-for-mapkit
```

```mapconductor show-code
MapKitMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapKitMapDesign.Standard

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

MapKit JS का token आपकी साइट के domain से जोड़कर जारी किया जाता है।
