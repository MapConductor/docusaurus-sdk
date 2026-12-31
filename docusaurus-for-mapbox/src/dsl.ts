/**
 * `@mapconductor/docusaurus-for-mapbox/dsl`: the map views of ```mapconductor blocks. The
 * remark plugin finds this entry through the `mapconductor.docusaurus` field of
 * package.json. Data only (no map SDK at build time): a design is written as
 * `MapboxMapDesign.None` and carried by its name (design.ts).
 */
import type { DslModule, MapViewDefinition } from '@mapconductor/docusaurus-sdk/dsl';

/** The design constants of @mapconductor/react-for-mapbox's `MapboxDesign`. */
const NAMES = ["None", "Streets", "Outdoors", "Light", "Dark", "SatelliteStreets", "OsmBright", "OsmBrightEn", "OsmBrightJa", "MapTilerTonerJa", "MapTilerTonerEn", "MapTilerBasicEn", "MapTilerBasicJa", "OpenMapTiles"];
const designs: Record<string, unknown> = Object.fromEntries(NAMES.map((name) => [name, { $mc: 'MapboxMapDesign', v: name }]));

/** The key is not written in the Markdown: the build reads it from the site's environment. */
const envParams = { accessToken: 'PUBLIC_MAPBOX_ACCESS_TOKEN' };

export const mapViews: MapViewDefinition[] = [
  { name: 'MapboxMapView', tag: 'MapboxMapView', client: '@mapconductor/docusaurus-for-mapbox/view', designs: { namespace: 'MapboxMapDesign', values: designs }, envParams },
  { name: 'MapboxMapView2D', tag: 'MapboxMapView2D', client: '@mapconductor/docusaurus-for-mapbox/view-2d', designs: { namespace: 'MapboxMapDesign', values: designs }, envParams },
];

export default { mapViews } satisfies DslModule;
