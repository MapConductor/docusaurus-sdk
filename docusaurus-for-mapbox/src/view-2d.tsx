import { lazy, Suspense } from 'react';
import type { MapViewRendererProps } from '@mapconductor/docusaurus-sdk/client';

// The map SDK is loaded with the map (in the browser), not with the page: the
// page's server render must not import it.
const Impl = lazy(() => import('./view-2d-impl'));

function Missing({ message }: { message: string }) {
  return (
    <div role="status" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', padding: 16, textAlign: 'center' }}>
      {message}
    </div>
  );
}

/** `MapboxMapView2D` of a block (@mapconductor/react-for-mapbox's `MapBoxMapView2D`). */
export default function MapView(props: MapViewRendererProps) {
  const { initial } = props;
  if (!initial.accessToken) return <Missing message="Mapbox: set PUBLIC_MAPBOX_ACCESS_TOKEN in the site's environment (.env)" />;
  return (
    <Suspense fallback={null}>
      <Impl {...props} />
    </Suspense>
  );
}
