---
title: "GeoPackage"
description: "แสดงไทล์ภาพถ่ายทางอากาศ และฟีเจอร์อย่างอาคาร ถนน และทางรถไฟ ซ้อนกันจากไฟล์ .gpkg ไฟล์เดียว กดที่ฟีเจอร์แล้วจะแสดง attribute ของมัน"
sidebar_position: 7
---

# GeoPackage

GeoPackage (`.gpkg`) คือรูปแบบที่รวมไทล์แผนที่และฟีเจอร์ (อาคาร ถนน ฯลฯ) ไว้ในไฟล์เดียว
ไม่ต้องเตรียมเซิร์ฟเวอร์ แค่วางไฟล์ไว้ก็แสดงบนแผนที่ได้ เบราว์เซอร์จะไม่อ่านทั้งไฟล์ แต่อ่านเฉพาะส่วนที่จำเป็นสำหรับบริเวณที่มองเห็นอยู่

```sh
npm install @mapconductor/docusaurus-geopackage @mapconductor/docusaurus-vectortile
```

ไฟล์ `tokyo-station.gpkg` ของหน้านี้ (ประมาณ 4 MB) มีข้อมูล 2 ประเภทของบริเวณรอบสถานีโตเกียว

- `tokyo_station`: ไทล์ภาพถ่ายทางอากาศ แสดงด้วย `GeoPackageRasterLayer`
- `building` `road` `railway` `waterarea` `label`: ฟีเจอร์ แสดงด้วย `VectorTileLayer` โดยใส่สไตล์ (`features.style.json`) ที่กำหนดสีและความหนาของเส้นไว้

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 16)

    var picked = null
    var clickedAt = null

    GeoPackageRasterLayer {
        url = "/data/tokyo-station.gpkg"
        table = "tokyo_station"
        attribution = "ที่มา: [GSI Japan](https://maps.gsi.go.jp/development/ichiran.html)"
    }

    VectorTileLayer {
        style = "/data/features.style.json"
        zIndex = 1
        onClick { feature, position ->
            picked = feature
            clickedAt = position
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **{{ picked.sourceLayer }}** (id {{ picked.id }})

                รหัสประเภท {{ picked.properties.ftCode }} · {{ picked.properties.knj }}
            }
        }
    }
}
```

เมื่อกดที่อาคาร ถนน หรือทางรถไฟ จะแสดงชื่อตารางของฟีเจอร์นั้น (`feature.sourceLayer`) และ attribute (`feature.properties`) ในบับเบิล
ถ้าเป็นชื่อสถานที่ (`label`) ชื่อจะอยู่ใน `knj` กดตรงที่ไม่มีอะไรแล้วบับเบิลจะปิด

ฟีเจอร์ที่ถูกกดจะถูกค้นหาโดยใช้ดัชนี (R-tree) ภายใน GeoPackage อ่านเฉพาะบริเวณรอบจุดที่กด
จะไม่อ่านทั้งไฟล์ใหม่ ฟีเจอร์ที่กดได้คือฟีเจอร์ในตารางของ GeoPackage ที่วาดด้วยสไตล์ และอันที่วาดอยู่ด้านบนจะถูกเลือก

## สไตล์ของฟีเจอร์

`features.style.json` คือสไตล์ของ MapLibre ตำแหน่งของข้อมูลให้เขียนต่อจาก `geopackage://` ถ้าเป็นไฟล์ในโฟลเดอร์เดียวกับสไตล์ เขียนเริ่มจาก `./` ได้ (จะถูกแปลงโดยอิงจากตำแหน่งของไฟล์สไตล์)

```json
"sources": {
  "gpkg": { "type": "vector", "url": "geopackage://./tokyo-station.gpkg" }
},
"layers": [
  { "id": "building-0", "type": "fill", "source": "gpkg", "source-layer": "building",
    "paint": { "fill-color": "#f59e0b", "fill-opacity": 0.45 } }
]
```

ใน `source-layer` ให้เขียนชื่อตารางของ GeoPackage (เช่น `building`)

GeoPackage เหมาะกับกรณีที่ต้องการใส่ข้อมูลจำนวนมากด้วย แม้เป็นไฟล์ขนาดหลายร้อย MB ก็อ่านเฉพาะส่วนที่จำเป็นสำหรับบริเวณที่มองเห็น จึงแสดงได้ทันทีที่เปิดหน้า (ถ้าเรียงฟีเจอร์ในไฟล์ตามตำแหน่งที่อยู่ใกล้กันไว้จะเร็วขึ้น)

ข้อมูล: สร้างโดยดัดแปลงข้อมูลของสถาบันสารสนเทศภูมิศาสตร์แห่งญี่ปุ่น (GSI) (ภาพถ่ายทางอากาศแบบไร้รอยต่อ, การทดลองให้บริการไทล์เวกเตอร์)
