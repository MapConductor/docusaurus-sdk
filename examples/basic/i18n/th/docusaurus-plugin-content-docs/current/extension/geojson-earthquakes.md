---
title: "แผ่นดินไหวทั่วโลก (กดที่ฟีเจอร์)"
description: "แผ่นดินไหวขนาด 4.5 ขึ้นไปที่เกิดขึ้นในช่วง 30 วันล่าสุด กดที่จุดแล้วจะแสดงขนาด สถานที่ และวันเวลาของแผ่นดินไหวนั้นในบับเบิล"
sidebar_position: 2
---

# แผ่นดินไหวทั่วโลก (กดที่ฟีเจอร์)

วาด GeoJSON ของแผ่นดินไหวที่สำนักงานสำรวจทางธรณีวิทยาสหรัฐฯ (USGS) เผยแพร่ ให้เป็นจุดสีแดงบนแผนที่
จะเห็นว่าจุดส่วนใหญ่เรียงตัวไปตามรอยต่อของแผ่นเปลือกโลกที่ล้อมรอบมหาสมุทรแปซิฟิก

เมื่อกดที่จุด ข้อมูลของแผ่นดินไหวนั้นจะถูกส่งไปที่ `onClick` โดย `feature` คือแผ่นดินไหวที่ถูกกด (GeoJSON 1 รายการ) และ `position` คือจุดที่กด
ในที่นี้จะเก็บแผ่นดินไหวที่ถูกกดไว้ใน `var quake` แล้วแสดงข้อมูลในเนื้อหาของบับเบิล เช่น `{{ quake.properties.mag }}`

```mapconductor show-code
MapLibreMapView2D {
    cameraPosition = MapCameraPosition(position = (15.0, 160.0), zoom = 1.3)
    mapDesign = MapLibreDesign.MapTilerBasicJa

    var quake = null
    var clickedAt = null

    GeoJSONLayer {
        source = "/data/earthquakes.geojson"
        fillColor = "#dc2626cc"
        strokeColor = Color.White
        strokeWidth = 1
        pointRadius = 4
        onClick { feature, position ->
            quake = feature
            clickedAt = position
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **แมกนิจูด {{ quake.properties.mag }}**

                {{ quake.properties.place }}<br>
                {{ quake.properties.date }} · ความลึก {{ quake.properties.depth }} km
            }
        }
    }
}
```

## แสดงค่าในบับเบิล

เมื่อเขียน `{{ ตัวแปร }}` ในเนื้อหาของบับเบิล ค่าของตัวแปรนั้นจะถูกใส่ลงตรงนั้น ใช้ `.` ไล่เข้าไปอ่าน attribute ของ GeoJSON (`properties`) ได้ด้วย
เมื่อค่าเปลี่ยน ข้อความในบับเบิลก็จะเปลี่ยนตาม เขียนการคำนวณหรือฟังก์ชันไม่ได้ ทำได้แค่แสดงค่าตามที่เป็นอยู่

- กดที่จุดแล้วจะมีบับเบิลของแผ่นดินไหวนั้นปรากฏ
- กดที่จุดอื่น บับเบิลจะย้ายไปที่จุดนั้น และเนื้อหาก็จะเปลี่ยนเป็นของแผ่นดินไหวนั้น
- กดตรงที่ไม่มีจุดแล้วบับเบิลจะหายไป (`onMapClick` จะถูกเรียกเฉพาะตอนที่ไม่โดนจุดใดเลย)

ข้อมูล: [USGS Earthquake Hazards Program](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php) (30 วันล่าสุด ณ วันที่ 2026-12-30, M4.5 ขึ้นไป) เป็นสาธารณสมบัติ
