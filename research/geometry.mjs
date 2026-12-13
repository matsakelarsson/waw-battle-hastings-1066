// The ground and the period features of battle.yaml, from the open data
// notes/topography.md names: the sea and the tidal inlets of 1066 from the
// Environment Agency's terrain model, the open heath of the battle ridge, the
// wet valleys, the woods (Natural England's ancient woodland, a minimum for
// 1066), the streams, the ridge road from Hastings, the Domesday hamlets and
// their fields, and the modern works left out of the relief. Writes
// downloads/geometry.json: { areas, features, excludes }, each a list of YAML
// flow lines for assemble.mjs. Needs downloads/ (fetch.sh).
//   node research/geometry.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { makeGrid } from './grid.mjs';

const here = (f) => fileURLToPath(new URL(f, import.meta.url));
const json = (f) => JSON.parse(readFileSync(here(f), 'utf8'));
const DTM = json('downloads/topo-ea-dtm.json');
const FRAME = { w: DTM.w, s: DTM.s, e: DTM.e, n: DTM.n };
const G = makeGrid(FRAME, 20);
const r5 = (p) => [+p[0].toFixed(5), +p[1].toFixed(5)];
const flat = (pts) => `[${pts.map((p) => `[${r5(p).join(', ')}]`).join(', ')}]`;
const poly = (rings) => `[${rings.map(flat).join(', ')}]`;
const q = JSON.stringify;
const areas = [], features = [], excludes = [];

// ---- Height (EA LIDAR Composite DTM 2022, 5 m cells), sampled at each 20 m cell.
const dtm = (() => {
  const b = readFileSync(here('downloads/topo-ea-dtm.bin')), d = new Float32Array(b.buffer, b.byteOffset, b.length / 4);
  return (lon, lat) => { const i = Math.floor(((lon - DTM.w) / (DTM.e - DTM.w)) * DTM.nx), j = Math.floor(((DTM.n - lat) / (DTM.n - DTM.s)) * DTM.ny); return i < 0 || j < 0 || i >= DTM.nx || j >= DTM.ny ? NaN : d[j * DTM.nx + i]; };
})();
const H = new Float32Array(G.NX * G.NY);
for (let c = 0; c < H.length; c++) { const [lon, lat] = G.lonlat(c); H[c] = dtm(lon, lat); }
const inBox = ([lon, lat], [w, s, e, n]) => lon >= w && lon <= e && lat >= s && lat <= n;

// ---- OpenStreetMap features as extracted by osm-features.mjs (notes/osm-features.geojson).
const geo = json('notes/osm-features.geojson').features;
const lines = (f) => (f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.type === 'MultiLineString' ? f.geometry.coordinates : []);
const polys = (f) => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : []);
const byKind = (k) => geo.filter((f) => f.properties.kind === k);
const byName = (s) => geo.find((f) => f.properties.name.startsWith(s));

// ---- The sea: the composite fills it at about -3.6 m; everything below -1 m joined to the south edge.
const sea = G.flood([[0.45, 50.846], [0.55, 50.846], [0.62, 50.846]], (c) => H[c] < -1);
features.push(`    - { kind: water, name: "English Channel", named: false, polygons: [${G.polygons(sea, 1, 15).map((p) => poly(p).slice(1, -1)).join(', ')}], source: "Environment Agency LIDAR Composite DTM 2022 (OGL v3.0): the sea the model fills below -1 m", estimate: true, why: "Today's coast; the town of 1066 and its harbour lay a little further out under the cliffs, since lost to the sea (topography.md 9)" }`);

