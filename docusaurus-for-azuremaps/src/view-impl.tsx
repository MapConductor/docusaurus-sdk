import { useEffect } from 'react';
import { AzureMapsMapView, useAzureMapsViewState, AzureMapsDesign } from '@mapconductor/react-for-azuremaps';
import '@mapconductor/react-for-azuremaps/style.css';
import { createGeoPoint, createMapCameraPosition } from '@mapconductor/js-sdk-core';
import type { MapViewRendererProps } from '@mapconductor/docusaurus-sdk/client';

/** `AzureMapsDesign.Name` of the block (dsl.ts) as @mapconductor/react-for-azuremaps's design. */
function designOf(param: unknown) {
  const p = param as { $mc?: string; v?: string } | undefined;
  if (p?.$mc !== 'AzureMapsDesign' || !p.v) return undefined;
  return (AzureMapsDesign as unknown as Record<string, never>)[p.v];
}

/** `AzureMapsMapView` of a block: @mapconductor/react-for-azuremaps's `AzureMapsMapView`, from the block's params. */
export default function MapView({ initial, onState, children, ...events }: MapViewRendererProps) {
  const camera = initial.cameraPosition as { position: { latitude: number; longitude: number; altitude?: number } } | undefined;
  const state = useAzureMapsViewState({
    subscriptionKey: initial.subscriptionKey as string | undefined,
    mapDesignType: designOf(initial.mapDesignType),
    cameraPosition: camera ? createMapCameraPosition({ ...camera, position: createGeoPoint(camera.position) } as never) : undefined,
  } as never);
  useEffect(() => onState?.(state as never), [state, onState]);
  return (
    <AzureMapsMapView
      state={state as never}
      onMapClick={events.onMapClick}
      onMapLongClick={events.onMapLongClick}
      onCameraMoveStart={events.onCameraMoveStart}
      onCameraMoveEnd={events.onCameraMoveEnd}
      onMapLoaded={events.onMapLoaded ? () => events.onMapLoaded?.() : undefined}
    >
      {children}
    </AzureMapsMapView>
  );
}
