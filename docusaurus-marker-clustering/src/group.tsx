import { useMemo } from 'react';
import { ColorDefaultIcon, ImageIcon } from '@mapconductor/js-sdk-core';
import { DEFAULT_ICON_PROVIDER, MarkerClusterGroup } from '@mapconductor/react-marker-clustering';
import { clusterIconProviderOf, type ClusterIconSpec, type ClusterIconStep } from '@mapconductor/js-map-dsl';
import type { ElementRendererProps } from '@mapconductor/docusaurus-sdk/client';

/** js-sdk-core's icon for a step of `clusterIcons`. */
function iconOf(spec: ClusterIconSpec) {
  return spec.kind === 'ImageIcon' ? new ImageIcon(spec.imageUrl, spec.options) : new ColorDefaultIcon(spec.options);
}

/**
 * `MarkerClusterGroup { Marker { … } }` of a block: react-marker-clustering's
 * group, its markers as children. `clusterIcons` becomes its
 * `clusterIconProvider` (one icon per count).
 */
export default function DslMarkerClusterGroup({ params, children }: ElementRendererProps) {
  const { id: _id, clusterIcons: given, ...options } = params as Record<string, unknown> & { clusterIcons?: ClusterIconStep[] };
  // By value: a new provider re-creates the group's strategy.
  const key = JSON.stringify(given ?? null);
  const clusterIcons = useMemo(() => JSON.parse(key) as ClusterIconStep[] | null, [key]);
  const clusterIconProvider = useMemo(
    () => (clusterIcons?.length ? clusterIconProviderOf(clusterIcons, iconOf, DEFAULT_ICON_PROVIDER) : undefined),
    [clusterIcons],
  );
  return (
    <MarkerClusterGroup {...options} clusterIconProvider={clusterIconProvider}>
      {children}
    </MarkerClusterGroup>
  );
}
