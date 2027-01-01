---
title: "Erdbeben weltweit (Features anklicken)"
description: "Erdbeben ab Magnitude 4,5 der letzten 30 Tage. Ein Klick auf einen Punkt zeigt Stärke, Ort und Zeitpunkt des Bebens in einer Infoblase."
sidebar_position: 2
---

# Erdbeben weltweit (Features anklicken)

Das GeoJSON der Erdbeben, das der United States Geological Survey (USGS) veröffentlicht, wird als rote Punkte auf die Karte gezeichnet.
Viele Punkte liegen entlang der Plattengrenzen rund um den Pazifik.

Ein Klick auf einen Punkt übergibt die Daten des Bebens an `onClick`: `feature` ist das angeklickte Beben (ein Eintrag im GeoJSON), `position` die angeklickte Stelle.
Hier wird das angeklickte Beben in `var quake` gespeichert, und der Text der Infoblase zeigt dessen Inhalt, etwa mit `{{ quake.properties.mag }}`.

```mapconductor show-code
MapLibreMapView2D {
    cameraPosition = MapCameraPosition(position = (15.0, 160.0), zoom = 1.3)
    mapDesign = MapLibreDesign.MapTilerBasicJa

    var quake = null
    var clickedAt = null

    GeoJSONLayer {
        source = "/data/earthquakes.geojson"
        fillColor = "#dc2626cc"
        strokeColor = Color.White
        strokeWidth = 1
        pointRadius = 4
        onClick { feature, position ->
            quake = feature
            clickedAt = position
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **Magnitude {{ quake.properties.mag }}**

                {{ quake.properties.place }}<br>
                {{ quake.properties.date }} · Tiefe {{ quake.properties.depth }} km
            }
        }
    }
}
```

## Werte in der Infoblase anzeigen

Steht im Text der Infoblase `{{ Variable }}`, wird dort der Wert dieser Variablen eingesetzt. Mit `.` lassen sich auch die Attribute (`properties`) des GeoJSON erreichen.
Ändert sich der Wert, ändert sich auch der Text der Infoblase. Berechnungen und Funktionen sind nicht möglich, der Wert wird nur unverändert angezeigt.

- Ein Klick auf einen Punkt öffnet die Infoblase zu diesem Beben.
- Ein Klick auf einen anderen Punkt verschiebt die Infoblase dorthin und zeigt das neue Beben.
- Ein Klick auf eine Stelle ohne Punkt schließt sie (`onMapClick` wird nur aufgerufen, wenn kein Punkt getroffen wurde).

Daten: [USGS Earthquake Hazards Program](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php) (die letzten 30 Tage mit Stand 2026-12-30, ab M4,5). Gemeinfrei.
