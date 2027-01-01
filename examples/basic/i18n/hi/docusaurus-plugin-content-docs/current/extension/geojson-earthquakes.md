---
title: "दुनिया के भूकंप (feature पर क्लिक करें)"
description: "पिछले 30 दिनों में आए 4.5 या उससे ज़्यादा magnitude के भूकंप। किसी बिंदु पर क्लिक करने से उस भूकंप का magnitude, जगह और समय बबल में दिखता है।"
sidebar_position: 2
---

# दुनिया के भूकंप (feature पर क्लिक करें)

United States Geological Survey (USGS) के प्रकाशित भूकंप GeoJSON को मैप पर लाल बिंदुओं से दिखाते हैं।
आप देख सकते हैं कि ज़्यादातर बिंदु प्रशांत महासागर को घेरने वाली प्लेटों की सीमाओं के साथ-साथ हैं।

बिंदु पर क्लिक करने से उस भूकंप का डेटा `onClick` को मिलता है। `feature` क्लिक किया गया भूकंप (GeoJSON का एक आइटम) है, और `position` क्लिक की गई जगह।
यहाँ क्लिक किए गए भूकंप को `var quake` में रखकर, बबल के टेक्स्ट में `{{ quake.properties.mag }}` की तरह उसका डेटा दिखाया गया है।

```mapconductor show-code
MapLibreMapView2D {
    cameraPosition = MapCameraPosition(position = (15.0, 160.0), zoom = 1.3)
    mapDesign = MapLibreDesign.MapTilerBasicJa

    var quake = null
    var clickedAt = null

    GeoJSONLayer {
        source = "/data/earthquakes.geojson"
        fillColor = "#dc2626cc"
        strokeColor = Color.White
        strokeWidth = 1
        pointRadius = 4
        onClick { feature, position ->
            quake = feature
            clickedAt = position
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **Magnitude {{ quake.properties.mag }}**

                {{ quake.properties.place }}<br>
                {{ quake.properties.date }} · गहराई {{ quake.properties.depth }} km
            }
        }
    }
}
```

## बबल में value दिखाएँ

बबल के टेक्स्ट में `{{ variable }}` लिखने पर उस variable की value वहाँ आ जाती है। `.` से आगे बढ़कर GeoJSON के attributes (`properties`) भी पढ़े जा सकते हैं।
Value बदलने पर बबल का टेक्स्ट भी बदल जाता है। गणना या functions नहीं लिखे जा सकते; value जैसी है वैसी ही दिखती है।

- बिंदु पर क्लिक करने से उस भूकंप का बबल दिखता है।
- दूसरे बिंदु पर क्लिक करने से बबल वहाँ चला जाता है और उसका content भी उस भूकंप का हो जाता है।
- जहाँ कोई बिंदु नहीं है वहाँ क्लिक करने से बबल गायब हो जाता है (`onMapClick` तभी call होता है जब कोई बिंदु हिट न हो)।

डेटा: [USGS Earthquake Hazards Program](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php) (2026-12-30 तक के पिछले 30 दिन, M4.5 या अधिक)। Public domain।
