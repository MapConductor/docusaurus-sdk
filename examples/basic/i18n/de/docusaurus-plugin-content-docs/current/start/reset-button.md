---
title: "Die Karte zurücksetzen"
description: "Mit ResetButton eine Schaltfläche platzieren, die eine veränderte Karte in den Zustand zurückversetzt, der im Dokument steht."
sidebar_position: 3
---

# Die Karte zurücksetzen

Eine Karte im Dokument verändert sich, sobald Lesende sie verschieben oder antippen, und weicht dann vom geschriebenen Zustand ab.
Mit `ResetButton` erscheint auf der Karte eine Schaltfläche mit einem runden Pfeil. Ein Klick darauf versetzt die Karte in den Zustand zurück, der im Dokument steht.

Zurückgesetzt werden:

- die Kamera (Position, Zoom, Ausrichtung und Neigung aus `cameraPosition`)
- das Kartendesign (`mapDesign`)
- alle `var` (sie erhalten ihren deklarierten Wert zurück, daher kehren auch per `if` ein- und ausgeblendete Infoblasen in den Ausgangszustand zurück)
- die Eigenschaften der Elemente (auch ein verschobener Marker kehrt an seine geschriebene Position zurück)

In der Karte unten einen Marker ziehen, eine Infoblase per Klick öffnen oder die Karte bewegen und dann die Schaltfläche oben rechts drücken.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 15)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    ResetButton { position = "right top"; label = "Karte zurücksetzen" }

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
            content { **Bahnhof Tokio** — auch nach dem Ziehen bringt die Schaltfläche ihn an seinen Platz zurück. }
        }
    }
}
```

## Position der Schaltfläche

`position` besteht aus zwei Wörtern: `"horizontal vertikal"`. Horizontal sind `left` / `center` / `right` möglich, vertikal `top` / `center` / `bottom` (Standard ist `"right top"`).
Je nach Kartenanbieter sind in einer Ecke bereits Schaltflächen wie die Zoomsteuerung vorhanden (bei ArcGIS oben links). Am besten eine Position wählen, die sich damit nicht überschneidet.
In der unteren Reihe (`bottom`) sitzt die Schaltfläche über der Zeile mit der Quellenangabe.

`label` ist der Hinweistext beim Überfahren mit der Maus und der Name, den Screenreader vorlesen (Standard ist das englische `"Reset the map"`).
