/**
 * `@mapconductor/docusaurus-sdk/remark`: turns ```mapconductor blocks of a
 * Docusaurus Markdown/MDX page into maps, at build time.
 *
 * Each block is compiled with `@mapconductor/js-map-dsl` (parsed, checked in
 * every branch, evaluated once) and replaced by
 *
 *   import __mcView0 from '<the map view's client module>';
 *   <MapConductorMap view={__mcView0} mapId="…" program="…" initial="…" bubbles="…" />
 *
 * The map view's module (a provider package's React component) is imported by
 * the page itself, so a page bundles only the providers it uses. Each bubble's
 * Markdown is rendered to HTML here, with only the HTML GitHub shows, and
 * `{{ path }}` becomes `<span data-mc-value="path">`, filled in the browser.
 *
 * Register it in the docs (and blog / pages) options of the classic preset:
 * `remarkPlugins: [mapconductorRemark]`, next to the plugin
 * (`plugins: ['@mapconductor/docusaurus-sdk']`), which adds the components.
 */
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  DSL_LANG,
  codeOf,
  compileBlock,
  forEachElement,
  ELEMENTS,
  insertValues,
  sanitizeMarkdown,
  showsCode,
  type DslModule,
  type ElementDef,
  type MapViewDefinition,
  type MdNode,
} from '@mapconductor/js-map-dsl';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { gfmFromMarkdown } from 'mdast-util-gfm';
import { toHast } from 'mdast-util-to-hast';
import { raw } from 'hast-util-raw';
import { toHtml } from 'hast-util-to-html';
import { gfm } from 'micromark-extension-gfm';

export interface MapConductorRemarkOptions {
  /** The map views blocks may use. Default: those of the installed packages (`mapconductor.docusaurus`). */
  mapViews?: MapViewDefinition[];
  /** Extension elements. Default: those of the installed packages. */
  elements?: Record<string, ElementDef>;
  /** The site's root (its package.json lists the packages). Default: the working directory. */
  siteDir?: string;
  /**
   * The values of the map views' `envParams` (API keys: `PUBLIC_GOOGLE_MAPS_API_KEY`, …).
   * Default: the `PUBLIC_` variables of the build's environment. They are written into
   * the page (the browser needs them), so only `PUBLIC_` ones are read.
   */
  env?: Record<string, string>;
}

/** The `PUBLIC_` variables of the build's environment. */
function publicEnv(): Record<string, string> {
  return Object.fromEntries(Object.entries(process.env).filter((e): e is [string, string] => e[0].startsWith('PUBLIC_') && !!e[1]));
}

interface Detected {
  mapViews: MapViewDefinition[];
  elements: Record<string, ElementDef>;
}

const detected = new Map<string, Promise<Detected>>();

/** The DSL definitions of the site's dependencies that declare them (`"mapconductor": { "docusaurus": "./dsl" }`). */
function installedDslModules(siteDir: string): Promise<Detected> {
  let found = detected.get(siteDir);
  if (found) return found;
  found = (async () => {
    const out: Detected = { mapViews: [], elements: {} };
    let deps: string[] = [];
    try {
      const pkg = JSON.parse(readFileSync(join(siteDir, 'package.json'), 'utf8')) as Record<string, Record<string, string> | undefined>;
      deps = [...Object.keys(pkg.dependencies ?? {}), ...Object.keys(pkg.devDependencies ?? {})];
    } catch {
      return out;
    }
    const require = createRequire(join(siteDir, 'package.json'));
    for (const name of deps) {
      // Not `require.resolve(name + '/package.json')`: a package's `exports` may leave it out.
      const pkgFile = (require.resolve.paths(name) ?? []).map((dir) => join(dir, name, 'package.json')).find((f) => existsSync(f));
      if (!pkgFile) continue;
      const pkg = JSON.parse(readFileSync(pkgFile, 'utf8')) as { mapconductor?: { docusaurus?: string } };
      const entry = pkg.mapconductor?.docusaurus;
      if (!entry) continue;
      const mod = (await import(pathToFileURL(require.resolve(`${name}/${entry.replace(/^\.\//, '')}`)).href)) as { default?: DslModule };
      out.mapViews.push(...(mod.default?.mapViews ?? []));
      Object.assign(out.elements, mod.default?.elements ?? {});
    }
    return out;
  })();
  detected.set(siteDir, found);
  return found;
}

/** A bubble's Markdown -> HTML: GFM, then only the HTML GitHub shows (js-map-dsl), `{{ }}` as spans. */
function bubbleHtml(markdown: string): string {
  const tree = fromMarkdown(markdown, { extensions: [gfm()], mdastExtensions: [gfmFromMarkdown()] }) as unknown as MdNode;
  const valueSpan = (path: string): MdNode => ({ type: 'html', value: `<span data-mc-value="${escapeAttr(path)}"></span>` });
  const children = insertValues(sanitizeMarkdown(tree.children ?? []), valueSpan);
  const hast = toHast({ type: 'root', children } as never, { allowDangerousHtml: true });
  return toHtml(raw(hast as never) as never);
}

