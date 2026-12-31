/**
 * A style.json named by a block, with its relative references made absolute
 * from the style's own URL: `geopackage://./x.gpkg`, `pmtiles://./x.pmtiles`,
 * tile and data URLs, glyphs and sprite. (astro-sdk's build does this when it
 * serves the style; the renderer resolves a source's archive from the page.)
 */
const SCHEMES = ['geopackage://', 'pmtiles://'];
const ABSOLUTE = /^([a-z][a-z0-9+.-]*:)?\/\//i;

/** `rel` from `base`, keeping MapLibre's `{z}` / `{fontstack}` placeholders as written. */
function resolve(rel: string, base: URL): string {
  if (ABSOLUTE.test(rel) || rel.startsWith('data:')) return rel;
  return new URL(rel, base).href.replace(/%7B/gi, '{').replace(/%7D/gi, '}');
}

function resolveUrl(url: string, base: URL): string {
  for (const scheme of SCHEMES) {
    if (url.startsWith(scheme)) return scheme + resolve(url.slice(scheme.length), base);
  }
  return resolve(url, base);
}

export interface StyleDocument {
  sources?: Record<string, { type?: string; url?: string; tiles?: string[]; data?: unknown }>;
  layers?: { source?: string; 'source-layer'?: string; layout?: { visibility?: string } }[];
  glyphs?: string;
  sprite?: string | { id: string; url: string }[];
  [key: string]: unknown;
}

export async function loadStyle(style: string | object, page: string): Promise<StyleDocument> {
  if (typeof style !== 'string') return style as StyleDocument;
  const base = new URL(style, page);
  const response = await fetch(base);
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  const doc = (await response.json()) as StyleDocument;
  for (const source of Object.values(doc.sources ?? {})) {
    if (typeof source.url === 'string') source.url = resolveUrl(source.url, base);
    if (Array.isArray(source.tiles)) source.tiles = source.tiles.map((t) => resolveUrl(t, base));
    if (typeof source.data === 'string') source.data = resolve(source.data, base);
  }
  if (typeof doc.glyphs === 'string') doc.glyphs = resolve(doc.glyphs, base);
  if (typeof doc.sprite === 'string') doc.sprite = resolve(doc.sprite, base);
  else if (Array.isArray(doc.sprite)) doc.sprite = doc.sprite.map((s) => ({ ...s, url: resolve(s.url, base) }));
  return doc;
}
