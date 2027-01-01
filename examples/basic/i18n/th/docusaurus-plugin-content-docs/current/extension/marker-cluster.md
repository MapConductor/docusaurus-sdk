---
title: "การจัดกลุ่มมาร์กเกอร์"
description: "โหลดที่ทำการไปรษณีย์ทั่วญี่ปุ่น 24,526 แห่งจากไฟล์ CSV มาร์กเกอร์ที่อยู่ใกล้กันจะถูกรวมและแสดงเป็นจำนวน และจะแยกออกเมื่อซูม"
sidebar_position: 6
---

# การจัดกลุ่มมาร์กเกอร์

เมื่อติดตั้ง `@mapconductor/docusaurus-marker-clustering` แล้วจะใช้ `MarkerClusterGroup` ได้
มาร์กเกอร์ที่อยู่ข้างในซึ่งอยู่ใกล้กันบนหน้าจอจะถูกรวมเป็นกลุ่ม กดที่กลุ่มแล้วแผนที่จะซูมเข้า

ในที่นี้จะโหลดที่ทำการไปรษณีย์ทั่วญี่ปุ่น 24,526 แห่งจากไฟล์ CSV (`/data/post-offices.csv`) ที่วางไว้ใน `static/data/` ของเว็บไซต์
การเขียน `Marker { … }` ทีละอันสำหรับจำนวนขนาดนี้ไม่สมจริง จึงใช้ `Markers { source = … }` ระบุไฟล์แทน
กดที่ที่ทำการไปรษณีย์แล้วชื่อและที่อยู่ในแถวนั้นจะแสดงในบับเบิล

ไอคอนของกลุ่มกำหนดได้ด้วย `clusterIcons` เมื่อเรียง `ClusterIcon(minCount, icon)` ไว้
จะใช้ `icon` ของรายการที่ `minCount` มากที่สุดซึ่งจำนวนมาร์กเกอร์ไม่ต่ำกว่าค่านั้น และจำนวนจะซ้อนทับเป็นป้าย
ในที่นี้เปลี่ยนรูปภาพโดยแบ่งช่วงที่ 3 รายการ 10 รายการ และ 50 รายการ

```sh
npm install @mapconductor/docusaurus-marker-clustering
```

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.681, 139.767), zoom = 11)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    MarkerClusterGroup {
        clusterRadiusPx = 60
        clusterIcons = [
            ClusterIcon(minCount = 3, icon = ImageIcon("/img/cluster-s.png", iconSize = 36.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
            ClusterIcon(minCount = 10, icon = ImageIcon("/img/cluster-m.png", iconSize = 44.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
            ClusterIcon(minCount = 50, icon = ImageIcon("/img/cluster-l.png", iconSize = 52.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
        ]
        Markers {
            source = "/data/post-offices.csv"
            onClick { marker -> selected = marker }
        }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                **{{ selected.extra.name }}**

                {{ selected.extra.address }}
            }
        }
    }
}
```

## โหลดจากไฟล์

`Markers` เทียบได้กับ `Markers(states)` ของ Android แต่ละรายการในไฟล์ที่เขียนใน `source` จะกลายเป็นมาร์กเกอร์ 1 อัน
property อย่าง `icon` และ `onClick` จะถูกใส่ให้กับมาร์กเกอร์ทั้งหมดที่โหลดมา

| ไฟล์ | ตำแหน่ง | สิ่งที่อยู่ใน `extra` |
| --- | --- | --- |
| GeoJSON (`.geojson`) | พิกัดของจุด (`Point`, `MultiPoint`) | `properties` |
| CSV (`.csv`) | คอลัมน์ `latitude` และ `longitude` (ใช้ `lat` และ `lng` / `lon` ก็ได้) | คอลัมน์อื่น ๆ (แถวแรกคือชื่อคอลัมน์) |
| JSON (`.json`) | อาร์เรย์ของออบเจกต์ ที่มีรายการชื่อเดียวกับ CSV | รายการอื่น ๆ |

ถ้ามีรายการชื่อ `id` (สำหรับ GeoJSON คือ `id` ของฟีเจอร์) ค่านั้นจะเป็น id ของมาร์กเกอร์
แถวที่ไม่มีตำแหน่งจะถูกข้ามไป

ค่าที่โหลดมาจะอยู่ใน `extra` ของมาร์กเกอร์ เมื่อใส่มาร์กเกอร์ที่ถูกกดลงใน `var` จะอ่านค่าในบับเบิลได้ เช่น `{{ selected.extra.name }}`
`Marker` ที่เขียนเองก็ใส่ค่าด้วย `extra { … }` ได้ในแบบเดียวกัน

```kotlin
Marker {
    position = (35.680562, 139.769381)
    extra {
        name = "八重洲地下街郵便局"
        address = "八重洲2-1"
    }
    onClick { marker -> selected = marker }
}
```

ข้อมูล: ที่ตั้งของที่ทำการไปรษณีย์ของ Japan Post
