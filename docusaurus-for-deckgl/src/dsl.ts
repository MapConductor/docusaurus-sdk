/**
 * `@mapconductor/docusaurus-for-deckgl/dsl`: the map views of ```mapconductor blocks. The
 * remark plugin finds this entry through the `mapconductor.docusaurus` field of
 * package.json. Data only (no map SDK at build time): a design is written as
 * `DeckGLDesign.Standard` and carried by its name (design.ts).
 */
import type { DslModule, MapViewDefinition } from '@mapconductor/docusaurus-sdk/dsl';

/** The design constants of @mapconductor/react-for-deckgl's `DeckGLDesign`. */
const NAMES = ["Standard", "Satellite", "Dark", "Light", "None"];
const designs: Record<string, unknown> = Object.fromEntries(NAMES.map((name) => [name, { $mc: 'DeckGLDesign', v: name }]));

export const mapViews: MapViewDefinition[] = [
  { name: 'DeckGLMapView', tag: 'DeckGLMapView', client: '@mapconductor/docusaurus-for-deckgl/view', designs: { namespace: 'DeckGLDesign', values: designs } },
];

export default { mapViews } satisfies DslModule;
