import { useEffect } from 'react';
import { GoogleMapView2D, useGoogleMapViewState, GoogleMapDesign } from '@mapconductor/react-for-googlemaps';
import { createGeoPoint, createMapCameraPosition } from '@mapconductor/js-sdk-core';
import type { MapViewRendererProps } from '@mapconductor/docusaurus-sdk/client';

/** `GoogleMapDesign.Name` of the block (dsl.ts) as @mapconductor/react-for-googlemaps's design. */
function designOf(param: unknown) {
  const p = param as { $mc?: string; v?: string } | undefined;
  if (p?.$mc !== 'GoogleMapDesign' || !p.v) return undefined;
  return (GoogleMapDesign as unknown as Record<string, never>)[p.v];
}

/** `GoogleMapView2D` of a block: @mapconductor/react-for-googlemaps's `GoogleMapView2D`, from the block's params. */
export default function MapView({ initial, onState, children, ...events }: MapViewRendererProps) {
  const camera = initial.cameraPosition as { position: { latitude: number; longitude: number; altitude?: number } } | undefined;
  const state = useGoogleMapViewState({
    apiKey: initial.apiKey as string | undefined,
    mapDesignType: designOf(initial.mapDesignType),
    cameraPosition: camera ? createMapCameraPosition({ ...camera, position: createGeoPoint(camera.position) } as never) : undefined,
  } as never);
  useEffect(() => onState?.(state as never), [state, onState]);
  return (
    <GoogleMapView2D
      state={state as never}
      onMapClick={events.onMapClick}
      onMapLongClick={events.onMapLongClick}
      onCameraMoveStart={events.onCameraMoveStart}
      onCameraMoveEnd={events.onCameraMoveEnd}
      onMapLoaded={events.onMapLoaded ? () => events.onMapLoaded?.() : undefined}
    >
      {children}
    </GoogleMapView2D>
  );
}
