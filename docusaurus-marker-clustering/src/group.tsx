import { MarkerClusterGroup } from '@mapconductor/react-marker-clustering';
import type { ElementRendererProps } from '@mapconductor/docusaurus-sdk/client';

/** `MarkerClusterGroup { Marker { … } }` of a block: react-marker-clustering's group, its markers as children. */
export default function DslMarkerClusterGroup({ params, children }: ElementRendererProps) {
  const { id: _id, ...options } = params;
  return <MarkerClusterGroup {...options}>{children}</MarkerClusterGroup>;
}
