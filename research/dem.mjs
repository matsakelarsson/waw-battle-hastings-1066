// Today's ground between Hastings and Caldbec Hill, to find heights and sample
// profiles for notes/topography.md, from either of two models:
//  - --ea (default when the grid exists): the Environment Agency's LIDAR
//    Composite DTM 2022 (bare earth, Open Government Licence v3.0), as the
//    lon/lat extract downloads/topo-ea-dtm.{bin,json} that `fetch-ea` writes;
//  - --glo: Copernicus GLO-30 (30 m surface model, what tools/terrain.mjs
//    reads where the grid does not reach): the tile N50 E000 in
//    ../.terrain-cache/, fetched here if missing.
//   node research/dem.mjs at lon,lat [lon,lat ...]          height at each point
//   node research/dem.mjs top lon,lat radius_m [label]       highest cell within radius_m
//   node research/dem.mjs low lon,lat radius_m [label]       lowest cell within radius_m
//   node research/dem.mjs line lon,lat lon,lat [step_m]      heights along a line
//   node research/dem.mjs compare lon,lat [...]              GLO-30 minus EA DTM at each point
//   node research/dem.mjs fetch-ea                           write the EA extract
//
// fetch-ea. The EA serves the composite three ways: a WCS (1 m and 2 m), which
// answered every GetCoverage with "429 You are making too many requests" on
// 12 December 2026 while its GetCapabilities and WMS answered; the survey
// download portal, whose tile API refuses requests that do not come from its
// own web page; and the whole 10 m composite of England as one file,
// LIDAR_Composite_10m_DTM_2022.zip (5.3 GB, one BigTIFF of 57,600 x 66,100
// cells, 128 x 128 tiles, LZW, float32, EPSG:27700, origin 80,000 E
// 665,000 N). The server sends that file whole (no range requests) and the
// directory the header points to sits at the end of the TIFF (an earlier copy
// near the start has zeros for the tile offsets), so this streams it twice
// over HTTP/1.1 (node:https; ~20 MB/s, where HTTP/2 ran at ~3 MB/s and broke
// off), inflating the zip entry on the fly: pass 1 keeps only the last 4 MB,
// reads that directory and caches the frame's tile offsets as
// downloads/topo-ea-10m-index.json (skipped once that exists); pass 2 keeps
// only the byte span holding the frame's tiles (~2.6 GB in memory, as the
// frame's tile rows are spread far apart in the file), decodes the 154 tiles
// and resamples them bilinearly onto a lon/lat grid. Nothing else is written
// to disk (there is not room for the 5.7 GB TIFF). About 5 minutes a pass.
// WGS 84 to the British National Grid by the OS 7-parameter Helmert
// transformation to OSGB36 (good to ~5 m, half a cell) and the OS
// transverse Mercator formulas (A guide to coordinate systems in Great
// Britain, OS 2020, annexes B and C).
// Output: 5 m cells (bilinear from the 10 m model) over 0.40-0.63 E,
// 50.845-50.955 N, float32 little-endian, north row first, metres above
// Ordnance Datum Newlyn. The frame has no survey gaps; the composite itself
// fills the sea with about -3.6 to -3.9 m (its own fill, kept as it is: below
// the beach and so drawn as sea). Any no-data cell would be NaN, which
// tools/terrain.mjs fills from GLO-30.
import { fileURLToPath } from 'node:url';
import { fromFile, getDecoder } from 'geotiff';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createInflateRaw } from 'node:zlib';
import https from 'node:https';

const UA = 'battle-map-research/1.0';
export const kx = 111320 * Math.cos((50.9 * Math.PI) / 180), ky = 111230;
const here = (f) => fileURLToPath(new URL(f, import.meta.url));
const cache = here('../.terrain-cache/');
export const FRAME = { w: 0.40, s: 50.845, e: 0.63, n: 50.955 };
const EA_ZIP = 'https://environment.data.gov.uk/api/file/download?fileDataSetId=ac3682a1-1ead-4478-8a2d-d8402ef9ead0&fileName=LIDAR_Composite_10m_DTM_2022.zip';

