---
title: "Marker-Clustering"
description: "24.526 Postämter in ganz Japan aus einer CSV-Datei laden. Nahe Marker werden zusammengefasst und als Anzahl dargestellt, beim Hineinzoomen teilen sie sich auf."
sidebar_position: 6
---

# Marker-Clustering

Nach der Installation von `@mapconductor/docusaurus-marker-clustering` steht `MarkerClusterGroup` zur Verfügung.
Die enthaltenen Marker werden zusammengefasst, wenn sie auf dem Bildschirm nahe beieinander liegen. Ein Klick auf einen Cluster zoomt hinein.

Hier werden 24.526 Postämter in ganz Japan aus einer CSV-Datei (`/data/post-offices.csv`) im Ordner `static/data/` der Website geladen.
So viele Marker einzeln mit `Marker { … }` zu schreiben ist unrealistisch, daher verweist `Markers { source = … }` auf die Datei.
Ein Klick auf ein Postamt zeigt Name und Adresse aus dieser Zeile in einer Infoblase.

Das Symbol der Cluster wird mit `clusterIcons` festgelegt. Bei einer Liste von `ClusterIcon(minCount, icon)`
wird das `icon` mit dem größten `minCount` verwendet, den die Anzahl der Marker erreicht, und die Anzahl wird als Beschriftung darübergelegt.
Hier wechselt das Bild bei 3, 10 und 50 Markern.

```sh
npm install @mapconductor/docusaurus-marker-clustering
```

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.681, 139.767), zoom = 11)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    MarkerClusterGroup {
        clusterRadiusPx = 60
        clusterIcons = [
            ClusterIcon(minCount = 3, icon = ImageIcon("/img/cluster-s.png", iconSize = 36.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
            ClusterIcon(minCount = 10, icon = ImageIcon("/img/cluster-m.png", iconSize = 44.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
            ClusterIcon(minCount = 50, icon = ImageIcon("/img/cluster-l.png", iconSize = 52.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
        ]
        Markers {
            source = "/data/post-offices.csv"
            onClick { marker -> selected = marker }
        }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                **{{ selected.extra.name }}**

                {{ selected.extra.address }}
            }
        }
    }
}
```

## Aus einer Datei laden

`Markers` entspricht `Markers(states)` unter Android. Für jeden Eintrag der in `source` angegebenen Datei entsteht ein Marker.
Eigenschaften wie `icon` und `onClick` gelten für alle geladenen Marker.

| Datei | Position | Inhalt von `extra` |
| --- | --- | --- |
| GeoJSON (`.geojson`) | Koordinaten der Punkte (`Point`, `MultiPoint`) | `properties` |
| CSV (`.csv`) | Spalten `latitude` und `longitude` (auch `lat` und `lng` / `lon`) | die übrigen Spalten (die erste Zeile enthält die Spaltennamen) |
| JSON (`.json`) | Array von Objekten, Felder mit denselben Namen wie bei CSV | die übrigen Felder |

Gibt es ein Feld `id` (bei GeoJSON die `id` des Features), wird es zur id des Markers.
Zeilen ohne Position werden übersprungen.

Die geladenen Werte landen in `extra` des Markers. Wird der angeklickte Marker in einem `var` gespeichert, lassen sie sich in der Infoblase etwa mit `{{ selected.extra.name }}` lesen.
Auch ein von Hand geschriebener `Marker` kann mit `extra { … }` auf dieselbe Weise Werte erhalten.

```kotlin
Marker {
    position = (35.680562, 139.769381)
    extra {
        name = "八重洲地下街郵便局"
        address = "八重洲2-1"
    }
    onClick { marker -> selected = marker }
}
```

Daten: Standorte der Postämter von Japan Post.
