---
title: 地面に画像を貼る
description: 2 つの角（南西・北東）を決めて、空中写真を地面に貼ります。
sidebar_position: 2
---

# 地面に画像を貼る

`GroundImage` は、画像を地図の上の長方形（`bounds`）に貼ります。画像はサイトの `static/` に置き、`imageUrl` には `"/img/…"` のようにサイトのパスを書きます（Markdown からの相対パスはまだ使えません）。
エスワティニ大学の空中写真を貼り、その枠を線で囲みました。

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
