---
title: 吹き出しに Markdown を書く
description: 見出し・説明・評価（★）・リンク・画像を Markdown で書いた吹き出しです。
sidebar_position: 2
---

# 吹き出しに Markdown を書く

吹き出しの `content { … }` の中は Markdown です。見出し、強調、リスト、リンク、画像が使えます。
画像はサイトの `static/` に置き、`/img/duck.png` のようにサイトのパスで書きます（Markdown からの相対パスはまだ使えません）。

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (37.7934, -122.4862), zoom = 13)

    var selected = "golden-gate-park"

    Marker {
        id = "golden-gate-park"
        position = (37.7694, -122.4862)
        icon = DefaultMarkerIcon(fillColor = "#16a34a", label = "🌲")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                ### Golden Gate Park

                <img src="/img/duck.png" width="56" alt="公園の池にいるカモ">

                東西 5 km の都市公園。美術館や植物園があります。

                **評価** ★★★★☆ （4.6）

                - 開園: 1870 年
                - [公式サイト](https://goldengatepark.com/)
            }
        }
    }
}
```

## 書ける HTML

本文に HTML を書くこともできますが、GitHub の README で表示されるタグだけが通ります（`<br>`、`<kbd>`、`<details>` など）。
`style` や `onclick` などの属性、`<script>` は消えます。上の画像は `<img width="56">` で小さくしています。画像はサイトの `static/` に置き、`/img/duck.png` のように書いています。
