import { useEffect, useMemo, useRef, useState } from 'react';
import { KMLLayer, KMLLayerState, KMLParser, type KMLFeatureData } from '@mapconductor/react-kml';
import type { ElementRendererProps } from '@mapconductor/docusaurus-sdk/client';

/** Pixels around a click that still hit a feature (astro-kml's). */
const CLICK_TOLERANCE_PX = 10;

/**
 * `KMLLayer { source = … }` of a block: react-kml's `KMLLayer`, with the
 * features of the file the block names, fetched and parsed here.
 */
export default function DslKMLLayer({ params, events, addMapClickTarget }: ElementRendererProps) {
  const { source, tileSize, id: _id, ...style } = params;
  const onClick = useRef(events.onClick);
  onClick.current = events.onClick;
  const styleKey = JSON.stringify(style);
  // The state is made once per style (its onClick reads the block's handler now).
  const state = useMemo(
    () => new KMLLayerState({ ...style, onClick: (feature, position) => onClick.current?.(feature, position) }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [styleKey],
  );
  const [features, setFeatures] = useState<KMLFeatureData[] | null>(null);
  useEffect(() => {
    let live = true;
    setFeatures(null);
    fetch(source)
      .then((r) => {
        if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
        return r.text();
      })
      .then((text) => {
        if (live) setFeatures(KMLParser.parse(text));
      })
      .catch((e) => console.error(`MapConductor: KMLLayer source "${source}":`, e));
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
  return <KMLLayer state={state} features={features} {...(tileSize ? { tileSize } : {})} />;
}
