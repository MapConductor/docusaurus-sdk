---
title: "ज़मीन पर इमेज लगाएँ"
description: "2 कोने (दक्षिण-पश्चिम और उत्तर-पूर्व) तय करके, हवाई तस्वीर को ज़मीन पर लगाएँ।"
sidebar_position: 2
---

# ज़मीन पर इमेज लगाएँ

`GroundImage` इमेज को मैप पर एक आयत (`bounds`) में लगाता है। इमेज को साइट के `static/` में रखें, और `imageUrl` में `"/img/…"` की तरह साइट का path लिखें (Markdown से relative path अभी काम नहीं करता)।
University of Eswatini की हवाई तस्वीर लगाकर, उसकी सीमा को रेखा से घेरा गया है।

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (-26.4792, 31.3062), zoom = 15)

    GroundImage {
        bounds = GeoRectBounds(southWest = (-26.484901, 31.299598), northEast = (-26.473569, 31.312881))
        imageUrl = "/img/university_of_eswatini.png"
        opacity = 1.0
    }

    Polyline {
        points = [(-26.473569, 31.312881), (-26.473569, 31.299598), (-26.484901, 31.299598), (-26.484901, 31.312881), (-26.473569, 31.312881)]
        strokeColor = "#ff0000"
        strokeWidth = 2.dp
    }
}
```
