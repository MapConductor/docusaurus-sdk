import { GeoPackageRasterLayer } from '@mapconductor/react-geopackage';
import type { ElementRendererProps } from '@mapconductor/docusaurus-sdk/client';

/** `GeoPackageRasterLayer { url = … }` of a block: react-geopackage's `GeoPackageRasterLayer`, with the block's params. */
export default function DslGeoPackageRasterLayer({ params }: ElementRendererProps) {
  const { id: _id, url, ...rest } = params;
  const props = Object.fromEntries(Object.entries(rest).filter(([, v]) => v !== undefined && v !== null));
  return <GeoPackageRasterLayer url={url} {...props} />;
}
