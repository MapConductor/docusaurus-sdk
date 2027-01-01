---
title: "Earthquakes worldwide (clicking features)"
description: "Earthquakes of magnitude 4.5 or greater in the last 30 days. Click a point to show that earthquake's magnitude, place and time in a bubble."
sidebar_position: 2
---

# Earthquakes worldwide (clicking features)

The earthquake GeoJSON published by the U.S. Geological Survey (USGS) is drawn on the map as red points.
You can see that most of the points line up along the plate boundaries around the Pacific.

Clicking a point delivers that earthquake's data to `onClick`. `feature` is the clicked earthquake (one GeoJSON feature), and `position` is where you clicked.
Here the clicked earthquake goes into `var quake`, and the bubble text shows its contents with expressions like `{{ quake.properties.mag }}`.

```mapconductor show-code
MapLibreMapView2D {
    cameraPosition = MapCameraPosition(position = (15.0, 160.0), zoom = 1.3)
    mapDesign = MapLibreDesign.MapTilerBasicJa

    var quake = null
    var clickedAt = null

    GeoJSONLayer {
        source = "/data/earthquakes.geojson"
        fillColor = "#dc2626cc"
        strokeColor = Color.White
        strokeWidth = 1
        pointRadius = 4
        onClick { feature, position ->
            quake = feature
            clickedAt = position
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **Magnitude {{ quake.properties.mag }}**

                {{ quake.properties.place }}<br>
                {{ quake.properties.date }} · depth {{ quake.properties.depth }} km
            }
        }
    }
}
```

## Showing values in a bubble

Write `{{ variable }}` in the bubble text and the variable's value is inserted there. Follow `.` to read GeoJSON attributes (`properties`) too.
When the value changes, the bubble text changes with it. You can't write calculations or functions; the value is shown as is.

- Click a point to show that earthquake's bubble.
- Click another point and the bubble moves there, with its contents switched to that earthquake.
- Click where there is no point to close it (`onMapClick` is called only when no point was hit).

Data: [USGS Earthquake Hazards Program](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php) (the 30 days up to 2026-12-30, M4.5 and above). Public domain.