// WGS 84 -> OSGB36 -> National Grid.
const d2r = Math.PI / 180;
function toCart(lat, lon, a, b, h = 0) {
  const e2 = 1 - (b * b) / (a * a), p = lat * d2r, l = lon * d2r, nu = a / Math.sqrt(1 - e2 * Math.sin(p) ** 2);
  return [(nu + h) * Math.cos(p) * Math.cos(l), (nu + h) * Math.cos(p) * Math.sin(l), ((1 - e2) * nu + h) * Math.sin(p)];
}
function fromCart([x, y, z], a, b) {
  const e2 = 1 - (b * b) / (a * a), p = Math.hypot(x, y), l = Math.atan2(y, x);
  let lat = Math.atan2(z, p * (1 - e2));
  for (let k = 0; k < 10; k++) { const nu = a / Math.sqrt(1 - e2 * Math.sin(lat) ** 2); lat = Math.atan2(z + e2 * nu * Math.sin(lat), p); }
  return [lat / d2r, l / d2r];
}
export function toBng(lon, lat) {
  // Helmert WGS84 -> OSGB36 (OS guide, table 6): tx, ty, tz m; s ppm; rx, ry, rz arc seconds.
  const [x, y, z] = toCart(lat, lon, 6378137, 6356752.3142);
  const tx = -446.448, ty = 125.157, tz = -542.06, s = 20.4894e-6, rx = (-0.1502 / 3600) * d2r, ry = (-0.247 / 3600) * d2r, rz = (-0.8421 / 3600) * d2r;
  const c = [tx + (1 + s) * x - rz * y + ry * z, ty + rz * x + (1 + s) * y - rx * z, tz - ry * x + rx * y + (1 + s) * z];
  const a = 6377563.396, b = 6356256.909, [la, lo] = fromCart(c, a, b);
  const F0 = 0.9996012717, lat0 = 49 * d2r, lon0 = -2 * d2r, N0 = -100000, E0 = 400000;
  const e2 = 1 - (b * b) / (a * a), n = (a - b) / (a + b), p = la * d2r, l = lo * d2r;
  const sp = Math.sin(p), cp = Math.cos(p), tp = Math.tan(p);
  const nu = a * F0 / Math.sqrt(1 - e2 * sp * sp), rho = a * F0 * (1 - e2) / (1 - e2 * sp * sp) ** 1.5, eta2 = nu / rho - 1;
  const dp = p - lat0, sm = p + lat0;
  const M = b * F0 * ((1 + n + 1.25 * n * n + 1.25 * n ** 3) * dp - (3 * n + 3 * n * n + 2.625 * n ** 3) * Math.sin(dp) * Math.cos(sm)
    + (1.875 * n * n + 1.875 * n ** 3) * Math.sin(2 * dp) * Math.cos(2 * sm) - (35 / 24) * n ** 3 * Math.sin(3 * dp) * Math.cos(3 * sm));
  const I = M + N0, II = (nu / 2) * sp * cp, III = (nu / 24) * sp * cp ** 3 * (5 - tp * tp + 9 * eta2), IIIA = (nu / 720) * sp * cp ** 5 * (61 - 58 * tp * tp + tp ** 4);
  const IV = nu * cp, V = (nu / 6) * cp ** 3 * (nu / rho - tp * tp), VI = (nu / 120) * cp ** 5 * (5 - 18 * tp * tp + tp ** 4 + 14 * eta2 - 58 * tp * tp * eta2);
  const dl = l - lon0;
  return [E0 + IV * dl + V * dl ** 3 + VI * dl ** 5, I + II * dl ** 2 + III * dl ** 4 + IIIA * dl ** 6];
}

