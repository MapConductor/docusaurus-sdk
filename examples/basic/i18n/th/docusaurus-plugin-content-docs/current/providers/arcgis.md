---
title: "ArcGIS"
description: "วาดแผนที่ด้วย ArcGIS วิธีเขียนบล็อกเหมือนกับ MapLibre ยกเว้นชื่อของ map view และดีไซน์"
sidebar_position: 1
---

# ArcGIS

เมื่อติดตั้ง `@mapconductor/docusaurus-for-arcgis` แล้วจะใช้ `ArcGISMapView` ได้ แผนที่จะวาดด้วย React SDK ของ MapConductor (`@mapconductor/react-for-arcgis`)
วิธีเขียนสิ่งที่อยู่ในแผนที่ เช่น มาร์กเกอร์และบับเบิล เหมือนกับ MapLibre

อย่าเขียน API key ลงใน Markdown ให้ใส่ไว้ใน environment variable `PUBLIC_ARCGIS_API_KEY` ของเว็บไซต์ (ถ้าเขียนไว้ใน `.env` ตอน build จะใส่ลงในหน้าให้)
เนื่องจากคีย์จะถูกเขียนลงในหน้าเว็บ ให้ใช้คีย์ที่จำกัดให้ใช้ได้เฉพาะโดเมนของเว็บไซต์

```sh
npm install @mapconductor/docusaurus-for-arcgis
```

```mapconductor show-code
ArcGISMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = ArcGISDesign.Streets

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

`ArcGISMapView2D` คือ 2D (MapView) และ `ArcGISMapView` คือ 3D (SceneView)
