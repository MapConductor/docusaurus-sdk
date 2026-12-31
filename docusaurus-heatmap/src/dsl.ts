/**
 * `@mapconductor/docusaurus-heatmap/dsl`: `HeatmapOverlay { HeatmapPoint { … } }`
 * in ```mapconductor blocks, found through the `mapconductor.docusaurus` field
 * of package.json. The same elements as astro-heatmap's (Android's names),
 * drawn by react-heatmap: the overlay draws its points (`./overlay`).
 */
import type { DslModule } from '@mapconductor/docusaurus-sdk/dsl';

export default {
  elements: {
    HeatmapOverlay: {
      tag: 'HeatmapOverlay',
      client: '@mapconductor/docusaurus-heatmap/overlay',
      props: { id: 'string', radiusPx: 'int', opacity: 'number', maxIntensity: 'number', tileSize: 'int' },
      required: [],
      events: {},
      liveParams: false,
      children: ['HeatmapPoint'],
    },
    // Drawn by its HeatmapOverlay: no component of its own.
    HeatmapPoint: {
      tag: 'HeatmapPoint',
      props: { id: 'string', position: 'geo', weight: 'number' },
      required: [['position']],
      events: {},
      liveParams: false,
    },
  },
} satisfies DslModule;
