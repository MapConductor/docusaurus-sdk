import { useEffect } from 'react';
import { LeafletMapView, useLeafletMapViewState, LeafletDesign } from '@mapconductor/react-for-leaflet';
import '@mapconductor/react-for-leaflet/style.css';
import { createGeoPoint, createMapCameraPosition } from '@mapconductor/js-sdk-core';
import type { MapViewRendererProps } from '@mapconductor/docusaurus-sdk/client';

/** `LeafletDesign.Name` of the block (dsl.ts) as @mapconductor/react-for-leaflet's design. */
function designOf(param: unknown) {
  const p = param as { $mc?: string; v?: string } | undefined;
  if (p?.$mc !== 'LeafletDesign' || !p.v) return undefined;
  return (LeafletDesign as unknown as Record<string, never>)[p.v];
}

/** `LeafletMapView` of a block: @mapconductor/react-for-leaflet's `LeafletMapView`, from the block's params. */
export default function MapView({ initial, onState, children, ...events }: MapViewRendererProps) {
  const camera = initial.cameraPosition as { position: { latitude: number; longitude: number; altitude?: number } } | undefined;
  const state = useLeafletMapViewState({
    mapDesignType: designOf(initial.mapDesignType),
    cameraPosition: camera ? createMapCameraPosition({ ...camera, position: createGeoPoint(camera.position) } as never) : undefined,
  } as never);
  useEffect(() => onState?.(state as never), [state, onState]);
  return (
    <LeafletMapView
      state={state as never}
      onMapClick={events.onMapClick}
      onMapLongClick={events.onMapLongClick}
      onCameraMoveStart={events.onCameraMoveStart}
      onCameraMoveEnd={events.onCameraMoveEnd}
      onMapLoaded={events.onMapLoaded ? () => events.onMapLoaded?.() : undefined}
    >
      {children}
    </LeafletMapView>
  );
}
