---
title: "बबल की बुनियादी बातें"
description: "Marker पर सिर्फ़ टेक्स्ट वाला बबल लगाएँ। यह शुरू से खुला रहता है, marker से खुलता है और मैप से बंद होता है।"
sidebar_position: 1
---

# बबल की बुनियादी बातें

San Francisco में एक marker रखकर, उस पर सिर्फ़ टेक्स्ट वाला बबल लगाते हैं। बबल शुरू से ही खुला रहता है।
`var selected` की शुरुआती value को marker का `id` (string) रखने पर, बबल शुरू से खुली स्थिति में रहता है।

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (37.7749, -122.4194), zoom = 10)

    var selected = "simple-text-bubble"

    ResetButton {}

    Marker {
        id = "simple-text-bubble"
        position = (37.7749, -122.4194)
        icon = DefaultMarkerIcon(fillColor = "#2563eb", label = "SF", labelTextColor = Color.White)
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { San Francisco - The Golden Gate City }
        }
    }
}
```

- Marker पर क्लिक करने से बबल खुलता है।
- मैप पर कहीं और क्लिक करने से बंद हो जाता है।

## कोड को कैसे पढ़ें

मैप के नीचे का कोड वही Markdown code block है जिससे यह मैप बना है।

- `var selected` वह value है जो याद रखती है कि किस marker का बबल खुला है। Value बदलने पर मैप दोबारा बनता है।
- `onClick { marker -> selected = marker }` क्लिक किए गए marker को रखता है, और `onMapClick { selected = null }` उसे खाली करता है।
- `if (selected != null)` के अंदर का `InfoBubble` तभी तक मैप पर दिखता है जब तक `selected` खाली नहीं है।
