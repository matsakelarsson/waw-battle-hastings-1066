// Writes battle.yaml: battle.in.yaml with @@EXCLUDES@@, @@AREAS@@ and
// @@FEATURES@@ filled in from geometry.mjs (the ground of 1066: sea and tidal
// inlets, heath, wet valleys, woods, streams, the ridge road, Hastings and the
// Domesday hamlets, the modern works left out of the relief) and @@UNITS@@ and
// @@PEOPLE@@ from units.mjs. Needs downloads/ (fetch.sh).
//   node research/assemble.mjs && node research/check.mjs
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
const here = (f) => new URL(f, import.meta.url);
const run = (f) => execFileSync('node', [fileURLToPath(here(f))], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'inherit'] });
run('geometry.mjs');
const { areas, features, excludes } = JSON.parse(readFileSync(here('downloads/geometry.json'), 'utf8'));
const { units, people } = JSON.parse(run('units.mjs'));
let s = readFileSync(here('battle.in.yaml'), 'utf8');
for (const [k, v] of [['EXCLUDES', excludes.join('\n')], ['AREAS', areas.join('\n')], ['FEATURES', features.join('\n')], ['UNITS', units], ['PEOPLE', people]]) {
  if (!s.includes(`@@${k}@@`)) throw new Error(`battle.in.yaml has no @@${k}@@`);
  s = s.replace(`@@${k}@@`, () => v);
}
if (/@@[^@]+@@/.test(s)) throw new Error(`an unknown placeholder: ${/@@[^@]+@@/.exec(s)[0]}`);
writeFileSync(here('../battle.yaml'), s);
console.log('written', s.split('\n').length, 'lines,', Math.round(s.length / 1024), 'KB');
