---
title: "पहला मैप"
description: "Markdown के code block में मैप लिखें। मैप, marker और बबल को क्रम से 4 चरणों में बनाते हैं।"
sidebar_position: 1
slug: /
---

# पहला मैप

MapConductor for Docusaurus में, Markdown के अंदर ```` ```mapconductor ```` code block लिखने पर वह जगह मैप बन जाती है।
हर चरण के मैप के नीचे, वह मैप बनाने वाला code block दिया गया है।
JavaScript लिखने की ज़रूरत नहीं है। element और property के नाम MapConductor के दूसरे वर्ज़न (Android, iOS, React, Astro) जैसे ही हैं, इसलिए सीखा हुआ तरीका वैसे ही काम आता है।

## 0. तैयारी

Docusaurus साइट में MapConductor का मुख्य पैकेज (`@mapconductor/docusaurus-sdk`) और मैप provider (MapLibre के लिए
`@mapconductor/docusaurus-for-maplibre`) इंस्टॉल करें। मैप MapConductor के React SDK से बनता है, और मैप लाइब्रेरी (`maplibre-gl`) provider के साथ ही इंस्टॉल हो जाती है।

```sh
npm install @mapconductor/docusaurus-sdk @mapconductor/docusaurus-for-maplibre
```

`docusaurus.config.js` में 2 जगह जोड़ें: plugin (मैप के components जोड़ता है) और docs का `remarkPlugins` (code block को मैप बनाता है)।
इंस्टॉल किए गए provider अपने आप मिल जाते हैं, इसलिए और कुछ जोड़ने की ज़रूरत नहीं है।

```js
import mapconductorRemark from '@mapconductor/docusaurus-sdk/remark';

export default {
  plugins: ['@mapconductor/docusaurus-sdk'],
  presets: [
    ['classic', { docs: { remarkPlugins: [mapconductorRemark] } }],
  ],
};
```

## 1. मैप रखें

मैप व्यू का नाम (`MapLibreMapView`) लिखें, और शुरुआती camera position और डिज़ाइन तय करें। निर्देशांक `(अक्षांश, देशांतर)` के रूप में होते हैं।

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa
}
```

## 2. Marker रखें

मैप के block के अंदर `Marker` लिखें। `icon` से पिन का रंग और टेक्स्ट बदला जा सकता है।

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Marker {
        id = "tokyo-station"
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
    }
}
```

## 3. क्लिक करने पर बबल दिखाएँ

`var` वह value है जिसे मैप याद रखता है (यहाँ, कौन-सा marker चुना गया है)।
Marker के `onClick` में `var` बदलने पर मैप दोबारा बनता है और बबल दिखता है। मैप पर कहीं और क्लिक करने पर वह गायब हो जाता है।
बबल का content Markdown में लिखा जाता है।

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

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
            content {
                **टोक्यो स्टेशन**

                1914 में खुला, लाल ईंटों वाला स्टेशन भवन।
            }
        }
    }
}
```

## 4. आकृतियाँ जोड़ें

वृत्त (`Circle`) और रेखा (`Polyline`) भी इसी तरह लिखे जाते हैं। लंबाई के साथ इकाई लगाएँ, जैसे `2.dp`।

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Circle {
        center = (35.6812, 139.7671)
        radiusMeters = 500
        fillColor = "#e6001222"
        strokeColor = "#e60012"
        strokeWidth = 2.dp
    }

    Polyline {
        points = [(35.6812, 139.7671), (35.6717, 139.7650), (35.6654, 139.7707)]
        strokeColor = Color.Blue
        strokeWidth = 4.dp
    }

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
    }
}
```

लिखने का पूरा तरीका बाईं ओर के हर sample और [MAP_DSL.md](https://github.com/MapConductor/astro-sdk/blob/main/MAP_DSL.md) में है।
