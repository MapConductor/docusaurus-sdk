/**
 * `@mapconductor/docusaurus-for-longdo/dsl`: the map views of ```mapconductor blocks. The
 * remark plugin finds this entry through the `mapconductor.docusaurus` field of
 * package.json. Data only (no map SDK at build time): a design is written as
 * `LongdoDesign.None` and carried by its name (design.ts).
 */
import type { DslModule, MapViewDefinition } from '@mapconductor/docusaurus-sdk/dsl';

/** The design constants of @mapconductor/react-for-longdo's `LongdoDesign`. */
const NAMES = ["None", "Normal", "Easy", "Pastel", "PastelGray", "Hard", "Gray", "Light", "Night", "Dark", "Political", "Osm", "Satellite", "Hybrid"];
const designs: Record<string, unknown> = Object.fromEntries(NAMES.map((name) => [name, { $mc: 'LongdoDesign', v: name }]));

/** The key is not written in the Markdown: the build reads it from the site's environment. */
const envParams = { apiKey: 'PUBLIC_LONGDO_API_KEY' };

export const mapViews: MapViewDefinition[] = [
  { name: 'LongdoMapView', tag: 'LongdoMapView', client: '@mapconductor/docusaurus-for-longdo/view', designs: { namespace: 'LongdoDesign', values: designs }, envParams },
  { name: 'LongdoMapView2D', tag: 'LongdoMapView2D', client: '@mapconductor/docusaurus-for-longdo/view-2d', designs: { namespace: 'LongdoDesign', values: designs }, envParams },
];

export default { mapViews } satisfies DslModule;
