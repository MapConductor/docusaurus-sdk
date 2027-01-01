---
title: "เลเยอร์ราสเตอร์"
description: "ซ้อนไทล์แผนที่ของสถาบันสารสนเทศภูมิศาสตร์แห่งญี่ปุ่น (GSI) ลงบนแผนที่ และใส่การแสดงแหล่งที่มา"
sidebar_position: 1
---

# เลเยอร์ราสเตอร์

เขียนแม่แบบ URL ของไทล์ (`{z}/{x}/{y}`) ลงใน `source` ของ `RasterLayer`
แหล่งที่มาที่เขียนใน `attributionRules` จะแสดงเรียงอยู่ในส่วนแสดงแหล่งที่มา (attribution) ที่มุมขวาล่างของแผนที่ ข้อความเป็น Markdown 1 บรรทัด และใช้ลิงก์ได้

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.3606, 138.7274), zoom = 11)

    RasterLayer {
        source = RasterLayerSource.UrlTemplate(
            template = "https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png",
            tileSize = 256,
            maxZoom = 18,
            attributionRules = [
                AttributionRule(attribution = "ที่มา: [GSI Japan](https://maps.gsi.go.jp/development/ichiran.html)"),
            ],
        )
        opacity = 0.8
    }
}
```

ใช้ `opacity` ทำให้มองทะลุเห็นแผนที่ด้านล่างได้ ในที่นี้ตั้งไว้ที่ 0.8
