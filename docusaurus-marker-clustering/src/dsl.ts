/**
 * `@mapconductor/docusaurus-marker-clustering/dsl`: `MarkerClusterGroup { Marker { … } }`
 * in ```mapconductor blocks, found through the `mapconductor.docusaurus` field
 * of package.json. The same element as astro-marker-clustering's (Android's
 * names: the options of the MarkerClusterGroup Composable that are values),
 * drawn by react-marker-clustering (`./group`); the markers inside are drawn
 * by docusaurus-sdk and handed over as its children.
 */
import type { DslModule } from '@mapconductor/docusaurus-sdk/dsl';

export default {
  elements: {
    MarkerClusterGroup: {
      tag: 'MarkerClusterGroup',
      client: '@mapconductor/docusaurus-marker-clustering/group',
      props: {
        id: 'string',
        clusterRadiusPx: 'number',
        minClusterSize: 'int',
        expandMargin: 'number',
        spiderfyMinZoom: 'number',
        spiderfyMarkerSizePx: 'number',
        spiderfyMarkerMarginPx: 'number',
        spiderfyLegColor: 'color',
        spiderfyLegWidth: 'dp',
        enableZoomAnimation: 'bool',
        enablePanAnimation: 'bool',
        zoomAnimationDurationMillis: 'int',
        // The icon by the number of markers: Android's clusterIconProvider, as values.
        clusterIcons: 'clusterIcons',
      },
      required: [],
      events: {},
      liveParams: false,
      children: ['Marker', 'Markers'],
      mapScope: true,
    },
  },
} satisfies DslModule;
