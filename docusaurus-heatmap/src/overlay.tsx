import { useMemo } from 'react';
import { HeatmapOverlay, HeatmapPoint, HeatmapPointState, HeatmapPoints } from '@mapconductor/react-heatmap';
import { createGeoPoint } from '@mapconductor/js-sdk-core';
import type { ElementRendererProps } from '@mapconductor/docusaurus-sdk/client';

type LatLng = { latitude: number; longitude: number; altitude?: number };
type Point = { position: LatLng; weight?: number; id?: string };

/** `HeatmapPoints { states = […] }` of a block: react-heatmap's HeatmapPoints. */
function DslHeatmapPoints({ states }: { states: Point[] }) {
  // By value: new states replace all the points of the overlay.
  const key = JSON.stringify(states);
  const pointStates = useMemo(
    () =>
      (JSON.parse(key) as Point[]).map(
        (p) => new HeatmapPointState({ position: createGeoPoint(p.position), weight: p.weight, id: p.id ?? null }),
      ),
    [key],
  );
  return <HeatmapPoints states={pointStates} />;
}

/** `HeatmapOverlay { HeatmapPoint { … } / HeatmapPoints { … } }` of a block: react-heatmap's overlay and points. */
export default function DslHeatmapOverlay({ params, items }: ElementRendererProps) {
  const { radiusPx, opacity, maxIntensity, tileSize } = params;
  return (
    <HeatmapOverlay
      {...(radiusPx !== undefined ? { radiusPx } : {})}
      {...(opacity !== undefined ? { opacity } : {})}
      {...(maxIntensity !== undefined ? { maxIntensity } : {})}
      {...(tileSize !== undefined ? { tileSize } : {})}
    >
      {items.map((p) =>
        p.name === 'HeatmapPoints' ? (
          <DslHeatmapPoints key={p.key} states={p.params.states as Point[]} />
        ) : p.name === 'HeatmapPoint' ? (
          <HeatmapPoint key={p.key} id={p.key} position={createGeoPoint(p.params.position as LatLng)} weight={p.params.weight ?? 1} />
        ) : null,
      )}
    </HeatmapOverlay>
  );
}
