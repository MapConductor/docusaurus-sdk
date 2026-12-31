import { useEffect, useRef, useState } from 'react';
import { VectorTileLayer } from '@mapconductor/react-vectortile';
import type { ElementRendererProps } from '@mapconductor/docusaurus-sdk/client';
import { geoPackageFeatureAt } from './hit';
import { loadStyle, type StyleDocument } from './style';

/**
 * `VectorTileLayer { style = … }` of a block: react-vectortile's layer with the
 * style the block names (its relative references resolved from it). With an
 * `onClick`, a map click no other layer took is hit-tested against the style's
 * GeoPackage features, after the block's onMapClick (as astro-vectortile does).
 */
export default function DslVectorTileLayer({ params, events, addMapClickObserver }: ElementRendererProps) {
  const { id: _id, style: styleParam, ...rest } = params;
  const [style, setStyle] = useState<StyleDocument | null>(null);
  useEffect(() => {
    let live = true;
    setStyle(null);
    loadStyle(styleParam, location.href)
      .then((doc) => {
        if (live) setStyle(doc);
      })
      .catch((e) => console.error(`MapConductor: VectorTileLayer style "${String(styleParam)}":`, e));
    return () => {
      live = false;
    };
  }, [styleParam]);

  const onClick = useRef(events.onClick);
  onClick.current = events.onClick;
  const clickable = Boolean(events.onClick);
  useEffect(() => {
    if (!clickable || !style) return;
    let latest = 0;
    return addMapClickObserver((point, zoom) => {
      if (zoom === undefined) return;
      // Only the latest click is answered (an earlier one may resolve later).
      const n = ++latest;
      geoPackageFeatureAt(style, point.longitude, point.latitude, zoom)
        .then((feature) => {
          if (feature && n === latest) onClick.current?.(feature, point);
        })
        .catch((e) => console.error('MapConductor: VectorTileLayer click:', e));
    });
  }, [clickable, style, addMapClickObserver]);

  if (!style) return null;
  const props = Object.fromEntries(Object.entries(rest).filter(([, v]) => v !== undefined && v !== null));
  return <VectorTileLayer style={style} {...props} />;
}
