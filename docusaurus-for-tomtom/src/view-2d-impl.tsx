import { useEffect } from 'react';
import './maplibre-worker';
import { TomTomMapView2D, useTomTomViewState, TomTomDesign } from '@mapconductor/react-for-tomtom';
import { createGeoPoint, createMapCameraPosition } from '@mapconductor/js-sdk-core';
import type { MapViewRendererProps } from '@mapconductor/docusaurus-sdk/client';

/** `TomTomMapDesign.Name` of the block (dsl.ts) as @mapconductor/react-for-tomtom's design. */
function designOf(param: unknown) {
  const p = param as { $mc?: string; v?: string } | undefined;
  if (p?.$mc !== 'TomTomMapDesign' || !p.v) return undefined;
  return (TomTomDesign as unknown as Record<string, never>)[p.v];
}

/** `TomTomMapView2D` of a block: @mapconductor/react-for-tomtom's `TomTomMapView2D`, from the block's params. */
export default function MapView({ initial, onState, children, ...events }: MapViewRendererProps) {
  const camera = initial.cameraPosition as { position: { latitude: number; longitude: number; altitude?: number } } | undefined;
  const state = useTomTomViewState({
    apiKey: initial.apiKey as string | undefined,
    mapDesignType: designOf(initial.mapDesignType),
    cameraPosition: camera ? createMapCameraPosition({ ...camera, position: createGeoPoint(camera.position) } as never) : undefined,
  } as never);
  useEffect(() => onState?.(state as never), [state, onState]);
  return (
    <TomTomMapView2D
      state={state as never}
      onMapClick={events.onMapClick}
      onMapLongClick={events.onMapLongClick}
      onCameraMoveStart={events.onCameraMoveStart}
      onCameraMoveEnd={events.onCameraMoveEnd}
      onMapLoaded={events.onMapLoaded ? () => events.onMapLoaded?.() : undefined}
    >
      {children}
    </TomTomMapView2D>
  );
}
