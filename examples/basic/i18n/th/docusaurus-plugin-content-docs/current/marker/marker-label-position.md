---
title: "ตำแหน่งป้ายของมาร์กเกอร์"
description: "ใช้ labelPosition ของ DefaultMarkerIcon วางป้ายไว้บน ล่าง ซ้าย หรือขวาของหมุด"
sidebar_position: 2
---

# ตำแหน่งป้ายของมาร์กเกอร์

`labelPosition` ของ `DefaultMarkerIcon` ระบุตำแหน่งที่จะวางป้ายด้วยสองคำ `"แนวนอน แนวตั้ง"`
แนวนอนคือ `left` / `center` / `right` และแนวตั้งคือ `top` / `center` / `bottom`
เราเรียงทั้ง 9 แบบไว้รอบมหาวิทยาลัยชินชู (มัตสึโมโตะ)

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (36.2526, 137.9828), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Marker { position = (36.2566, 137.9758); icon = DefaultMarkerIcon(label = "left top", labelPosition = "left top") }
    Marker { position = (36.2566, 137.9828); icon = DefaultMarkerIcon(label = "center top", labelPosition = "center top") }
    Marker { position = (36.2566, 137.9898); icon = DefaultMarkerIcon(label = "right top", labelPosition = "right top") }
    Marker { position = (36.2526, 137.9758); icon = DefaultMarkerIcon(label = "left center", labelPosition = "left center") }
    Marker { position = (36.2526, 137.9828); icon = DefaultMarkerIcon(label = "ชิน", labelPosition = "center center") }
    Marker { position = (36.2526, 137.9898); icon = DefaultMarkerIcon(label = "right center", labelPosition = "right center") }
    Marker { position = (36.2486, 137.9758); icon = DefaultMarkerIcon(label = "left bottom", labelPosition = "left bottom") }
    Marker { position = (36.2486, 137.9828); icon = DefaultMarkerIcon(label = "center bottom", labelPosition = "center bottom") }
    Marker { position = (36.2486, 137.9898); icon = DefaultMarkerIcon(label = "right bottom", labelPosition = "right bottom") }
}
```

เฉพาะ `"center center"` (ค่าเริ่มต้น) เท่านั้นที่ป้ายจะอยู่ในหมุด ตัวอักษรที่ใส่ในหมุดควรมีประมาณ 1–2 ตัว
