---
title: "แอนิเมชันของมาร์กเกอร์"
description: "ตกลงมา (Drop) และเด้ง (Bounce) กดมาร์กเกอร์แล้วแอนิเมชันนั้นจะเล่น"
sidebar_position: 1
---

# แอนิเมชันของมาร์กเกอร์

เมื่อเขียน `MarkerAnimation.Drop` หรือ `MarkerAnimation.Bounce` ใน `animation` มาร์กเกอร์จะเคลื่อนไหวตอนที่ปรากฏบนแผนที่
ถ้ากำหนดค่า `animation` ใหม่อีกครั้งตอนกดมาร์กเกอร์ มันจะเคลื่อนไหวอีกครั้ง

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 15)

    Marker {
        id = "drop"
        position = (35.6830, 139.7650)
        icon = DefaultMarkerIcon(fillColor = "#2563eb", label = "Drop")
        animation = MarkerAnimation.Drop
        onClick { marker -> marker.animation = MarkerAnimation.Drop }
    }

    Marker {
        id = "bounce"
        position = (35.6795, 139.7692)
        icon = DefaultMarkerIcon(fillColor = "#dc2626", label = "Bounce")
        animation = MarkerAnimation.Bounce
        onClick { marker -> marker.animation = MarkerAnimation.Bounce }
    }
}
```
