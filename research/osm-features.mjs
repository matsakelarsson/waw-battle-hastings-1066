// Today's ground between Hastings and Caldbec Hill from the OpenStreetMap
// extracts in downloads/ (sh research/fetch.sh): the streams, ponds, coast
// and woods as they are now, the sites of 1066, and the modern works the
// relief should leave out. Prints GeoJSON (lon/lat, 5 decimals, simplified to
// about 5 m); each feature carries the OSM ids it was built from.
//   node research/osm-features.mjs > research/notes/osm-features.geojson
// notes/topography.md says which of these stand for the ground of 1066.
import { readFileSync, existsSync } from 'node:fs';

const dl = (f) => new URL(`downloads/${f}`, import.meta.url).pathname;
const hasGeom = (e) => Boolean(e.geometry || e.members?.some((m) => m.geometry));
const elements = new Map();
for (const f of ['osm-water.json', 'osm-modern.json', 'osm-named.json', 'osm-abbey.json', 'osm-landcover.json']) {
  if (!existsSync(dl(f))) { console.error(`missing downloads/${f}; run research/fetch.sh`); continue; }
  for (const e of JSON.parse(readFileSync(dl(f))).elements) {
    const key = `${e.type}/${e.id}`, old = elements.get(key);
    if (!old || (hasGeom(e) && !hasGeom(old))) elements.set(key, e);
  }
}
const get = (type, id) => {
  const e = elements.get(`${type}/${id}`);
  if (!e) throw new Error(`${type} ${id} is not in the downloads`);
  return e;
};

// The terrain frame (notes/topography.md, "The view"), used to clip the filtered sets.
const VIEW = { w: 0.40, s: 50.845, e: 0.63, n: 50.955 };
// The battlefield and the ground the armies crossed, for the small modern works.
const FIELD = { w: 0.455, s: 50.885, e: 0.53, n: 50.94 };
const inBox = (g, b) => g.some((p) => p.lon >= b.w && p.lon <= b.e && p.lat >= b.s && p.lat <= b.n);

const kx = 70250, ky = 111230; // metres per degree at 50.9° N
function simplify(pts, tol = 5) {
  if (pts.length < 3) return pts;
  const [a, b] = [pts[0], pts[pts.length - 1]];
  const dx = (b.lon - a.lon) * kx, dy = (b.lat - a.lat) * ky, L = Math.hypot(dx, dy);
  let worst = 0, at = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const px = (pts[i].lon - a.lon) * kx, py = (pts[i].lat - a.lat) * ky;
    const d = L === 0 ? Math.hypot(px, py) : Math.abs(px * dy - py * dx) / L;
    if (d > worst) { worst = d; at = i; }
  }
  if (worst <= tol) return [a, b];
  return [...simplify(pts.slice(0, at + 1), tol).slice(0, -1), ...simplify(pts.slice(at), tol)];
}
const coords = (pts) => simplify(pts).map((p) => [+p.lon.toFixed(5), +p.lat.toFixed(5)]);
const same = (p, q) => p.lat === q.lat && p.lon === q.lon;

// Joins way geometries end to end into as few lines (or rings) as they allow.
function chain(geoms) {
  const left = geoms.map((g) => [...g]), out = [];
  while (left.length) {
    let line = left.shift(), grew = true;
    while (grew) {
      grew = false;
      for (let i = 0; i < left.length; i++) {
        const g = left[i];
        if (same(line.at(-1), g[0])) line = [...line, ...g.slice(1)];
        else if (same(line.at(-1), g.at(-1))) line = [...line, ...[...g].reverse().slice(1)];
        else if (same(line[0], g.at(-1))) line = [...g, ...line.slice(1)];
        else if (same(line[0], g[0])) line = [...[...g].reverse(), ...line.slice(1)];
        else continue;
        left.splice(i, 1); grew = true; break;
      }
    }
    out.push(line);
  }
  return out;
}
function rings(ref) {
  const [type, id] = ref.split('/'), e = get(type, id);
  if (type === 'way') return [e.geometry];
  return chain(e.members.filter((m) => m.type === 'way' && m.role !== 'inner' && m.geometry).map((m) => m.geometry));
}

