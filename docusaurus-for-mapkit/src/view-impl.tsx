import { useEffect } from 'react';
import { MapKitMapView, useMapKitViewState, MapKitMapDesign } from '@mapconductor/react-for-mapkit';
import { createGeoPoint, createMapCameraPosition } from '@mapconductor/js-sdk-core';
import type { MapViewRendererProps } from '@mapconductor/docusaurus-sdk/client';

/** `MapKitMapDesign.Name` of the block (dsl.ts) as @mapconductor/react-for-mapkit's design. */
function designOf(param: unknown) {
  const p = param as { $mc?: string; v?: string } | undefined;
  if (p?.$mc !== 'MapKitMapDesign' || !p.v) return undefined;
  return (MapKitMapDesign as unknown as Record<string, never>)[p.v];
}

/** `MapKitMapView` of a block: @mapconductor/react-for-mapkit's `MapKitMapView`, from the block's params. */
export default function MapView({ initial, onState, children, ...events }: MapViewRendererProps) {
  const camera = initial.cameraPosition as { position: { latitude: number; longitude: number; altitude?: number } } | undefined;
  const state = useMapKitViewState({
    token: initial.token as string | undefined,
    mapDesignType: designOf(initial.mapDesignType),
    cameraPosition: camera ? createMapCameraPosition({ ...camera, position: createGeoPoint(camera.position) } as never) : undefined,
  } as never);
  useEffect(() => onState?.(state as never), [state, onState]);
  return (
    <MapKitMapView
      state={state as never}
      onMapClick={events.onMapClick}
      onMapLongClick={events.onMapLongClick}
      onCameraMoveStart={events.onCameraMoveStart}
      onCameraMoveEnd={events.onCameraMoveEnd}
      onMapLoaded={events.onMapLoaded ? () => events.onMapLoaded?.() : undefined}
    >
      {children}
    </MapKitMapView>
  );
}
