---
title: "รูปหลายเหลี่ยมแบบ geodesic"
description: "วาดสามเหลี่ยมเดียวกันด้วยด้านเส้นตรง (สีน้ำเงิน) และด้าน geodesic (สีส้ม) กดแล้วจะแสดงชื่อของรูปนั้น"
sidebar_position: 2
---

# รูปหลายเหลี่ยมแบบ geodesic

ซ้อนสามเหลี่ยมที่เชื่อม 3 จุดเดียวกันไว้ 2 อัน อันหนึ่งมีด้านเป็นเส้นตรง (สีน้ำเงิน) อีกอันมีด้านเป็นเส้น geodesic (สีส้ม, `geodesic = true`)
เมื่อกด จะแสดงบับเบิลตรงจุดที่กด

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (50.0, -20.0), zoom = 2)

    var clickedAt = null
    var clickedPolygon = null

    Polygon {
        id = "straight"
        points = [(51.4700, -0.4543), (40.6413, -73.7781), (64.1466, -21.9426)]
        fillColor = "#2563eb33"
        strokeColor = "#2563eb"
        strokeWidth = 3.dp
        onClick { event ->
            clickedAt = event.clicked
            clickedPolygon = event.state.id
        }
    }

    Polygon {
        id = "geodesic"
        points = [(51.4700, -0.4543), (40.6413, -73.7781), (64.1466, -21.9426)]
        geodesic = true
        fillColor = "#ea580c33"
        strokeColor = "#ea580c"
        strokeWidth = 3.dp
        onClick { event ->
            clickedAt = event.clicked
            clickedPolygon = event.state.id
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        if (clickedPolygon == "geodesic") {
            InfoBubble {
                position = clickedAt
                content { **รูปหลายเหลี่ยมแบบ geodesic** (สีส้ม) }
            }
        } else {
            InfoBubble {
                position = clickedAt
                content { **รูปหลายเหลี่ยมเส้นตรง** (สีน้ำเงิน) }
            }
        }
    }
}
```

ถ้ากดตรงที่ทั้งสองอันซ้อนกัน อันที่วาดอยู่ด้านบนจะถูกเลือก
