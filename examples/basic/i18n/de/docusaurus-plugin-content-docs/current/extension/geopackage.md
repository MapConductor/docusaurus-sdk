---
title: "GeoPackage"
description: "Aus einer einzigen .gpkg-Datei werden Luftbildkacheln und Features wie Gebäude, Straßen und Bahnlinien übereinander angezeigt. Ein Klick auf ein Feature zeigt seine Attribute."
sidebar_position: 7
---

# GeoPackage

GeoPackage (`.gpkg`) ist ein Format, das Kartenkacheln und Features (Gebäude, Straßen usw.) in einer Datei bündelt.
Ein Server ist nicht nötig: Es genügt, die Datei abzulegen, um sie auf der Karte anzuzeigen. Der Browser liest nicht die ganze Datei, sondern nur die Teile, die für den sichtbaren Ausschnitt gebraucht werden.

```sh
npm install @mapconductor/docusaurus-geopackage @mapconductor/docusaurus-vectortile
```

Die Datei `tokyo-station.gpkg` dieser Seite (etwa 4 MB) enthält zwei Arten von Daten rund um den Bahnhof Tokio.

- `tokyo_station`: Luftbildkacheln. Sie werden mit `GeoPackageRasterLayer` angezeigt.
- `building` `road` `railway` `waterarea` `label`: Features. Sie werden mit `VectorTileLayer` und einem Stil (`features.style.json`) angezeigt, der Farben und Linienstärken festlegt.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 16)

    var picked = null
    var clickedAt = null

    GeoPackageRasterLayer {
        url = "/data/tokyo-station.gpkg"
        table = "tokyo_station"
        attribution = "Quelle: [Geospatial Information Authority of Japan](https://maps.gsi.go.jp/development/ichiran.html)"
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

                Typcode {{ picked.properties.ftCode }} · {{ picked.properties.knj }}
            }
        }
    }
}
```

Ein Klick auf ein Gebäude, eine Straße oder eine Bahnlinie zeigt in der Infoblase den Tabellennamen (`feature.sourceLayer`) und die Attribute (`feature.properties`) des Features.
Bei Ortsnamen (`label`) steht der Name in `knj`. Ein Klick auf eine leere Stelle schließt die Infoblase.

Das angeklickte Feature wird über den Index (R-tree) im GeoPackage gesucht, wobei nur die Umgebung der angeklickten Stelle gelesen wird.
Die Datei wird dabei nicht erneut vollständig gelesen. Anklickbar sind Features aus den GeoPackage-Tabellen, die der Stil zeichnet; ausgewählt wird jeweils das oben gezeichnete.

## Stil der Features

`features.style.json` ist ein MapLibre-Stil. Der Ort der Daten folgt auf `geopackage://`. Liegt die Datei im selben Ordner wie der Stil, kann der Pfad mit `./` beginnen (er wird relativ zur Stildatei aufgelöst).

```json
"sources": {
  "gpkg": { "type": "vector", "url": "geopackage://./tokyo-station.gpkg" }
},
"layers": [
  { "id": "building-0", "type": "fill", "source": "gpkg", "source-layer": "building",
    "paint": { "fill-color": "#f59e0b", "fill-opacity": 0.45 } }
]
```

In `source-layer` steht der Name der GeoPackage-Tabelle (etwa `building`).

Auch für große Datenmengen eignet sich GeoPackage. Selbst bei Dateien mit mehreren hundert MB wird nur gelesen, was der sichtbare Ausschnitt braucht, sodass die Seite sofort etwas anzeigt (schneller geht es, wenn die Features in der Datei räumlich sortiert sind).

Daten: erstellt auf Grundlage von Daten der Geospatial Information Authority of Japan (nahtlose Luftbilder, experimentelle Vektorkacheln).
