---
title: "Die erste Karte"
description: "Eine Karte in einen Markdown-Codeblock schreiben. In vier Schritten: Karte, Marker, Infoblase."
sidebar_position: 1
slug: /
---

# Die erste Karte

Mit MapConductor for Docusaurus wird ein ```` ```mapconductor ````-Codeblock im Markdown zu einer Karte.
Unter der Karte jedes Schritts steht der Codeblock, aus dem sie entstanden ist.
JavaScript ist nicht nötig. Die Namen der Elemente und Eigenschaften sind dieselben wie in den anderen Versionen von MapConductor (Android, iOS, React, Astro), sodass sich Gelerntes direkt übertragen lässt.

## 0. Vorbereitung

In der Docusaurus-Website werden MapConductor selbst (`@mapconductor/docusaurus-sdk`) und ein Kartenanbieter (für MapLibre
`@mapconductor/docusaurus-for-maplibre`) installiert. Die Karte wird mit dem React SDK von MapConductor gezeichnet; die Kartenbibliothek (`maplibre-gl`) wird zusammen mit dem Anbieter installiert.

```sh
npm install @mapconductor/docusaurus-sdk @mapconductor/docusaurus-for-maplibre
```

In `docusaurus.config.js` kommen zwei Einträge hinzu: das Plugin (es fügt die Kartenbausteine hinzu) und die `remarkPlugins` der Docs (sie machen aus den Codeblöcken Karten).
Installierte Anbieter werden automatisch gefunden, weitere Einträge sind nicht nötig.

```js
import mapconductorRemark from '@mapconductor/docusaurus-sdk/remark';

export default {
  plugins: ['@mapconductor/docusaurus-sdk'],
  presets: [
    ['classic', { docs: { remarkPlugins: [mapconductorRemark] } }],
  ],
};
```

## 1. Eine Karte platzieren

Den Namen der Kartenansicht (`MapLibreMapView`) schreiben und die anfängliche Kameraposition und das Design festlegen. Koordinaten werden als `(Breite, Länge)` angegeben.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa
}
```

## 2. Einen Marker setzen

Innerhalb des Kartenblocks einen `Marker` schreiben. Mit `icon` lassen sich Farbe und Beschriftung der Nadel ändern.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Marker {
        id = "tokyo-station"
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
    }
}
```

## 3. Beim Antippen eine Infoblase zeigen

Ein `var` ist ein Wert, den sich die Karte merkt (hier: welcher Marker ausgewählt ist).
Ändert das `onClick` des Markers das `var`, wird die Karte neu gezeichnet und die Infoblase erscheint. Ein Klick auf eine andere Stelle der Karte blendet sie wieder aus.
Der Inhalt der Infoblase wird in Markdown geschrieben.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    Marker {
        id = "tokyo-station"
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                **Bahnhof Tokio**

                Das Bahnhofsgebäude aus rotem Backstein wurde 1914 eröffnet.
            }
        }
    }
}
```

## 4. Formen überlagern

Kreise (`Circle`) und Linien (`Polyline`) werden genauso geschrieben. Längen bekommen eine Einheit, etwa `2.dp`.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Circle {
        center = (35.6812, 139.7671)
        radiusMeters = 500
        fillColor = "#e6001222"
        strokeColor = "#e60012"
        strokeWidth = 2.dp
    }

    Polyline {
        points = [(35.6812, 139.7671), (35.6717, 139.7650), (35.6654, 139.7707)]
        strokeColor = Color.Blue
        strokeWidth = 4.dp
    }

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
    }
}
```

Die vollständige Schreibweise zeigen die Beispiele links und [MAP_DSL.md](https://github.com/MapConductor/astro-sdk/blob/main/MAP_DSL.md).