// ---- Tidal inlets of 1066: ground below 4 m OD in the Combe Haven, the Brede and the edge of the Pevensey Levels (topography.md 9).
const TIDAL = [
  ['Combe Haven', [0.44, 50.845, 0.535, 50.878], 'The lower Asten: a tidal inlet with salt marsh and creeks from Bulverhythe up to below Crowhurst, flooded at high tide.'],
  ['Brede marshes', [0.585, 50.895, 0.63, 50.955], 'The tidal Brede: salt marsh and creeks, navigable to Brede in the middle ages.'],
  ['Pevensey Levels', [0.40, 50.845, 0.43, 50.875], 'The eastern edge of the tidal inlet of Pevensey, where the Normans landed on 28 September.'],
];
const tidalG = G.grid();
for (const [name, box, text] of TIDAL) {
  const g = G.grid();
  for (let c = 0; c < g.length; c++) if (!sea[c] && H[c] < 4 && inBox(G.lonlat(c), box)) g[c] = tidalG[c] = 1;
  for (const p of G.polygons(g, 3, 20)) areas.push(`      - { kind: marsh, name: ${q(name)}, polygons: ${poly(p)}, text: ${q(text)}, source: "EA LIDAR Composite DTM 2022 (OGL v3.0) below 4 m OD, on a 20 m grid; Smyth and Jennings 1988 (topography.md 9)", estimate: true, why: "Today's mean high water of spring tides is about 3.7 m at Hastings; the sea stood a little lower in 1066, but the drained peat has shrunk since, so the two roughly cancel" }`);
}

// ---- Woods: Natural England's Ancient Woodland Inventory (wooded since at least 1600), a minimum for the Weald of 1066 (topography.md 11).
const woodG = G.grid();
for (const f of [...json('downloads/topo-ne-ancient-woodland-0.json').features, ...json('downloads/topo-ne-ancient-woodland-500.json').features]) {
  const ps = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  for (const p of ps) G.fill(woodG, p, 1);
}
// The battle ridge and its south face were open heath (below): no wood on them.
// Inside a rough outline round the ridge, from the west ravine to the station saddle and north over Caldbec Hill.
const HEATH_RING = [[0.4762, 50.9150], [0.4775, 50.9105], [0.4830, 50.9070], [0.4900, 50.9075], [0.4950, 50.9095], [0.4985, 50.9130], [0.4960, 50.9170],
  [0.4925, 50.9200], [0.4905, 50.9240], [0.4870, 50.9262], [0.4815, 50.9255], [0.4790, 50.9220], [0.4770, 50.9190], [0.4762, 50.9150]];
const heathG = G.grid(), inHeath = G.grid();
G.fill(inHeath, [HEATH_RING], 1);
for (let c = 0; c < heathG.length; c++) if (H[c] > 50 && inHeath[c]) { heathG[c] = 1; woodG[c] = 0; }

// ---- Wet ground: the valley floors below the field (under 45 m between the ridge and Telham) and 30 m either side of every stream.
const wetG = G.grid();
for (let c = 0; c < wetG.length; c++) if (H[c] < 45 && !sea[c] && !tidalG[c] && inBox(G.lonlat(c), [0.470, 50.900, 0.500, 50.912])) wetG[c] = 1;
const streams = byKind('stream-now').filter((f) => !/^(Combe Haven|Oakwood Gill)/.test(f.properties.name));   // Oakwood Gill is drawn as the Malfosse
for (const f of streams) for (const l of lines(f)) G.stroke(wetG, l, 1);
for (let c = 0; c < wetG.length; c++) if (sea[c] || tidalG[c] || heathG[c]) wetG[c] = 0;

// ---- Hamlets of Domesday (topography.md 10) and their fields: a patch of tilled ground round each, about a quarter of the land at most.
const HAMLETS = [
  // name, [lon, lat], households 1086 (null: not given), fields radius m
  ['Uckham', [0.49677, 50.92127], 4, 350], ['Whatlington', [0.51197, 50.93893], 9, 450], ['Beech', [0.52670, 50.94761], 3, 300],
  ['Netherfield', [0.44078, 50.94044], 13, 500], ['Broomham', [0.45265, 50.89522], 6, 400], ['Ninfield', [0.42373, 50.88683], 11, 450],
  ['Crowhurst', [0.49484, 50.88533], 22, 600], ['Wilting', [0.52232, 50.86675], 14, 450], ['Cortesley', [0.52135, 50.84879], 27, 500],
  ['Filsham', [0.53604, 50.85746], 89, 700], ['Hollington', [0.55124, 50.87512], 18, 500], ['Westfield', [0.58217, 50.91941], 8, 400],
  ['Sedlescombe', [0.52621, 50.93862], 11, 450], ['Hurst', [0.54094, 50.94730], null, 300], ['Bathurst', [0.51052, 50.91198], null, 300],
];
// A rough blob round a centre, the same every run (from its position), so it does not read as a drawn shape.
const blob = ([lon, lat], r, n = 14) => {
  let h = Math.abs(Math.round(lon * 1e5) * 31 + Math.round(lat * 1e5)) % 2147483647 || 1;
  const rnd = () => ((h = (h * 16807) % 2147483647) / 2147483647);
  const ks = Array.from({ length: n }, () => 0.7 + rnd() * 0.5);
  const ring = ks.map((k, i) => { const a = (i / n) * Math.PI * 2; return [lon + (r * k * Math.cos(a)) / G.kx, lat + (r * k * Math.sin(a)) / G.ky]; });
  return [...ring, ring[0]];
};
const fieldG = G.grid();
for (const [, at, , r] of HAMLETS) G.fill(fieldG, [blob(at, r)], 1);
for (let c = 0; c < fieldG.length; c++) if (sea[c] || tidalG[c] || wetG[c] || heathG[c]) fieldG[c] = 0; else if (fieldG[c]) woodG[c] = 0;
for (let c = 0; c < woodG.length; c++) if (sea[c] || tidalG[c]) woodG[c] = 0;

