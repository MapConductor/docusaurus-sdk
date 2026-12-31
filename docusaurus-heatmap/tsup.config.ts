import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {"dsl": "src/dsl.ts", "overlay": "src/overlay.tsx"},
  format: ['esm'],
  dts: true,
  target: 'es2020',
  clean: true,
  external: ['react', 'react/jsx-runtime', /^@mapconductor\//],
  esbuildOptions(options) {
    options.jsx = 'automatic';
  },
});
