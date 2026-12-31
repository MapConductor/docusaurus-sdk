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

/** `GoogleMapView2D` of a block (@mapconductor/react-for-googlemaps's `GoogleMapView2D`). */
export default function MapView(props: MapViewRendererProps) {
  const { initial } = props;
  if (!initial.apiKey) return <Missing message="Google Maps: set PUBLIC_GOOGLE_MAPS_API_KEY in the site's environment (.env)" />;
  return (
    <Suspense fallback={null}>
      <Impl {...props} />
    </Suspense>
  );
}
