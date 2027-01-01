---
title: "มาร์กเกอร์รูปภาพ"
description: "ใช้ ImageIcon ทำให้ไฟล์รูปภาพเป็นไอคอนของมาร์กเกอร์"
sidebar_position: 3
---

# มาร์กเกอร์รูปภาพ

ส่งรูปภาพที่จะใช้เป็นมาร์กเกอร์ให้กับ `ImageIcon`

- รูปภาพที่วางไว้ใน `static/` ของเว็บไซต์ ให้เขียนด้วยพาธของเว็บไซต์ เช่น `"/img/pin-red.png"` (ยังใช้พาธสัมพัทธ์จาก Markdown ไม่ได้)
- เขียนเป็น URL แบบ `https://` ก็ได้ ในกรณีนั้นเซิร์ฟเวอร์ของรูปภาพต้องอนุญาตการโหลดด้วย CORS
- รูปภาพจะถูกวาดเป็นสี่เหลี่ยมจัตุรัสขนาด `iconSize` รูปที่สัดส่วนกว้างยาวไม่เท่ากัน ให้เติมขอบโปร่งใสให้เป็นสี่เหลี่ยมจัตุรัสไว้ก่อน
- `anchor` กำหนดว่าจุดไหนของรูปภาพจะตรงกับตำแหน่งบนแผนที่ เป็นสัดส่วนเทียบกับความกว้างและความสูงของรูป `Offset(0.5, 1.0)` คือกึ่งกลางของขอบล่าง (ปลายหมุด)
- ถ้าใส่ `label` ข้อความจะซ้อนทับบนรูปภาพ

คลิกหมุดสีแดงแล้วสีจะเปลี่ยนไปตามลำดับ

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    var station = ImageIcon("/img/pin-red.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
    var color = "red"

    ResetButton {}

    Marker {
        id = "station"
        position = (35.6812, 139.7671)
        icon = station
        onClick {
            if (color == "red") {
                color = "blue"
                station = ImageIcon("/img/pin-blue.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            } else if (color == "blue") {
                color = "green"
                station = ImageIcon("/img/pin-green.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            } else {
                color = "red"
                station = ImageIcon("/img/pin-red.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            }
        }
    }
    Marker {
        position = (35.6852, 139.7528)
        icon = ImageIcon("/img/pin-blue.png", iconSize = 40.dp, anchor = Offset(0.5, 1.0), label = "พระราชวัง", labelPosition = "center bottom")
    }
    Marker {
        position = (35.6745, 139.7700)
        icon = ImageIcon("/img/pin-green.png", iconSize = 40.dp, anchor = Offset(0.5, 1.0), label = "กินซ่า", labelPosition = "center bottom")
    }
}
```
