import type { ReactNode } from 'react';
import type { GeoPoint, MapCameraPosition, MapViewStateInterface, MapDesignTypeInterface } from '@mapconductor/js-sdk-core';

type AnyState = MapViewStateInterface<MapDesignTypeInterface<unknown>>;

/**
 * What a provider package's map view module (`MapViewDefinition.client`)
 * renders: its React map view (react-for-maplibre's `MapLibreMapView`, …),
 * created from the block's initial params, with the block's elements as children.
 */
export interface MapViewRendererProps {
  /** The map view's params, as the block wrote them (camera, design, `envParams`). */
  initial: Record<string, unknown>;
  /** Called once with the map view's state (for ResetButton: the camera to go back to). */
  onState?: (state: AnyState) => void;
  onMapClick?: (point: GeoPoint) => void;
  onMapLongClick?: (point: GeoPoint) => void;
  onCameraMoveStart?: (camera: MapCameraPosition) => void;
  onCameraMoveEnd?: (camera: MapCameraPosition) => void;
  onMapLoaded?: () => void;
  children?: ReactNode;
}
