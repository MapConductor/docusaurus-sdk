import { Suspense, lazy, type ComponentType } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import type { ElementRendererProps, MapViewRendererProps } from './types';

const LiveMap = lazy(() => import('./LiveMap'));

export interface MapConductorMapProps {
  /** The map view's React component (the provider's `client` module, imported by the page). */
  view: ComponentType<MapViewRendererProps>;
  /** The extension elements' React components, by element name (their packages' `client` modules, imported by the page). */
  components?: Record<string, ComponentType<ElementRendererProps>>;
  mapId: string;
  /** JSON: the block's program, its bubbles' Markdown taken out. */
  program: string;
  /** JSON: the map view's params. */
  initial: string;
  /** JSON: each bubble's content as HTML, by the element's node id. */
  bubbles: string;
  /** JSON: the extension elements the block uses. */
  elements?: string;
}

/**
 * What a ```mapconductor block becomes. The map needs a browser: the static
 * HTML has the frame, and the live map is mounted after hydration.
 */
export function MapConductorMap(props: MapConductorMapProps) {
  const frame = <div style={{ width: '100%', height: '100%', background: 'var(--ifm-color-emphasis-100, #eef2f5)' }} />;
  return (
    <div
      className="mapconductor-map"
      data-mc-map-id={props.mapId}
      style={{ position: 'relative', height: 'var(--mapconductor-map-height, 400px)', marginBottom: 'var(--ifm-leading, 1.25rem)' }}
    >
      <BrowserOnly fallback={frame}>
        {() => (
          <Suspense fallback={frame}>
            <LiveMap {...props} />
          </Suspense>
        )}
      </BrowserOnly>
    </div>
  );
}
