/**
 * `@mapconductor/docusaurus-for-openlayers/dsl`: the map views of ```mapconductor blocks. The
 * remark plugin finds this entry through the `mapconductor.docusaurus` field of
 * package.json. Data only (no map SDK at build time): a design is written as
 * `OpenLayersDesign.OpenStreetMap` and carried by its name (design.ts).
 */
import type { DslModule, MapViewDefinition } from '@mapconductor/docusaurus-sdk/dsl';

/** The design constants of @mapconductor/react-for-openlayers's `OpenLayersDesign`. */
const NAMES = ["OpenStreetMap", "None"];
const designs: Record<string, unknown> = Object.fromEntries(NAMES.map((name) => [name, { $mc: 'OpenLayersDesign', v: name }]));

export const mapViews: MapViewDefinition[] = [
  { name: 'OpenLayersMapView', tag: 'OpenLayersMapView', client: '@mapconductor/docusaurus-for-openlayers/view', designs: { namespace: 'OpenLayersDesign', values: designs } },
];

export default { mapViews } satisfies DslModule;
