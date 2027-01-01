---
title: "इमेज वाला Marker"
description: "ImageIcon से किसी इमेज फ़ाइल को marker का icon बनाएँ।"
sidebar_position: 3
---

# इमेज वाला Marker

`ImageIcon` को वह इमेज दें जिसे marker के लिए इस्तेमाल करना है।

- साइट के `static/` में रखी इमेज को `"/img/pin-red.png"` की तरह साइट के path से लिखें (Markdown से relative path अभी काम नहीं करता)।
- `https://` URL भी लिखा जा सकता है। उस स्थिति में इमेज के server को CORS से लोड करने की अनुमति देनी होगी।
- इमेज `iconSize` आकार के वर्ग में बनाई जाती है। जिस इमेज का aspect ratio अलग हो, उसके खाली हिस्से को transparent करके पहले से वर्गाकार बना लें।
- `anchor` बताता है कि इमेज का कौन-सा बिंदु मैप की position पर रखा जाए। यह इमेज की चौड़ाई और ऊँचाई के अनुपात में होता है; `Offset(0.5, 1.0)` नीचे के किनारे का बीच (पिन की नोक) है।
- `label` लगाने पर टेक्स्ट इमेज के ऊपर दिखता है।

लाल पिन पर क्लिक करने से उसका रंग क्रम से बदलता है।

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
        icon = ImageIcon("/img/pin-blue.png", iconSize = 40.dp, anchor = Offset(0.5, 1.0), label = "शाही महल", labelPosition = "center bottom")
    }
    Marker {
        position = (35.6745, 139.7700)
        icon = ImageIcon("/img/pin-green.png", iconSize = 40.dp, anchor = Offset(0.5, 1.0), label = "गिंज़ा", labelPosition = "center bottom")
    }
}
```
