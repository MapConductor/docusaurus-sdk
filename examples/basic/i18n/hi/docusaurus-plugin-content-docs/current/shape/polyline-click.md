---
title: "रेखा पर क्लिक करें"
description: "Geodesic (लाल) और सीधी (नीली) रेखा। रेखा पर क्लिक करने से, क्लिक की गई जगह पर उसी रंग का marker रखा जाता है।"
sidebar_position: 1
---

# रेखा पर क्लिक करें

Haneda → San Francisco → Honolulu को geodesic (`geodesic = true`, लाल) और सीधी (नीली) रेखा से जोड़ते हैं।
रेखा के `onClick` को क्लिक की जानकारी (`event`) मिलती है। `event.clicked` क्लिक की गई जगह है, और `event.state` क्लिक की गई रेखा (`event.state.id` से उस रेखा का `id` पता चलता है)।

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.5489, 139.7841), zoom = 4)

    var clickedAt = null
    var clickedLine = null

    Polyline {
        id = "geodesic"
        points = [(35.5494, 139.7798), (37.6213, -122.3790), (21.3187, -157.9225)]
        geodesic = true
        strokeColor = Color.Red
        strokeWidth = 4.dp
        onClick { event ->
            clickedAt = event.clicked
            clickedLine = event.state.id
        }
    }

    Polyline {
        id = "straight"
        points = [(35.5494, 139.7798), (37.6213, -122.3790), (21.3187, -157.9225)]
        strokeColor = Color.Blue
        strokeWidth = 4.dp
        onClick { event ->
            clickedAt = event.clicked
            clickedLine = event.state.id
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        if (clickedLine == "geodesic") {
            Marker { id = "clicked"; position = clickedAt; icon = DefaultMarkerIcon(fillColor = Color.Red) }
        } else {
            Marker { id = "clicked"; position = clickedAt; icon = DefaultMarkerIcon(fillColor = Color.Blue) }
        }
    }
}
```

Geodesic रेखा पृथ्वी पर सबसे छोटा रास्ता है। मैप पर यह ऊँचे अक्षांशों की ओर उभरी हुई वक्र रेखा जैसी दिखती है।
