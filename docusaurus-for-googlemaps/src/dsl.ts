/**
 * `@mapconductor/docusaurus-for-googlemaps/dsl`: the map views of ```mapconductor blocks. The
 * remark plugin finds this entry through the `mapconductor.docusaurus` field of
 * package.json. Data only (no map SDK at build time): a design is written as
 * `GoogleMapDesign.Normal` and carried by its name (design.ts).
 */
import type { DslModule, MapViewDefinition } from '@mapconductor/docusaurus-sdk/dsl';

/** The design constants of @mapconductor/react-for-googlemaps's `GoogleMapDesign`. */
const NAMES = ["Normal", "Satellite", "Hybrid", "Terrain", "None"];
const designs: Record<string, unknown> = Object.fromEntries(NAMES.map((name) => [name, { $mc: 'GoogleMapDesign', v: name }]));

/** The key is not written in the Markdown: the build reads it from the site's environment. */
const envParams = { apiKey: 'PUBLIC_GOOGLE_MAPS_API_KEY' };

export const mapViews: MapViewDefinition[] = [
  { name: 'GoogleMapView', tag: 'GoogleMapView', client: '@mapconductor/docusaurus-for-googlemaps/view', designs: { namespace: 'GoogleMapDesign', values: designs }, envParams },
  { name: 'GoogleMapView2D', tag: 'GoogleMapView2D', client: '@mapconductor/docusaurus-for-googlemaps/view-2d', designs: { namespace: 'GoogleMapDesign', values: designs }, envParams },
];

export default { mapViews } satisfies DslModule;
