import { useEffect } from 'react';
import './maplibre-worker';
import { MapTilerMapView2D, useMapTilerViewState, MapTilerDesign } from '@mapconductor/react-for-maptiler';
import '@mapconductor/react-for-maptiler/style.css';
import { createGeoPoint, createMapCameraPosition } from '@mapconductor/js-sdk-core';
import type { MapViewRendererProps } from '@mapconductor/docusaurus-sdk/client';

/** `MapTilerDesign.Name` of the block (dsl.ts) as @mapconductor/react-for-maptiler's design. */
function designOf(param: unknown) {
  const p = param as { $mc?: string; v?: string } | undefined;
  if (p?.$mc !== 'MapTilerDesign' || !p.v) return undefined;
  return (MapTilerDesign as unknown as Record<string, never>)[p.v];
}

/** `MapTilerMapView2D` of a block: @mapconductor/react-for-maptiler's `MapTilerMapView2D`, from the block's params. */
export default function MapView({ initial, onState, children, ...events }: MapViewRendererProps) {
  const camera = initial.cameraPosition as { position: { latitude: number; longitude: number; altitude?: number } } | undefined;
  const state = useMapTilerViewState({
    apiKey: initial.apiKey as string | undefined,
    mapDesignType: designOf(initial.mapDesignType),
    cameraPosition: camera ? createMapCameraPosition({ ...camera, position: createGeoPoint(camera.position) } as never) : undefined,
  } as never);
  useEffect(() => onState?.(state as never), [state, onState]);
  return (
    <MapTilerMapView2D
      state={state as never}
      onMapClick={events.onMapClick}
      onMapLongClick={events.onMapLongClick}
      onCameraMoveStart={events.onCameraMoveStart}
      onCameraMoveEnd={events.onCameraMoveEnd}
      onMapLoaded={events.onMapLoaded ? () => events.onMapLoaded?.() : undefined}
    >
      {children}
    </MapTilerMapView2D>
  );
}
