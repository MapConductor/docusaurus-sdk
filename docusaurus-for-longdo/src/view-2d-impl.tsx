import { useEffect } from 'react';
import { LongdoMapView2D, useLongdoViewState, LongdoDesign } from '@mapconductor/react-for-longdo';
import { createGeoPoint, createMapCameraPosition } from '@mapconductor/js-sdk-core';
import type { MapViewRendererProps } from '@mapconductor/docusaurus-sdk/client';

/** `LongdoDesign.Name` of the block (dsl.ts) as @mapconductor/react-for-longdo's design. */
function designOf(param: unknown) {
  const p = param as { $mc?: string; v?: string } | undefined;
  if (p?.$mc !== 'LongdoDesign' || !p.v) return undefined;
  return (LongdoDesign as unknown as Record<string, never>)[p.v];
}

/** `LongdoMapView2D` of a block: @mapconductor/react-for-longdo's `LongdoMapView2D`, from the block's params. */
export default function MapView({ initial, onState, children, ...events }: MapViewRendererProps) {
  const camera = initial.cameraPosition as { position: { latitude: number; longitude: number; altitude?: number } } | undefined;
  const state = useLongdoViewState({
    apiKey: initial.apiKey as string | undefined,
    mapDesignType: designOf(initial.mapDesignType),
    cameraPosition: camera ? createMapCameraPosition({ ...camera, position: createGeoPoint(camera.position) } as never) : undefined,
  } as never);
  useEffect(() => onState?.(state as never), [state, onState]);
  return (
    <LongdoMapView2D
      state={state as never}
      onMapClick={events.onMapClick}
      onMapLongClick={events.onMapLongClick}
      onCameraMoveStart={events.onCameraMoveStart}
      onCameraMoveEnd={events.onCameraMoveEnd}
      onMapLoaded={events.onMapLoaded ? () => events.onMapLoaded?.() : undefined}
    >
      {children}
    </LongdoMapView2D>
  );
}
