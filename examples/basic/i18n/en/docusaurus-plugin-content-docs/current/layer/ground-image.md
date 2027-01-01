---
title: "Images on the ground"
description: "Set two corners (southwest and northeast) and lay an aerial photo on the ground."
sidebar_position: 2
---

# Images on the ground

`GroundImage` lays an image over a rectangle on the map (`bounds`). Put the image in the site's `static/` folder and write `imageUrl` as a site path such as `"/img/…"` (paths relative to the Markdown file aren't supported yet).
Here an aerial photo of the University of Eswatini is laid down, with a line around its outline.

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
