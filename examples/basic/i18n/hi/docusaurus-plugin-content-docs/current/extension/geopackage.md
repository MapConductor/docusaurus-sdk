---
title: "GeoPackage"
description: "एक ही .gpkg फ़ाइल से हवाई तस्वीर की tiles और इमारत, सड़क, रेल लाइन जैसे features को एक साथ दिखाएँ। Feature पर क्लिक करने से उसके attributes दिखते हैं।"
sidebar_position: 7
---

# GeoPackage

GeoPackage (`.gpkg`) एक फ़ॉर्मेट है जो map tiles और features (इमारतें, सड़कें वगैरह) को एक फ़ाइल में रखता है।
Server तैयार किए बिना, सिर्फ़ फ़ाइल रख देने से उसे मैप पर दिखाया जा सकता है। Browser पूरी फ़ाइल नहीं पढ़ता, सिर्फ़ उतना हिस्सा पढ़ता है जितना दिख रहे इलाके के लिए चाहिए।

```sh
npm install @mapconductor/docusaurus-geopackage @mapconductor/docusaurus-vectortile
```

इस पेज की `tokyo-station.gpkg` (लगभग 4 MB) में टोक्यो स्टेशन के आसपास के 2 तरह के डेटा हैं।

- `tokyo_station`: हवाई तस्वीर की tiles। इन्हें `GeoPackageRasterLayer` से दिखाया जाता है।
- `building` `road` `railway` `waterarea` `label`: features। इन्हें `VectorTileLayer` से, रंग और लाइन की मोटाई तय करने वाली style (`features.style.json`) के साथ दिखाया जाता है।

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 16)

    var picked = null
    var clickedAt = null

    GeoPackageRasterLayer {
        url = "/data/tokyo-station.gpkg"
        table = "tokyo_station"
        attribution = "स्रोत: [GSI Japan](https://maps.gsi.go.jp/development/ichiran.html)"
    }

    VectorTileLayer {
        style = "/data/features.style.json"
        zIndex = 1
        onClick { feature, position ->
            picked = feature
            clickedAt = position
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **{{ picked.sourceLayer }}** (id {{ picked.id }})

                प्रकार कोड {{ picked.properties.ftCode }} · {{ picked.properties.knj }}
            }
        }
    }
}
```

इमारत, सड़क या रेल लाइन पर क्लिक करने से उस feature की table का नाम (`feature.sourceLayer`) और attributes (`feature.properties`) बबल में दिखते हैं।
जगह के नाम (`label`) के लिए, `knj` में नाम होता है। खाली जगह पर क्लिक करने से बबल बंद हो जाता है।

क्लिक किया गया feature GeoPackage के अंदर के index (R-tree) से, सिर्फ़ क्लिक वाली जगह के आसपास का हिस्सा पढ़कर खोजा जाता है।
पूरी फ़ाइल दोबारा नहीं पढ़ी जाती। सिर्फ़ उन्हीं GeoPackage tables के features पर क्लिक किया जा सकता है जो style में बनाए गए हैं, और जो ऊपर बना है वही चुना जाता है।

## Features की style

`features.style.json` एक MapLibre style है। डेटा की जगह `geopackage://` के बाद लिखें। अगर फ़ाइल style वाले फ़ोल्डर में ही है, तो `./` से लिख सकते हैं (यह style फ़ाइल की जगह के हिसाब से resolve होता है)।

```json
"sources": {
  "gpkg": { "type": "vector", "url": "geopackage://./tokyo-station.gpkg" }
},
"layers": [
  { "id": "building-0", "type": "fill", "source": "gpkg", "source-layer": "building",
    "paint": { "fill-color": "#f59e0b", "fill-opacity": 0.45 } }
]
```

`source-layer` में GeoPackage की table का नाम (`building` वगैरह) लिखें।

बहुत सारा डेटा दिखाना हो, तब भी GeoPackage अच्छा विकल्प है। सैकड़ों MB की फ़ाइल में भी सिर्फ़ दिख रहे इलाके के लिए ज़रूरी हिस्सा पढ़ा जाता है, इसलिए पेज खुलते ही मैप दिख जाता है (फ़ाइल में features को जगह की नज़दीकी के क्रम में रखने से यह और तेज़ होता है)।

डेटा: Geospatial Information Authority of Japan (GSI) के डेटा (seamless हवाई तस्वीरें, vector tile प्रायोगिक सेवा) को संसाधित करके बनाया गया।
