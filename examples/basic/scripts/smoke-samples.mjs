// Every sample page (docs/<category>/<page>.md): its maps load without a
// console error, each shows its code below it, and what pages do on a click.
// Run against a running site: BASE=http://localhost:3210 node scripts/smoke-samples.mjs <screenshot dir>
// LOCALE=en (de, es-419, th, hi) checks that language's pages (i18n/<locale>/) instead of Japanese.
import { readFileSync, readdirSync } from 'node:fs';
import { chromium } from 'playwright';

const BASE = process.env.BASE ?? 'http://localhost:3210';
const out = process.argv[2] ?? '.';
const LOCALE = process.env.LOCALE ?? 'ja';
const docs = new URL(LOCALE === 'ja' ? '../docs/' : `../i18n/${LOCALE}/docusaurus-plugin-content-docs/current/`, import.meta.url);
const PAGES = readdirSync(docs, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .flatMap((d) => readdirSync(new URL(`${d.name}/`, docs)).filter((f) => f.endsWith('.md')).map((f) => `${d.name}/${f.slice(0, -3)}`));
const prefix = LOCALE === 'ja' ? '' : `/${LOCALE}`;
const urlOf = (page) => `${prefix}${page === 'start/hello-map' ? '/' : `/${page}`}`;

// The text the pages' bubbles and buttons show, read from the pages themselves
// (a KML name is in the file: Japanese in <name>, English in name_en for the other languages).
const md = (page) => readFileSync(new URL(`${page}.md`, docs), 'utf8');
const TEXT = {
  station: md('start/hello-map').match(/content \{\s*\*\*([^*]+)\*\*/)[1],
  reset: md('start/reset-button').match(/ResetButton \{[^}]*label = "([^"]+)"/)[1],
  bubbleOf: (page, marker) => md(page).match(new RegExp(`marker = "${marker}"\\s*content \\{ \\*\\*([^*]+)\\*\\*`))[1],
  magnitude: md('extension/geojson-earthquakes').match(/\*\*([^*{]*)\{\{ quake\.properties\.mag/)[1],
  kml: LOCALE === 'ja'
    ? { point: '八坂の塔（法観寺）（見どころ）', multi: '清水寺（寺院（境内））', route: '清水坂〜ねねの道（散策路）' }
    : { point: 'Yasaka Pagoda (Hokan-ji)', multi: 'Kiyomizu-dera', route: 'Kiyomizu-zaka to Nene-no-michi' },
};

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const res = {};
const ok = (name, cond, detail) => { res[name] = cond ? 'OK' : `FAIL ${JSON.stringify(detail)}`; };

async function open(path) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 1000 } });
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 300)); });
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 300)));
  await page.goto(`${BASE}${path}`);
  // Every map of the page has its state and its map (the holder) once loaded.
  await page.waitForFunction(() => {
    const maps = [...document.querySelectorAll('.mapconductor-map')];
    return maps.length > 0 && maps.every((m) => m.mapState?.getMapViewHolder());
  }, null, { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(2500);
  return { page, errors };
}

/** Screen point of a coordinate on the page's `index`th map. */
const screenOf = (page, lat, lng, index = 0) => page.evaluate(([lat, lng, index]) => {
  const map = document.querySelectorAll('.mapconductor-map')[index];
  const p = map.mapState.getMapViewHolder().toScreenOffset({ latitude: lat, longitude: lng, altitude: 0 });
  const r = map.getBoundingClientRect();
  return { x: r.left + p.x, y: r.top + p.y };
}, [lat, lng, index]);

const click = async (page, lat, lng, index = 0, dy = 0) => {
  const at = await screenOf(page, lat, lng, index);
  await page.mouse.click(at.x, at.y + dy);
  await page.waitForTimeout(1000);
};

const toView = async (page, index) => {
  await page.evaluate((i) => document.querySelectorAll('.mapconductor-map')[i].scrollIntoView({ block: 'center' }), index);
  await page.waitForTimeout(800);
};

const bubbles = (page) => page.evaluate(() =>
  [...document.querySelectorAll('.mc-info-bubble-content')]
    .filter((b) => b.getBoundingClientRect().width > 0 && getComputedStyle(b).visibility !== 'hidden')
    .map((b) => b.textContent.trim().replace(/\s+/g, ' ').slice(0, 40)));

/** Errors of a provider refusing this origin for its key. */
const KEY_ORIGIN_ERRORS = [
  /RefererNotAllowedMapError/,
  /\[MapKit\] Initialization failed because the authorization token is invalid\. Origin does not match/,
  /status of 401/,
  /atlas\.microsoft\.com.*blocked by CORS policy/,
  /^Failed to load resource: net::ERR_FAILED$/,
  /^TypeError: Failed to fetch/,
  /Longdo Map API Key Error|window\.longdo is undefined/,
];

// Every page: loads, shows its code, no errors.
for (const id of PAGES) {
  const { page, errors } = await open(urlOf(id));
  const maps = await page.evaluate(() => [...document.querySelectorAll('.mapconductor-map')].map((m) => !!m.mapState?.getMapViewHolder()));
  ok(`${id}: maps load`, maps.length > 0 && maps.every(Boolean), maps);
  const code = await page.evaluate(() => [...document.querySelectorAll('.mapconductor-map')].map((m) =>
    // Docusaurus draws each line as an element: no newline in the text.
    /^`{3,}mapconductor\s*[A-Z]\w*MapView/.test(m.nextElementSibling?.querySelector('pre')?.textContent ?? '')));
  ok(`${id}: each map shows its code below it`, code.length > 0 && code.every(Boolean), code);
  await page.screenshot({ path: `${out}/sample-${id.replace('/', '-')}.png` });
  // A provider whose key is bound to other origins refuses this one (the site's .env
  // keys: Google and MapKit to the demo domain, Azure to its own list). Not this page's fault.
  const real = id.startsWith('providers/') ? errors.filter((e) => !KEY_ORIGIN_ERRORS.some((re) => re.test(e))) : errors;
  ok(`${id}: no console errors`, real.length === 0, real);
  await page.close();
}

// hello-map: step 3's bubble on a marker click.
{
  const { page } = await open(urlOf('start/hello-map'));
  await toView(page, 2);
  await click(page, 35.6812, 139.7671, 2, -15);
  const b = await bubbles(page);
  ok('hello-map: the marker opens its bubble', b.some((t) => t.startsWith(TEXT.station)), b);
  await page.close();
}

// Bubbles open at first; a map click closes them.
{
  const { page } = await open(`${prefix}/bubble/info-bubble-multiple`);
  await toView(page, 0);
  const first = await bubbles(page);
  // The bubbles stack as their markers: Coit Tower's marker (further south) is in front of
  // Pier 39's, so its bubble is drawn after it (on top where they overlap), though Pier 39 is
  // written last. They share one layer, so the order in the DOM is the order they are drawn in.
  const stack = await bubbles(page);
  ok('info-bubble-multiple: the bubbles stack as their markers (Coit Tower over Pier 39)',
    stack.findIndex((t) => t.startsWith(TEXT.bubbleOf('bubble/info-bubble-multiple', 'pier-39')))
      < stack.findIndex((t) => t.startsWith(TEXT.bubbleOf('bubble/info-bubble-multiple', 'coit-tower'))), stack);
  await click(page, 37.75, -122.45);
  ok('info-bubble-multiple: three open at first, a map click closes all', first.length === 3 && (await bubbles(page)).length === 0, first);
  await page.close();
}

// A bubble's Markdown and HTML: GitHub's tags only, the image from static/.
{
  const { page } = await open(`${prefix}/bubble/info-bubble-rich`);
  await toView(page, 0);
  const html = await page.evaluate(() => {
    const b = document.querySelector('.mc-info-bubble-content');
    return b ? { img: b.querySelector('img')?.getAttribute('src'), h: !!b.querySelector('h3,h2,h4'), script: !!b.querySelector('script') } : null;
  });
  ok('info-bubble-rich: heading and image in the bubble, no script', html?.img === '/img/golden-gate-park.png' && html.h && !html.script, html);
  await page.close();
}

// ResetButton: bubble opened, marker dragged, camera moved; the button puts all back.
{
  const { page } = await open(`${prefix}/start/reset-button`);
  await toView(page, 0);
  await click(page, 35.6812, 139.7671, 0, -15);
  const opened = await bubbles(page);
  const from = await screenOf(page, 35.6812, 139.7671);
  await page.mouse.move(from.x, from.y - 15);
  await page.mouse.down();
  for (let i = 1; i <= 10; i++) await page.mouse.move(from.x + 12 * i, from.y - 15 + 6 * i);
  await page.mouse.up();
  await page.waitForTimeout(800);
  await page.evaluate(() => {
    const s = document.querySelector('.mapconductor-map').mapState;
    s.moveCameraTo(s.cameraPosition.copy({ position: { latitude: 35.69, longitude: 139.70, altitude: 0 }, zoom: 12 }));
  });
  await page.waitForTimeout(1000);
  const button = page.locator('.mc-reset-button');
  ok('reset-button: its label is the one written', (await button.getAttribute('aria-label')) === TEXT.reset);
  await button.click();
  await page.waitForTimeout(1500);
  const camera = await page.evaluate(() => {
    const c = document.querySelector('.mapconductor-map').mapState.cameraPosition;
    return { lat: c.position.latitude, lng: c.position.longitude, zoom: c.zoom };
  });
  ok('reset-button: the bubble opened, and the button closes it (the var back)', opened.length === 1 && (await bubbles(page)).length === 0, opened);
  ok('reset-button: the camera back as written', Math.abs(camera.lat - 35.6812) < 1e-4 && Math.abs(camera.lng - 139.7671) < 1e-4 && Math.abs(camera.zoom - 15) < 0.01, camera);
  // The marker is back where the block put it: a click there opens its bubble again.
  await click(page, 35.6812, 139.7671, 0, -15);
  ok('reset-button: the dragged marker is back at its written position', (await bubbles(page)).length === 1, await bubbles(page));
  await page.screenshot({ path: `${out}/reset-button-after.png` });
  await page.close();
}

// Files from static/: the images are served and loaded.
for (const [path, file] of [['/marker/marker-image-icon', '/img/pin-red.png'], ['/layer/ground-image', '/img/university_of_eswatini.png']]) {
  const { page } = await open(path);
  const loaded = await page.evaluate((file) => performance.getEntriesByType('resource').some((e) => e.name.endsWith(file)), file);
  ok(`${path}: ${file} is loaded`, loaded, file);
  await page.close();
}

// Extensions: the tile service worker (GeoJSON, KML and heatmap tiles) is served and controls the page.
{
  const { page } = await open(`${prefix}/extension/geojson-basic`);
  const sw = await page.evaluate(async () => {
    const reg = await navigator.serviceWorker.getRegistration();
    return { script: reg?.active?.scriptURL ?? reg?.installing?.scriptURL ?? null };
  });
  ok('extension: /tile-sw.js is the registered service worker', /\/tile-sw\.js$/.test(sw.script ?? ''), sw);
  await page.close();
}

// Earthquakes: a point's bubble shows that quake ({{ quake.properties.mag }} …), another point changes it.
{
  const { page } = await open(`${prefix}/extension/geojson-earthquakes`);
  await toView(page, 0);
  await page.waitForTimeout(2500);
  await click(page, 51.867, 176.888);
  const first = await bubbles(page);
  await click(page, 44.026, 147.608);
  const second = await bubbles(page);
  ok('geojson-earthquakes: the bubble shows the clicked quake, and the next one',
    first.length === 1 && first[0].startsWith(`${TEXT.magnitude}7.4`) && second.length === 1 && second[0].startsWith(TEXT.magnitude) && second[0] !== first[0],
    { first, second });
  await page.screenshot({ path: `${out}/earthquake-bubble.png` });
  await page.close();
}

// KML: a point, the second polygon of a MultiGeometry, a route; an empty spot closes the bubble.
{
  const { page } = await open(`${prefix}/extension/kml-layer`);
  await toView(page, 0);
  await page.waitForTimeout(2500);
  await click(page, 34.9986, 135.7792);
  const point = await bubbles(page);
  ok('kml-layer: a point shows its name and ExtendedData in the bubble', point.length === 1 && point[0].startsWith(TEXT.kml.point), point);
  await click(page, 34.9938, 135.7865);
  const multi = await bubbles(page);
  ok('kml-layer: the second polygon of a MultiGeometry is the same placemark', multi.length === 1 && multi[0].startsWith(TEXT.kml.multi), multi);
  await click(page, 35.0015, 135.7875);
  ok('kml-layer: an empty spot closes the bubble', (await bubbles(page)).length === 0, await bubbles(page));
  await click(page, 34.9976, 135.7804);
  const route = await bubbles(page);
  ok('kml-layer: a route (LineString) is hit too', route.length === 1 && route[0].startsWith(TEXT.kml.route), route);
  await page.screenshot({ path: `${out}/kml-clicked.png` });
  await page.close();
}

// Heatmap: the 120 points of one HeatmapPoints are drawn (the heatmap's red is on the map).
{
  const { page } = await open(`${prefix}/extension/heatmap`);
  await toView(page, 0);
  await page.waitForTimeout(4000);
  const shot = (await page.locator('.mapconductor-map').first().screenshot()).toString('base64');
  const red = await page.evaluate(async (shot) => {
    const img = new Image();
    img.src = `data:image/png;base64,${shot}`;
    await img.decode();
    const canvas = document.createElement('canvas');
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);
    const { data } = ctx.getImageData(0, 0, img.width, img.height);
    let n = 0;
    for (let i = 0; i < data.length; i += 4) if (data[i] > 200 && data[i + 1] < 80 && data[i + 2] < 80) n++;
    return n;
  }, shot);
  ok('heatmap: the points of HeatmapPoints are drawn', red > 2000, red);
  await page.screenshot({ path: `${out}/heatmap.png` });
  await page.close();
}

// Clustering with clusterIcons: the step images are on screen at the first render. With the
// published js-sdk-core 0.5 an image that arrived while its marker was being added stayed blank
// (some runs); the group waits for the images until js-sdk-core#77 is published.
{
  const { page } = await open(`${prefix}/extension/marker-cluster`);
  await toView(page, 0);
  await page.waitForTimeout(4000);
  const map = page.locator('.mapconductor-map').first();
  const shot = (await map.screenshot()).toString('base64');
  const fills = { small: [14, 165, 164], medium: [245, 158, 11], large: [225, 29, 72] };
  const found = await page.evaluate(async ({ shot, fills }) => {
    const img = new Image();
    img.src = `data:image/png;base64,${shot}`;
    await img.decode();
    const canvas = document.createElement('canvas');
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);
    const { data } = ctx.getImageData(0, 0, img.width, img.height);
    const counts = Object.fromEntries(Object.keys(fills).map((k) => [k, 0]));
    for (let i = 0; i < data.length; i += 4) {
      for (const [k, [r, g, b]] of Object.entries(fills)) {
        if (Math.abs(data[i] - r) < 12 && Math.abs(data[i + 1] - g) < 12 && Math.abs(data[i + 2] - b) < 12) counts[k]++;
      }
    }
    return counts;
  }, { shot, fills });
  // 8 and 22 markers at the first camera: the amber (8 or more) and the red (15 or more) images, filled.
  // Tokyo at zoom 11 out of the 24526 post offices of the CSV file: the red (50 or more) and amber (10 or more) images, filled.
  ok('marker-cluster: the clusterIcons images are drawn at the first render', found.medium > 300 && found.large > 300, found);
  await page.screenshot({ path: `${out}/marker-cluster.png` });
  // Close in on one post office of the file: its marker's click shows its row (extra) in the bubble.
  await page.evaluate(() => {
    const s = document.querySelector('.mapconductor-map').mapState;
    s.moveCameraTo(s.cameraPosition.copy({ position: { latitude: 35.680562, longitude: 139.769381, altitude: 0 }, zoom: 19 }));
  });
  await page.waitForTimeout(3000);
  await click(page, 35.680562, 139.769381, 0, -15);
  const picked = await bubbles(page);
  ok('marker-cluster: a marker of the CSV file shows its name and address', picked.length === 1 && picked[0].includes('八重洲地下街郵便局') && picked[0].includes('八重洲2-1'), picked);
  await page.screenshot({ path: `${out}/marker-cluster-bubble.png` });
  await page.close();
}

// Tiles drawn in the browser (PMTiles, GeoPackage, vector tiles): served through the tile service worker.
const tilesServed = (page) => page.evaluate(() => performance.getEntriesByType('resource').filter((r) => r.name.includes('/__tiles/')).length);

{
  const { page } = await open(`${prefix}/extension/pmtiles-raster`);
  await toView(page, 0);
  await page.waitForTimeout(3000);
  const n = await tilesServed(page);
  ok('pmtiles-raster: the archive\'s tiles are drawn (served by the tile worker)', n > 0, n);
  await page.close();
}

// GeoPackage: the tile table and the feature tables of one .gpkg, read in parts (HTTP Range); a feature click.
{
  const { page } = await open(`${prefix}/extension/geopackage`);
  const ranged = [];
  page.on('response', (r) => { if (r.url().endsWith('.gpkg')) ranged.push(r.status()); });
  await page.reload();
  await page.waitForFunction(() => document.querySelector('.mapconductor-map')?.mapState?.getMapViewHolder(), null, { timeout: 30000 }).catch(() => {});
  await toView(page, 0);
  await page.waitForTimeout(5000);
  const n = await tilesServed(page);
  ok('geopackage: tiles of the tile table and the feature tables are drawn', n > 0, n);
  ok('geopackage: the file is read in parts (206), not whole', ranged.length > 0 && ranged.every((s) => s === 206), ranged.slice(0, 10));
  await page.screenshot({ path: `${out}/geopackage.png` });
  await click(page, 35.6812, 139.7671);
  await page.waitForTimeout(2000);
  const picked = await bubbles(page);
  ok('geopackage: a click on a feature shows its table and attributes', picked.length === 1 && /^(building|road|railway|waterarea|label)\s*[（(]id \d+[)）]/.test(picked[0]), picked);
  await page.screenshot({ path: `${out}/geopackage-click.png` });
  await page.close();
}

{
  const { page } = await open(`${prefix}/extension/vector-tile`);
  await toView(page, 0);
  await page.waitForTimeout(5000);
  const n = await tilesServed(page);
  ok('vector-tile: the style is drawn (tiles served by the tile worker)', n > 0, n);
  await page.screenshot({ path: `${out}/vector-tile.png` });
  await page.close();
}

console.log(JSON.stringify(res, null, 2));
await browser.close();
process.exit(Object.values(res).every((v) => v === 'OK') ? 0 : 1);
