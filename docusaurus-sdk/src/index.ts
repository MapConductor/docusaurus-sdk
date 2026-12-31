/**
 * `@mapconductor/docusaurus-sdk`: the Docusaurus plugin.
 *
 * - It adds the MDX components the remark plugin writes (`<MapConductorMap>`),
 *   wrapping the theme's MDXComponents.
 * - It serves js-sdk-core's tile service worker at `/tile-sw.js`: layers drawn as
 *   raster tiles in the browser (GeoJSON, KML, heatmap, …) are served by it.
 *   It is an asset of the client build, so the dev server serves it too.
 *
 * The remark plugin (`@mapconductor/docusaurus-sdk/remark`) is registered in
 * the content plugins' options:
 *
 *   plugins: ['@mapconductor/docusaurus-sdk'],
 *   presets: [['classic', { docs: { remarkPlugins: [mapconductorRemark] } }]],
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { LoadContext, Plugin } from '@docusaurus/types';

/** Where js-sdk-core's LocalTileServer registers its service worker. */
const TILE_SW = 'tile-sw.js';

function tileServiceWorker(siteDir: string): string {
  const require = createRequire(join(siteDir, 'package.json'));
  return readFileSync(require.resolve(`@mapconductor/js-sdk-core/${TILE_SW}`), 'utf8');
}

interface WebpackCompiler {
  webpack: { sources: { RawSource: new (source: string) => unknown }; Compilation: { PROCESS_ASSETS_STAGE_ADDITIONAL: number } };
  hooks: { thisCompilation: { tap(name: string, fn: (compilation: WebpackCompilation) => void): void } };
}
interface WebpackCompilation {
  hooks: { processAssets: { tap(options: { name: string; stage: number }, fn: () => void): void } };
  emitAsset(file: string, source: unknown): void;
  getAsset(file: string): unknown;
}

export default function mapconductorPlugin(context: LoadContext): Plugin {
  return {
    name: '@mapconductor/docusaurus-sdk',
    getThemePath() {
      return fileURLToPath(new URL('./theme', import.meta.url));
    },
    configureWebpack(_config, isServer) {
      // Map SDKs that are ES modules import each other's files without the
      // extension (`@arcgis/core/Basemap`), as their bundlers allow: so does this build.
      const module = { rules: [{ test: /\.m?js$/, resolve: { fullySpecified: false } }] };
      if (isServer) return { module } as never;
      const name = '@mapconductor/docusaurus-sdk:tile-sw';
      return {
        module,
        plugins: [
          {
            apply(compiler: WebpackCompiler) {
              compiler.hooks.thisCompilation.tap(name, (compilation) => {
                compilation.hooks.processAssets.tap({ name, stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL }, () => {
                  if (!compilation.getAsset(TILE_SW)) {
                    compilation.emitAsset(TILE_SW, new compiler.webpack.sources.RawSource(tileServiceWorker(context.siteDir)));
                  }
                });
              });
            },
          },
        ],
      } as never;
    },
  };
}
