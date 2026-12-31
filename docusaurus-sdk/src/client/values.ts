/**
 * DSL values <-> what the SDK's states hold, for the interpreter in the
 * browser (astro-sdk's client/dsl.ts does the same): a handler's argument, a
 * state's property read in a handler or a bubble, a property a handler writes.
 */
import { createGeoPoint, createGeoRectBounds, type GeoPoint, type MapCameraPosition } from '@mapconductor/js-sdk-core';
import { MapDslError, extraValue, toParam, type EvalContext, type Pos, type Value, type ValueType } from '@mapconductor/js-map-dsl';
import { iconOf } from './states';

export const geoValue = (p: { latitude: number; longitude: number; altitude?: number | null }): Value =>
  p.altitude ? { k: 'geo', lat: p.latitude, lng: p.longitude, alt: p.altitude } : { k: 'geo', lat: p.latitude, lng: p.longitude };

export function cameraValue(c: MapCameraPosition): Value {
  return { k: 'obj', name: 'MapCameraPosition', args: { position: geoValue(c.position), zoom: c.zoom, bearing: c.bearing, tilt: c.tilt } };
}

/**
 * A feature a data layer's onClick hands over (GeoJSON, KML): `feature.id` and
 * `feature.properties.<name>` (its text, number and true/false properties).
 */
export function featureValue(
  feature: { id?: string | number | null; sourceLayer?: string; properties?: Readonly<Record<string, unknown>> } | null,
): Value {
  if (!feature) return null;
  const properties: Record<string, Value> = {};
  for (const [name, v] of Object.entries(feature.properties ?? {})) {
    if (v === null || typeof v === 'string' || typeof v === 'boolean' || (typeof v === 'number' && Number.isFinite(v))) properties[name] = v;
  }
  const args: Record<string, Value> = { id: feature.id ?? null, properties: { k: 'obj', name: 'Feature.properties', args: properties } };
  if (feature.sourceLayer !== undefined) args.sourceLayer = feature.sourceLayer;
  return { k: 'obj', name: 'Feature', args };
}

/** A property of a state, as a DSL value. */
export function fromJs(js: unknown, type: ValueType | undefined): Value {
  if (js === null || js === undefined) return null;
  switch (type) {
    case 'geo': return geoValue(js as GeoPoint);
    case 'geoList': return { k: 'list', items: (js as GeoPoint[]).map(geoValue) };
    case 'holes': return { k: 'list', items: (js as GeoPoint[][]).map((ring) => fromJs(ring, 'geoList')) };
    case 'bounds': {
      const b = js as { southWest: GeoPoint | null; northEast: GeoPoint | null };
      return { k: 'obj', name: 'GeoRectBounds', args: { southWest: fromJs(b.southWest, 'geo'), northEast: fromJs(b.northEast, 'geo') } };
    }
    case 'color': return { k: 'color', css: String(js) };
    case 'animation': return { k: 'enum', ns: 'MarkerAnimation', name: String(js) };
    case 'extra': return extraValue(js);
    case 'string': case 'number': case 'int': case 'bool':
      return js as Value;
    default:
      throw new MapDslError(`A ${type ?? 'value'} cannot be read in the DSL`, null);
  }
}

/** A DSL value as a property of a state. */
export function toJs(value: Value, type: ValueType, pos: Pos, ctx: EvalContext): unknown {
  const param = toParam(value, type, pos, ctx);
  if (param === null) return null;
  type P = { latitude: number; longitude: number; altitude?: number };
  switch (type) {
    case 'geo': return createGeoPoint(param as P);
    case 'geoList': return (param as P[]).map(createGeoPoint);
    case 'holes': return (param as P[][]).map((ring) => ring.map(createGeoPoint));
    case 'bounds': {
      const b = param as { southWest: P; northEast: P };
      return createGeoRectBounds({ southWest: createGeoPoint(b.southWest), northEast: createGeoPoint(b.northEast) });
    }
    case 'icon': return iconOf(param);
    default: return param;
  }
}
