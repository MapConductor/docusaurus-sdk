/**
 * `@mapconductor/docusaurus-pmtiles/dsl`: `PMTilesRasterLayer` in ```mapconductor blocks, found
 * through the `mapconductor.docusaurus` field of package.json. The same element
 * as astro-pmtiles's (Android's names), drawn by react-pmtiles (`./layer`).
 */
import type { DslModule } from '@mapconductor/docusaurus-sdk/dsl';

export default {
  elements: {
    PMTilesRasterLayer: {
      tag: 'PMTilesRasterLayer',
      client: '@mapconductor/docusaurus-pmtiles/layer',
      props: {
        id: 'string',
        url: 'asset',
        tileSize: 'int',
        opacity: 'number',
        visible: 'bool',
        zIndex: 'int',
        // One line of Markdown, as an AttributionRule's (the attribution overlay draws HTML).
        attribution: 'inlineMarkdown',
      },
      required: [['url']],
      events: {},
      liveParams: false,
    },
  },
} satisfies DslModule;
