---
title: "बबल में Markdown लिखें"
description: "शीर्षक, विवरण, रेटिंग (★), लिंक और इमेज को Markdown में लिखा गया बबल।"
sidebar_position: 2
---

# बबल में Markdown लिखें

बबल के `content { … }` के अंदर Markdown होता है। शीर्षक, बोल्ड/ज़ोर, सूची, लिंक और इमेज इस्तेमाल किए जा सकते हैं।
इमेज को साइट के `static/` में रखें और `/img/golden-gate-park.png` की तरह साइट के path से लिखें (Markdown से relative path काम नहीं करता)।

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (37.7950, -122.4700), zoom = 13)

    var selected = "golden-gate-park"

    Marker {
        id = "golden-gate-park"
        position = (37.7694, -122.4862)
        icon = DefaultMarkerIcon(fillColor = "#16a34a", label = "🌲")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                ### Golden Gate Park

                <img src="/img/golden-gate-park.png" height="88" alt="Golden Gate Park">

                पूर्व से पश्चिम 5 km लंबा शहरी पार्क। यहाँ संग्रहालय और वनस्पति उद्यान हैं।

                **रेटिंग** ★★★★☆ (4.6)

                - खुला: 1870
                - [आधिकारिक वेबसाइट](https://goldengatepark.com/)
            }
        }
    }
}
```

## कौन-सा HTML लिखा जा सकता है

मुख्य टेक्स्ट में HTML भी लिखा जा सकता है, लेकिन सिर्फ़ वही tags चलते हैं जो GitHub के README में दिखते हैं (`<br>`, `<kbd>`, `<details>` वगैरह)।
`style` या `onclick` जैसे attributes और `<script>` हटा दिए जाते हैं। ऊपर की इमेज का आकार `<img height="88">` से तय किया गया है। इमेज साइट के `static/` में रखी है और `/img/golden-gate-park.png` की तरह लिखी गई है।
