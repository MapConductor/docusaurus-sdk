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

/**
 * What an extension package's element module (`ElementDef.client`) renders
 * for one element of a block: react-sdk's extension component (react-geojson's
 * `GeoJSONLayer`, …), created from the block's params.
 */
export interface ElementRendererProps {
  /** The element's params, as the block wrote them (files as the site serves them). */
  params: Record<string, any>;
  /**
   * The element's events the block handles, called with what the SDK hands
   * over: a feature event (`onClick` of GeoJSONLayer) takes `(feature, position)`.
   */
  events: Record<string, (...args: any[]) => void>;
  /**
   * A data layer's map-click hit test (Android: `layerState.processClick` from
   * onMapClick): the map tries the topmost layer first, and calls the block's
   * onMapClick only when no layer took the click. Returns the undo.
   */
  addMapClickTarget(test: (point: GeoPoint, zoom: number | undefined) => boolean): () => void;
  /**
   * A layer that reads map clicks itself, asynchronously (a vector tile layer's
   * GeoPackage features): told of each click no data layer took, after the
   * block's onMapClick (js-sdk-core's `addMapClickObserver`). Returns the undo.
   */
  addMapClickObserver(observer: (point: GeoPoint, zoom: number | undefined) => void): () => void;
  /** The core elements inside it, drawn (a cluster group's markers). */
  children?: ReactNode;
  /** The elements inside it, as the block evaluated them (a heatmap's points). */
  items: { name: string; key: string; params: Record<string, any> }[];
}
