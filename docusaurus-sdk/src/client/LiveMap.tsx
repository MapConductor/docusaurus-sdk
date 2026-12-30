import { useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Circle, GroundImage, InfoBubble, Marker, Polygon, Polyline, RasterLayer, Rectangle } from '@mapconductor/js-sdk-react';
import { createMapCameraPosition, type MapCameraPosition, type MapDesignTypeInterface, type MapViewStateInterface } from '@mapconductor/js-sdk-core';
import {
  ELEMENTS,
  MAP_VIEW_EVENTS,
  initVars,
  renderChildren,
  runHandler,
  valueText,
  type ElementDef,
  type EvalContext,
  type Event,
  type Program,
  type Rendered,
  type Value,
} from '@mapconductor/js-map-dsl';
import type { MapConductorMapProps } from './MapConductorMap';
import { kinds, point } from './states';
import { cameraValue, fromJs, geoValue, toJs } from './values';

type AnyState = MapViewStateInterface<MapDesignTypeInterface<unknown>>;
type Json = Record<string, any>;

const COMPONENTS: Record<string, (state: any, key: string) => ReactNode> = {
  Marker: (s, key) => <Marker key={key} state={s} />,
  Circle: (s, key) => <Circle key={key} state={s} />,
  Polyline: (s, key) => <Polyline key={key} state={s} />,
  Polygon: (s, key) => <Polygon key={key} state={s} />,
  Rectangle: (s, key) => <Rectangle key={key} state={s} />,
  GroundImage: (s, key) => <GroundImage key={key} state={s} />,
  RasterLayer: (s, key) => <RasterLayer key={key} state={s} />,
};

/** How long ResetButton takes the camera back. */
const RESET_CAMERA_MS = 600;

/**
 * The live map of a block: the interpreter of astro-sdk (vars, `if`, handlers,
 * with js-map-dsl's evaluation) drawn with react-sdk's components. A handler
 * that changes a var renders again; every render gives every element the
 * block's params again, so what the block says wins (as on Android).
 */
export default function LiveMap({ view: View, mapId, program: programJson, initial: initialJson, bubbles: bubblesJson, elements: elementsJson }: MapConductorMapProps) {
  const program = useMemo(() => JSON.parse(programJson) as Program, [programJson]);
  const initial = useMemo(() => JSON.parse(initialJson) as Record<string, any>, [initialJson]);
  const bubbles = useMemo(() => JSON.parse(bubblesJson) as Record<string, string>, [bubblesJson]);
  const [, setRevision] = useState(0);
  const mapState = useRef<AnyState | null>(null);
  const frame = useRef<HTMLDivElement>(null);
  // The map view's state, also on the map's frame (`.mapconductor-map`) for a page script: `el.mapState`.
  const onState = (s: AnyState) => {
    mapState.current = s;
    const host = frame.current?.closest('.mapconductor-map') as (HTMLElement & { mapState?: AnyState }) | null;
    if (host) host.mapState = s;
  };

  const ctxRef = useRef<EvalContext | null>(null);
  if (!ctxRef.current) {
    const elements: Record<string, ElementDef> = { ...ELEMENTS, ...(elementsJson ? JSON.parse(elementsJson) : {}) };
    const ctx: EvalContext = {
      mapId,
      mapView: null,
      vars: new Map(),
      elements,
      states: {
        read: (kind, state, prop) => fromJs((state as Json)[prop], elements[kind]?.props[prop]),
        write: (_kind, state, prop, value, type, pos) => {
          (state as Json)[prop] = toJs(value, type, pos, ctx);
        },
      },
    };
    initVars(program, ctx);
    ctxRef.current = ctx;
  }
  const ctx = ctxRef.current;

  const fire = (event: Event, arg: Value | Value[] | undefined) => {
    const { changed, error } = runHandler(event, arg, ctx);
    if (error) console.error(`MapConductor: ${event.name} of ${mapId}:`, error instanceof Error ? error.message : error);
    if (changed) setRevision((r) => r + 1);
  };

  /** ResetButton: every var as declared, the camera as the block wrote it. */
  const reset = () => {
    ctx.vars.clear();
    initVars(program, ctx);
    setRevision((r) => r + 1);
    const camera = initial.cameraPosition;
    if (camera && mapState.current) {
      mapState.current.moveCameraTo(createMapCameraPosition({ ...camera, position: point(camera.position) }) as MapCameraPosition, RESET_CAMERA_MS);
    }
  };

  // One state per element key, kept across renders (a bubble anchors to a marker's).
  const states = useRef(new Map<string, { name: string; state: Json }>());
  let items: Rendered[] = [];
  try {
    items = renderChildren(program, ctx);
  } catch (e) {
    console.error(`MapConductor: ${mapId}:`, e instanceof Error ? e.message : e);
  }

  const seen = new Set<string>();
  const overlays: ReactNode[] = [];
  const infoBubbles: ReactNode[] = [];
  const buttons: ReactNode[] = [];
  const stateOf = (item: Rendered): Json | null => {
    const kind = kinds[item.name];
    if (!kind) return null;
    const fresh = kind.create({ ...item.params, id: item.key });
    let entry = states.current.get(item.key);
    if (!entry || entry.name !== item.name) {
      entry = { name: item.name, state: fresh };
      states.current.set(item.key, entry);
    } else {
      kind.sync(entry.state, fresh);
    }
    const defs = ctx.elements?.[item.name]?.events ?? {};
    for (const event of item.events) {
      if (defs[event.name] === 'event') {
        // Android's PolylineEvent etc.: `event.state`, `event.clicked`.
        entry.state[event.name] = (e: { state: { id: string }; clicked: { latitude: number; longitude: number } }) =>
          fire(event, {
            k: 'obj',
            name: `${item.name}Event`,
            args: { state: { k: 'state', kind: item.name, id: e.state.id, ref: e.state }, clicked: geoValue(e.clicked) },
          });
      } else {
        entry.state[event.name] = (s: { id: string }) => fire(event, { k: 'state', kind: item.name, id: s.id, ref: s });
      }
    }
    seen.add(item.key);
    return entry.state;
  };

  const warned = useRef(new Set<string>());
  const place = (items: Rendered[]) => {
    for (const item of items) {
      if (item.name === 'InfoBubble') continue;
      if (item.name === 'ResetButton') {
        buttons.push(<ResetButton key={item.key} position={item.params.position as string | undefined} label={item.params.label as string | undefined} onReset={reset} />);
        continue;
      }
      const state = stateOf(item);
      const render = COMPONENTS[item.name];
      if (state && render) overlays.push(render(state, item.key));
      else if (!warned.current.has(item.name)) {
        warned.current.add(item.name);
        console.warn(`MapConductor: ${item.name} is not drawn by docusaurus-sdk yet`);
      }
    }
  };
  place(items);
  // Bubbles after the overlays, so that a bubble finds the marker it is anchored to.
  for (const item of items) {
    if (item.name !== 'InfoBubble') continue;
    const content = <BubbleContent html={bubbles[item.nid] ?? ''} ctx={ctx} />;
    const marker = typeof item.params.marker === 'string' ? states.current.get(item.params.marker)?.state : undefined;
    if (marker) infoBubbles.push(<InfoBubble key={item.key} marker={marker as never}>{content}</InfoBubble>);
    else if (item.params.position) infoBubbles.push(<InfoBubble key={item.key} position={point(item.params.position as never)}>{content}</InfoBubble>);
  }
  for (const key of [...states.current.keys()]) if (!seen.has(key)) states.current.delete(key);

  // The map view's events: the block's handlers, with what Android hands over.
  const handler = (name: string) => {
    const event = program.root.events.find((e) => e.name === name);
    if (!event) return undefined;
    const arg = MAP_VIEW_EVENTS[name];
    return (js?: unknown) =>
      fire(event, arg === 'point' ? geoValue(js as never) : arg === 'camera' ? cameraValue(js as MapCameraPosition) : undefined);
  };

  return (
    <div ref={frame} style={{ position: 'relative', width: '100%', height: '100%' }}>
      <View
        initial={initial}
        onState={onState}
        onMapClick={handler('onMapClick')}
        onMapLongClick={handler('onMapLongClick')}
        onCameraMoveStart={handler('onCameraMoveStart')}
        onCameraMoveEnd={handler('onCameraMoveEnd')}
        onMapLoaded={handler('onMapLoaded')}
      >
        {overlays}
        {infoBubbles}
      </View>
      {buttons}
    </div>
  );
}

