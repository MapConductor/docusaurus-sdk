/**
 * `@mapconductor/docusaurus-for-maplibre/dsl`: the map views of ```mapconductor
 * blocks. The remark plugin finds this entry through the `mapconductor.docusaurus`
 * field of package.json. Imports js-for-maplibre's `./state` entry only: no
 * maplibre-gl at build time. The designs are encoded as astro-for-maplibre's.
 */
import { MapLibreDesign } from '@mapconductor/js-for-maplibre/state';
import type { DslModule, MapViewDefinition } from '@mapconductor/docusaurus-sdk/dsl';

const designs: Record<string, unknown> = {};
for (const [name, value] of Object.entries(MapLibreDesign)) {
  if (value instanceof MapLibreDesign) {
    designs[name] = { $mc: 'MapLibreDesign', v: { id: value.id, styleJsonURL: value.styleJsonURL, attributionRules: value.attributionRules } };
  }
}

export const mapLibreMapViews: MapViewDefinition[] = [
  { name: 'MapLibreMapView', tag: 'MapLibreMapView', client: '@mapconductor/docusaurus-for-maplibre/view', designs: { namespace: 'MapLibreDesign', values: designs } },
  { name: 'MapLibreMapView2D', tag: 'MapLibreMapView2D', client: '@mapconductor/docusaurus-for-maplibre/view-2d', designs: { namespace: 'MapLibreDesign', values: designs } },
];

export default { mapViews: mapLibreMapViews } satisfies DslModule;
