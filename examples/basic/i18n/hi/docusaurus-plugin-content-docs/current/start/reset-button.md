---
title: "मैप को पहले जैसा करें"
description: "ResetButton से ऐसा बटन रखें जो इस्तेमाल से बदले हुए मैप को दस्तावेज़ में लिखी स्थिति में वापस ले आए।"
sidebar_position: 3
---

# मैप को पहले जैसा करें

दस्तावेज़ में रखा मैप, पढ़ने वाले के खिसकाने या क्लिक करने से, लिखते समय की स्थिति से बदलता जाता है।
`ResetButton` रखने पर मैप के ऊपर गोल तीर वाला बटन दिखता है। इसे दबाने पर मैप दस्तावेज़ में लिखी स्थिति में लौट आता है।

ये चीज़ें वापस होती हैं:

- camera (`cameraPosition` में लिखी position, zoom, दिशा और झुकाव)
- मैप का डिज़ाइन (`mapDesign`)
- सभी `var` (ये declare की गई value पर लौट आते हैं, इसलिए `if` से दिखाए-छिपाए जाने वाले बबल भी पहले जैसे हो जाते हैं)
- elements की properties (drag करके खिसकाया गया marker भी लिखी हुई position पर लौट आता है)

नीचे के मैप में marker को drag करें, उसे क्लिक करके बबल खोलें या मैप को खिसकाएँ, फिर ऊपर दाईं ओर का बटन दबाकर देखें।

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 15)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    ResetButton { position = "right top"; label = "मैप को पहले जैसा करें" }

    Marker {
        id = "station"
        position = (35.6812, 139.7671)
        draggable = true
        icon = DefaultMarkerIcon(label = "S")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { **टोक्यो स्टेशन** — drag करने के बाद भी बटन से अपनी जगह पर लौट आता है। }
        }
    }
}
```

## बटन की जगह

`position` को `"क्षैतिज ऊर्ध्वाधर"` के 2 शब्दों में लिखें। क्षैतिज `left` / `center` / `right` और ऊर्ध्वाधर `top` / `center` / `bottom` होता है (डिफ़ॉल्ट `"right top"`)।
कुछ मैप providers में zoom जैसे बटन शुरू से ही किसी कोने में होते हैं (ArcGIS में ऊपर बाईं ओर)। ऐसी जगह चुनें जो उनसे न टकराए।
नीचे की पंक्ति (`bottom`) attribution वाली लाइन के ऊपर रखी जाती है।

`label` वह विवरण है जो बटन पर माउस ले जाने पर दिखता है, और वह नाम भी जिसे screen reader पढ़ता है (डिफ़ॉल्ट अंग्रेज़ी में `"Reset the map"`)।
