---
title: "กดที่เส้น"
description: "เส้น geodesic (สีแดง) และเส้นตรง (สีน้ำเงิน) กดที่เส้นแล้วจะวางมาร์กเกอร์สีนั้นตรงจุดที่กด"
sidebar_position: 1
---

# กดที่เส้น

เชื่อมฮาเนดะ → ซานฟรานซิสโก → โฮโนลูลู ด้วยเส้น geodesic (`geodesic = true`, สีแดง) และเส้นตรง (สีน้ำเงิน)
`onClick` ของเส้นจะได้รับข้อมูลตอนที่กด (`event`) `event.clicked` คือจุดที่กด และ `event.state` คือเส้นที่ถูกกด (ดู `id` ของเส้นนั้นได้จาก `event.state.id`)

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.5489, 139.7841), zoom = 4)

    var clickedAt = null
    var clickedLine = null

    Polyline {
        id = "geodesic"
        points = [(35.5494, 139.7798), (37.6213, -122.3790), (21.3187, -157.9225)]
        geodesic = true
        strokeColor = Color.Red
        strokeWidth = 4.dp
        onClick { event ->
            clickedAt = event.clicked
            clickedLine = event.state.id
        }
    }

    Polyline {
        id = "straight"
        points = [(35.5494, 139.7798), (37.6213, -122.3790), (21.3187, -157.9225)]
        strokeColor = Color.Blue
        strokeWidth = 4.dp
        onClick { event ->
            clickedAt = event.clicked
            clickedLine = event.state.id
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        if (clickedLine == "geodesic") {
            Marker { id = "clicked"; position = clickedAt; icon = DefaultMarkerIcon(fillColor = Color.Red) }
        } else {
            Marker { id = "clicked"; position = clickedAt; icon = DefaultMarkerIcon(fillColor = Color.Blue) }
        }
    }
}
```

เส้น geodesic คือเส้นทางที่สั้นที่สุดบนผิวโลก บนแผนที่จะดูเป็นเส้นโค้งที่โป่งไปทางละติจูดสูง
