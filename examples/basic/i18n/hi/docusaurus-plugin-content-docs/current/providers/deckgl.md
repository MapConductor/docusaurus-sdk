---
title: "deck.gl"
description: "deck.gl से मैप बनाएँ। ब्लॉक लिखने का तरीका MapLibre जैसा ही है, बस मैप व्यू का नाम और डिज़ाइन अलग हैं।"
sidebar_position: 12
---

# deck.gl

`@mapconductor/docusaurus-for-deckgl` इंस्टॉल करने पर `DeckGLMapView` इस्तेमाल किया जा सकता है। मैप MapConductor के React SDK (`@mapconductor/react-for-deckgl`) से बनता है।
Marker, बबल वगैरह मैप के अंदर की चीज़ें लिखने का तरीका MapLibre जैसा ही है।

API key की ज़रूरत नहीं है।

```sh
npm install @mapconductor/docusaurus-for-deckgl
```

```mapconductor show-code
DeckGLMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = DeckGLDesign.Standard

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
