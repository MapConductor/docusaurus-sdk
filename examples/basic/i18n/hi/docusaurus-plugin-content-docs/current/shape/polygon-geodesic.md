---
title: "Geodesic polygon"
description: "एक ही त्रिभुज को सीधी भुजाओं (नीला) और geodesic भुजाओं (नारंगी) से बनाएँ। क्लिक करने पर उसका नाम दिखता है।"
sidebar_position: 2
---

# Geodesic polygon

एक ही 3 बिंदुओं को जोड़ने वाले त्रिभुज को दो बार ऊपर-नीचे रखते हैं: एक सीधी भुजाओं वाला (नीला) और एक geodesic भुजाओं वाला (नारंगी, `geodesic = true`)।
क्लिक करने पर, क्लिक की गई जगह पर बबल दिखता है।

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (50.0, -20.0), zoom = 2)

    var clickedAt = null
    var clickedPolygon = null

    Polygon {
        id = "straight"
        points = [(51.4700, -0.4543), (40.6413, -73.7781), (64.1466, -21.9426)]
        fillColor = "#2563eb33"
        strokeColor = "#2563eb"
        strokeWidth = 3.dp
        onClick { event ->
            clickedAt = event.clicked
            clickedPolygon = event.state.id
        }
    }

    Polygon {
        id = "geodesic"
        points = [(51.4700, -0.4543), (40.6413, -73.7781), (64.1466, -21.9426)]
        geodesic = true
        fillColor = "#ea580c33"
        strokeColor = "#ea580c"
        strokeWidth = 3.dp
        onClick { event ->
            clickedAt = event.clicked
            clickedPolygon = event.state.id
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        if (clickedPolygon == "geodesic") {
            InfoBubble {
                position = clickedAt
                content { **Geodesic polygon** (नारंगी) }
            }
        } else {
            InfoBubble {
                position = clickedAt
                content { **सीधी भुजाओं वाला polygon** (नीला) }
            }
        }
    }
}
```

जहाँ दोनों एक-दूसरे पर आते हैं, वहाँ क्लिक करने पर ऊपर बना हुआ polygon चुना जाता है।
