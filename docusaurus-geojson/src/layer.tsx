import { useEffect, useMemo, useRef, useState } from 'react';
import { GeoJSONLayer, GeoJSONLayerState, GeoJSONParser, type GeoJSONFeatureData } from '@mapconductor/react-geojson';
import type { ElementRendererProps } from '@mapconductor/docusaurus-sdk/client';

/** Pixels around a click that still hit a feature (astro-geojson's). */
const CLICK_TOLERANCE_PX = 10;

/**
 * `GeoJSONLayer { source = … }` of a block: react-geojson's `GeoJSONLayer`, with the
 * features of the file the block names, fetched and parsed here.
 */
export default function DslGeoJSONLayer({ params, events, addMapClickTarget }: ElementRendererProps) {
  const { source, tileSize, id: _id, ...style } = params;
  const onClick = useRef(events.onClick);
  onClick.current = events.onClick;
  const styleKey = JSON.stringify(style);
  // The state is made once per style (its onClick reads the block's handler now).
  const state = useMemo(
    () => new GeoJSONLayerState({ ...style, onClick: (feature, position) => onClick.current?.(feature, position) }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [styleKey],
  );
  const [features, setFeatures] = useState<GeoJSONFeatureData[] | null>(null);
  useEffect(() => {
    let live = true;
    setFeatures(null);
    fetch(source)
      .then((r) => {
        if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
        return r.text();
      })
      .then((text) => {
        if (live) setFeatures(GeoJSONParser.parseFeatures(text));
      })
      .catch((e) => console.error(`MapConductor: GeoJSONLayer source "${source}":`, e));
    return () => {
      live = false;
    };
  }, [source]);
  // Only a layer with an onClick takes map clicks (else they go to the map's onMapClick).
  const clickable = Boolean(events.onClick);
  useEffect(() => {
    if (!clickable) return;
    return addMapClickTarget((point, zoom) => state.processClick(point, zoom === undefined ? undefined : CLICK_TOLERANCE_PX, zoom));
  }, [clickable, state, addMapClickTarget]);
  if (!features) return null;
  return <GeoJSONLayer state={state} features={features} {...(tileSize ? { tileSize } : {})} />;
}
