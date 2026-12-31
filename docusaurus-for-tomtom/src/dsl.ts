/**
 * `@mapconductor/docusaurus-for-tomtom/dsl`: the map views of ```mapconductor blocks. The
 * remark plugin finds this entry through the `mapconductor.docusaurus` field of
 * package.json. Data only (no map SDK at build time): a design is written as
 * `TomTomMapDesign.None` and carried by its name (design.ts).
 */
import type { DslModule, MapViewDefinition } from '@mapconductor/docusaurus-sdk/dsl';

/** The design constants of @mapconductor/react-for-tomtom's `TomTomDesign`. */
const NAMES = ["None", "Standard", "StandardLight", "StandardDark", "Driving", "DrivingLight", "DrivingDark", "MonoLight", "MonoDark", "Satellite"];
const designs: Record<string, unknown> = Object.fromEntries(NAMES.map((name) => [name, { $mc: 'TomTomMapDesign', v: name }]));

/** The key is not written in the Markdown: the build reads it from the site's environment. */
const envParams = { apiKey: 'PUBLIC_TOMTOM_API_KEY' };

export const mapViews: MapViewDefinition[] = [
  { name: 'TomTomMapView', tag: 'TomTomMapView', client: '@mapconductor/docusaurus-for-tomtom/view', designs: { namespace: 'TomTomMapDesign', values: designs }, envParams },
  { name: 'TomTomMapView2D', tag: 'TomTomMapView2D', client: '@mapconductor/docusaurus-for-tomtom/view-2d', designs: { namespace: 'TomTomMapDesign', values: designs }, envParams },
];

export default { mapViews } satisfies DslModule;