// Areas, in drawing order: fields, heath, woods, wet ground (the tidal marsh is above).
for (const p of G.polygons(fieldG, 2, 20)) areas.unshift(`      - { kind: stubble, polygons: ${poly(p)}, text: "The fields of a Domesday hamlet, harvested in August; some already ploughed for winter wheat.", source: "Open Domesday (the manor's grid square, topography.md 10); Gardiner 1995 via Harris 2009 (about a quarter of the land tilled)", estimate: true, why: "Where each hamlet's fields lay is not known: a patch round the manor's grid-square centre, kept off the wet ground and the battle ridge" }`);
for (const p of G.polygons(heathG, 5, 20)) areas.push(`      - { kind: heath, polygons: ${poly(p)}, text: "Rough heath and furze, untilled and almost without trees: open going, a steady climb up the south face.", source: "Carmen v. 366 ('non cultus ager'); Baring 1909 p. 218; Lower, SAC vi (topography.md 11)", estimate: true, why: "The open ground drawn above 50 m from the west ravine to the station saddle and north to Caldbec Hill" }`);
for (const p of G.polygons(woodG, 1, 20)) areas.push(`      - { kind: woods, polygons: ${poly(p)}, source: "Natural England, Ancient Woodland Inventory (OGL v3.0), on a 20 m grid (topography.md 11)", estimate: true, why: "Woodland since at least 1600, a minimum for the Weald of 1066, which was more wooded; kept off the battle ridge, which was open" }`);
for (const p of G.polygons(wetG, 1, 15)) areas.push(`      - { kind: marsh, polygons: ${poly(p)}, text: "Wet valley floor and stream sides: soft, broken going, worst for horse.", source: "English Heritage, 2013 landscape analysis ('bisected by streams and probably marshy'); Freeman iii p. 444; OpenStreetMap streams (ODbL) (topography.md 4)", estimate: true, why: "Drawn as the valley floor below 45 m under the field and 30 m either side of each stream" }`);

