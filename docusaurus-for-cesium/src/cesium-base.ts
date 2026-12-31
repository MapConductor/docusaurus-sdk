/**
 * Where Cesium loads its workers and assets from. A site does not copy
 * Cesium's Build/Cesium into its static files: they come from Cesium's CDN, the
 * release of the installed `cesium`. A site that serves them itself sets
 * `window.CESIUM_BASE_URL` first.
 */
import { VERSION } from 'cesium';

const w = window as unknown as { CESIUM_BASE_URL?: string };
w.CESIUM_BASE_URL ??= `https://cesium.com/downloads/cesiumjs/releases/${VERSION}/Build/Cesium/`;
