---
title: "Your first map"
description: "Write a map in a Markdown code block. We build it in four steps: a map, a marker, then a bubble."
sidebar_position: 1
slug: /
---

# Your first map

In MapConductor for Docusaurus, a ```` ```mapconductor ```` code block in your Markdown becomes a map.
Below each step's map is the code block that wrote it.
You don't need to write any JavaScript. Element and property names are the same as in the other versions of MapConductor (Android, iOS, React, Astro), so what you learn here carries over.

## 0. Setup

Add MapConductor itself (`@mapconductor/docusaurus-sdk`) and a map provider (for MapLibre,
`@mapconductor/docusaurus-for-maplibre`) to your Docusaurus site. Maps are drawn with the MapConductor React SDK, and the map library (`maplibre-gl`) comes with the provider.

```sh
npm install @mapconductor/docusaurus-sdk @mapconductor/docusaurus-for-maplibre
```

Add two things to `docusaurus.config.js`: the plugin (which adds the map components) and the docs `remarkPlugins` entry (which turns code blocks into maps).
Installed providers are found automatically, so there is nothing else to add.

```js
import mapconductorRemark from '@mapconductor/docusaurus-sdk/remark';

export default {
  plugins: ['@mapconductor/docusaurus-sdk'],
  presets: [
    ['classic', { docs: { remarkPlugins: [mapconductorRemark] } }],
  ],
};
```

## 1. Place a map

Write the map view's name (`MapLibreMapView`), then set the initial camera position and the design. Coordinates are `(latitude, longitude)`.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa
}
```

## 2. Place a marker

Write a `Marker` inside the map block. Use `icon` to change the pin's color and text.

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

## 3. Show a bubble on click

A `var` is a value the map remembers (here, which marker is selected).
When the marker's `onClick` changes the `var`, the map is redrawn and the bubble appears. Clicking anywhere else on the map closes it.
You write the bubble's content in Markdown.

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
                **Tokyo Station**

                A red-brick station building opened in 1914.
            }
        }
    }
}
```

## 4. Add shapes

Circles (`Circle`) and lines (`Polyline`) are written the same way. Lengths take a unit, as in `2.dp`.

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

For the full syntax, see the samples in the sidebar and [MAP_DSL.md](https://github.com/MapConductor/astro-sdk/blob/main/MAP_DSL.md).
