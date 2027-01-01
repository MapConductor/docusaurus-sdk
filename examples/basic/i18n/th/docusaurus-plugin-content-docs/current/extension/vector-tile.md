---
title: "ไทล์เวกเตอร์"
description: "วาดไทล์เวกเตอร์ด้วยสไตล์ของ MapLibre (style.json) ข้อมูลอ่านจากไฟล์ PMTiles โดยตรง"
sidebar_position: 8
---

# ไทล์เวกเตอร์

`VectorTileLayer` จะวาดไทล์เวกเตอร์บนแผนที่ตามสไตล์ของ MapLibre (`style.json`)
สไตล์คือไฟล์ที่วางไว้ใน `static/` ของเว็บไซต์ (`/data/florence.style.json`) สีและความหนาของเส้นกำหนดไว้ในไฟล์นั้น

```sh
npm install @mapconductor/docusaurus-vectortile
```

ข้อมูลคือแผนที่ฟลอเรนซ์ (PMTiles) ที่ Protomaps เผยแพร่ ในสไตล์จะเขียนตำแหน่งของข้อมูลต่อจาก `pmtiles://` ไม่ต้องใช้ tile server

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (43.7696, 11.2558), zoom = 14)

    VectorTileLayer {
        style = "/data/florence.style.json"
    }
}
```

`sources` ของสไตล์เขียนไว้แบบนี้

```json
"sources": {
  "protomaps": {
    "type": "vector",
    "url": "pmtiles://https://pmtiles.io/protomaps(vector)ODbL_firenze.pmtiles"
  }
}
```

ข้อมูล: © OpenStreetMap contributors (Protomaps)
