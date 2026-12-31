/**
 * A block's elements as the states react-sdk's components take
 * (`<Marker state>`, `<Circle state>`, …). `create` is what astro-sdk's
 * overlay elements do with their params (the same defaults), `sync` puts the
 * block's params into a state kept across renders: what the block says wins
 * over what the map changed (a drag), as in astro-sdk.
 */
import {
  ColorDefaultIcon,
  DEFAULT_RASTER_LAYER_USER_AGENT,
  ImageIcon,
  createCircleState,
  createGeoPoint,
  createGeoRectBounds,
  createGroundImageState,
  createMarkerState,
  createPolygonState,
  createPolylineState,
  createRasterLayerState,
  createRectangleState,
  type CircleState,
  type GeoPoint,
  type GeoRectBounds,
  type GroundImageState,
  type MarkerIcon,
  type MarkerState,
  type PolygonState,
  type PolylineState,
  type RasterLayerState,
  type RectangleState,
} from '@mapconductor/js-sdk-core';

type Params = Record<string, any>;
type LatLng = { latitude: number; longitude: number; altitude?: number };

export const point = (p: LatLng): GeoPoint => createGeoPoint(p);
const points = (ps: LatLng[]): GeoPoint[] => ps.map(point);
const bounds = (b: { southWest: LatLng; northEast: LatLng }): GeoRectBounds =>
  createGeoRectBounds({ southWest: point(b.southWest), northEast: point(b.northEast) });

/**
 * The rectangle's ring, as js-sdk-core's `boundsRing` (not in the published
 * 0.5 yet): north-east, south-east, south-west, north-west, north-east.
 */
function boundsRing(b: GeoRectBounds): GeoPoint[] | null {
  const ne = b.northEast;
  const sw = b.southWest;
  if (!ne || !sw) return null;
  return [ne, point({ latitude: sw.latitude, longitude: ne.longitude }), sw, point({ latitude: ne.latitude, longitude: sw.longitude }), ne];
}

const sameValue = (a: unknown, b: unknown): boolean => {
  if (a === b) return true;
  const eq = (a as { equals?: (o: unknown) => boolean } | null)?.equals;
  if (typeof eq === 'function') return eq.call(a, b);
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => sameValue(x, b[i]));
  return false;
};

/**
 * Copies the block's properties into the state kept across renders, only those
 * that changed (as js-sdk-core's `syncXxxState`, not in the published 0.5 yet):
 * an unchanged property is not set, so the overlay is not drawn again for it.
 */
function syncer<S>(props: (keyof S)[]): (target: S, source: S) => void {
  return (target, source) => {
    for (const p of props) {
      if (!sameValue(target[p], source[p])) target[p] = source[p];
    }
  };
}

/** An encoded icon (`{ $mc, v }`, what js-map-dsl writes) as the SDK's icon. */
export function iconOf(param: unknown): MarkerIcon | null {
  const p = param as { $mc?: string; v?: unknown[] } | null;
  if (!p?.$mc) return null;
  if (p.$mc === 'ColorDefaultIcon') return new ColorDefaultIcon(p.v![0] as never);
  if (p.$mc === 'ImageIcon') return new ImageIcon(p.v![0] as string, p.v![1] as never);
  return null;
}

export interface Kind<S> {
  create(params: Params): S;
  sync(target: S, source: S): void;
}