let glo;
async function gloTile() {
  if (glo) return glo;
  const name = 'Copernicus_DSM_COG_10_N50_00_E000_00_DEM', file = `${cache}${name}.tif`;
  if (!existsSync(file)) {
    mkdirSync(cache, { recursive: true });
    const url = `https://copernicus-dem-30m.s3.amazonaws.com/${name}/${name}.tif`;
    console.error(`downloading ${url}`);
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (!res.ok) throw new Error(`${res.status} ${url}`);
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  }
  const img = await (await fromFile(file)).getImage();
  const [w0, , , n0] = img.getBoundingBox(), [rx, ry] = img.getResolution();
  return (glo = { w0, n0, rx, ry, W: img.getWidth(), data: await img.readRasters({ interleave: true }) });
}
let ea;
function eaGrid() {
  if (ea) return ea;
  const meta = JSON.parse(readFileSync(here('downloads/topo-ea-dtm.json'), 'utf8'));
  const buf = readFileSync(here('downloads/topo-ea-dtm.bin'));
  return (ea = { ...meta, data: new Float32Array(buf.buffer, buf.byteOffset, buf.length / 4) });
}
export async function height(lon, lat, model = 'ea') {
  if (model === 'ea') {
    const g = eaGrid(), x = ((lon - g.w) / (g.e - g.w)) * g.nx - 0.5, y = ((g.n - lat) / (g.n - g.s)) * g.ny - 0.5;
    const i = Math.round(x), j = Math.round(y);
    if (i < 0 || j < 0 || i >= g.nx || j >= g.ny) throw new Error(`${lon},${lat} is outside the EA extract`);
    return g.data[j * g.nx + i];
  }
  const t = await gloTile(), i = Math.floor((lon - t.w0) / t.rx), j = Math.floor((lat - t.n0) / t.ry);
  return t.data[j * t.W + i];
}

// --- fetch-ea: stream the national 10 m composite, keep the frame. ---
function readIfd(buf, off) {          // a BigTIFF directory: { tag: { type, count, value | offset } }
  const n = Number(buf.readBigUInt64LE(off)), tags = {};
  for (let k = 0; k < n; k++) {
    const p = off + 8 + 20 * k, tag = buf.readUInt16LE(p), type = buf.readUInt16LE(p + 2), count = Number(buf.readBigUInt64LE(p + 4));
    const size = { 1: 1, 2: 1, 3: 2, 4: 4, 12: 8, 16: 8 }[type] * count;
    const inline = size <= 8;   // otherwise the field holds the offset of the values
    tags[tag] = { type, count, inline, at: p + 12, value: !inline ? Number(buf.readBigUInt64LE(p + 12)) : type === 3 ? buf.readUInt16LE(p + 12) : type === 4 ? buf.readUInt32LE(p + 12) : Number(buf.readBigUInt64LE(p + 12)) };
  }
  return tags;
}
function readArray(buf, base, t) {    // the values of an array tag, given the buffer starting at file offset `base`
  const out = new Array(t.count), at = t.inline ? t.at : t.value - base;
  for (let k = 0; k < t.count; k++) out[k] = t.type === 16 ? Number(buf.readBigUInt64LE(at + 8 * k)) : t.type === 4 ? buf.readUInt32LE(at + 4 * k) : buf.readUInt16LE(at + 2 * k);
  return out;
}

