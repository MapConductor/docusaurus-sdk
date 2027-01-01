---
title: "Bildkacheln aus PMTiles"
description: "In einer Datei gebündelte Kacheln (PMTiles) direkt vom Server lesen und anzeigen."
sidebar_position: 4
---

# Bildkacheln aus PMTiles

Nach der Installation von `@mapconductor/docusaurus-pmtiles` steht `PMTilesRasterLayer` zur Verfügung.
In `url` steht die PMTiles-Datei (eine `http(s)://`-URL oder der Pfad einer Datei im Ordner `static/` der Website).
Ein Kachelserver ist nicht nötig: Es genügt, die Datei abzulegen, um sie über die Karte zu legen.

```sh
npm install @mapconductor/docusaurus-pmtiles
```

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (36.5785, -118.2923), zoom = 13)

    PMTilesRasterLayer {
        url = "https://pmtiles.io/usgs-mt-whitney-8-15-webp-512.pmtiles"
        attribution = "[USGS](https://www.usgs.gov/)"
    }
}
```

Eine topografische Karte des USGS vom Mount Whitney (Kalifornien).
