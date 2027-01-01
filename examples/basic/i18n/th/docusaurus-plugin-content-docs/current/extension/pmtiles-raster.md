---
title: "ไทล์รูปภาพแบบ PMTiles"
description: "อ่านไทล์ที่รวมไว้ในไฟล์เดียว (PMTiles) จากเซิร์ฟเวอร์โดยตรงแล้วแสดงผล"
sidebar_position: 4
---

# ไทล์รูปภาพแบบ PMTiles

เมื่อติดตั้ง `@mapconductor/docusaurus-pmtiles` แล้วจะใช้ `PMTilesRasterLayer` ได้
ใน `url` ให้เขียนไฟล์ PMTiles (URL แบบ `http(s)://` หรือพาธของไฟล์ที่วางไว้ใน `static/` ของเว็บไซต์)
ไม่ต้องเตรียม tile server แค่วางไฟล์ไว้ก็ซ้อนลงบนแผนที่ได้

```sh
npm install @mapconductor/docusaurus-pmtiles
```

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (36.5785, -118.2923), zoom = 13)

    PMTilesRasterLayer {
        url = "https://pmtiles.io/usgs-mt-whitney-8-15-webp-512.pmtiles"
        attribution = "[USGS](https://www.usgs.gov/)"
    }
}
```

แผนที่ภูมิประเทศของ USGS บริเวณภูเขาวิตนีย์ (รัฐแคลิฟอร์เนีย)
