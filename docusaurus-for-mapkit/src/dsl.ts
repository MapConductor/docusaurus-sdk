/**
 * `@mapconductor/docusaurus-for-mapkit/dsl`: the map views of ```mapconductor blocks. The
 * remark plugin finds this entry through the `mapconductor.docusaurus` field of
 * package.json. Data only (no map SDK at build time): a design is written as
 * `MapKitMapDesign.Standard` and carried by its name (design.ts).
 */
import type { DslModule, MapViewDefinition } from '@mapconductor/docusaurus-sdk/dsl';

/** The design constants of @mapconductor/react-for-mapkit's `MapKitMapDesign`. */
const NAMES = ["Standard", "Satellite", "Hybrid", "SatelliteFlyover", "HybridFlyover", "MutedStandard"];
const designs: Record<string, unknown> = Object.fromEntries(NAMES.map((name) => [name, { $mc: 'MapKitMapDesign', v: name }]));

/** The key is not written in the Markdown: the build reads it from the site's environment. */
const envParams = { token: 'PUBLIC_MAPKIT_TOKEN' };

export const mapViews: MapViewDefinition[] = [
  { name: 'MapKitMapView', tag: 'MapKitMapView', client: '@mapconductor/docusaurus-for-mapkit/view', designs: { namespace: 'MapKitMapDesign', values: designs }, envParams },
];

export default { mapViews } satisfies DslModule;
