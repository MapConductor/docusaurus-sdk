---
title: "พื้นฐานของ GeoJSON"
description: "โหลดไฟล์ GeoJSON ที่วางไว้ในเว็บไซต์ แล้ววาดรูปหลายเหลี่ยมที่มีรู"
sidebar_position: 1
---

# พื้นฐานของ GeoJSON

เมื่อติดตั้ง `@mapconductor/docusaurus-geojson` แล้วจะใช้ `GeoJSONLayer` ได้ ไม่ต้องเพิ่มอะไรใน `docusaurus.config.js` (แพ็กเกจที่ติดตั้งไว้จะถูกค้นพบโดยอัตโนมัติ)
เขียนไฟล์ GeoJSON ลงใน `source` ไฟล์ให้วางไว้ใน `static/` ของเว็บไซต์ และเขียนด้วยพาธของเว็บไซต์ เช่น `/data/…` (ใช้พาธสัมพัทธ์จาก Markdown ไม่ได้)
ในที่นี้จะวาดรูปหลายเหลี่ยมของดูไบที่มีรู 2 รู (`/data/dubai.geojson`)

```sh
npm install @mapconductor/docusaurus-geojson
```

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (25.255377, 55.3089185), zoom = 13)

    GeoJSONLayer {
        source = "/data/dubai.geojson"
        fillColor = "#3bb2d07f"
        strokeColor = "#1d7082"
        strokeWidth = 2
    }
}
```

สองหลักสุดท้ายของสี `"#rrggbbaa"` คือความทึบ (`7f` คือโปร่งแสงประมาณครึ่งหนึ่ง)
