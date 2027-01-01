---
title: "GeoJSON-Grundlagen"
description: "Eine GeoJSON-Datei der Website laden und ein Polygon mit Löchern zeichnen."
sidebar_position: 1
---

# GeoJSON-Grundlagen

Nach der Installation von `@mapconductor/docusaurus-geojson` steht `GeoJSONLayer` zur Verfügung. In `docusaurus.config.js` muss nichts ergänzt werden (installierte Pakete werden automatisch gefunden).
In `source` steht die GeoJSON-Datei. Sie liegt im Ordner `static/` der Website und wird mit dem Pfad der Website angegeben, etwa `/data/…` (Pfade relativ zum Markdown funktionieren nicht).
Hier wird ein Polygon in Dubai mit zwei Löchern gezeichnet (`/data/dubai.geojson`).

```sh
npm install @mapconductor/docusaurus-geojson
```

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (25.255377, 55.3089185), zoom = 13)

    GeoJSONLayer {
        source = "/data/dubai.geojson"
        fillColor = "#3bb2d07f"
        strokeColor = "#1d7082"
        strokeWidth = 2
    }
}
```

Bei Farben in der Form `"#rrggbbaa"` geben die letzten beiden Stellen die Deckkraft an (`7f` ist etwa halbtransparent).
