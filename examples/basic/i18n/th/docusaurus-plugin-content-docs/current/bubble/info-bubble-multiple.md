---
title: "บับเบิลหลายอัน"
description: "ใส่บับเบิลให้แต่ละจุดทั้ง 3 จุด เปิดปิดด้วยมาร์กเกอร์ และกดที่แผนที่เพื่อปิดทั้งหมด"
sidebar_position: 3
---

# บับเบิลหลายอัน

ใส่บับเบิลของแต่ละจุดให้กับ 3 จุดในซานฟรานซิสโก ตอนเริ่มต้นจะเปิดอยู่ทั้งหมด
บับเบิลแต่ละอันมี `var` ของตัวเอง 1 ตัว และใช้ `if` เลือกว่าจะแสดงหรือไม่

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (37.7955, -122.4300), zoom = 12)

    var bridgeOpen = true
    var towerOpen = true
    var pierOpen = true

    Marker {
        id = "golden-gate-bridge"
        position = (37.8199, -122.4783)
        icon = DefaultMarkerIcon(fillColor = "#dc2626", label = "1")
        onClick {
            if (bridgeOpen) { bridgeOpen = false } else { bridgeOpen = true }
        }
    }
    Marker {
        id = "coit-tower"
        position = (37.8024, -122.4058)
        icon = DefaultMarkerIcon(fillColor = "#2563eb", label = "2")
        onClick {
            if (towerOpen) { towerOpen = false } else { towerOpen = true }
        }
    }
    Marker {
        id = "pier-39"
        position = (37.8087, -122.4098)
        icon = DefaultMarkerIcon(fillColor = "#16a34a", label = "3")
        onClick {
            if (pierOpen) { pierOpen = false } else { pierOpen = true }
        }
    }

    onMapClick {
        bridgeOpen = false
        towerOpen = false
        pierOpen = false
    }

    if (bridgeOpen) {
        InfoBubble {
            marker = "golden-gate-bridge"
            content { **สะพานโกลเดนเกต** }
        }
    }
    if (towerOpen) {
        InfoBubble {
            marker = "coit-tower"
            content { **หอคอยคอยต์** }
        }
    }
    if (pierOpen) {
        InfoBubble {
            marker = "pier-39"
            content { **ท่าเรือ 39** }
        }
    }
}
```
