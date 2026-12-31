import { useEffect, useMemo, useState } from 'react';
import { ColorDefaultIcon, ImageIcon } from '@mapconductor/js-sdk-core';
import { DEFAULT_ICON_PROVIDER, MarkerClusterGroup } from '@mapconductor/react-marker-clustering';
import { clusterIconProviderOf, type ClusterIconSpec, type ClusterIconStep } from '@mapconductor/js-map-dsl';
import type { ElementRendererProps } from '@mapconductor/docusaurus-sdk/client';

/** js-sdk-core's icon for a step of `clusterIcons`. */
function iconOf(spec: ClusterIconSpec) {
  return spec.kind === 'ImageIcon' ? new ImageIcon(spec.imageUrl, spec.options) : new ColorDefaultIcon(spec.options);
}

/**
 * Waits until the images of `clusterIcons` have loaded (or failed), so that
 * every cluster icon is made with its image already there.
 *
 * The published js-sdk-core 0.5 records a marker as drawn with its image even
 * when the image arrived while the marker was being added (blank): the
 * clusters of the first render stayed blank until the camera moved
 * (js-sdk-core#77 fixes it). An ImageIcon of an image that has loaded is
 * ready at once. Drop this once the fixed js-sdk-core is published.
 */
function useImagesLoaded(steps: readonly ClusterIconStep[] | undefined): boolean {
  const urls = useMemo(
    () => [...new Set((steps ?? []).flatMap((s) => (s.icon.kind === 'ImageIcon' ? [s.icon.imageUrl] : [])))],
    [steps],
  );
  const [loaded, setLoaded] = useState(urls.length === 0);
  useEffect(() => {
    let live = true;
    const waits = urls.map(
      (url) => new Promise<void>((resolve) => {
        if (!new ImageIcon(url).onceImageSettled(resolve)) resolve();
      }),
    );
    void Promise.all(waits).then(() => live && setLoaded(true));
    return () => {
      live = false;
    };
  }, [urls]);
  return loaded;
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
  const loaded = useImagesLoaded(clusterIcons ?? undefined);
  if (!loaded) return null;
  return (
    <MarkerClusterGroup {...options} clusterIconProvider={clusterIconProvider}>
      {children}
    </MarkerClusterGroup>
  );
}
