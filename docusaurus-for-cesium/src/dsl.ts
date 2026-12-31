/**
 * `@mapconductor/docusaurus-for-cesium/dsl`: the map views of ```mapconductor blocks. The
 * remark plugin finds this entry through the `mapconductor.docusaurus` field of
 * package.json. Data only (no map SDK at build time): a design is written as
 * `CesiumDesign.Default` and carried by its name (design.ts).
 */
import type { DslModule, MapViewDefinition } from '@mapconductor/docusaurus-sdk/dsl';

/** The design constants of @mapconductor/react-for-cesium's `CesiumDesign`. */
const NAMES = ["Default", "None"];
const designs: Record<string, unknown> = Object.fromEntries(NAMES.map((name) => [name, { $mc: 'CesiumDesign', v: name }]));

export const mapViews: MapViewDefinition[] = [
  { name: 'CesiumMapView', tag: 'CesiumMapView', client: '@mapconductor/docusaurus-for-cesium/view', designs: { namespace: 'CesiumDesign', values: designs } },
];

export default { mapViews } satisfies DslModule;
