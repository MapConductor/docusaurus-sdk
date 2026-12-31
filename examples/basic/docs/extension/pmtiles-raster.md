---
title: PMTiles の画像タイル
description: 1 つのファイルにまとめたタイル（PMTiles）を、サーバーから直接読んで表示します。
sidebar_position: 4
---

# PMTiles の画像タイル

`@mapconductor/docusaurus-pmtiles` を入れると、`PMTilesRasterLayer` が使えます。
`url` には PMTiles のファイル（`http(s)://` の URL か、サイトの `static/` に置いたファイルのパス）を書きます。
タイルサーバーを用意しなくても、ファイルを置くだけで地図に重ねられます。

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

ホイットニー山（カリフォルニア州）の USGS の地形図です。
