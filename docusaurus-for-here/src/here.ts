/**
 * HERE Maps API for JavaScript, from HERE's CDN (as its quick start does):
 * react-for-here draws with the `H` global these scripts define. Loaded once,
 * the core first.
 */
const VERSION = '3.2.13.0';
const BASE = `https://js.api.here.com/v3/${VERSION}`;

let loading: Promise<void> | null = null;

function script(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const el = document.createElement('script');
    el.src = src;
    el.async = false;
    el.onload = () => resolve();
    el.onerror = () => reject(new Error(`MapConductor: could not load ${src}`));
    document.head.append(el);
  });
}

export function loadHere(): Promise<void> {
  if ((globalThis as { H?: unknown }).H) return Promise.resolve();
  loading ??= (async () => {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = `${BASE}/mapsjs-ui.css`;
    document.head.append(css);
    await script(`${BASE}/mapsjs-core.js`);
    await Promise.all(['service', 'ui', 'mapevents'].map((m) => script(`${BASE}/mapsjs-${m}.js`)));
  })();
  return loading;
}
