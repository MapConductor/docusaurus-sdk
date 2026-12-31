/**
 * `@mapconductor/docusaurus-geopackage/dsl`: `GeoPackageRasterLayer` in ```mapconductor blocks, found
 * through the `mapconductor.docusaurus` field of package.json. The same element
 * as astro-geopackage's (Android's names), drawn by react-geopackage (`./layer`).
 */
import type { DslModule } from '@mapconductor/docusaurus-sdk/dsl';

export default {
  elements: {
    GeoPackageRasterLayer: {
      tag: 'GeoPackageRasterLayer',
      client: '@mapconductor/docusaurus-geopackage/layer',
      props: {
        id: 'string',
        url: 'asset',
        table: 'string',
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
