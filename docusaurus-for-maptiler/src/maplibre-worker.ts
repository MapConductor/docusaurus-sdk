/**
 * MapLibre GL JS v6 loads its worker from a URL, and js-for-maptiler does not
 * register one (js-for-maplibre does): the worker file of the installed
 * maplibre-gl, which the site's build serves as an asset. Before the first map.
 */
import { getWorkerUrl, setWorkerUrl } from 'maplibre-gl';

if (!getWorkerUrl()) setWorkerUrl(new URL('maplibre-gl/dist/maplibre-gl-worker.mjs', import.meta.url).href);
