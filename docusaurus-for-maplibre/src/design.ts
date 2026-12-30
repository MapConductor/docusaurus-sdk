import { MapLibreDesign } from '@mapconductor/react-for-maplibre';

/** An encoded design (dsl.ts) as react-for-maplibre's: a built-in one as the same object. */
export function designOf(param: unknown): MapLibreDesign | undefined {
  const p = param as { $mc?: string; v?: { id: string; styleJsonURL: string | object; attributionRules?: [] } } | undefined;
  if (p?.$mc !== 'MapLibreDesign' || !p.v) return undefined;
  for (const value of Object.values(MapLibreDesign)) {
    if (value instanceof MapLibreDesign && value.id === p.v.id && JSON.stringify(value.styleJsonURL) === JSON.stringify(p.v.styleJsonURL)) return value;
  }
  return new MapLibreDesign(p.v.id, p.v.styleJsonURL as never, p.v.attributionRules ?? []);
}
