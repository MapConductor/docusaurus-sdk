---
title: "เขียน Markdown ในบับเบิล"
description: "บับเบิลที่เขียนหัวข้อ คำอธิบาย คะแนน (★) ลิงก์ และรูปภาพด้วย Markdown"
sidebar_position: 2
---

# เขียน Markdown ในบับเบิล

ภายใน `content { … }` ของบับเบิลคือ Markdown ใช้หัวข้อ ตัวเน้น รายการ ลิงก์ และรูปภาพได้
รูปภาพให้วางไว้ใน `static/` ของเว็บไซต์ แล้วเขียนด้วยพาธของเว็บไซต์ เช่น `/img/golden-gate-park.png` (ใช้พาธสัมพัทธ์จาก Markdown ไม่ได้)

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (37.7950, -122.4700), zoom = 13)

    var selected = "golden-gate-park"

    Marker {
        id = "golden-gate-park"
        position = (37.7694, -122.4862)
        icon = DefaultMarkerIcon(fillColor = "#16a34a", label = "🌲")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                ### Golden Gate Park

                <img src="/img/golden-gate-park.png" height="88" alt="สวนโกลเดนเกต">

                สวนสาธารณะในเมืองที่ยาว 5 km จากตะวันออกถึงตะวันตก มีพิพิธภัณฑ์ศิลปะและสวนพฤกษศาสตร์

                **คะแนน** ★★★★☆ (4.6)

                - เปิด: ปี 1870
                - [เว็บไซต์ทางการ](https://goldengatepark.com/)
            }
        }
    }
}
```

## HTML ที่เขียนได้

ในเนื้อหาสามารถเขียน HTML ได้ แต่จะผ่านเฉพาะแท็กที่แสดงผลใน README ของ GitHub เท่านั้น (เช่น `<br>`, `<kbd>`, `<details>`)
attribute อย่าง `style` หรือ `onclick` และ `<script>` จะถูกลบออก รูปภาพด้านบนกำหนดขนาดด้วย `<img height="88">` รูปภาพวางไว้ใน `static/` ของเว็บไซต์ และเขียนเป็น `/img/golden-gate-park.png`
