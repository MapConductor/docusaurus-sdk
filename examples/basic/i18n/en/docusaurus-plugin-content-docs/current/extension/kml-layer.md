---
title: "KML"
description: "A walking map of Higashiyama, Kyoto, drawn straight from a KML file's folders, styles and attribute data."
sidebar_position: 3
---

# KML

Install `@mapconductor/docusaurus-kml` to use `KMLLayer`. It is written the same way as `GeoJSONLayer`.

```sh
npm install @mapconductor/docusaurus-kml
```

The KML for this map (`/data/higashiyama.kml`) holds temples and shrines, walking paths, parks and sights in Higashiyama, Kyoto (positions and shapes are approximate).
Colors and line widths come straight from the styles written in the KML.

- `<Folder>` groups them into temples and shrines, walking paths, parks and sights.
- `<Style>` and `<StyleMap>` color the grounds, walking paths and sights by type.
- The grounds of Kiyomizu-dera are two separate plots made into one feature (`<MultiGeometry>`). Clicking either one gives Kiyomizu-dera.
- Maruyama Park has its pond cut out as a hole (`<innerBoundaryIs>`). Clicking the pond doesn't count as the park.
- Every feature carries a type (`kind`) and a description (`note`) in `<ExtendedData>`.
- KML has no way to hold names and descriptions per language. So the English text is in separate `<ExtendedData>` entries (`name_en` / `kind_en` / `note_en`).
  The file stays a single file, and this page reads the `_en` entries, as in `{{ place.name_en }}`. The KML has no other languages.

Click a feature to show its name and attributes in a bubble.
The clicked feature's `feature.properties` (the KML's `<name>` and `<ExtendedData>`) goes into a `var`, and the bubble reads it with expressions like `{{ place.name_en }}`.
You don't need to write a separate bubble for each feature.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (34.9990, 135.7820), zoom = 15)
    mapDesign = MapLibreDesign.OsmBrightJa

    var clickedAt = null
    var place = null

    ResetButton {}

    KMLLayer {
        source = "/data/higashiyama.kml"
        onClick { feature, position ->
            clickedAt = position
            place = feature.properties
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **{{ place.name_en }}** ({{ place.kind_en }})

                {{ place.note_en }}
            }
        }
    }
}
```
