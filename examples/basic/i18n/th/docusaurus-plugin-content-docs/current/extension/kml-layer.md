---
title: "KML"
description: "แผนที่เดินเล่นย่านฮิงาชิยามะ เกียวโต วาดโดยใช้โฟลเดอร์ สไตล์ และข้อมูล attribute ในไฟล์ KML ตามที่เป็นอยู่"
sidebar_position: 3
---

# KML

เมื่อติดตั้ง `@mapconductor/docusaurus-kml` แล้วจะใช้ `KMLLayer` ได้ วิธีเขียนเหมือนกับ `GeoJSONLayer`

```sh
npm install @mapconductor/docusaurus-kml
```

KML ของแผนที่นี้ (`/data/higashiyama.kml`) มีวัดและศาลเจ้า เส้นทางเดินเล่น สวนสาธารณะ และจุดน่าสนใจในย่านฮิงาชิยามะ เกียวโต (ตำแหน่งและรูปร่างเป็นค่าโดยประมาณ)
สีและความหนาของเส้นจะใช้ตามสไตล์ที่เขียนไว้ใน KML

- ใช้ `<Folder>` แบ่งเป็น "วัดและศาลเจ้า" "เส้นทางเดินเล่น" "สวนสาธารณะ" และ "จุดน่าสนใจ"
- ใช้ `<Style>` และ `<StyleMap>` ระบายสีเขตวัด เส้นทางเดินเล่น และจุดน่าสนใจแยกตามประเภท
- เขตวัดคิโยมิซุเดระทำให้พื้นที่ 2 ส่วนที่อยู่แยกกันเป็นฟีเจอร์เดียว (`<MultiGeometry>`) กดส่วนไหนก็เป็นคิโยมิซุเดระ
- สวนมารุยามะทำให้ส่วนที่เป็นสระน้ำเป็นรู (`<innerBoundaryIs>`) กดที่สระน้ำก็จะไม่ถือว่าเป็นสวน
- ทุกฟีเจอร์มีประเภท (`kind`) และคำอธิบาย (`note`) ใน `<ExtendedData>`
- KML ไม่มีกลไกเก็บชื่อหรือคำอธิบายแยกตามภาษา และไฟล์นี้มีเพียงภาษาญี่ปุ่นกับภาษาอังกฤษ ภาษาอังกฤษจึงใส่ไว้ในรายการอื่นของ `<ExtendedData>` (`name_en` / `kind_en` / `note_en`)
  รูปร่างยังคงอยู่ในไฟล์เดียว และหน้านี้อ่านรายการภาษาอังกฤษ เช่น `{{ place.name_en }}`

เมื่อกดที่ฟีเจอร์ จะแสดงชื่อและ attribute ของฟีเจอร์นั้นในบับเบิล
ใส่ `feature.properties` (`<name>` และ `<ExtendedData>` ของ KML) ของฟีเจอร์ที่ถูกกดลงใน `var` แล้วอ่านภายในบับเบิล เช่น `{{ place.name_en }}`
ไม่ต้องเขียนบับเบิลแยกสำหรับแต่ละฟีเจอร์

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (34.9990, 135.7820), zoom = 15)
    mapDesign = MapLibreDesign.OsmBrightJa

    var clickedAt = null
    var place = null

    ResetButton {}

    KMLLayer {
        source = "/data/higashiyama.kml"
        onClick { feature, position ->
            clickedAt = position
            place = feature.properties
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **{{ place.name_en }}** ({{ place.kind_en }})

                {{ place.note_en }}
            }
        }
    }
}
```
