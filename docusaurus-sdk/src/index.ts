/**
 * `@mapconductor/docusaurus-sdk`: the Docusaurus plugin. It adds the MDX
 * components the remark plugin writes (`<MapConductorMap>`), wrapping the
 * theme's MDXComponents. The remark plugin (`@mapconductor/docusaurus-sdk/remark`)
 * is registered in the content plugins' options.
 *
 *   plugins: ['@mapconductor/docusaurus-sdk'],
 *   presets: [['classic', { docs: { remarkPlugins: [mapconductorRemark] } }]],
 */
import { fileURLToPath } from 'node:url';
import type { Plugin } from '@docusaurus/types';

export default function mapconductorPlugin(): Plugin {
  return {
    name: '@mapconductor/docusaurus-sdk',
    getThemePath() {
      return fileURLToPath(new URL('./theme', import.meta.url));
    },
  };
}
