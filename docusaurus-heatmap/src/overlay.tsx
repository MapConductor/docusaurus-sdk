import { HeatmapOverlay, HeatmapPoint } from '@mapconductor/react-heatmap';
import { createGeoPoint } from '@mapconductor/js-sdk-core';
import type { ElementRendererProps } from '@mapconductor/docusaurus-sdk/client';

type LatLng = { latitude: number; longitude: number; altitude?: number };

/** `HeatmapOverlay { HeatmapPoint { … } }` of a block: react-heatmap's overlay and points. */
export default function DslHeatmapOverlay({ params, items }: ElementRendererProps) {
  const { radiusPx, opacity, maxIntensity, tileSize } = params;
  return (
    <HeatmapOverlay
      {...(radiusPx !== undefined ? { radiusPx } : {})}
      {...(opacity !== undefined ? { opacity } : {})}
      {...(maxIntensity !== undefined ? { maxIntensity } : {})}
      {...(tileSize !== undefined ? { tileSize } : {})}
    >
      {items
        .filter((p) => p.name === 'HeatmapPoint')
        .map((p) => (
          <HeatmapPoint key={p.key} id={p.key} position={createGeoPoint(p.params.position as LatLng)} weight={p.params.weight ?? 1} />
        ))}
    </HeatmapOverlay>
  );
}
