---
title: "OpenLayers"
description: "วาดแผนที่ด้วย OpenLayers วิธีเขียนบล็อกเหมือนกับ MapLibre ยกเว้นชื่อของ map view และดีไซน์"
sidebar_position: 11
---

# OpenLayers

เมื่อติดตั้ง `@mapconductor/docusaurus-for-openlayers` แล้วจะใช้ `OpenLayersMapView` ได้ แผนที่จะวาดด้วย React SDK ของ MapConductor (`@mapconductor/react-for-openlayers`)
วิธีเขียนสิ่งที่อยู่ในแผนที่ เช่น มาร์กเกอร์และบับเบิล เหมือนกับ MapLibre

ไม่ต้องใช้ API key

```sh
npm install @mapconductor/docusaurus-for-openlayers
```

```mapconductor show-code
OpenLayersMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = OpenLayersDesign.OpenStreetMap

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
            content { **สถานีโตเกียว** }
        }
    }
}
```
