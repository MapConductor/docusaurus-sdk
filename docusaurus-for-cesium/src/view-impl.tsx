import { useEffect } from 'react';
import { CesiumMapView, useCesiumMapViewState, CesiumDesign } from '@mapconductor/react-for-cesium';
import '@mapconductor/react-for-cesium/style.css';
import { createGeoPoint, createMapCameraPosition } from '@mapconductor/js-sdk-core';
import './cesium-base';
import type { MapViewRendererProps } from '@mapconductor/docusaurus-sdk/client';

/** `CesiumDesign.Name` of the block (dsl.ts) as @mapconductor/react-for-cesium's design. */
function designOf(param: unknown) {
  const p = param as { $mc?: string; v?: string } | undefined;
  if (p?.$mc !== 'CesiumDesign' || !p.v) return undefined;
  return (CesiumDesign as unknown as Record<string, never>)[p.v];
}

/** `CesiumMapView` of a block: @mapconductor/react-for-cesium's `CesiumMapView`, from the block's params. */
export default function MapView({ initial, onState, children, ...events }: MapViewRendererProps) {
  const camera = initial.cameraPosition as { position: { latitude: number; longitude: number; altitude?: number } } | undefined;
  const state = useCesiumMapViewState({
    mapDesignType: designOf(initial.mapDesignType),
    cameraPosition: camera ? createMapCameraPosition({ ...camera, position: createGeoPoint(camera.position) } as never) : undefined,
  } as never);
  useEffect(() => onState?.(state as never), [state, onState]);
  return (
    <CesiumMapView
      state={state as never}
      onMapClick={events.onMapClick}
      onMapLongClick={events.onMapLongClick}
      onCameraMoveStart={events.onCameraMoveStart}
      onCameraMoveEnd={events.onCameraMoveEnd}
      onMapLoaded={events.onMapLoaded ? () => events.onMapLoaded?.() : undefined}
    >
      {children}
    </CesiumMapView>
  );
}
