/**
 * `@mapconductor/docusaurus-vectortile/dsl`: `VectorTileLayer` in ```mapconductor
 * blocks, found through the `mapconductor.docusaurus` field of package.json.
 * The same element as astro-vectortile's (Android's names), drawn by
 * react-vectortile (`./layer`).
 */
import type { DslModule } from '@mapconductor/docusaurus-sdk/dsl';

export default {
  elements: {
    VectorTileLayer: {
      tag: 'VectorTileLayer',
      client: '@mapconductor/docusaurus-vectortile/layer',
      props: {
        id: 'string',
        style: 'style',
        tileSize: 'int',
        opacity: 'number',
        visible: 'bool',
        zIndex: 'int',
        maxZoom: 'int',
        asBasemap: 'bool',
      },
      required: [['style']],
      // The feature of a geopackage:// source a map click hits (read by the layer, after onMapClick).
      events: { onClick: 'feature' },
      liveParams: false,
    },
  },
} satisfies DslModule;
