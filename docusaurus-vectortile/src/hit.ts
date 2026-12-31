/**
 * The feature of a style's GeoPackage sources a click hits, as js-vectortile's
 * `geoPackageFeatureAt` (not in the published 0.6 yet): the style's layers
 * from the top, each table once, `visibility: none` skipped, the last row hit
 * wins. The geometry test is js-sdk-core's `geoPackageGeometryHit` (same
 * function on Android and iOS): pixels of a Web Mercator world `256 * 2^zoom`.
 */
import { GeoPackage, type GeoPackageGeometry, type GeoPackagePosition } from '@mapconductor/js-sdk-core';
import type { StyleDocument } from './style';

const SCHEME = 'geopackage://';
/** Pixels around a click that still hit a feature (js-vectortile's VECTOR_TILE_CLICK_TOLERANCE_PX). */
export const CLICK_TOLERANCE_PX = 8;

export interface VectorTileFeature {
  sourceLayer: string;
  id: string | number | null;
  properties: Record<string, unknown>;
}

const opened = new Map<string, Promise<GeoPackage>>();
const openGeoPackage = (location: string) => {
  let p = opened.get(location);
  if (!p) {
    p = GeoPackage.open(location);
    opened.set(location, p);
  }
  return p;
};

export async function geoPackageFeatureAt(style: StyleDocument, longitude: number, latitude: number, zoom: number): Promise<VectorTileFeature | null> {
  const sources = style.sources ?? {};
  const seen = new Set<string>();
  for (const layer of [...(style.layers ?? [])].reverse()) {
    const name = layer.source;
    const table = layer['source-layer'];
    if (typeof name !== 'string' || typeof table !== 'string') continue;
    if (layer.layout?.visibility === 'none') continue;
    const url = sources[name]?.url;
    if (sources[name]?.type !== 'vector' || typeof url !== 'string' || !url.startsWith(SCHEME)) continue;
    const location = new URL(url.slice(SCHEME.length), location0()).href;
    const key = `${location}\u0000${table.toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const gpkg = await openGeoPackage(location);
    const content = gpkg.featureTables().find((t) => t.tableName.toLowerCase() === table.toLowerCase());
    if (!content) continue;
    const featureTable = await gpkg.featureTable(content.tableName);
    const near = await featureTable.features(clickBox(longitude, latitude, zoom, CLICK_TOLERANCE_PX));
    const hits = near.filter((f) => f.geometry && geometryHit(f.geometry as GeoPackageGeometry, longitude, latitude, zoom, CLICK_TOLERANCE_PX));
    const top = hits[hits.length - 1];
    if (top) return { sourceLayer: content.tableName, id: (top as { id?: string | number | null }).id ?? null, properties: { ...(top.properties ?? {}) } };
  }
  return null;
}

const location0 = () => (typeof location === 'undefined' ? 'http://localhost/' : location.href);

const MAX_LATITUDE = 85.05112878;
const mercatorX = (longitude: number, world: number) => ((longitude + 180) / 360) * world;
function mercatorY(latitude: number, world: number): number {
  const lat = (Math.max(-MAX_LATITUDE, Math.min(MAX_LATITUDE, latitude)) * Math.PI) / 180;
  return ((1 - Math.log(Math.tan(lat) + 1 / Math.cos(lat)) / Math.PI) / 2) * world;
}
function latitudeOf(y: number, world: number): number {
  const n = Math.PI * (1 - (2 * y) / world);
  return (Math.atan(Math.sinh(n)) * 180) / Math.PI;
}

/** The degrees `tolerancePx` covers around a point at `zoom`: the box a click searches. */
function clickBox(longitude: number, latitude: number, zoom: number, tolerancePx: number) {
  const world = 256 * Math.pow(2, zoom);
  const x = mercatorX(longitude, world);
  const y = mercatorY(latitude, world);
  return {
    west: ((x - tolerancePx) / world) * 360 - 180,
    east: ((x + tolerancePx) / world) * 360 - 180,
    north: latitudeOf(y - tolerancePx, world),
    south: latitudeOf(y + tolerancePx, world),
  };
}

const distanceSquared = (a: [number, number], b: [number, number]) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
function segmentDistanceSquared(p: [number, number], a: [number, number], b: [number, number]): number {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const length = dx * dx + dy * dy;
  const t = length === 0 ? 0 : Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / length));
  return distanceSquared(p, [a[0] + t * dx, a[1] + t * dy]);
}
function inRing(p: [number, number], ring: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i]!;
    const [xj, yj] = ring[j]!;
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** A polygon inside (not in a hole) or near its outline; a line or a point near it. */
function geometryHit(geometry: GeoPackageGeometry, longitude: number, latitude: number, zoom: number, tolerancePx: number): boolean {
  const world = 256 * Math.pow(2, zoom);
  const project = ([x, y]: GeoPackagePosition): [number, number] => [mercatorX(x, world), mercatorY(y, world)];
  const at = project([longitude, latitude] as GeoPackagePosition);
  const tolerance = tolerancePx * tolerancePx;
  const nearPoint = (p: GeoPackagePosition) => distanceSquared(at, project(p)) <= tolerance;
  const nearLine = (line: GeoPackagePosition[]) => {
    for (let i = 1; i < line.length; i++) {
      if (segmentDistanceSquared(at, project(line[i - 1]!), project(line[i]!)) <= tolerance) return true;
    }
    return line.length === 1 && nearPoint(line[0]!);
  };
  const inPolygon = (rings: GeoPackagePosition[][]) => {
    if (rings.length === 0) return false;
    if (rings.some(nearLine)) return true;
    let inside = false;
    for (const ring of rings) if (inRing(at, ring.map(project))) inside = !inside;
    return inside;
  };
  switch (geometry.type) {
    case 'Point': return nearPoint(geometry.coordinates);
    case 'MultiPoint': return geometry.coordinates.some(nearPoint);
    case 'LineString': return nearLine(geometry.coordinates);
    case 'MultiLineString': return geometry.coordinates.some(nearLine);
    case 'Polygon': return inPolygon(geometry.coordinates);
    case 'MultiPolygon': return geometry.coordinates.some(inPolygon);
    case 'GeometryCollection': return geometry.geometries.some((part) => geometryHit(part, longitude, latitude, zoom, tolerancePx));
    default: return false;
  }
}
