/**
 * `@mapconductor/docusaurus-geojson/dsl`: `GeoJSONLayer` in ```mapconductor blocks, found
 * through the `mapconductor.docusaurus` field of package.json. The same element
 * as astro-geojson's (Android's names, except `source`: the file the block names),
 * drawn by react-geojson (`./layer`).
 *
 * ```
 * GeoJSONLayer {
 *     source = "/data/places.geojson"
 *     onClick { feature, position -> … }
 * }
 * ```
 */
import type { DslModule } from '@mapconductor/docusaurus-sdk/dsl';

export default {
  elements: {
    GeoJSONLayer: {
      tag: 'GeoJSONLayer',
      client: '@mapconductor/docusaurus-geojson/layer',
      props: {
        id: 'string',
        source: 'asset',
        tileSize: 'int',
        opacity: 'number',
        strokeColor: 'argb',
        fillColor: 'argb',
        strokeWidth: 'number',
        pointRadius: 'number',
        visible: 'bool',
        minZoom: 'int',
        maxZoom: 'int',
      },
      required: [['source']],
      // The layer state's onClick: the map hit-tests its clicks (processClick).
      events: { onClick: 'feature' },
      liveParams: false,
    },
  },
} satisfies DslModule;
