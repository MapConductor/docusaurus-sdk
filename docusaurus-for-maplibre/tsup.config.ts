import { defineConfig } from 'tsup';

export default defineConfig({
  entry: { dsl: 'src/dsl.ts', view: 'src/view.tsx', 'view-2d': 'src/view-2d.tsx' },
  format: ['esm'],
  dts: true,
  target: 'es2020',
  clean: true,
  external: ['react', 'react/jsx-runtime', /^@mapconductor\//],
  esbuildOptions(options) {
    options.jsx = 'automatic';
  },
});
