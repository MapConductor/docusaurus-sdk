---
title: GeoJSON の基本
description: サイトに置いた GeoJSON ファイルを読み込み、穴のあるポリゴンを描きます。
sidebar_position: 1
---

# GeoJSON の基本

`@mapconductor/docusaurus-geojson` を入れると、`GeoJSONLayer` が使えます。`docusaurus.config.js` に書き足すものはありません（入れたパッケージは自動で見つかります）。
`source` に GeoJSON ファイルを書きます。ファイルはサイトの `static/` に置き、`/data/…` のようにサイトのパスで書きます（Markdown からの相対パスは使えません）。
ここでは、ドバイの穴が 2 つあるポリゴン（`/data/dubai.geojson`）を描きます。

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

色は `"#rrggbbaa"` の最後の 2 桁が不透明度です（`7f` でおよそ半透明）。
