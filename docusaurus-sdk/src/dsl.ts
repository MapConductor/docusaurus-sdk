/**
 * `@mapconductor/docusaurus-sdk/dsl`: what a provider or extension package
 * describes for ```mapconductor blocks (MAP_DSL.md in astro-sdk). The same
 * definitions as astro-sdk's, with `client` naming the module the page imports:
 * for a map view, a React component that draws it (`MapViewRendererProps`).
 * A package says where its definitions are with the package.json field
 * `"mapconductor": { "docusaurus": "./dsl" }`.
 */
export type { DslModule, ElementDef, EventArg, MapViewDefinition, ValueType } from '@mapconductor/js-map-dsl';
export type { MapViewRendererProps, ElementRendererProps } from './client/types';
