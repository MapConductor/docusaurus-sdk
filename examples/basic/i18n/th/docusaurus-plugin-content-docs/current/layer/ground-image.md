---
title: "แปะรูปภาพลงบนพื้น"
description: "กำหนดมุม 2 มุม (ตะวันตกเฉียงใต้และตะวันออกเฉียงเหนือ) แล้วแปะภาพถ่ายทางอากาศลงบนพื้น"
sidebar_position: 2
---

# แปะรูปภาพลงบนพื้น

`GroundImage` จะแปะรูปภาพลงในสี่เหลี่ยมผืนผ้าบนแผนที่ (`bounds`) รูปภาพให้วางไว้ใน `static/` ของเว็บไซต์ และเขียนพาธของเว็บไซต์ใน `imageUrl` เช่น `"/img/…"` (ยังใช้พาธสัมพัทธ์จาก Markdown ไม่ได้)
ที่นี่เราแปะภาพถ่ายทางอากาศของมหาวิทยาลัยเอสวาตินี แล้วล้อมกรอบของภาพด้วยเส้น

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (-26.4792, 31.3062), zoom = 15)

    GroundImage {
        bounds = GeoRectBounds(southWest = (-26.484901, 31.299598), northEast = (-26.473569, 31.312881))
        imageUrl = "/img/university_of_eswatini.png"
        opacity = 1.0
    }

    Polyline {
        points = [(-26.473569, 31.312881), (-26.473569, 31.299598), (-26.484901, 31.299598), (-26.484901, 31.312881), (-26.473569, 31.312881)]
        strokeColor = "#ff0000"
        strokeWidth = 2.dp
    }
}
```
