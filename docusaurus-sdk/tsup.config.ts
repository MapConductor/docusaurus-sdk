import { defineConfig } from 'tsup';

// Node: the Docusaurus plugin and the remark plugin. Browser: the theme's MDX
// components and the live map (webpack does not transpile node_modules, so
// they ship as plain JS).
export default defineConfig({
  entry: {
    index: 'src/index.ts',
    remark: 'src/remark.ts',
    dsl: 'src/dsl.ts',
    'client/index': 'src/client/index.ts',
    'theme/MDXComponents': 'src/theme/MDXComponents.tsx',
  },
  format: ['esm'],
  dts: { entry: { index: 'src/index.ts', remark: 'src/remark.ts', dsl: 'src/dsl.ts', 'client/index': 'src/client/index.ts' } },
  target: 'es2020',
  splitting: true,
  clean: true,
  external: [/^@theme-init\//, /^@theme\//, /^@docusaurus\//, 'react', 'react/jsx-runtime', /^@mapconductor\/js-sdk/],
  esbuildOptions(options) {
    options.jsx = 'automatic';
  },
});
