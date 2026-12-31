import { lazy, Suspense } from 'react';
import type { MapViewRendererProps } from '@mapconductor/docusaurus-sdk/client';

// The map SDK is loaded with the map (in the browser), not with the page: the
// page's server render must not import it.
const Impl = lazy(() => import('./view-impl'));

function Missing({ message }: { message: string }) {
  return (
    <div role="status" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', padding: 16, textAlign: 'center' }}>
      {message}
    </div>
  );
}

/** `MapKitMapView` of a block (@mapconductor/react-for-mapkit's `MapKitMapView`). */
export default function MapView(props: MapViewRendererProps) {
  const { initial } = props;
  if (!initial.token) return <Missing message="MapKit JS: set PUBLIC_MAPKIT_TOKEN in the site's environment (.env)" />;
  return (
    <Suspense fallback={null}>
      <Impl {...props} />
    </Suspense>
  );
}
