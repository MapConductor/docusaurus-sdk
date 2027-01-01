---
title: "แผนที่แรกของคุณ"
description: "เขียนแผนที่ลงในโค้ดบล็อกของ Markdown สร้างทีละขั้นใน 4 ขั้น ได้แก่ แผนที่ มาร์กเกอร์ และบับเบิล"
sidebar_position: 1
slug: /
---

# แผนที่แรกของคุณ

ใน MapConductor for Docusaurus เมื่อเขียนโค้ดบล็อก ```` ```mapconductor ```` ลงใน Markdown ตรงนั้นจะกลายเป็นแผนที่
ใต้แผนที่แต่ละขั้นจะมีโค้ดบล็อกที่ใช้เขียนแผนที่นั้นแสดงไว้
ไม่ต้องเขียน JavaScript เลย ชื่อ element และ property เหมือนกับ MapConductor เวอร์ชันอื่น (Android, iOS, React, Astro) วิธีเขียนที่เรียนรู้ไว้จึงใช้ต่อได้ทันที

## 0. เตรียมการ

ติดตั้งตัวหลักของ MapConductor (`@mapconductor/docusaurus-sdk`) และ provider ของแผนที่ (ถ้าใช้ MapLibre คือ
`@mapconductor/docusaurus-for-maplibre`) ลงในเว็บไซต์ Docusaurus แผนที่จะวาดด้วย React SDK ของ MapConductor และไลบรารีแผนที่ (`maplibre-gl`) จะติดตั้งมาพร้อมกับ provider

```sh
npm install @mapconductor/docusaurus-sdk @mapconductor/docusaurus-for-maplibre
```

เพิ่มสองจุดใน `docusaurus.config.js` คือ plugin (เพิ่มส่วนประกอบของแผนที่) และ `remarkPlugins` ของ docs (เปลี่ยนโค้ดบล็อกให้เป็นแผนที่)
provider ที่ติดตั้งไว้จะถูกค้นพบโดยอัตโนมัติ จึงไม่ต้องเพิ่มอะไรอีก

```js
import mapconductorRemark from '@mapconductor/docusaurus-sdk/remark';

export default {
  plugins: ['@mapconductor/docusaurus-sdk'],
  presets: [
    ['classic', { docs: { remarkPlugins: [mapconductorRemark] } }],
  ],
};
```

## 1. วางแผนที่

เขียนชื่อของ map view (`MapLibreMapView`) แล้วกำหนดตำแหน่งกล้องเริ่มต้นและดีไซน์ พิกัดเขียนเป็น `(ละติจูด, ลองจิจูด)`

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa
}
```

## 2. วางมาร์กเกอร์

เขียน `Marker` ไว้ในบล็อกของแผนที่ ใช้ `icon` เปลี่ยนสีหรือตัวอักษรของหมุดได้

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Marker {
        id = "tokyo-station"
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
    }
}
```

## 3. แสดงบับเบิลเมื่อกด

`var` คือค่าที่แผนที่นั้นจดจำไว้ (ในที่นี้คือมาร์กเกอร์ที่ถูกเลือกอยู่)
เมื่อเปลี่ยน `var` ใน `onClick` ของมาร์กเกอร์ แผนที่จะถูกวาดใหม่และบับเบิลจะปรากฏ กดที่อื่นบนแผนที่แล้วบับเบิลจะหายไป
เนื้อหาในบับเบิลเขียนด้วย Markdown

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    Marker {
        id = "tokyo-station"
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                **สถานีโตเกียว**

                อาคารสถานีอิฐแดงที่เปิดให้บริการในปี 1914
            }
        }
    }
}
```

## 4. ซ้อนรูปทรง

วงกลม (`Circle`) และเส้น (`Polyline`) ก็เขียนได้ในแบบเดียวกัน ความยาวต้องใส่หน่วย เช่น `2.dp`

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Circle {
        center = (35.6812, 139.7671)
        radiusMeters = 500
        fillColor = "#e6001222"
        strokeColor = "#e60012"
        strokeWidth = 2.dp
    }

    Polyline {
        points = [(35.6812, 139.7671), (35.6717, 139.7650), (35.6654, 139.7707)]
        strokeColor = Color.Blue
        strokeWidth = 4.dp
    }

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
    }
}
```

วิธีเขียนทั้งหมดดูได้จากตัวอย่างแต่ละหน้าทางซ้าย และ [MAP_DSL.md](https://github.com/MapConductor/astro-sdk/blob/main/MAP_DSL.md)