// The image of the zip's second entry, inflated as it comes; onChunk(chunk, pos)
// sees every piece in order. Returns the image's length.
async function streamImage(onChunk) {
  // node:https (HTTP/1.1): the server gave ~20 MB/s over HTTP/1.1 and ~3 MB/s,
  // cut off after a gigabyte, over the HTTP/2 that fetch() negotiates.
  const open = (url, hops = 0) => new Promise((ok, fail) => {
    https.get(url, { headers: { 'User-Agent': UA } }, (r) => {
      if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location && hops < 5) { r.resume(); ok(open(new URL(r.headers.location, url).href, hops + 1)); }
      else if (r.statusCode !== 200) { r.resume(); fail(new Error(`${r.statusCode} ${url}`)); }
      else ok(r);
    }).on('error', fail);
  });
  const resp = await open(EA_ZIP);
  const total = Number(resp.headers['content-length']), it = resp[Symbol.asyncIterator]();
  const reader = { read: async () => { const { done, value } = await it.next(); return { done, value }; } };
  // The zip: a local header and the .tfw (deflated, sizes in the header), then
  // the .tif's local header (zip64: sizes in its extra field) and its deflate stream.
  let pending = Buffer.alloc(0), got = 0;
  const need = async (k) => { while (pending.length < k) { const { done, value } = await reader.read(); if (done) throw new Error('zip ended early'); got += value.length; pending = Buffer.concat([pending, value]); } };
  const entryHeader = async () => {
    await need(30);
    if (pending.readUInt32LE(0) !== 0x04034b50) throw new Error('not a zip local header');
    const method = pending.readUInt16LE(8), csize = pending.readUInt32LE(18), nlen = pending.readUInt16LE(26), xlen = pending.readUInt16LE(28);
    await need(30 + nlen + xlen);
    const name = pending.subarray(30, 30 + nlen).toString();
    pending = pending.subarray(30 + nlen + xlen);
    return { name, method, csize };
  };
  const tfw = await entryHeader();
  if (!tfw.name.endsWith('.tfw') || tfw.csize === 0xffffffff) throw new Error(`unexpected first entry ${tfw.name}`);
  await need(tfw.csize); pending = pending.subarray(tfw.csize);
  const tif = await entryHeader();
  if (!tif.name.endsWith('.tif') || tif.method !== 8) throw new Error(`unexpected second entry ${tif.name}`);
  const inflate = createInflateRaw({ chunkSize: 1 << 20 });
  let pos = 0, ended = false;
  inflate.on('data', (chunk) => { onChunk(chunk, pos); pos += chunk.length; });
  const finished = new Promise((ok) => { inflate.on('end', () => { ended = true; ok(); }); inflate.on('error', () => ok()); });
  inflate.write(pending);
  let shown = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    got += value.length;
    if (!ended && !inflate.write(value)) await new Promise((ok) => inflate.once('drain', ok));
    if (got - shown > 500e6) { shown = got; console.error(`EA DTM 10 m: ${Math.round((100 * got) / total)}% of ${(total / 1e9).toFixed(1)} GB`); }
  }
  if (total && got !== total) throw new Error(`the download stopped after ${got} of ${total} bytes`);
  inflate.end();
  await finished;   // the zip's central directory follows the deflate stream; zlib stops at its end
  return pos;
}

// The frame's National Grid bounds, with 100 m to spare.
function frameBng() {
  const { w, s, e, n } = FRAME, pts = [];
  for (let a = 0; a <= 10; a++) for (const [lo, la] of [[w + (a / 10) * (e - w), s], [w + (a / 10) * (e - w), n], [w, s + (a / 10) * (n - s)], [e, s + (a / 10) * (n - s)]]) pts.push(toBng(lo, la));
  return { E0: Math.min(...pts.map((c) => c[0])) - 100, E1: Math.max(...pts.map((c) => c[0])) + 100, N0: Math.min(...pts.map((c) => c[1])) - 100, N1: Math.max(...pts.map((c) => c[1])) + 100 };
}

