/**
 * `@mapconductor/docusaurus-for-azuremaps/dsl`: the map views of ```mapconductor blocks. The
 * remark plugin finds this entry through the `mapconductor.docusaurus` field of
 * package.json. Data only (no map SDK at build time): a design is written as
 * `AzureMapsDesign.Road` and carried by its name (design.ts).
 */
import type { DslModule, MapViewDefinition } from '@mapconductor/docusaurus-sdk/dsl';

/** The design constants of @mapconductor/react-for-azuremaps's `AzureMapsDesign`. */
const NAMES = ["Road", "RoadShadedRelief", "Blank", "BlankAccessible", "Satellite", "SatelliteRoadLabels", "GrayscaleDark", "GrayscaleLight", "Night", "HighContrastDark", "HighContrastLight"];
const designs: Record<string, unknown> = Object.fromEntries(NAMES.map((name) => [name, { $mc: 'AzureMapsDesign', v: name }]));

/** The key is not written in the Markdown: the build reads it from the site's environment. */
const envParams = { subscriptionKey: 'PUBLIC_AZURE_MAPS_SUBSCRIPTION_KEY' };

export const mapViews: MapViewDefinition[] = [
  { name: 'AzureMapsMapView', tag: 'AzureMapsMapView', client: '@mapconductor/docusaurus-for-azuremaps/view', designs: { namespace: 'AzureMapsDesign', values: designs }, envParams },
];

export default { mapViews } satisfies DslModule;
