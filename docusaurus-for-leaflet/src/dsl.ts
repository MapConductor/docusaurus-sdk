/**
 * `@mapconductor/docusaurus-for-leaflet/dsl`: the map views of ```mapconductor blocks. The
 * remark plugin finds this entry through the `mapconductor.docusaurus` field of
 * package.json. Data only (no map SDK at build time): a design is written as
 * `LeafletDesign.OpenStreetMap` and carried by its name (design.ts).
 */
import type { DslModule, MapViewDefinition } from '@mapconductor/docusaurus-sdk/dsl';

/** The design constants of @mapconductor/react-for-leaflet's `LeafletDesign`. */
const NAMES = ["OpenStreetMap", "None"];
const designs: Record<string, unknown> = Object.fromEntries(NAMES.map((name) => [name, { $mc: 'LeafletDesign', v: name }]));

export const mapViews: MapViewDefinition[] = [
  { name: 'LeafletMapView', tag: 'LeafletMapView', client: '@mapconductor/docusaurus-for-leaflet/view', designs: { namespace: 'LeafletDesign', values: designs } },
];

export default { mapViews } satisfies DslModule;
