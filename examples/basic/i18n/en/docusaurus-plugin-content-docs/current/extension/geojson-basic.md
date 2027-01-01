---
title: "GeoJSON basics"
description: "Load a GeoJSON file from the site and draw a polygon with holes."
sidebar_position: 1
---

# GeoJSON basics

Install `@mapconductor/docusaurus-geojson` to use `GeoJSONLayer`. There is nothing to add to `docusaurus.config.js` (installed packages are found automatically).
Write the GeoJSON file in `source`. Put the file in the site's `static/` folder and write it as a site path such as `/data/…` (paths relative to the Markdown file don't work).
Here we draw a polygon in Dubai with two holes (`/data/dubai.geojson`).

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

In `"#rrggbbaa"` colors, the last two digits are the opacity (`7f` is about half transparent).
