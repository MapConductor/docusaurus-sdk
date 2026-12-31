/**
 * `@mapconductor/docusaurus-for-maptiler/dsl`: the map views of ```mapconductor blocks. The
 * remark plugin finds this entry through the `mapconductor.docusaurus` field of
 * package.json. Data only (no map SDK at build time): a design is written as
 * `MapTilerDesign.None` and carried by its name (design.ts).
 */
import type { DslModule, MapViewDefinition } from '@mapconductor/docusaurus-sdk/dsl';

/** The design constants of @mapconductor/react-for-maptiler's `MapTilerDesign`. */
const NAMES = ["None", "Streets", "StreetsDark", "StreetsLight", "Basic", "Bright", "Satellite", "Outdoor", "Winter", "Topo", "Toner", "Dataviz", "Backdrop", "Ocean", "Landscape", "Aquarelle", "OpenStreetMap"];
const designs: Record<string, unknown> = Object.fromEntries(NAMES.map((name) => [name, { $mc: 'MapTilerDesign', v: name }]));

/** The key is not written in the Markdown: the build reads it from the site's environment. */
const envParams = { apiKey: 'PUBLIC_MAPTILER_API_KEY' };

export const mapViews: MapViewDefinition[] = [
  { name: 'MapTilerMapView', tag: 'MapTilerMapView', client: '@mapconductor/docusaurus-for-maptiler/view', designs: { namespace: 'MapTilerDesign', values: designs }, envParams },
  { name: 'MapTilerMapView2D', tag: 'MapTilerMapView2D', client: '@mapconductor/docusaurus-for-maptiler/view-2d', designs: { namespace: 'MapTilerDesign', values: designs }, envParams },
];

export default { mapViews } satisfies DslModule;