/** A bubble's HTML (rendered at build time); its `{{ }}` spans get the vars' values now. */
function BubbleContent({ html, ctx }: { html: string; ctx: EvalContext }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    for (const span of ref.current?.querySelectorAll<HTMLElement>('[data-mc-value]') ?? []) {
      span.textContent = valueText(span.dataset.mcValue!, ctx);
    }
  });
  return <div ref={ref} className="mc-info-bubble-content" dangerouslySetInnerHTML={{ __html: html }} />;
}

const MARGIN_PX = 10;

/** `ResetButton { position = "right top" }`: astro-sdk's round button with a circular arrow. */
function ResetButton({ position = 'right top', label = 'Reset the map', onReset }: { position?: string; label?: string; onReset: () => void }) {
  const [h = 'right', v = 'top'] = position.trim().split(/\s+/);
  const [spin, setSpin] = useState(0);
  const style: CSSProperties = {
    position: 'absolute',
    zIndex: 900,
    width: 32,
    height: 32,
    padding: 0,
    border: 0,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#fff',
    color: '#333',
    boxShadow: '0 1px 4px rgba(0, 0, 0, 0.3)',
    cursor: 'pointer',
    ...(h === 'left' ? { left: MARGIN_PX } : h === 'center' ? { left: '50%' } : { right: MARGIN_PX }),
    ...(v === 'top' ? { top: MARGIN_PX } : v === 'center' ? { top: '50%' } : { bottom: MARGIN_PX + 20 }),
    transform: `translate(${h === 'center' ? '-50%' : '0'}, ${v === 'center' ? '-50%' : '0'})`,
  };
  return (
    <button
      type="button"
      className="mc-reset-button"
      title={label}
      aria-label={label}
      style={style}
      onClick={(e) => {
        e.stopPropagation();
        onReset();
        setSpin((n) => n + 1);
      }}
    >
      <svg
        viewBox="0 0 16 16"
        width="18"
        height="18"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ transform: `rotate(${spin * 360}deg)`, transition: 'transform 0.6s ease' }}
      >
        <path d="M13.2 8.6A5.3 5.3 0 1 1 11.6 4" />
        <path d="M13.4 1.9v3.4H10" />
      </svg>
    </button>
  );
}
