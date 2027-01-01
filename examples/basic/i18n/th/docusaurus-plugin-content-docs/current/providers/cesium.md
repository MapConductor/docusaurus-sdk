---
title: "Cesium"
description: "วาดแผนที่ด้วย Cesium วิธีเขียนบล็อกเหมือนกับ MapLibre ยกเว้นชื่อของ map view และดีไซน์"
sidebar_position: 13
---

# Cesium

เมื่อติดตั้ง `@mapconductor/docusaurus-for-cesium` แล้วจะใช้ `CesiumMapView` ได้ แผนที่จะวาดด้วย React SDK ของ MapConductor (`@mapconductor/react-for-cesium`)
วิธีเขียนสิ่งที่อยู่ในแผนที่ เช่น มาร์กเกอร์และบับเบิล เหมือนกับ MapLibre

ไม่ต้องใช้ API key

```sh
npm install @mapconductor/docusaurus-for-cesium
```

```mapconductor show-code
CesiumMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = CesiumDesign.Default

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

ไฟล์อย่าง Workers ของ Cesium จะโหลดจาก CDN ของ Cesium โดยใช้เวอร์ชันเดียวกับ `cesium` ที่ติดตั้งไว้
