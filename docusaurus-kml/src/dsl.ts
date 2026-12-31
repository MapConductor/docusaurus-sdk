/**
 * `@mapconductor/docusaurus-kml/dsl`: `KMLLayer` in ```mapconductor blocks, found
 * through the `mapconductor.docusaurus` field of package.json. The same element
 * as astro-kml's (Android's names, except `source`: the file the block names),
 * drawn by react-kml (`./layer`).
 *
 * ```
 * KMLLayer {
 *     source = "/data/places.kml"
 *     onClick { feature, position -> … }
 * }
 * ```
 */
import type { DslModule } from '@mapconductor/docusaurus-sdk/dsl';

export default {
  elements: {
    KMLLayer: {
      tag: 'KMLLayer',
      client: '@mapconductor/docusaurus-kml/layer',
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
