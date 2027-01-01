---
title: "พื้นฐานของบับเบิล"
description: "ใส่บับเบิลที่มีแต่ข้อความให้มาร์กเกอร์ เปิดอยู่ตั้งแต่แรก เปิดด้วยมาร์กเกอร์ และปิดด้วยแผนที่"
sidebar_position: 1
---

# พื้นฐานของบับเบิล

วางมาร์กเกอร์ 1 อันในซานฟรานซิสโก แล้วใส่บับเบิลที่มีแต่ข้อความ บับเบิลจะเปิดอยู่ตั้งแต่แรก
ถ้าตั้งค่าเริ่มต้นของ `var selected` เป็น `id` (สตริง) ของมาร์กเกอร์ บับเบิลจะเปิดอยู่ตั้งแต่แรก

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (37.7749, -122.4194), zoom = 10)

    var selected = "simple-text-bubble"

    ResetButton {}

    Marker {
        id = "simple-text-bubble"
        position = (37.7749, -122.4194)
        icon = DefaultMarkerIcon(fillColor = "#2563eb", label = "SF", labelTextColor = Color.White)
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { ซานฟรานซิสโก - เมืองแห่งโกลเดนเกต }
        }
    }
}
```

- กดมาร์กเกอร์แล้วบับเบิลจะเปิด
- กดที่อื่นบนแผนที่แล้วบับเบิลจะปิด

## วิธีอ่านโค้ด

โค้ดใต้แผนที่คือโค้ดบล็อกของ Markdown ที่ใช้เขียนแผนที่นี้

- `var selected` คือค่าที่จดจำว่ากำลังเปิดบับเบิลของมาร์กเกอร์ไหนอยู่ เมื่อค่าเปลี่ยน แผนที่จะถูกวาดใหม่
- `onClick { marker -> selected = marker }` ใส่มาร์กเกอร์ที่ถูกกดลงไป และ `onMapClick { selected = null }` ทำให้ค่าว่าง
- `InfoBubble` ที่อยู่ใน `if (selected != null)` จะแสดงบนแผนที่เฉพาะตอนที่ `selected` ไม่ว่างเท่านั้น
