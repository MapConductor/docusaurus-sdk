import { useEffect } from 'react';
import { MapBoxMapView, useMapboxViewState, MapboxDesign } from '@mapconductor/react-for-mapbox';
import '@mapconductor/react-for-mapbox/style.css';
import { createGeoPoint, createMapCameraPosition } from '@mapconductor/js-sdk-core';
import type { MapViewRendererProps } from '@mapconductor/docusaurus-sdk/client';

/** `MapboxMapDesign.Name` of the block (dsl.ts) as @mapconductor/react-for-mapbox's design. */
function designOf(param: unknown) {
  const p = param as { $mc?: string; v?: string } | undefined;
  if (p?.$mc !== 'MapboxMapDesign' || !p.v) return undefined;
  return (MapboxDesign as unknown as Record<string, never>)[p.v];
}

/** `MapboxMapView` of a block: @mapconductor/react-for-mapbox's `MapBoxMapView`, from the block's params. */
export default function MapView({ initial, onState, children, ...events }: MapViewRendererProps) {
  const camera = initial.cameraPosition as { position: { latitude: number; longitude: number; altitude?: number } } | undefined;
  const state = useMapboxViewState({
    accessToken: initial.accessToken as string | undefined,
    mapDesignType: designOf(initial.mapDesignType),
    cameraPosition: camera ? createMapCameraPosition({ ...camera, position: createGeoPoint(camera.position) } as never) : undefined,
  } as never);
  useEffect(() => onState?.(state as never), [state, onState]);
  return (
    <MapBoxMapView
      state={state as never}
      onMapClick={events.onMapClick}
      onMapLongClick={events.onMapLongClick}
      onCameraMoveStart={events.onCameraMoveStart}
      onCameraMoveEnd={events.onCameraMoveEnd}
      onMapLoaded={events.onMapLoaded ? () => events.onMapLoaded?.() : undefined}
    >
      {children}
    </MapBoxMapView>
  );
}
