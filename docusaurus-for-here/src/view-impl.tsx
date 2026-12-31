import { useEffect, useState } from 'react';
import { HereMapView2D, useHereViewState, HereMapDesign } from '@mapconductor/react-for-here';
import { loadHere } from './here';
import { createGeoPoint, createMapCameraPosition } from '@mapconductor/js-sdk-core';
import type { MapViewRendererProps } from '@mapconductor/docusaurus-sdk/client';

/** `HereMapDesign.Name` of the block (dsl.ts) as @mapconductor/react-for-here's design. */
function designOf(param: unknown) {
  const p = param as { $mc?: string; v?: string } | undefined;
  if (p?.$mc !== 'HereMapDesign' || !p.v) return undefined;
  return (HereMapDesign as unknown as Record<string, never>)[p.v];
}

/** The HERE platform of the key, once HERE Maps API for JavaScript (the `H` global) has loaded. */
function useHerePlatform(apiKey: string | undefined): unknown {
  const [platform, setPlatform] = useState<unknown>(null);
  useEffect(() => {
    let live = true;
    if (!apiKey) return;
    void loadHere().then(() => {
      const H = (globalThis as unknown as { H: { service: { Platform: new (o: { apikey: string }) => unknown } } }).H;
      if (live) setPlatform(new H.service.Platform({ apikey: apiKey }));
    });
    return () => {
      live = false;
    };
  }, [apiKey]);
  return platform;
}

/** `HereMapView` of a block: @mapconductor/react-for-here's `HereMapView2D`, from the block's params. */
export default function MapView({ initial, onState, children, ...events }: MapViewRendererProps) {
  const camera = initial.cameraPosition as { position: { latitude: number; longitude: number; altitude?: number } } | undefined;
  const state = useHereViewState({
    mapDesignType: designOf(initial.mapDesignType),
    cameraPosition: camera ? createMapCameraPosition({ ...camera, position: createGeoPoint(camera.position) } as never) : undefined,
  } as never);
  useEffect(() => onState?.(state as never), [state, onState]);
  const platform = useHerePlatform(initial.apiKey as string | undefined);
  if (!platform) return null;
  return (
    <HereMapView2D
      state={state as never}
      platform={platform}
      onMapClick={events.onMapClick}
      onMapLongClick={events.onMapLongClick}
      onCameraMoveStart={events.onCameraMoveStart}
      onCameraMoveEnd={events.onCameraMoveEnd}
      onMapLoaded={events.onMapLoaded ? () => events.onMapLoaded?.() : undefined}
    >
      {children}
    </HereMapView2D>
  );
}
