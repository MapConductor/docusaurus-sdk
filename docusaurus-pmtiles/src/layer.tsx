import { PMTilesRasterLayer } from '@mapconductor/react-pmtiles';
import type { ElementRendererProps } from '@mapconductor/docusaurus-sdk/client';

/** `PMTilesRasterLayer { url = … }` of a block: react-pmtiles's `PMTilesRasterLayer`, with the block's params. */
export default function DslPMTilesRasterLayer({ params }: ElementRendererProps) {
  const { id: _id, url, ...rest } = params;
  const props = Object.fromEntries(Object.entries(rest).filter(([, v]) => v !== undefined && v !== null));
  return <PMTilesRasterLayer url={url} {...props} />;
}