export const kinds: Record<string, Kind<any>> = {
  Marker: {
    create: (p): MarkerState =>
      createMarkerState({
        position: point(p.position),
        id: p.id,
        zIndex: p.zIndex ?? null,
        clickable: p.clickable ?? true,
        draggable: p.draggable ?? false,
        icon: iconOf(p.icon),
        animation: p.animation ?? null,
        extra: p.extra ?? null,
      }),
    sync: syncer<MarkerState>(['position', 'icon', 'animation', 'clickable', 'draggable', 'zIndex', 'extra']),
  } satisfies Kind<MarkerState>,
  Circle: {
    create: (p): CircleState =>
      createCircleState({
        center: point(p.center),
        radiusMeters: p.radiusMeters,
        id: p.id,
        strokeColor: p.strokeColor ?? '#FF0000',
        strokeWidth: p.strokeWidth ?? 1,
        fillColor: p.fillColor ?? 'rgba(255,255,255,0.5)',
        zIndex: p.zIndex ?? null,
        geodesic: p.geodesic ?? true,
        clickable: p.clickable ?? true,
      }),
    sync: syncer<CircleState>(['center', 'radiusMeters', 'strokeColor', 'strokeWidth', 'fillColor', 'zIndex', 'geodesic', 'clickable']),
  } satisfies Kind<CircleState>,
  Polyline: {
    create: (p): PolylineState =>
      createPolylineState({
        points: p.points ? points(p.points) : p.bounds ? (boundsRing(bounds(p.bounds)) ?? []) : [],
        id: p.id,
        strokeColor: p.strokeColor ?? '#000000',
        strokeWidth: p.strokeWidth ?? 1,
        geodesic: p.geodesic ?? false,
        clickable: p.clickable ?? true,
        zIndex: p.zIndex ?? 0,
      }),
    sync: syncer<PolylineState>(['points', 'strokeColor', 'strokeWidth', 'geodesic', 'clickable', 'zIndex']),
  } satisfies Kind<PolylineState>,
  Polygon: {
    create: (p): PolygonState =>
      createPolygonState({
        points: p.points ? points(p.points) : p.bounds ? (boundsRing(bounds(p.bounds)) ?? []) : [],
        holes: p.points ? (p.holes ?? []).map(points) : [],
        id: p.id,
        strokeColor: p.strokeColor ?? '#000000',
        strokeWidth: p.strokeWidth ?? 1,
        fillColor: p.fillColor ?? 'transparent',
        geodesic: p.geodesic ?? false,
        clickable: p.clickable ?? true,
        zIndex: p.zIndex ?? 0,
      }),
    sync: syncer<PolygonState>(['points', 'holes', 'strokeColor', 'strokeWidth', 'fillColor', 'geodesic', 'clickable', 'zIndex']),
  } satisfies Kind<PolygonState>,
  Rectangle: {
    create: (p): RectangleState =>
      createRectangleState({
        bounds: bounds(p.bounds),
        id: p.id,
        strokeColor: p.strokeColor,
        strokeWidth: p.strokeWidth,
        fillColor: p.fillColor,
        clickable: p.clickable,
        zIndex: p.zIndex,
      }),
    sync: (t: RectangleState, s: RectangleState) => {
      t.bounds = s.bounds;
      if (t.strokeColor !== s.strokeColor) t.strokeColor = s.strokeColor;
      if (t.strokeWidth !== s.strokeWidth) t.strokeWidth = s.strokeWidth;
      if (t.fillColor !== s.fillColor) t.fillColor = s.fillColor;
      if (t.clickable !== s.clickable) t.clickable = s.clickable;
      if (t.zIndex !== s.zIndex) t.zIndex = s.zIndex;
    },
  } satisfies Kind<RectangleState>,
  GroundImage: {
    create: (p): GroundImageState =>
      createGroundImageState({
        bounds: bounds(p.bounds),
        imageUrl: p.imageUrl,
        opacity: p.opacity ?? 1,
        id: p.id,
        clickable: p.clickable ?? true,
      } as never),
    sync: (t: GroundImageState, s: GroundImageState) => {
      if (!t.bounds.equals(s.bounds)) t.bounds = s.bounds;
      if (t.imageUrl !== s.imageUrl) t.imageUrl = s.imageUrl;
      if (t.opacity !== s.opacity) t.opacity = s.opacity;
      if (t.clickable !== s.clickable) t.clickable = s.clickable;
    },
  } satisfies Kind<GroundImageState>,
  RasterLayer: {
    create: (p): RasterLayerState =>
      createRasterLayerState({
        source: p.source,
        opacity: p.opacity ?? 1.0,
        visible: p.visible ?? true,
        zIndex: p.zIndex ?? 0,
        userAgent: DEFAULT_RASTER_LAYER_USER_AGENT,
        id: p.id,
      }),
    sync: (t: RasterLayerState, s: RasterLayerState) => {
      if (JSON.stringify(t.source) !== JSON.stringify(s.source)) t.source = s.source;
      if (t.opacity !== s.opacity) t.opacity = s.opacity;
      if (t.visible !== s.visible) t.visible = s.visible;
      if (t.zIndex !== s.zIndex) t.zIndex = s.zIndex;
    },
  } satisfies Kind<RasterLayerState>,
};
