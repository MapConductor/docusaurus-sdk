---
title: "Image markers"
description: "Use ImageIcon to make an image file a marker's icon."
sidebar_position: 3
---

# Image markers

Pass `ImageIcon` the image to use for the marker.

- Write images placed in the site's `static/` folder as site paths, such as `"/img/pin-red.png"` (paths relative to the Markdown file aren't supported yet).
- You can also write an `https://` URL. In that case, the image server must allow loading through CORS.
- The image is drawn as a square of size `iconSize`. For images with a different aspect ratio, pad them to a square with transparent margins.
- `anchor` sets which point of the image sits on the map position. It is a fraction of the image's width and height; `Offset(0.5, 1.0)` is the bottom center (the tip of the pin).
- Add a `label` to draw text over the image.

Click the red pin to cycle through its colors.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    var station = ImageIcon("/img/pin-red.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
    var color = "red"

    ResetButton {}

    Marker {
        id = "station"
        position = (35.6812, 139.7671)
        icon = station
        onClick {
            if (color == "red") {
                color = "blue"
                station = ImageIcon("/img/pin-blue.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            } else if (color == "blue") {
                color = "green"
                station = ImageIcon("/img/pin-green.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            } else {
                color = "red"
                station = ImageIcon("/img/pin-red.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            }
        }
    }
    Marker {
        position = (35.6852, 139.7528)
        icon = ImageIcon("/img/pin-blue.png", iconSize = 40.dp, anchor = Offset(0.5, 1.0), label = "Imperial Palace", labelPosition = "center bottom")
    }
    Marker {
        position = (35.6745, 139.7700)
        icon = ImageIcon("/img/pin-green.png", iconSize = 40.dp, anchor = Offset(0.5, 1.0), label = "Ginza", labelPosition = "center bottom")
    }
}
```