// Pass 1: the image's tile index sits at its very end (the copy of the directory
// at its start has zeros for offsets), so the first run streams the whole file
// for it and keeps the frame's part as downloads/topo-ea-10m-index.json.
async function eaIndex() {
  const file = here('downloads/topo-ea-10m-index.json');
  if (existsSync(file) && !process.env.REFETCH) return JSON.parse(readFileSync(file, 'utf8'));
  console.error('EA DTM 10 m: pass 1, reading the tile index at the end of the image');
  const TAIL = 4 << 20, HEAD = 64;
  let head = Buffer.alloc(0), tail = [], tailLen = 0;
  const len = await streamImage((chunk, pos) => {
    if (pos < HEAD) head = Buffer.concat([head, chunk.subarray(0, HEAD - pos)]);
    tail.push(chunk); tailLen += chunk.length;
    while (tail.length > 1 && tailLen - tail[0].length >= TAIL) tailLen -= tail.shift().length;
  });
  const tb = Buffer.concat(tail, tailLen), base = len - tailLen, ifdOff = Number(head.readBigUInt64LE(8));
  if (head.readUInt16LE(2) !== 43 || ifdOff < base) throw new Error('expected a BigTIFF with its directory at the end');
  const tags = readIfd(tb, ifdOff - base);
  const W = tags[256].value, H = tags[257].value, tw = tags[322].value, th = tags[323].value;
  if (tags[259].value !== 5 || tags[258].value !== 32 || tags[339].value !== 3) throw new Error('expected LZW float32 tiles');
  const offs = readArray(tb, base, tags[324]), counts = readArray(tb, base, tags[325]);
  // Georeferencing (the .tfw): 10 m cells, the first centred on 80,005 E, 664,995 N.
  const ox = 80000, oy = 665000, res = 10, across = Math.ceil(W / tw), { E0, E1, N0, N1 } = frameBng();
  const c0 = Math.floor((E0 - ox) / res / tw), c1 = Math.floor((E1 - ox) / res / tw), r0 = Math.floor((oy - N1) / res / th), r1 = Math.floor((oy - N0) / res / th);
  const tiles = [];
  for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) { const k = r * across + c; tiles.push([r, c, offs[k], counts[k]]); }
  const index = { W, H, tw, th, ox, oy, res, predictor: tags[317]?.value || 1, image_bytes: len, rows: [r0, r1], cols: [c0, c1], tiles };
  writeFileSync(file, JSON.stringify(index));
  console.error(`EA DTM 10 m: ${W} x ${H} cells; frame is tile rows ${r0}-${r1}, columns ${c0}-${c1}`);
  return index;
}

async function fetchEa({ step = 5 } = {}) {
  const ix = await eaIndex();
  const { tw, th, ox, oy, res } = ix, [r0, r1] = ix.rows, [c0, c1] = ix.cols;
  const tiles = ix.tiles.filter((t) => t[3] > 0);
  const lo = Math.min(...tiles.map((t) => t[2])), hi = Math.max(...tiles.map((t) => t[2] + t[3]));
  console.error(`EA DTM 10 m: pass 2, keeping bytes ${lo}-${hi} of the image (${tiles.length} tiles)`);
  const span = Buffer.alloc(hi - lo);
  const len = await streamImage((chunk, pos) => {
    const a = pos, b = pos + chunk.length;
    if (b > lo && a < hi) { const s0 = Math.max(a, lo), s1 = Math.min(b, hi); chunk.copy(span, s0 - lo, s0 - a, s1 - a); }
  });
  if (len !== ix.image_bytes) throw new Error(`the image is ${len} bytes, the index was made from ${ix.image_bytes}: delete downloads/topo-ea-10m-index.json and run again`);
  const decoder = await getDecoder(5, { tileWidth: tw, tileHeight: th, predictor: ix.predictor, bitsPerSample: 32, planarConfiguration: 1 });
  const cw = (c1 - c0 + 1) * tw, ch = (r1 - r0 + 1) * th, cells = new Float32Array(cw * ch).fill(NaN);
  for (const [r, c, off, count] of tiles) {
    const raw = span.subarray(off - lo, off - lo + count);
    const t = new Float32Array(await decoder.decode(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length)));
    for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) cells[((r - r0) * th + y) * cw + (c - c0) * tw + x] = t[y * tw + x];
  }
  // Sample the lon/lat grid bilinearly from the 10 m cells. Cells without survey
  // hold a large negative no-data value; the composite's own range is -12 to 1,400 m.
  const ex0 = ox + c0 * tw * res, ny0 = oy - r0 * th * res;
  const at = (i, j) => { if (i < 0 || j < 0 || i >= cw || j >= ch) return NaN; const z = cells[j * cw + i]; return z < -100 || z > 2000 ? NaN : z; };
  const { w, s, e, n } = FRAME;
  const nx = Math.round(((e - w) * kx) / step), ny = Math.round(((n - s) * ky) / step), out = new Float32Array(nx * ny);
  let blank = 0;
  for (let j = 0; j < ny; j++) {
    const lat = n - ((j + 0.5) / ny) * (n - s);
    for (let i = 0; i < nx; i++) {
      const [X, Y] = toBng(w + ((i + 0.5) / nx) * (e - w), lat);
      const fx = (X - ex0) / res - 0.5, fy = (ny0 - Y) / res - 0.5, a = Math.floor(fx), b = Math.floor(fy), u = fx - a, v = fy - b;
      const z = at(a, b) * (1 - u) * (1 - v) + at(a + 1, b) * u * (1 - v) + at(a, b + 1) * (1 - u) * v + at(a + 1, b + 1) * u * v;
      out[j * nx + i] = z;
      if (Number.isNaN(z)) blank++;
    }
  }
  writeFileSync(here('downloads/topo-ea-dtm.bin'), Buffer.from(out.buffer));
  writeFileSync(here('downloads/topo-ea-dtm.json'), JSON.stringify({
    w, s, e, n, nx, ny, step_m: step, source_res_m: res, source: EA_ZIP, no_data: 'NaN (none in this frame; the sea is filled by the composite itself at about -3.6 to -3.9 m)',
    datum: 'metres above Ordnance Datum Newlyn', licence: 'Open Government Licence v3.0, © Environment Agency copyright and/or database right 2022',
  }));
  console.error(`EA DTM: ${nx} x ${ny} cells of ${step} m, ${blank} without data (${((100 * blank) / (nx * ny)).toFixed(1)}%)`);
  console.log('downloads/topo-ea-dtm.bin');
}

