---
title: "KML"
description: "Kyoto के Higashiyama इलाके का पैदल घूमने वाला मैप। KML फ़ाइल के folders, styles और attribute डेटा को वैसे ही इस्तेमाल करके बनाया गया है।"
sidebar_position: 3
---

# KML

`@mapconductor/docusaurus-kml` इंस्टॉल करने पर `KMLLayer` इस्तेमाल किया जा सकता है। लिखने का तरीका `GeoJSONLayer` जैसा ही है।

```sh
npm install @mapconductor/docusaurus-kml
```

इस मैप की KML (`/data/higashiyama.kml`) में Kyoto के Higashiyama इलाके के मंदिर, पैदल रास्ते, पार्क और देखने लायक जगहें हैं (जगह और आकार अनुमानित हैं)।
रंग और लाइन की मोटाई KML में लिखी style से ही ली जाती है।

- `<Folder>` से इन्हें "मंदिर", "पैदल रास्ते", "पार्क" और "देखने लायक जगहें" में बाँटा गया है।
- `<Style>` और `<StyleMap>` से मंदिर परिसर, पैदल रास्ते और देखने लायक जगहों को प्रकार के हिसाब से अलग रंग दिए गए हैं।
- Kiyomizu-dera के परिसर के 2 अलग-अलग हिस्सों को एक ही feature (`<MultiGeometry>`) बनाया गया है। किसी भी हिस्से पर क्लिक करें, वह Kiyomizu-dera ही है।
- Maruyama Park में तालाब वाले हिस्से को छेद (`<innerBoundaryIs>`) बनाया गया है। तालाब पर क्लिक करने से पार्क नहीं चुना जाता।
- हर feature में `<ExtendedData>` से प्रकार (`kind`) और विवरण (`note`) रखा गया है।
- KML में नाम और विवरण को भाषा के हिसाब से अलग रखने की व्यवस्था नहीं है। इसलिए अंग्रेज़ी को `<ExtendedData>` के अलग items (`name_en` / `kind_en` / `note_en`) में रखा गया है।
  फ़ाइल में सिर्फ़ जापानी और अंग्रेज़ी है, हिंदी नहीं। आकार एक ही फ़ाइल में रहते हैं, और यह पेज `{{ place.name_en }}` की तरह अंग्रेज़ी वाले `_en` items पढ़ता है।

Feature पर क्लिक करने से उस feature का नाम और attributes बबल में दिखते हैं।
क्लिक किए गए feature के `feature.properties` (KML का `<name>` और `<ExtendedData>`) को `var` में रखकर, बबल के अंदर `{{ place.name_en }}` की तरह पढ़ा जाता है।
हर feature के लिए अलग बबल लिखने की ज़रूरत नहीं है।

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (34.9990, 135.7820), zoom = 15)
    mapDesign = MapLibreDesign.OsmBrightJa

    var clickedAt = null
    var place = null

    ResetButton {}

    KMLLayer {
        source = "/data/higashiyama.kml"
        onClick { feature, position ->
            clickedAt = position
            place = feature.properties
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **{{ place.name_en }}** ({{ place.kind_en }})

                {{ place.note_en }}
            }
        }
    }
}
```