const escapeAttr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function hash(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

// -------------------------------------------------- MDX nodes (with their estree)

const literal = (value: string) => ({ type: 'Literal', value, raw: JSON.stringify(value) });

function importNode(local: string, source: string): MdNode {
  return {
    type: 'mdxjsEsm',
    value: `import ${local} from ${JSON.stringify(source)};`,
    data: {
      estree: {
        type: 'Program',
        sourceType: 'module',
        body: [
          {
            type: 'ImportDeclaration',
            specifiers: [{ type: 'ImportDefaultSpecifier', local: { type: 'Identifier', name: local } }],
            source: literal(source),
          },
        ],
      },
    } as never,
  };
}

const stringAttr = (name: string, value: string) => ({ type: 'mdxJsxAttribute', name, value });

/** `name={{ GeoJSONLayer: __mcEl0, … }}`: the extension elements' components. */
function objectAttr(name: string, entries: [string, string][]) {
  const text = `{${entries.map(([k, v]) => `${k}: ${v}`).join(', ')}}`;
  return {
    type: 'mdxJsxAttribute',
    name,
    value: {
      type: 'mdxJsxAttributeValueExpression',
      value: text,
      data: {
        estree: {
          type: 'Program',
          sourceType: 'module',
          body: [
            {
              type: 'ExpressionStatement',
              expression: {
                type: 'ObjectExpression',
                properties: entries.map(([k, v]) => ({
                  type: 'Property',
                  key: { type: 'Identifier', name: k },
                  value: { type: 'Identifier', name: v },
                  kind: 'init',
                  computed: false,
                  method: false,
                  shorthand: false,
                })),
              },
            },
          ],
        },
      },
    },
  };
}

function identifierAttr(name: string, identifier: string) {
  return {
    type: 'mdxJsxAttribute',
    name,
    value: {
      type: 'mdxJsxAttributeValueExpression',
      value: identifier,
      data: {
        estree: {
          type: 'Program',
          sourceType: 'module',
          body: [{ type: 'ExpressionStatement', expression: { type: 'Identifier', name: identifier } }],
        },
      },
    },
  };
}

// ------------------------------------------------------------------ plugin

export default function mapconductorRemark(options: MapConductorRemarkOptions = {}) {
  return async (tree: MdNode, file: { path?: string; history?: string[] }) => {
    const siteDir = options.siteDir ?? process.cwd();
    const found = options.mapViews && options.elements ? { mapViews: options.mapViews, elements: options.elements } : await installedDslModules(siteDir);
    const mapViews = options.mapViews ?? found.mapViews;
    const elements = options.elements ?? found.elements;
    const path = file.path ?? file.history?.[0];
    const docKey = hash(path ? relative(siteDir, path) : '');
    const imports = new Map<string, string>();
    let index = 0;

    const replace = (node: MdNode): MdNode[] => {
      const source = node.value ?? '';
      const block = compileBlock(
        source,
        { path, fenceLine: node.position?.start.line ?? 0, defaultMapId: `mc-map-${docKey}-${index++}` },
        {
          mapViews,
          elements,
          env: options.env ?? publicEnv(),
          // Files are URLs, or paths the site serves (static/): relative files are not resolved yet.
          resolveAsset: (file) => {
            if (/^(https?:)?\/\//i.test(file) || file.startsWith('/')) return file;
            throw new Error(
              `"${file}": docusaurus-sdk takes a URL or a path the site serves ("/img/pin.png", from static/); files relative to the document are not supported yet`,
            );
          },
        },
      );
      const importOf = (source: string, prefix: string) => {
        let local = imports.get(source);
        if (!local) {
          local = `${prefix}${imports.size}`;
          imports.set(source, local);
        }
        return local;
      };
      const view = importOf(block.mapView.client, '__mcView');
      // The extension elements the block uses, in every branch: their definitions
      // (for the interpreter) and the components that draw them (those with a client).
      const used: Record<string, ElementDef> = {};
      forEachElement(block.program.root.children, (n) => {
        if (!(n.name in ELEMENTS) && elements[n.name]) used[n.name] = elements[n.name]!;
      });
      const components = Object.entries(used)
        .filter(([, def]) => def.client)
        .map(([name, def]): [string, string] => [name, importOf(def.client!, '__mcEl')]);
      // The program for the browser (bubbles' Markdown taken out): also for a block
      // without vars, so that the browser draws the elements with the same code.
      const program =
        block.shipped ??
        JSON.parse(JSON.stringify(block.program), (key, value) => (key === 'content' && value ? { t: 'content', markdown: '', pos: value.pos } : value));
      const bubbles: Record<number, string> = {};
      for (const b of block.bubbles) bubbles[b.nid] = bubbleHtml(b.content!.markdown);
      const map: MdNode = {
        type: 'mdxJsxFlowElement',
        name: 'MapConductorMap',
        attributes: [
          identifierAttr('view', view),
          stringAttr('mapId', block.mapId),
          stringAttr('program', JSON.stringify(program)),
          stringAttr('initial', JSON.stringify(block.mapParams)),
          stringAttr('bubbles', JSON.stringify(bubbles)),
          stringAttr('elements', JSON.stringify(used)),
          ...(components.length ? [objectAttr('components', components)] : []),
        ],
        children: [],
      };
      return showsCode(node.meta) ? [map, codeOf(source)] : [map];
    };

    const walk = (parent: MdNode) => {
      const kids = parent.children;
      if (!kids) return;
      for (let i = 0; i < kids.length; i++) {
        const node = kids[i]!;
        if (node.type === 'code' && node.lang === DSL_LANG) {
          const replacement = replace(node);
          kids.splice(i, 1, ...replacement);
          i += replacement.length - 1;
        } else {
          walk(node);
        }
      }
    };
    walk(tree);
    if (imports.size) tree.children!.unshift(...[...imports].map(([source, local]) => importNode(local, source)));
  };
}