// ---- Streams (today's courses; the ponds dammed since are drawn as streams).
for (const f of streams) {
  const named = !/^(Unnamed|Other named)/.test(f.properties.name);
  const name = f.properties.name.replace(/ \(.*$/, '');
  const ls = lines(f).map((l) => G.simplify(l, 8)).filter((l) => l.length > 1);
  features.push(`    - { kind: stream, name: ${q(named ? name : 'Stream')}${named ? '' : ', named: false'}, lines: [${ls.map(flat).join(', ')}], source: "OpenStreetMap (ODbL), ${[].concat(f.properties.osm).length} ways (notes/osm-features.geojson)", estimate: true, why: "Today's course; the ponds and lakes on it were made after 1066 and are drawn as the stream" }`);
}
const haven = byName('Combe Haven');
features.push(`    - { kind: river, name: "Combe Haven", named: false, lines: [${lines(haven).map((l) => flat(G.simplify(l, 10))).join(', ')}], width_m: 12, source: "OpenStreetMap (ODbL) (notes/osm-features.geojson)", estimate: true, why: "Today's channel through the inlet's salt marsh" }`);

// ---- The ridge road, Hastings to Caldbec (topography.md 9): the notes' line, densified and pulled onto today's A2100 where it runs within 60 m.
const a2100 = lines(byName('A2100')).flat();
const ROAD = [[0.5852, 50.8563], [0.5795, 50.8605], [0.5740, 50.8650], [0.5680, 50.8720], [0.5610, 50.8810], [0.5550, 50.8880], [0.5470, 50.8905], [0.5391, 50.8914],
  [0.5320, 50.8945], [0.5259, 50.8981], [0.5170, 50.9010], [0.5080, 50.9045], [0.5010, 50.9075], [0.4961, 50.9097], [0.4919, 50.9123], [0.4905, 50.9143],
  [0.4857, 50.9150], [0.4840, 50.9168], [0.4826, 50.9184], [0.4835, 50.9205], [0.4849, 50.9223], [0.4870, 50.9260], [0.4905, 50.9300], [0.4960, 50.9345], [0.5050, 50.9380], [0.5120, 50.9389]];
const dense = [];
for (let i = 1; i < ROAD.length; i++) {
  const [a, b] = [ROAD[i - 1], ROAD[i]], n = Math.max(1, Math.ceil(Math.hypot((b[0] - a[0]) * G.kx, (b[1] - a[1]) * G.ky) / 80));
  for (let k = i === 1 ? 0 : 1; k <= n; k++) dense.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]);
}
const snapped = dense.map((p) => {
  let best = null, bd = 60;
  for (const v of a2100) { const d = Math.hypot((v[0] - p[0]) * G.kx, (v[1] - p[1]) * G.ky); if (d < bd) { bd = d; best = v; } }
  return best && p[1] < 50.9150 ? best : p;   // north of the abbey the 1836 London Road left the old line
});
features.push(`    - { kind: road, name: "Hastings road", aliases: ["the road from Hastings", "the ridge road"], line: ${flat(G.simplify(snapped, 10))}, width_m: 6, source: "Harris 2009 §2.3 (the Fairlight-Battle-Netherfield ridgeway); today's A2100 south of Battle, Mount Street and Caldbec Hill north of it (OpenStreetMap, ODbL) (topography.md 9)", estimate: true, why: "An old trackway along the ridge, probably prehistoric or Roman; its exact course in 1066 is not known, and today's road keeps to the same ridge" }`);

// ---- Hastings: the town of 1066 in the Priory Valley and William's wooden castle on the West Hill (topography.md 9).
features.push(`    - { kind: town, name: "Hastings", polygon: ${flat(blob([0.5790, 50.8575], 260))}, source: "Baring 1909 (the town in the Priory Valley); Domesday (a borough) (topography.md 9)", estimate: true, why: "The town of 1066 lay west of the old town, partly lost to the sea since; drawn as a patch of houses at the valley's mouth" }`);
features.push(`    - { kind: castle, name: "William's castle", aliases: ["the castle"], at: [0.58522, 50.85628], source: "Battle chronicle ('a castle of wood'); Tapestry scene 45; Castle Mount, OpenStreetMap node 9283285253 (topography.md 9)", estimate: true, why: "The first castle is usually put on the West Hill, where the stone castle stands" }`);
for (const [name, at, hh] of HAMLETS) features.push(`    - { kind: village, name: ${q(name)}, polygon: ${flat(blob(at, hh && hh > 20 ? 110 : 70, 10))}, source: "Open Domesday${hh ? ` (${hh} households in 1086)` : ''}, at the manor's grid-square centre (topography.md 10)", estimate: true, why: "A hamlet of a few houses; Open Domesday places the manor only to its kilometre square" }`);

