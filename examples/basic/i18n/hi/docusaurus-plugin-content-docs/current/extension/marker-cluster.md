---
title: "Marker clustering"
description: "जापान भर के 24,526 डाकघरों को CSV फ़ाइल से लोड करें। पास-पास के markers को मिलाकर संख्या से दिखाया जाता है, और zoom करने पर वे अलग हो जाते हैं।"
sidebar_position: 6
---

# Marker clustering

`@mapconductor/docusaurus-marker-clustering` इंस्टॉल करने पर `MarkerClusterGroup` इस्तेमाल किया जा सकता है।
इसके अंदर के markers, स्क्रीन पर पास-पास होने पर, एक साथ मिला दिए जाते हैं। Cluster पर क्लिक करने से मैप zoom होता है।

यहाँ जापान भर के 24,526 डाकघरों को, साइट के `static/data/` में रखी CSV फ़ाइल (`/data/post-offices.csv`) से लोड किया गया है।
इतने सारे markers को `Marker { … }` से एक-एक करके लिखना व्यावहारिक नहीं है, इसलिए `Markers { source = … }` से फ़ाइल का नाम दिया जाता है।
डाकघर पर क्लिक करने से उस row का नाम और पता बबल में दिखता है।

Cluster का icon `clusterIcons` से तय किया जा सकता है। `ClusterIcon(minCount, icon)` की सूची देने पर,
markers की संख्या जिन `minCount` के बराबर या ज़्यादा है, उनमें से सबसे बड़े वाले का `icon` इस्तेमाल होता है, और संख्या label के रूप में उस पर दिखती है।
यहाँ 3, 10 और 50 markers की सीमा पर इमेज बदली गई है।

```sh
npm install @mapconductor/docusaurus-marker-clustering
```

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.681, 139.767), zoom = 11)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    MarkerClusterGroup {
        clusterRadiusPx = 60
        clusterIcons = [
            ClusterIcon(minCount = 3, icon = ImageIcon("/img/cluster-s.png", iconSize = 36.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
            ClusterIcon(minCount = 10, icon = ImageIcon("/img/cluster-m.png", iconSize = 44.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
            ClusterIcon(minCount = 50, icon = ImageIcon("/img/cluster-l.png", iconSize = 52.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
        ]
        Markers {
            source = "/data/post-offices.csv"
            onClick { marker -> selected = marker }
        }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                **{{ selected.extra.name }}**

                {{ selected.extra.address }}
            }
        }
    }
}
```

## फ़ाइल से लोड करें

`Markers`, Android के `Markers(states)` के बराबर है। `source` में लिखी फ़ाइल के हर item के लिए एक marker बनता है।
`icon` जैसी properties और `onClick` लोड किए गए सभी markers पर लागू होते हैं।

| फ़ाइल | Position | `extra` में क्या जाता है |
| --- | --- | --- |
| GeoJSON (`.geojson`) | बिंदु (`Point`, `MultiPoint`) के निर्देशांक | `properties` |
| CSV (`.csv`) | `latitude` और `longitude` columns (`lat`, `lng` / `lon` भी चलते हैं) | बाकी columns (पहली row में column के नाम) |
| JSON (`.json`) | objects का array। CSV वाले नामों के items | बाकी items |

अगर `id` नाम का item हो (GeoJSON में feature का `id`), तो वही marker का id बनता है।
जिन rows में position नहीं है, उन्हें छोड़ दिया जाता है।

लोड की गई values marker के `extra` में जाती हैं। क्लिक किए गए marker को `var` में रखने पर, बबल में `{{ selected.extra.name }}` की तरह पढ़ा जा सकता है।
हाथ से लिखे `Marker` में भी इसी तरह `extra { … }` से values रखी जा सकती हैं।

```kotlin
Marker {
    position = (35.680562, 139.769381)
    extra {
        name = "八重洲地下街郵便局"
        address = "八重洲2-1"
    }
    onClick { marker -> selected = marker }
}
```

डेटा: Japan Post के डाकघरों की लोकेशन।