const features = [];
function area(name, kind, refs, props = {}) {
  if (!refs.length) { console.error(`nothing for ${name}`); return; }
  const polys = refs.flatMap(rings).filter((r) => r.length > 3).map((r) => [coords(r)]);
  features.push({ type: 'Feature', properties: { name, kind, osm: refs, ...props },
    geometry: polys.length === 1 ? { type: 'Polygon', coordinates: polys[0] } : { type: 'MultiPolygon', coordinates: polys } });
}
function line(name, kind, refs, props = {}) {
  if (!refs.length) { console.error(`nothing for ${name}`); return; }
  const lines = chain(refs.flatMap((r) => {
    const [type, id] = r.split('/'), e = get(type, id);
    return type === 'way' ? [e.geometry] : e.members.filter((m) => m.type === 'way' && m.geometry).map((m) => m.geometry);
  })).map(coords);
  features.push({ type: 'Feature', properties: { name, kind, osm: refs, ...props },
    geometry: lines.length === 1 ? { type: 'LineString', coordinates: lines[0] } : { type: 'MultiLineString', coordinates: lines } });
}
function point(name, kind, ref, props = {}) {
  const e = get(...ref.split('/'));
  const c = e.lat ? e : { lat: (e.bounds.minlat + e.bounds.maxlat) / 2, lon: (e.bounds.minlon + e.bounds.maxlon) / 2 };
  features.push({ type: 'Feature', properties: { name, kind, osm: [ref], ...props }, geometry: { type: 'Point', coordinates: [+c.lon.toFixed(5), +c.lat.toFixed(5)] } });
}
const geomOf = (e) => e.geometry || e.members?.flatMap((m) => m.geometry || []) || [];
const refs = (test, types = ['way'], box = VIEW) => [...elements.values()]
  .filter((e) => types.includes(e.type) && hasGeom(e) && test(e.tags || {}) && inBox(geomOf(e), box))
  .map((e) => `${e.type}/${e.id}`);
const named = (name, extra = () => true) => refs((t) => t.name === name && /^(stream|river)$/.test(t.waterway || '') && extra(t));
const w = (...ids) => ids.map((i) => `way/${i}`);