// ---- Named ground (topography.md 2-7).
const HILLS = [
  ['Caldbec Hill', [0.48492, 50.92232], 'Summit 109 m (EA DTM); Harold\'s muster at the hoar apple tree the night before, by tradition here (Marren, via Wikipedia)', ['the hoar apple tree']],
  ['Telham Hill', [0.52496, 50.89828], 'Summit 146 m by the road (EA DTM); Lower (SAC vi) and Baring 1909 put the Normans\' halt on its slope', ['Telham']],
  ['Hechelande', [0.5285, 50.8955], 'Battle chronicle (late); Baring 1909, appendix: the south-east side of Blackhorse Hill, the summit of Telham', []],
  ['Battle Hill', [0.50242, 50.90914], 'Top 101 m (EA DTM); the ridge south-east of the field the Normans came down', []],
  ['Senlac', [0.48600, 50.91560], 'The ridge where the English stood (Orderic\'s Senlac, late); the spur at 80-87 m under the abbey (EA DTM)', ['the ridge', 'Senlac ridge']],
  ['The hillock', [0.48228, 50.91397], 'A detached rise, top 73.5 m (EA DTM), cut off from the ridge by a trough: Freeman\'s English outpost and Lawson\'s hillock of the Tapestry (topography.md 3)', ['the hillock']],
];
for (const [name, at, source, aliases] of HILLS) features.push(`    - { kind: hill, name: ${q(name)}${aliases.length ? `, aliases: ${q(aliases)}` : ''}, at: ${flat([at]).slice(1, -1)}, source: ${q(source)}${name === 'Hechelande' || name === 'The hillock' ? ', estimate: true, why: "Where the sources\' place lay is a modern reading of today\'s ground"' : ''} }`);
const gill = byName('Oakwood Gill');
features.push(`    - { kind: ditch, name: "Malfosse", aliases: ["the Malfosse", "Oakwood Gill"], lines: [${lines(gill).map((l) => flat(G.simplify(l, 8))).join(', ')}], source: "Chevallier, SAC 101 (1963); Lemmon; OpenStreetMap Oakwood Gill (ODbL) (topography.md 7)", estimate: true, why: "Seven places have been proposed for the Malfosse; Oakwood Gill, 600 yards north of Caldbec Hill on the line of flight, is the leading modern view. Baring put it at Manser's Shaw, west of the field" }`);

// ---- Modern works left out of the relief (topography.md 12): railways, the 1836 road cuttings and banks, the trunk roads, dams and banks, the ponds and reservoirs, quarries and works.
const exG = G.grid();
const half = (m) => Math.max(0, Math.round(m / 2 / G.CELL));
for (const f of byKind('modern-rail')) if (!/tunnels/.test(f.properties.name)) for (const l of lines(f)) G.stroke(exG, l, half(40));
for (const f of byKind('modern-road')) for (const l of lines(f)) G.stroke(exG, l, half(f.properties.name.startsWith('Other') ? 30 : 40));
for (const k of ['modern-cutting', 'modern-embankment']) for (const f of byKind(k)) for (const l of lines(f)) G.stroke(exG, l, half(40));
for (const f of byKind('modern-water')) for (const p of polys(f)) G.fill(exG, p, 1);
for (const f of byKind('modern')) if (/Quarries|Wastewater/.test(f.properties.name)) for (const p of polys(f)) G.fill(exG, p, 1);
for (const p of G.polygons(exG, 0.05, 15)) excludes.push(`      - { name: "Modern work", polygon: ${flat(p[0])}, source: "OpenStreetMap (ODbL): railways, trunk and main roads, cuttings, embankments, dams, ponds and reservoirs, quarries and works (notes/osm-features.geojson), on a 20 m grid", why: "Made after 1066 and filled in from the ground round it (topography.md 12); the abbey's terrace is too slight to tell from its surroundings at this smoothing" }`);

writeFileSync(here('downloads/geometry.json'), JSON.stringify({ areas, features, excludes }));
// The sea and tidal ground as a grid, for units.mjs and `npm run tracks` (a unit standing in water).
writeFileSync(here('downloads/wet.json'), JSON.stringify({ frame: FRAME, cell: G.CELL, nx: G.NX, ny: G.NY }));
writeFileSync(here('downloads/wet.bin'), Uint8Array.from(sea, (v, c) => v || tidalG[c]));
const ha = (g) => Math.round(g.reduce((a, b) => a + b, 0) * G.CELL * G.CELL / 1e4);
console.error(`sea ${ha(sea)} ha, tidal ${ha(tidalG)} ha, woods ${ha(woodG)} ha, heath ${ha(heathG)} ha, wet ${ha(wetG)} ha, fields ${ha(fieldG)} ha; excludes ${excludes.length}; areas ${areas.length}, features ${features.length}`);
