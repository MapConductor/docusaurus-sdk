---
title: deck.gl
description: deck.gl で地図を描きます。ブロックの書き方は、地図ビューの名前とデザインのほかは MapLibre と同じです。
sidebar_position: 12
---

# deck.gl

`@mapconductor/docusaurus-for-deckgl` を入れると、`DeckGLMapView` が使えます。地図は MapConductor の React SDK（`@mapconductor/react-for-deckgl`）で描かれます。
マーカーや吹き出しなど、地図の中の書き方は MapLibre と同じです。

API キーは要りません。

```sh
npm install @mapconductor/docusaurus-for-deckgl
```

```mapconductor show-code
DeckGLMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = DeckGLDesign.Standard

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
