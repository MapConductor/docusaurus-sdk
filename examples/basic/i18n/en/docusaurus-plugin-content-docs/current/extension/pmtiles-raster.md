---
title: "PMTiles image tiles"
description: "Show tiles bundled into a single file (PMTiles), read directly from the server."
sidebar_position: 4
---

# PMTiles image tiles

Install `@mapconductor/docusaurus-pmtiles` to use `PMTilesRasterLayer`.
In `url`, write the PMTiles file (an `http(s)://` URL, or the path of a file placed in the site's `static/` folder).
You can overlay it on the map just by placing the file, with no tile server to set up.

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

A USGS topographic map of Mount Whitney (California).
