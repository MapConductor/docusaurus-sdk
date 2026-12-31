---
title: Longdo Map
description: Longdo Map で地図を描きます。ブロックの書き方は、地図ビューの名前とデザインのほかは MapLibre と同じです。
sidebar_position: 7
---

# Longdo Map

`@mapconductor/docusaurus-for-longdo` を入れると、`LongdoMapView` が使えます。地図は MapConductor の React SDK（`@mapconductor/react-for-longdo`）で描かれます。
マーカーや吹き出しなど、地図の中の書き方は MapLibre と同じです。

API キーは Markdown には書かず、サイトの環境変数 `PUBLIC_LONGDO_API_KEY` に入れます（`.env` に書けば、ビルドがページに入れます）。
ページに書き込まれるので、サイトのドメインに制限したキーを使ってください。

```sh
npm install @mapconductor/docusaurus-for-longdo
```

```mapconductor show-code
LongdoMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = LongdoDesign.Normal

    var selected = null

    Marker {
        id = "tokyo-station"
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "駅")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { **東京駅** }
        }
    }
}
```

`LongdoMapView2D` も使えます。
