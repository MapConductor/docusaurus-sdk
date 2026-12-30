// The remark plugin on a page's tree: a block becomes the view's import and
// <MapConductorMap>, its bubble HTML GitHub's only, a mistake stops with its line.
import assert from 'node:assert/strict';
import test from 'node:test';
import { fromMarkdown } from 'mdast-util-from-markdown';
import mapconductorRemark from '../dist/remark.js';

const mapViews = [
  { name: 'MapLibreMapView', tag: 'MapLibreMapView', client: 'test-view', designs: { namespace: 'MapLibreDesign', values: { OsmBrightJa: { $mc: 'MapLibreDesign', v: { id: 'ja' } } } } },
];
const run = async (markdown) => {
  const tree = fromMarkdown(markdown);
  await mapconductorRemark({ mapViews, elements: {} })(tree, { path: '/site/docs/a.md' });
  return tree;
};
const attr = (node, name) => node.attributes.find((a) => a.name === name)?.value;

test('a block: the view imported once, the map element with its program, params and bubbles; show-code', async () => {
  const md = [
    '```mapconductor show-code',
    'MapLibreMapView {',
    '    mapDesign = MapLibreDesign.OsmBrightJa',
    '    var name = "駅"',
    '    Marker { id = "s"; position = (35.68, 139.76) }',
    '    InfoBubble {',
    '        marker = "s"',
    '        content { **{{ name }}** <b>ok</b><script>bad()</script> }',
    '    }',
    '}',
    '```',
    '',
    '```mapconductor',
    'MapLibreMapView {',
    '}',
    '```',
  ].join('\n');
  const tree = await run(md);
  const types = tree.children.map((n) => n.name ?? n.type);
  assert.deepEqual(types, ['mdxjsEsm', 'MapConductorMap', 'code', 'MapConductorMap']);
  assert.match(tree.children[0].value, /^import __mcView0 from "test-view";$/);
  const map = tree.children[1];
  assert.equal(attr(map, 'view').value, '__mcView0');
  assert.deepEqual(JSON.parse(attr(map, 'initial')).mapDesignType, { $mc: 'MapLibreDesign', v: { id: 'ja' } });
  const bubble = Object.values(JSON.parse(attr(map, 'bubbles')))[0];
  assert.match(bubble, /<strong><span data-mc-value="name"><\/span><\/strong>/);
  assert.match(bubble, /<b>ok<\/b>/);
  // The tag goes (its inline text stays as text, as in astro-sdk: js-map-dsl's sanitizer).
  assert.doesNotMatch(bubble, /<script/);
  assert.notEqual(attr(map, 'mapId'), attr(tree.children[3], 'mapId'));
  assert.match(tree.children[2].value, /^```mapconductor\nMapLibreMapView \{/);
});

test('a mistake stops the build with the file and its line; relative files are not taken yet', async () => {
  await assert.rejects(run('text\n\n```mapconductor\nMapLibreMapView {\n    Markr {}\n}\n```'), /\/site\/docs\/a\.md:5:5: .*Markr/);
  await assert.rejects(
    run('```mapconductor\nMapLibreMapView {\n    GroundImage { bounds = GeoRectBounds(southWest = (1, 2), northEast = (3, 4)); imageUrl = "./a.png" }\n}\n```'),
    /static\//,
  );
});
