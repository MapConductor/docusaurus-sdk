---
title: "Markdown in a bubble"
description: "A bubble with a heading, description, rating (★), link and image, all written in Markdown."
sidebar_position: 2
---

# Markdown in a bubble

The inside of a bubble's `content { … }` is Markdown. You can use headings, emphasis, lists, links and images.
Put images in the site's `static/` folder and write them as site paths such as `/img/golden-gate-park.png` (paths relative to the Markdown file don't work).

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (37.7950, -122.4700), zoom = 13)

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

                <img src="/img/golden-gate-park.png" height="88" alt="Golden Gate Park">

                An urban park 5 km from east to west, with museums and a botanical garden.

                **Rating** ★★★★☆ (4.6)

                - Opened: 1870
                - [Official site](https://goldengatepark.com/)
            }
        }
    }
}
```

## Allowed HTML

You can also write HTML in the content, but only the tags that GitHub shows in a README get through (`<br>`, `<kbd>`, `<details>` and so on).
Attributes such as `style` and `onclick`, and `<script>`, are removed. The image above is sized with `<img height="88">`. It is placed in the site's `static/` folder and written as `/img/golden-gate-park.png`.
