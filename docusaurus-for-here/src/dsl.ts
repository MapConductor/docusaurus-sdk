/**
 * `@mapconductor/docusaurus-for-here/dsl`: the map views of ```mapconductor blocks. The
 * remark plugin finds this entry through the `mapconductor.docusaurus` field of
 * package.json. Data only (no map SDK at build time): a design is written as
 * `HereMapDesign.None` and carried by its name (design.ts).
 */
import type { DslModule, MapViewDefinition } from '@mapconductor/docusaurus-sdk/dsl';

/** The design constants of @mapconductor/react-for-here's `HereMapDesign`. */
const NAMES = ["None", "NormalDay", "NormalNight", "Satellite", "HybridDay", "HybridNight", "LiteDay", "LiteNight", "LiteHybridDay", "LiteHybridNight", "LogisticsDay", "LogisticsNight", "LogisticsHybridDay", "RoadNetworkDay", "RoadNetworkNight"];
const designs: Record<string, unknown> = Object.fromEntries(NAMES.map((name) => [name, { $mc: 'HereMapDesign', v: name }]));

/** The key is not written in the Markdown: the build reads it from the site's environment. */
const envParams = { apiKey: 'PUBLIC_HERE_API_KEY' };

export const mapViews: MapViewDefinition[] = [
  { name: 'HereMapView', tag: 'HereMapView', client: '@mapconductor/docusaurus-for-here/view', designs: { namespace: 'HereMapDesign', values: designs }, envParams },
];

export default { mapViews } satisfies DslModule;