// --- Water today.
line('Asten (head of the stream in the valley below the abbey ridge, flowing west)', 'stream-now', named('Asten'));
line('Powdermill Stream (the Asten below Powdermill Lake, south-west to Crowhurst)', 'stream-now', named('Powdermill Stream'));
line('Combe Haven (the lower Asten, Crowhurst to the sea at Bulverhythe)', 'stream-now', named('Combe Haven'));
line('Line (north of Caldbec Hill, east to Whatlington and the Rother)', 'stream-now', named('Line'));
line('Brede (upper course, Netherfield to Sedlescombe, and on east)', 'stream-now', named('Brede'));
line('Oakwood Gill (Chevallier\'s Malfosse)', 'stream-now', named('Oakwood Gill'));
line('Hollington Stream', 'stream-now', named('Hollington Stream'));
line('Marline Stream', 'stream-now', named('Marline Stream'));
line('Red River', 'stream-now', named('Red River'));
line('Other named gills and streams (Forge Stream, John\'s Gill, Rat Gill, Brokes Gill, Orchard Gill)', 'stream-now',
  refs((t) => /^(Forge Stream|John's Gill|Rat Gill|Brokes Gill|Orchard Gill)$/.test(t.name || '') && /^(stream|river)$/.test(t.waterway || '')));
line('Unnamed streams in the battlefield and its approaches', 'stream-now',
  refs((t) => t.waterway === 'stream' && !t.name, ['way'], FIELD));
line('Coastline today', 'coast-now', refs((t) => t.natural === 'coastline'));
area('Wetlands today', 'wetland-now', refs((t) => t.natural === 'wetland', ['way', 'relation']));

// --- Sites.
point('Traditional site of the high altar of Battle Abbey (memorial stone)', 'site', 'node/11183175689');
area('Battle Abbey church site (ruins)', 'site', w(271080102));
point('Senlac Hill (OSM summit node, ele 84)', 'site', 'node/3790561098');
area('Battle Abbey precinct and gatehouse (English Heritage)', 'site', w(271728318));
area('English Heritage battlefield (access land south of the abbey)', 'site', w(454740584));
point('Battle of Hastings (OSM battlefield marker)', 'site', 'node/455631093');
point('Caldbec Hill (summit)', 'site', 'node/5177949003');
point('Blackhorse Hill (summit of Telham Hill)', 'site', 'node/457124710');
point('Battle Hill (summit node, the ridge south-east of the abbey)', 'site', 'node/457124709');
point('Castle Mount, Hastings (site of William\'s castle)', 'site', 'node/9283285253');
point('Crowhurst manor house ruins (13th century)', 'site', 'way/1323201868');

// --- Modern works to leave out of the relief.
line('Hastings Line railway (1852) in view, with its cuttings, banks and tunnels', 'modern-rail',
  refs((t) => /^(rail)$/.test(t.railway || '') && /Hastings Line/.test(t.name || '')));
line('Other railways in view (East Coastway 1846, Bexhill West branch 1902-64, Ashford line)', 'modern-rail',
  refs((t) => /^(rail|disused|abandoned)$/.test(t.railway || '') && !/Hastings Line/.test(t.name || '')));
line('Railway tunnels', 'modern-rail', refs((t) => t.railway && t.tunnel && t.tunnel !== 'no'));
line('A21 (Whatlington-Baldslow line of 1836) in view', 'modern-road', refs((t) => /\bA21\b/.test(t.ref || '') && /^trunk|^primary/.test(t.highway || '')));
line('A2100 (Battle-Hastings road, London Road cut of 1836 north of Battle) in view', 'modern-road', refs((t) => /\bA2100\b/.test(t.ref || '')));
line('Other trunk and primary roads in view (A259, A28, A2690, A271)', 'modern-road',
  refs((t) => /^(trunk|primary)/.test(t.highway || '') && !/\bA21\b|\bA2100\b/.test(t.ref || '')));
line('Roads mapped in cutting in view', 'modern-cutting', refs((t) => t.highway && t.cutting && t.cutting !== 'no'));
line('Embankments in view (man_made=embankment; railway and road banks, dams)', 'modern-embankment',
  refs((t) => t.man_made === 'embankment' || t.man_made === 'dyke' || (t.highway && t.embankment && t.embankment !== 'no')));
line('Dams in view', 'modern-embankment', refs((t) => t.waterway === 'dam' || t.man_made === 'dam'));
area('Powdermill Lake (pond of the gunpowder works, 1676 on), below the battlefield', 'modern-water', w(21018814));
area('New Pond and the abbey ponds south of the abbey', 'modern-water', w(34282285));
area('Powdermill Reservoir (1930s), near Westfield', 'modern-water', w(27437342));
area('Forewood Reservoir', 'modern-water', w(1577460218));
area('Ponds and lakes in the battlefield and its approaches', 'modern-water',
  refs((t) => t.natural === 'water' && t.water !== 'river' && t.water !== 'stream', ['way', 'relation'], FIELD));
area('Quarries, pits and spoil in view', 'modern', refs((t) => t.landuse === 'quarry' || t.landuse === 'landfill' || t.man_made === 'spoil_heap', ['way', 'relation']));
area('Built-up land in view (Hastings, St Leonards, Bexhill, Battle)', 'modern',
  refs((t) => /^(residential|industrial|commercial|retail|brownfield|construction)$/.test(t.landuse || ''), ['way', 'relation']));
area('Wastewater and water works in view', 'modern', refs((t) => t.man_made === 'wastewater_plant' || t.man_made === 'water_works', ['way', 'relation']));
area('Sports grounds and golf courses in view (levelled)', 'modern',
  refs((t) => /^(golf_course|stadium|pitch|sports_centre)$/.test(t.leisure || ''), ['way', 'relation'], FIELD));

// --- Woods today (for comparison only: see notes on the Weald of 1066).
area('Woods today in the battlefield and its approaches', 'wood-now',
  refs((t) => t.natural === 'wood' || t.landuse === 'forest', ['way', 'relation'], FIELD));

console.log(JSON.stringify({ type: 'FeatureCollection', features }, null, 0).replace(/\},\{"type":"Feature"/g, '},\n{"type":"Feature"'));
