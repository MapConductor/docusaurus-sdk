---
title: HERE
description: HERE で地図を描きます。ブロックの書き方は、地図ビューの名前とデザインのほかは MapLibre と同じです。
sidebar_position: 4
---

# HERE

`@mapconductor/docusaurus-for-here` を入れると、`HereMapView` が使えます。地図は MapConductor の React SDK（`@mapconductor/react-for-here`）で描かれます。
マーカーや吹き出しなど、地図の中の書き方は MapLibre と同じです。

API キーは Markdown には書かず、サイトの環境変数 `PUBLIC_HERE_API_KEY` に入れます（`.env` に書けば、ビルドがページに入れます）。
ページに書き込まれるので、サイトのドメインに制限したキーを使ってください。

```sh
npm install @mapconductor/docusaurus-for-here
```

```mapconductor show-code
HereMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = HereMapDesign.NormalDay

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

HERE Maps API for JavaScript は、地図を出すときに HERE の CDN から読み込みます。
