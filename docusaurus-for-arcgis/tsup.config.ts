import { defineConfig } from 'tsup';

export default defineConfig({
  entry: { dsl: 'src/dsl.ts', 'view': 'src/view.tsx', 'view-2d': 'src/view-2d.tsx' },
  format: ['esm'],
  dts: true,
  target: 'es2020',
  clean: true,
  // The map SDK is loaded when a map is shown (view.tsx's lazy import), not with the page.
  splitting: true,
  external: [/^[^./]/],  // every package (react, the SDKs): installed with the site
  esbuildOptions(options) {
    options.jsx = 'automatic';
  },
});
