---
title: "GeoPackage"
description: "Show aerial photo tiles and features such as buildings, roads and railways from a single .gpkg file. Click a feature to show its attributes."
sidebar_position: 7
---

# GeoPackage

GeoPackage (`.gpkg`) is a format that bundles map tiles and features (buildings, roads and so on) into one file.
You can put it on a map just by placing the file, with no server to set up. The browser reads only the parts needed for the visible area, not the whole file.

```sh
npm install @mapconductor/docusaurus-geopackage @mapconductor/docusaurus-vectortile
```

This page's `tokyo-station.gpkg` (about 4 MB) holds two kinds of data around Tokyo Station.

- `tokyo_station`: aerial photo tiles, shown with `GeoPackageRasterLayer`.
- `building` `road` `railway` `waterarea` `label`: features, shown with `VectorTileLayer` using a style (`features.style.json`) that sets colors and line widths.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 16)

    var picked = null
    var clickedAt = null

    GeoPackageRasterLayer {
        url = "/data/tokyo-station.gpkg"
        table = "tokyo_station"
        attribution = "Source: [GSI Japan](https://maps.gsi.go.jp/development/ichiran.html)"
    }

    VectorTileLayer {
        style = "/data/features.style.json"
        zIndex = 1
        onClick { feature, position ->
            picked = feature
            clickedAt = position
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **{{ picked.sourceLayer }}** (id {{ picked.id }})

                Type code {{ picked.properties.ftCode }} · {{ picked.properties.knj }}
            }
        }
    }
}
```

Click a building, road or railway to show the name of the feature's table (`feature.sourceLayer`) and its attributes (`feature.properties`) in a bubble.
For place names (`label`), `knj` holds the name. Click an empty spot to close it.

The clicked feature is found using the index (R-tree) inside the GeoPackage, reading only the area around the clicked point.
The whole file is never read again. Only features from GeoPackage tables drawn by the style can be clicked, and the one drawn on top is picked.

## Feature style

`features.style.json` is a MapLibre style. Write the data's location after `geopackage://`. A file in the same folder as the style can start with `./` (it is resolved from the style file's location).

```json
"sources": {
  "gpkg": { "type": "vector", "url": "geopackage://./tokyo-station.gpkg" }
},
"layers": [
  { "id": "building-0", "type": "fill", "source": "gpkg", "source-layer": "building",
    "paint": { "fill-color": "#f59e0b", "fill-opacity": 0.45 } }
]
```

In `source-layer`, write the name of the GeoPackage table (such as `building`).

GeoPackage also suits large amounts of data. Even a file of several hundred MB shows up as soon as the page opens, because only the parts needed for the visible area are read (it is faster if the features in the file are ordered by location).

Data: processed from the Geospatial Information Authority of Japan (GSI) seamless aerial photos and experimental vector tiles.
