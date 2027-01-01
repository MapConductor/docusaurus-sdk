---
title: "KML"
description: "Eine Spaziergangskarte von Higashiyama in Kyoto. Ordner, Stile und Attributdaten der KML-Datei werden direkt zum Zeichnen verwendet."
sidebar_position: 3
---

# KML

Nach der Installation von `@mapconductor/docusaurus-kml` steht `KMLLayer` zur Verfügung. Es wird genauso geschrieben wie `GeoJSONLayer`.

```sh
npm install @mapconductor/docusaurus-kml
```

Das KML dieser Karte (`/data/higashiyama.kml`) enthält Tempel und Schreine, Spazierwege, Parks und Sehenswürdigkeiten in Higashiyama, Kyoto (Lage und Form sind ungefähr).
Farben und Linienstärken stammen direkt aus den Stilen im KML.

- `<Folder>` teilt die Inhalte in „Tempel und Schreine“, „Spazierwege“, „Parks“ und „Sehenswürdigkeiten“.
- `<Style>` und `<StyleMap>` färben Tempelgelände, Spazierwege und Sehenswürdigkeiten nach Art unterschiedlich ein.
- Das Gelände des Kiyomizu-dera besteht aus zwei getrennten Flächen in einem Feature (`<MultiGeometry>`). Ein Klick auf eine der beiden ergibt den Kiyomizu-dera.
- Im Maruyama-Park ist der Teich als Loch (`<innerBoundaryIs>`) angelegt. Ein Klick auf den Teich trifft den Park nicht.
- Jedes Feature hat über `<ExtendedData>` eine Art (`kind`) und eine Beschreibung (`note`).
- KML kann Namen und Beschreibungen nicht pro Sprache speichern. Deshalb steht Englisch in eigenen Einträgen von `<ExtendedData>` (`name_en` / `kind_en` / `note_en`).
  Die Datei enthält nur Japanisch und Englisch, daher liest diese Seite die englischen `_en`-Einträge, etwa mit `{{ place.name_en }}`.

Ein Klick auf ein Feature zeigt dessen Namen und Attribute in einer Infoblase.
Die `feature.properties` (`<name>` und `<ExtendedData>` des KML) des angeklickten Features werden in einem `var` gespeichert und in der Infoblase etwa mit `{{ place.name_en }}` gelesen.
Eine eigene Infoblase pro Feature ist nicht nötig.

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
