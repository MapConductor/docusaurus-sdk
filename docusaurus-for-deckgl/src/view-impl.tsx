import { useEffect } from 'react';
import { DeckGLMapView, useDeckGLMapViewState, DeckGLDesign } from '@mapconductor/react-for-deckgl';
import { createGeoPoint, createMapCameraPosition } from '@mapconductor/js-sdk-core';
import type { MapViewRendererProps } from '@mapconductor/docusaurus-sdk/client';

/** `DeckGLDesign.Name` of the block (dsl.ts) as @mapconductor/react-for-deckgl's design. */
function designOf(param: unknown) {
  const p = param as { $mc?: string; v?: string } | undefined;
  if (p?.$mc !== 'DeckGLDesign' || !p.v) return undefined;
  return (DeckGLDesign as unknown as Record<string, never>)[p.v];
}

/** `DeckGLMapView` of a block: @mapconductor/react-for-deckgl's `DeckGLMapView`, from the block's params. */
export default function MapView({ initial, onState, children, ...events }: MapViewRendererProps) {
  const camera = initial.cameraPosition as { position: { latitude: number; longitude: number; altitude?: number } } | undefined;
  const state = useDeckGLMapViewState({
    mapDesignType: designOf(initial.mapDesignType),
    cameraPosition: camera ? createMapCameraPosition({ ...camera, position: createGeoPoint(camera.position) } as never) : undefined,
  } as never);
  useEffect(() => onState?.(state as never), [state, onState]);
  return (
    <DeckGLMapView
      state={state as never}
      onMapClick={events.onMapClick}
      onMapLongClick={events.onMapLongClick}
      onCameraMoveStart={events.onCameraMoveStart}
      onCameraMoveEnd={events.onCameraMoveEnd}
      onMapLoaded={events.onMapLoaded ? () => events.onMapLoaded?.() : undefined}
    >
      {children}
    </DeckGLMapView>
  );
}
