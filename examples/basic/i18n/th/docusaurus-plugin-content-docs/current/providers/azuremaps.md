---
title: "Azure Maps"
description: "วาดแผนที่ด้วย Azure Maps วิธีเขียนบล็อกเหมือนกับ MapLibre ยกเว้นชื่อของ map view และดีไซน์"
sidebar_position: 8
---

# Azure Maps

เมื่อติดตั้ง `@mapconductor/docusaurus-for-azuremaps` แล้วจะใช้ `AzureMapsMapView` ได้ แผนที่จะวาดด้วย React SDK ของ MapConductor (`@mapconductor/react-for-azuremaps`)
วิธีเขียนสิ่งที่อยู่ในแผนที่ เช่น มาร์กเกอร์และบับเบิล เหมือนกับ MapLibre

อย่าเขียน API key ลงใน Markdown ให้ใส่ไว้ใน environment variable `PUBLIC_AZURE_MAPS_SUBSCRIPTION_KEY` ของเว็บไซต์ (ถ้าเขียนไว้ใน `.env` ตอน build จะใส่ลงในหน้าให้)
เนื่องจากคีย์จะถูกเขียนลงในหน้าเว็บ ให้ใช้คีย์ที่จำกัดให้ใช้ได้เฉพาะโดเมนของเว็บไซต์

```sh
npm install @mapconductor/docusaurus-for-azuremaps
```

```mapconductor show-code
AzureMapsMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = AzureMapsDesign.Road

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
