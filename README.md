# MapConductor for Docusaurus

A ```` ```mapconductor ```` code block in Docusaurus Markdown becomes a map. The blocks are written the same way as MapConductor for Astro, and are drawn with MapConductor's React SDK.

```mapconductor
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    Marker { position = (35.6812, 139.7671); icon = DefaultMarkerIcon(label = "駅") }
}
```

## Packages

| | |
|---|---|
| `docusaurus-sdk/` (`@mapconductor/docusaurus-sdk`) | The Docusaurus plugin (MDX components), the remark plugin (`/remark`), and the live map: the block's interpreter drawn with `@mapconductor/js-sdk-react`. |
| `docusaurus-for-maplibre/` (`@mapconductor/docusaurus-for-maplibre`) | `MapLibreMapView` / `MapLibreMapView2D`, using `@mapconductor/react-for-maplibre`. |
| `docusaurus-for-arcgis/`, `-googlemaps/`, `-mapbox/`, `-here/`, `-tomtom/`, `-maptiler/`, `-longdo/`, `-azuremaps/`, `-mapkit/`, `-leaflet/`, `-openlayers/`, `-deckgl/`, `-cesium/` | The other providers' map views (`ArcGISMapView`, `GoogleMapView`, `MapboxMapView`, `HereMapView`, …), using `@mapconductor/react-for-<provider>`. Names and design namespaces are Android's where Android has the provider (`MapboxMapDesign`, `TomTomMapDesign`). The map SDK is loaded with the map, not with the page. |
| `docusaurus-geojson/`, `docusaurus-kml/` | `GeoJSONLayer` / `KMLLayer`: react-geojson / react-kml. Each fetches its `source` and hit-tests map clicks for its `onClick`. |
| `docusaurus-heatmap/` | `HeatmapOverlay { HeatmapPoint { … } }`: react-heatmap. |
| `docusaurus-marker-clustering/` | `MarkerClusterGroup { Marker { … } }`: react-marker-clustering. The markers inside are drawn by docusaurus-sdk. |
| `docusaurus-pmtiles/`, `docusaurus-geopackage/` | `PMTilesRasterLayer` / `GeoPackageRasterLayer`: react-pmtiles / react-geopackage. The archive is read a range at a time. |
| `docusaurus-vectortile/` | `VectorTileLayer { style; onClick { feature, position -> … } }`: react-vectortile. The style's relative references are resolved from the style file. `onClick` hit-tests the style's GeoPackage features, after the block's `onMapClick`. |
| `js-map-dsl/` (submodule) | `@mapconductor/js-map-dsl`, the language itself, shared with astro-sdk: parser, elements, build-time check, evaluation, bubble Markdown. |
| `examples/basic/` | The samples, in Japanese, English, German, Latin American Spanish, Thai and Hindi: the pages of astro-sdk's sample site that use the core elements. |

## Use

```sh
npm install @mapconductor/docusaurus-sdk @mapconductor/docusaurus-for-maplibre
```

```js
// docusaurus.config.js
import mapconductorRemark from '@mapconductor/docusaurus-sdk/remark';

export default {
  plugins: ['@mapconductor/docusaurus-sdk'],
  presets: [['classic', { docs: { remarkPlugins: [mapconductorRemark] } }]],
};
```

The remark plugin finds installed provider and extension packages through their package.json field `"mapconductor": { "docusaurus": "./dsl" }`. A page imports only the map views and extension elements it uses.

API keys are not written in the Markdown. A map view reads its key from the build's environment: `PUBLIC_GOOGLE_MAPS_API_KEY`, `PUBLIC_MAPBOX_ACCESS_TOKEN`, … (see `examples/basic/.env.example`; the example loads `.env`). Only `PUBLIC_` variables are read, because they are written into the pages. Use keys restricted to the site's domain.

Notes on a few providers:
- **HERE:** HERE Maps API for JavaScript is loaded from HERE's CDN.
- **Cesium:** its workers and assets come from Cesium's CDN (the installed release), unless the site sets `window.CESIUM_BASE_URL`.
- **MapTiler and TomTom:** they register the worker of the installed maplibre-gl.

The plugin also serves js-sdk-core's tile service worker at `/tile-sw.js`, which serves the layers drawn as raster tiles in the browser (GeoJSON, KML, heatmap, PMTiles, GeoPackage, vector tiles).

## How a block is built

1. At build time, the remark plugin compiles each block with js-map-dsl. It is parsed, and every name in every branch is checked, so a mistake stops the build with its file and line. Then it is evaluated once.
2. The block is replaced by:
   - an import of the map view's React component (the provider's `client` module);
   - `<MapConductorMap>`, which carries the program, the map view's params, and each bubble's HTML. The HTML is rendered here, with only the HTML GitHub shows.
3. In the browser, `<MapConductorMap>` runs the same evaluation:
   - `var`, `if` and handlers;
   - the elements become react-sdk states (`<Marker state>`, …);
   - `{{ var.path }}` in a bubble is filled in;
   - `ResetButton` puts the vars and the camera back.

Not yet:
- **Files relative to the document:** use URLs, or paths the site serves from `static/` (`/img/pin.png`).
- **`baseUrl`:** a site served under a `baseUrl` other than `/` is not handled for such paths.

## Develop

```sh
git submodule update --init
npm install
npm run build:packages
npm run start --workspace @mapconductor/example-docusaurus-basic   # dev server
npm run build --workspace @mapconductor/example-docusaurus-basic && npx --workspace @mapconductor/example-docusaurus-basic docusaurus serve --port 3210
BASE=http://localhost:3210 node examples/basic/scripts/smoke-samples.mjs <screenshot dir>
```

## Release

`develop` is the working branch; a merge into `main` releases:

- **Sample site:** `.github/workflows/deploy-pages.yml` builds `examples/basic` (every locale) and publishes it with GitHub Pages at <https://demo-docusaurus.mapconductor.com/>. The providers' keys come from the repository's `PUBLIC_*` Actions secrets (see `examples/basic/.env.example`); a provider without one shows its map's error.
- **npm:** `.github/workflows/npm-publish.yml` publishes `docusaurus-sdk`, `docusaurus-for-*` and the extensions. A version already on npm is skipped, so raise `version` in the packages to release. `js-map-dsl` is published by astro-sdk.