const ll = (s) => s.split(',').map(Number);
async function main() {
  const args = process.argv.slice(2), model = args.includes('--glo') ? 'glo' : 'ea';
  const [cmd, ...rest] = args.filter((a) => !a.startsWith('--'));
  const r1 = (v) => Math.round(v * 10) / 10;
  if (cmd === 'fetch-ea') return fetchEa();
  if (cmd === 'bng') for (const p of rest) { const [lo, la] = ll(p); console.log(p, toBng(lo, la).map(Math.round).join(' ')); }
  else if (cmd === 'at') for (const p of rest) { const [lo, la] = ll(p); console.log(p, r1(await height(lo, la, model))); }
  else if (cmd === 'compare') for (const p of rest) { const [lo, la] = ll(p); const g = await height(lo, la, 'glo'), b = await height(lo, la, 'ea'); console.log(p, 'GLO', r1(g), 'EA', r1(b), 'diff', r1(g - b)); }
  else if (cmd === 'top' || cmd === 'low') {
    const [lo, la] = ll(rest[0]), R = Number(rest[1]), st = model === 'ea' ? 5 : 15;
    let best = null;
    for (let dy = -R; dy <= R; dy += st) for (let dx = -R; dx <= R; dx += st) {
      if (dx * dx + dy * dy > R * R) continue;
      const p = [lo + dx / kx, la + dy / ky], z = await height(p[0], p[1], model);
      if (!Number.isFinite(z)) continue;
      if (!best || (cmd === 'top' ? z > best.z : z < best.z)) best = { z, p };
    }
    console.log(rest[2] ?? '', cmd, best.p.map((v) => v.toFixed(5)).join(','), r1(best.z));
  } else if (cmd === 'line') {
    const [a, b] = [ll(rest[0]), ll(rest[1])], st = Number(rest[2] ?? 100);
    const L = Math.hypot((b[0] - a[0]) * kx, (b[1] - a[1]) * ky), N = Math.max(1, Math.round(L / st));
    for (let k = 0; k <= N; k++) { const t = k / N, p = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; console.log(Math.round(t * L), p.map((v) => v.toFixed(5)).join(','), r1(await height(p[0], p[1], model))); }
  } else console.error('usage: see the header of research/dem.mjs');
}
if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
