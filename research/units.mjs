// The units and people of battle.yaml and their tracks through 14 October
// 1066, from notes/forces.md § 4 (who, how many, how wide), notes/people.md
// (who rode with whom, and what befell them), notes/chronology.md (the order
// of the day, B1-B17) and notes/time-of-day.md § 6 (the clock, local mean
// time). Where a unit stood between the moments the sources tell is a sketch;
// most of the day's positions are.
//
// The English line (topography.md 3) runs 666 m along the south face of the
// ridge from its west end over the stream heads [0.4815, 50.9158] past the
// high altar to the neck by Upper Lake [0.4905, 50.9143]. Every place on the
// field is given as `s` metres along that line from its west end and `d`
// metres forward of it (towards the Normans, down the slope).
//
// Run by assemble.mjs; prints JSON { units, people } of YAML text, and warns
// on stderr of a track out of time order or a point in the sea.
import { readFileSync } from 'node:fs';
import { kx, ky } from './dem.mjs';

const warn = (m) => process.stderr.write(m + '\n');
const minutes = (s) => { const [h, m] = s.split(':'); return +h * 60 + +m; };
const hhmm = (m) => `${String(m / 60 | 0).padStart(2, '0')}:${String(Math.round(m % 60)).padStart(2, '0')}`;
const off = (p, e, n) => [p[0] + e / kx, p[1] + n / ky];
const rad = (d) => (d * Math.PI) / 180;
const dist = (a, b) => Math.hypot((b[0] - a[0]) * kx, (b[1] - a[1]) * ky);
const bearing = (a, b) => ((Math.atan2((b[0] - a[0]) * kx, (b[1] - a[1]) * ky) * 180) / Math.PI + 360) % 360;

// ---- The English line and the field's frame (s along, d forward).
const LINE = [[0.4815, 50.9158], [0.4878, 50.9142], [0.4905, 50.9143]];
const SEG = [dist(LINE[0], LINE[1]), dist(LINE[1], LINE[2])];
/** Facing of the English line at s: south-south-west on the long west part, south on the short east part. */
const faceAt = (s) => (s < 380 ? 202 : s > 560 ? 177 : 202 - ((s - 380) / 180) * 25);
/** The point s metres along the line (carried straight on past its ends) and d metres forward of it. */
function F(s, d = 0) {
  let p;
  if (s <= SEG[0]) { const k = s / SEG[0]; p = [LINE[0][0] + (LINE[1][0] - LINE[0][0]) * k, LINE[0][1] + (LINE[1][1] - LINE[0][1]) * k]; }
  else { const k = (s - SEG[0]) / SEG[1]; p = [LINE[1][0] + (LINE[2][0] - LINE[1][0]) * k, LINE[1][1] + (LINE[2][1] - LINE[1][1]) * k]; }
  const f = rad(faceAt(s));
  return off(p, d * Math.sin(f), d * Math.cos(f));
}
const EF = (s) => Math.round(faceAt(s));            // English facing
const NF = (s) => Math.round((faceAt(s) + 180) % 360); // Norman facing

// ---- The road from Hastings (geometry.mjs), for the march.
const geo = JSON.parse(readFileSync(new URL('downloads/geometry.json', import.meta.url), 'utf8'));
const ROAD = JSON.parse(/line: (\[\[.*?\]\]),/.exec(geo.features.find((f) => f.includes('"Hastings road"')))[1]);
const RD = [0]; for (let i = 1; i < ROAD.length; i++) RD.push(RD[i - 1] + dist(ROAD[i - 1], ROAD[i]));
/** The point d metres along the road from William's castle. */
const roadAt = (d) => { let i = 1; while (i < ROAD.length - 1 && RD[i] < d) i++; const k = Math.min(1, Math.max(0, (d - RD[i - 1]) / (RD[i] - RD[i - 1]))); return [ROAD[i - 1][0] + (ROAD[i][0] - ROAD[i - 1][0]) * k, ROAD[i - 1][1] + (ROAD[i][1] - ROAD[i - 1][1]) * k]; };
/** How far along the road its nearest point to p lies. */
const roadNear = (p) => { let best = 0, bd = Infinity; for (let d = 0; d < RD.at(-1); d += 20) { const q = dist(roadAt(d), p); if (q < bd) { bd = q; best = d; } } return best; };
const TELHAM = [0.5250, 50.8990];
const D_HALT = roadNear(TELHAM);

// ---- Units. pts: [time, [lon, lat], facing (null: the way it moves), frontage, depth, state, note?, strength?].
// A frontage or depth left null carries the last one on.
const units = [];
const U = (id, side, name, short, type, echelon, strength, commander, pts) => { const u = { id, side, name, short, type, echelon, strength, commander, pts }; units.push(u); return u; };
const E_DEPTH = 9;                       // the shield wall: about 8 ranks (forces.md 2.3)
const contact = (depth) => E_DEPTH / 2 + depth / 2 + 2;

// ======================= The Normans: the march out =======================
// The army leaves the camp at Hastings at first light by the ridge road (B1; time-of-day.md 6: head
// 05:30), halts at Hechelande on Telham's slope (B2, about 07:45), and goes down into the valley in three
// divisions, each in three lines (B4, 08:15-08:50). The order of march is not known: here the division that
// would go furthest west, the Bretons, leads, so that no column crosses another.
const MARCH_SPEED = 72;                  // m/min, about 4.3 km/h on a road
const SPACING = 6;                       // min between the heads of successive columns
const DEPLOY_AT = minutes('08:50');      // the lines face each other (time-of-day.md 6)
let marchIx = 0;
/** The march: out of the camp, along the road, to a slot on Telham; then down to `formedAt` by 08:50. */
function march(halt, formedAt, face, fr, dp, men, order = null) {
  const k = order ?? marchIx; marchIx++;
  const start = minutes('05:38') + k * SPACING;
  const colDepth = Math.max(120, Math.min(600, men / 12));
  // In camp by the castle until its turn (the camp's layout is not known: a grid of 130 m north of the town).
  const camp = off([0.5770, 50.8640], ((k % 4) - 1.5) * 130, -Math.floor(k / 4) * 130);
  const pts = [['05:30', camp, 0, 80, 40, 'formed', null], [hhmm(start - 6), camp, 0, 80, 40, 'formed']];
  for (let d = 0; d < D_HALT; d += 700) pts.push([hhmm(start + d / MARCH_SPEED), roadAt(d), null, 18, colDepth, 'moving']);
  const arrive = start + D_HALT / MARCH_SPEED;
  pts.push([hhmm(arrive), roadAt(D_HALT), null, 18, colDepth, 'moving']);
  pts.push([hhmm(arrive + 6), halt, 305, Math.min(fr, 140), 30, 'formed']);
  const leave = DEPLOY_AT - dist(halt, formedAt) / 80;
  pts.push([hhmm(Math.max(leave, arrive + 10)), halt, 305, Math.min(fr, 140), 30, 'formed']);
  pts.push([hhmm(DEPLOY_AT), formedAt, face, fr, dp, 'formed']);
  return pts;
}
// Slots at Hechelande: rows of five, 150 m apart, across the slope below Telham's top facing north-west.
const slot = (k) => { const row = Math.floor(k / 5), col = k % 5 - 2; return off(TELHAM, col * 150 * Math.sin(rad(35)) - row * 140 * Math.sin(rad(305)), col * 150 * Math.cos(rad(35)) - row * 140 * Math.cos(rad(305))); };

// The Norman divisions: [s of the centre, frontage] (forces.md 4.1: left 250 m, centre 300, right 200).
const DIV = { L: [75, 250], C: [350, 300], R: [600, 200] };
const A_D = 150, F_D = 220, H_D = 290;   // archers, foot and horse forward of the English line at 08:50

/** The common day of a division's three lines; `over` replaces or adds points by time. */
function day(kind, div, over = [], sAt = null) {
  const s = sAt ?? DIV[div][0], nf = NF(s);
  const dp = { A: 4, F: 6, H: 11 }[kind];
  const base = {
    A: [
      ['08:56', F(s, A_D), nf, null, null, 'moving'],
      ['09:00', F(s, 110), nf, null, null, 'engaged', 'Archers and crossbowmen open on the shield wall at the third hour (Poitiers p. 133; Jumièges, John of Worcester: "ab hora diei tertia"; B5).'],
      ['09:25', F(s, 110), nf, null, null, 'engaged'],
      ['09:40', F(s, 300), nf, null, null, 'formed', 'Back through the foot as the armoured men go up (Poitiers p. 133; sketch).'],
      ['13:15', F(s, 300), nf, null, null, 'moving'],
      ['13:25', F(s, 120), nf, null, null, 'engaged', 'Shooting again between the attacks (sketch).'],
      ['14:00', F(s, 120), nf, null, null, 'engaged'],
      ['14:10', F(s, 300), nf, null, null, 'formed'],
      ['15:30', F(s, 300), nf, null, null, 'moving'],
      ['15:40', F(s, 130), nf, null, null, 'engaged', 'The last phase: arrows and charges in turn against a line that only stands (Poitiers pp. 135-136; B13).'],
      ['16:30', F(s, 140), nf, null, null, 'engaged', 'Arrows shot high to fall on the men round the Standard (Henry of Huntingdon, Wace; both late; B13).'],
      ['17:00', F(s, 140), nf, null, null, 'formed'],
      ['17:30', F(s, -150), nf, 140, 6, 'formed', 'Up onto the ridge, among the dead (B17; sketch).'],
    ],
    F: [
      ['09:15', F(s, F_D), nf, null, null, 'moving', 'The armoured foot go up the slope (Poitiers p. 133; B6).'],
      ['09:28', F(s, contact(dp)), nf, null, null, 'engaged', 'At the shield wall: spears, axes and stones on sticks answer them (Poitiers p. 133; B6).'],
      ['09:45', F(s, contact(dp)), nf, null, null, 'engaged'],
      ['09:52', F(s, 40), nf, null, null, 'engaged', '"Qui posteriores fuere fiunt primi": the horse come up through the foot (Poitiers p. 133; B6).'],
      ['12:30', F(s, 40), nf, null, null, 'engaged'],
      ['12:45', F(s, 200), nf, null, null, 'formed', 'A lull: both sides draw breath (Gravett, via Wikipedia; no source of the time; B11).'],
      ['13:15', F(s, 200), nf, null, null, 'moving'],
      ['13:28', F(s, 40), nf, null, null, 'engaged'],
      ['16:55', F(s, 40), nf, null, null, 'engaged'],
      ['17:05', F(s, -30), nf, null, null, 'engaged', 'Onto the crest as the English break (B15).'],
      ['17:30', F(s, -60), nf, null, null, 'formed'],
    ],
    H: [
      ['09:40', F(s, H_D), nf, null, null, 'moving'],
      ['09:50', F(s, contact(dp)), nf, null, null, 'engaged', 'The knights charge the shield wall (Poitiers p. 133; B6).'],
      ['12:30', F(s, contact(dp)), nf, null, null, 'engaged'],
      ['12:45', F(s, 260), nf, null, null, 'formed', 'The lull (B11).'],
      ['13:15', F(s, 260), nf, null, null, 'moving'],
      ['13:28', F(s, contact(dp)), nf, null, null, 'engaged'],
      ['16:55', F(s, contact(dp)), nf, null, null, 'engaged'],
      ['17:05', F(s, -40), nf, null, null, 'engaged', 'Over the crest after the fleeing English (B15).'],
      ['17:30', F(s, -100), nf, null, null, 'formed'],
    ],
  }[kind];
  const pts = [...base.filter((p) => !over.some((o) => o[0] === p[0] || (o.drop && o.drop.includes(p[0])))), ...over.filter((o) => !o.drop)];
  return pts.sort((a, b) => minutes(a[0]) - minutes(b[0]));
}
const drop = (...ts) => Object.assign([], { drop: ts });

// The march order and Telham slots: Bretons, Normans, French; archers, foot, horse; the clergy and baggage last.
// On the left and right the archers take the horse's place in the march and at Hechelande, and the horse
// the archers', so that no column passes through one already halted and the three lines going down to their
// places (archers nearest the English) do not cross.
const SLOT_SWAP = { 0: 2, 2: 0, 7: 9, 9: 7 };
function norman(id, name, short, type, echelon, men, cmd, div, kind, fr, dp, dayPts, note) {
  const [s] = DIV[div], k = marchIx;
  const d0 = { A: A_D, F: F_D, H: H_D, D: H_D + 50 }[kind];
  const at = F(id === 'nor-beaumont' ? 700 : s, d0);
  const pts = march(slot(SLOT_SWAP[k] ?? k), at, NF(s), fr, dp, men, SLOT_SWAP[k] ?? k);
  pts[0][6] = note;
  return U(id, 'nor', name, short, type, echelon, men, cmd, [...pts, ...dayPts]);
}

// ---- Left: the Bretons, with the men of Maine, Anjou and Poitou (Poitiers p. 133: "Britanni, et quotquot auxiliares erant").
norman('nor-left-archers', 'Breton archers', 'Breton archers', 'infantry', 'battalion', 450, null, 'L', 'A', 250, 4, day('A', 'L', [
  drop('09:40'), ['09:40', F(75, 320), NF(75), null, null, 'formed'],
  ['10:46', F(75, 320), NF(75), null, null, 'routed', 'Swept away in the flight of the left (Poitiers p. 133).'],
  ['10:56', F(-80, 420), NF(75) - 180, 150, 20, 'routed'],
  ['10:59', F(-80, 420), NF(75), null, null, 'routed'],
  ['11:10', F(75, 320), NF(75), 250, 4, 'formed'],
]), 'The left division, Bretons and the other auxiliaries: its archers in front, two deep in open order (Poitiers p. 132; forces.md 4.1). In camp at Hastings before the march (B1).');
norman('nor-left-foot', 'Breton foot (Bretons, Manceaux, Angevins, Poitevins)', 'Breton foot', 'infantry', 'regiment', 900, null, 'L', 'F', 220, 6, day('F', 'L', [
  ['10:45', F(75, 40), NF(75), null, null, 'routed', 'The Bretons, horse and foot, break and run down the slope, and most of the line gives way with them (Poitiers pp. 133-134; B7). Time an estimate.', 800],
  ['10:55', F(75, 470), NF(75) - 180, 140, 30, 'routed', 'Into the wet valley floor (Wace\'s "fosse", late; sketch).'],
  ['10:58', F(75, 470), NF(75), null, null, 'routed'],
  ['11:08', F(75, 390), NF(75), 220, 6, 'formed', 'Rallied once the duke has shown himself alive (B8).'],
  ['11:20', F(75, 390), NF(75), null, null, 'moving'],
  ['11:32', F(75, 40), NF(75), null, null, 'engaged', 'The renewed attacks of all three divisions (B11).'],
  drop('12:30'), ['12:30', F(75, 40), NF(75), null, null, 'engaged'],
]), 'The Breton foot, behind their archers.');
norman('nor-left-horse', 'Breton horse (Alan the Red?, Aimeri of Thouars)', 'Breton horse', 'cavalry', 'regiment', 450, 'alan', 'L', 'H', 220, 11, day('H', 'L', [
  ['10:44', F(75, contact(11)), NF(75), null, null, 'routed', 'The Breton horse turn first (Poitiers p. 133).', 400],
  ['10:54', F(75, 600), NF(75) - 180, 140, 40, 'routed'],
  ['10:56', F(75, 600), NF(75), null, null, 'routed'],
  ['11:06', F(75, 450), NF(75), 220, 11, 'formed', 'Rallied (B8).'],
  ['11:20', F(75, 450), NF(75), null, null, 'moving'],
  ['11:32', F(75, contact(11)), NF(75), null, null, 'engaged'],
]), 'The Breton horse, the left division\'s third line. Its leader is named only by Wace and Gaimar, both late: Alan, read by modern writers as Alan the Red (people.md).');

// ---- Centre: the Normans under the duke (Poitiers p. 132; Carmen p. 39 "Dux cum Normannis dimicat in medio").
norman('nor-centre-archers', 'Norman archers and crossbowmen', 'Norman archers', 'infantry', 'battalion', 950, null, 'C', 'A', 300, 6, day('A', 'C', [['15:04', F(350, 300), NF(350), null, null, 'engaged'], ['15:22', F(350, 300), NF(350), null, null, 'formed']]), 'The centre division\'s archers, the crossbowmen among them ("in medio", Carmen; forces.md 4.1).');
norman('nor-centre-foot', 'Norman armoured foot', 'Norman foot', 'infantry', 'regiment', 1900, null, 'C', 'F', 280, 7, day('F', 'C'), 'The armoured foot of the centre, about six deep (forces.md 4.1).');
const duke = norman('nor-duke', "The duke's household (papal banner)", 'Duke William', 'cavalry', 'company', 200, 'william', 'C', 'D', 60, 12, [
  ['09:50', F(350, H_D + 50), NF(350), null, null, 'formed', 'In the middle of the horse "cum firmissimo robore, unde in omnem partem consuleret manu et voce" (with the strongest force, to see to every part by hand and voice: Poitiers p. 132).'],
  ['10:00', F(400, 170), NF(400), null, null, 'moving'],
  ['10:08', F(430, 150), NF(430), null, null, 'formed'],
  ['10:48', F(430, 150), NF(430), null, null, 'moving'],
  ['10:54', F(170, 260), NF(170), null, null, 'engaged', 'Across the fugitives, bare-headed: "Me circumspicite. Vivo, et vincam" (look at me: I live, and I shall win: Poitiers p. 134; Carmen p. 40; Tapestry scene 55; B8).'],
  ['11:06', F(170, 260), NF(170), null, null, 'formed'],
  ['11:20', F(430, 150), NF(430), null, null, 'formed', 'Back behind the centre (sketch).'],
  ['15:30', F(430, 150), NF(430), null, null, 'moving'],
  ['15:40', F(420, 26), NF(420), null, null, 'engaged', 'Three horses killed under him in the day (Poitiers p. 136); the Carmen has him fight on foot and Eustace give him his horse (B13).'],
  ['16:55', F(450, 25), NF(450), null, null, 'engaged'],
  ['17:02', F(460, -20), NF(460), null, null, 'formed', 'At the Standard as the English break (B14-B15).'],
  ['17:40', F(460, -20), NF(460), null, null, 'moving'],
  ['17:52', [0.4818, 50.9266], 340, null, null, 'engaged', 'At the Malfosse he will not stop: he orders Eustace back and "invadens protrivit adversarios" (attacking, crushed the enemy: Poitiers pp. 137-138; B16).'],
  ['18:05', [0.4818, 50.9266], 340, null, null, 'formed'],
  ['18:25', [0.4818, 50.9266], 160, null, null, 'moving'],
  ['18:45', F(460, -25), 200, null, null, 'formed', '"Ad aream belli regressus": back on the field, he looks over the dead (Poitiers p. 138); he spends the night among them (Carmen p. 43; B17).'],
]);
norman('nor-centre-horse', 'Norman horse (Montfort, Giffard, Tosny, Grandmesnil, Warenne, Évreux)', 'Norman horse', 'cavalry', 'regiment', 800, null, 'C', 'H', 220, 12, day('H', 'C', [
  // The second feigned flight, on the centre (B12; place a sketch).
  ['14:58', F(320, contact(12)), NF(320), null, null, 'engaged'],
  ['15:00', F(320, contact(12)), NF(320), null, null, 'moving', 'The second feigned flight: they turn as if beaten, and draw out some thousands (Poitiers p. 135 "Bis eo dolo simili eventu usi sunt"; B12). Where is not known.'],
  ['15:08', F(320, 360), NF(320) - 180, null, null, 'moving'],
  ['15:11', F(320, 250), NF(320), null, null, 'engaged', 'They turn on the pursuers and cut them down (Poitiers p. 135).'],
  ['15:22', F(320, 250), NF(320), null, null, 'engaged'],
  ['15:34', F(350, contact(12)), NF(350), null, null, 'engaged'],
  drop('17:05', '17:30'),
  ['17:05', F(350, -40), NF(350), null, null, 'engaged', 'Over the crest after the fleeing English (B15).'],
  ['17:12', F(350, -80), NF(350), null, null, 'moving'],
  ['17:35', [0.4840, 50.9238], 345, null, null, 'moving', 'After the English up the isthmus past Caldbec Hill (B16; sketch).'],
  ['17:45', [0.4810, 50.9272], 330, null, null, 'engaged', 'Into the steep valley and the ditches, unseen in the grass and the dusk: horses and men fall in, and nobles die there (Orderic pp. 485-486, late; Poitiers p. 137; B16).', 700],
  ['18:05', [0.4810, 50.9272], 330, null, null, 'formed'],
  ['18:25', [0.4825, 50.9255], 160, null, null, 'moving'],
  ['18:50', F(350, -80), 200, null, null, 'formed', 'Back on the field for the night (sketch).'],
]), 'The Norman horse of the centre, the third line: the barons Poitiers lists (forces.md 4.1).');

// ---- Right: the French, Picards, Flemings and Boulonnais (Poitiers p. 132).
norman('nor-right-archers', 'French archers', 'French archers', 'infantry', 'battalion', 500, null, 'R', 'A', 200, 4, day('A', 'R', [['14:18', F(600, 300), NF(600), null, null, 'engaged'], ['14:38', F(600, 300), NF(600), null, null, 'formed']]), 'The right division\'s archers (forces.md 4.1).');
norman('nor-right-foot', 'French foot (French, Picards, Flemings, Boulonnais)', 'French foot', 'infantry', 'regiment', 900, null, 'R', 'F', 200, 6, day('F', 'R'), 'The foot of the right division (forces.md 4.1).');
const flight1 = (s) => [
  [ '14:13', F(s, contact(10)), NF(s), null, null, 'engaged'],
  ['14:15', F(s, contact(10)), NF(s), null, null, 'moving', 'The first feigned flight: the horse turn as if beaten and the English run after them (Poitiers p. 135; B12). On the right: Baring (modern); the time after Wace\'s "three o\'clock", late.'],
  ['14:23', F(s, 380), NF(s) - 180, null, null, 'moving'],
  ['14:26', F(s, 250), NF(s), null, null, 'engaged', '"Subito regiratis equis interceptos et inclusos undique mactaverunt": they wheel and cut down the pursuers, caught and surrounded (Poitiers p. 135).'],
  ['14:38', F(s, 250), NF(s), null, null, 'engaged'],
  ['14:52', F(s, contact(10)), NF(s), null, null, 'engaged'],
];
norman('nor-right-horse', 'French horse (Eustace of Boulogne, William FitzOsbern)', 'French horse', 'cavalry', 'regiment', 300, 'eustace', 'R', 'H', 140, 10, day('H', 'R', [
  ...flight1(600),
  drop('17:30'), ['17:15', F(600, -110), NF(600), null, null, 'formed'],
  ['17:30', F(600, -110), NF(600), null, null, 'formed', null, 250],
]), 'The horse of the right; Eustace and FitzOsbern led it by the modern scheme (Gravett), which Wace\'s list supports; no early source places them.');
norman('nor-beaumont', "Robert de Beaumont's men", 'Beaumont', 'cavalry', 'squadron', 150, 'beaumont', 'R', 'H', 60, 10, day('H', 'R', [
  ['11:15', F(700, 200), NF(700), null, null, 'moving'],
  ['11:25', F(700, contact(10)), NF(700), null, null, 'engaged', '"Cum legione, quam in dextro cornu duxit, irruens ac sternens magna cum audacia" (charging with the troop he led on the right wing, overthrowing with great daring: Poitiers p. 134); his first battle. Time after the rally, an estimate.'],
  ...flight1(700),
], 700), 'Robert, son of Roger of Beaumont, led a troop of his own on the right wing (Poitiers p. 134); beside the French horse (forces.md 4.1).');

// ---- The clergy and the harness.
U('nor-clergy', 'nor', 'Clergy (Geoffrey of Coutances, Odo\'s clerks and monks)', 'Clergy', 'headquarters', 'company', 50, 'geoffrey', [
  ...march(slot(13), [0.5040, 50.9050], 330, 30, 20, 50).map((p, i) => (i === 0 ? [...p.slice(0, 6), 'The clergy, "to fight by prayer" (Poitiers p. 131), with the two bishops; at the rear (Gravett, via Wikipedia).'] : p)),
  ['17:40', [0.5040, 50.9050], 330, null, null, 'moving'],
  ['18:10', F(470, -40), 200, null, null, 'formed', 'Up to the field for the night (sketch).'],
]);
U('nor-baggage', 'nor', 'Varlets, harness and spare horses', 'Harness', 'baggage', 'battalion', 500, null, [
  ...march(slot(12), F(350, 620), 20, 150, 60, 500).map((p, i) => (i === 0 ? [...p.slice(0, 6), 'Wace\'s "varlets who were set to guard the harness" (late), with the spare horses, behind the centre (forces.md 4.1).'] : p)),
  ['17:40', F(350, 620), 20, null, null, 'moving'],
  ['18:20', F(350, 120), 20, null, null, 'formed', 'Up the slope as the fighting ends (sketch).'],
]);

// ======================= The English =======================
// The night on Caldbec Hill by the hoar apple tree (A7); onto the ridge at first light, men still coming in
// (B3: Jumièges "apparuit mane", ASC D "before his folk were collected"; the hour an estimate). The line from
// west to east (forces.md 4.2, merged to four): right, right-centre, Harold's household, left by the road.
const CALDBEC = [0.4849, 50.9223];
const ENG = [
  // id, name, short, men, s centre, frontage, depth, commander, camp offset [e, n]
  ['eng-right', 'English right: thegns and fyrd', 'English right', 1700, 100, 200, 9, null, [-180, 10]],
  ['eng-right-centre', 'English right-centre: thegns and fyrd', 'Right-centre', 1700, 300, 200, 9, null, [-40, -60]],
  ['eng-household', "Harold's household at the Standard: housecarls and the king's thegns", 'Housecarls', 1300, 462, 110, 10, 'harold', [60, 60]],
  ['eng-left', 'English left by the road: thegns and fyrd, the men of Kent?', 'English left', 1800, 593, 146, 12, null, [170, -20]],
];
const morning = (s, fr, dp, camp, note) => [
  ['05:30', off(CALDBEC, ...camp), 170, 140, 40, 'formed', note],
  ['06:00', off(CALDBEC, ...camp), 170, 140, 40, 'formed', 'First light: the English stand to and go down the isthmus onto the ridge (B3; hour an estimate).'],
  ['06:35', F(s, -15), EF(s), fr, dp + 10, 'moving'],
  ['06:45', F(s), EF(s), fr, dp, 'formed', 'In the shield wall along the crest (B3; topography.md 3: Baring\'s line, 680 m).'],
];
const holds = (s, until) => [['09:00', F(s), EF(s), null, null, 'engaged'], [until, F(s), EF(s), null, null, 'engaged']];

U('eng-right', 'eng', ENG[0][1], ENG[0][2], 'infantry', 'regiment', 1700, null, [
  ...morning(100, 200, 9, ENG[0][8], 'The night on Caldbec Hill, at the hoar apple tree (ASC D "æt þære haran apuldran"; A7). The west end of the line on the day, over the heads of two streams (Baring; forces.md 4.2).'),
  ...holds(100, '10:44'),
  ['10:46', F(100), EF(100), 150, 9, 'engaged', 'Part of the right runs down after the Bretons (Poitiers p. 134; B7).', 700],
  ['12:30', F(100), EF(100), null, null, 'engaged'], ['12:40', F(100), EF(100), null, null, 'formed'], ['13:20', F(100), EF(100), null, null, 'engaged'],
  ['16:00', F(110), EF(110), 140, 8, 'engaged', 'Worn down, the line closes on the centre (B13; sketch).', 500],
  ['16:55', F(130), EF(130), 120, 8, 'engaged', null, 400],
  ['17:02', F(130, -40), 20, 120, 20, 'routed', 'The English break at dusk, some on horses, some on foot (Poitiers p. 137; B15).'],
  ['17:25', [0.4800, 50.9230], 340, 150, 40, 'routed'],
  ['17:45', [0.4700, 50.9330], 330, 150, 40, 'routed', 'Off north-west through the woods (sketch).'],
  ['18:00', [0.4650, 50.9380], 330, 150, 40, 'gone'],
]);
U('eng-right-centre', 'eng', ENG[1][1], ENG[1][2], 'infantry', 'regiment', 1700, null, [
  ...morning(300, 200, 9, ENG[1][8], 'The night on Caldbec Hill (A7).'),
  ...holds(300, '12:30'), ['12:40', F(300), EF(300), null, null, 'formed'], ['13:20', F(300), EF(300), null, null, 'engaged'],
  ['14:59', F(300), EF(300), null, null, 'engaged'],
  ['15:01', F(300), EF(300), 160, 9, 'engaged', 'Men run out after the horse of the second feigned flight (Poitiers p. 135).', 1100],
  ['16:00', F(300), EF(300), 150, 9, 'engaged', null, 900],
  ['16:55', F(310), EF(310), 140, 9, 'engaged', null, 700],
  ['17:02', F(310, -40), 10, 140, 20, 'routed'],
  ['17:20', [0.4838, 50.9210], 350, 140, 40, 'routed', 'Up the isthmus toward Caldbec Hill (sketch).'],
  ['17:35', [0.4835, 50.9250], 350, 140, 40, 'routed', null, 600],
  ['17:45', [0.4880, 50.9330], 20, 140, 40, 'routed'],
  ['18:00', [0.4930, 50.9390], 20, 140, 40, 'gone'],
]);
U('eng-household', 'eng', ENG[2][1], ENG[2][2], 'infantry', 'regiment', 1300, 'harold', [
  ...morning(462, 110, 10, ENG[2][8], "The king's household men, the housecarls, round the Standard (Oman, Freeman; forces.md 2.2). The night on Caldbec Hill (A7)."),
  ['06:47', F(462, -12), EF(462), 110, 10, 'formed', 'Harold\'s place: where the high altar of the abbey later stood (Battle chronicle, late; topography.md 8). The Dragon of Wessex and his own banner, the Fighting Man, with him (Tapestry; Poitiers p. 140).'],
  ['09:00', F(462, -12), EF(462), null, null, 'engaged'],
  ['11:05', F(462, -12), EF(462), null, null, 'engaged', 'Gyrth and Leofwine fall (Tapestry scene 52, after the first flight; B10).', 1150],
  ['12:30', F(462, -12), EF(462), null, null, 'engaged'], ['12:40', F(462, -12), EF(462), null, null, 'formed'], ['13:20', F(462, -12), EF(462), null, null, 'engaged'],
  ['16:30', F(462, -12), EF(462), 110, 11, 'engaged', 'Arrows falling on the men round the Standard (Henry of Huntingdon, Wace, late; B13).', 900],
  ['16:55', F(462, -12), EF(462), 90, 12, 'engaged', 'Harold falls by the Standard (B14).', 600],
  ['17:02', F(462, -12), EF(462), 80, 12, 'destroyed', 'His household men die round his body (Poitiers p. 137; B15). The Standard is taken.', 300],
  ['17:30', F(462, -12), EF(462), 80, 12, 'gone'],
]);
U('eng-left', 'eng', ENG[3][1], ENG[3][2], 'infantry', 'regiment', 1800, null, [
  ...morning(600, 130, 12, ENG[3][8], 'The night on Caldbec Hill (A7). On the day the east end of the line, where the road from Hastings climbs to the neck of the ridge, deeper there (forces.md 4.2). Wace (late) gives the men of Kent the first blow; their place is not known.'),
  ...holds(600, '12:30'), ['12:40', F(600), EF(600), null, null, 'formed'], ['13:20', F(600), EF(600), null, null, 'engaged'],
  ['14:14', F(600), EF(600), null, null, 'engaged'],
  ['14:16', F(600), EF(600), 125, 11, 'engaged', 'Men run out after the French horse in the first feigned flight (Poitiers p. 135).', 1300],
  ['16:00', F(600), EF(600), 120, 11, 'engaged', null, 1100],
  ['16:55', F(600), EF(600), 115, 11, 'engaged', null, 900],
  ['17:02', F(580, -50), 10, 120, 20, 'routed'],
  ['17:20', [0.4860, 50.9205], 350, 120, 40, 'routed'],
  ['17:32', [0.4830, 50.9245], 345, 120, 40, 'routed', null, 700],
  ['17:36', [0.4815, 50.9262], 345, 120, 40, 'routed'],
]);
// At the Malfosse the left's fugitives (and others) turn at the ravine (B16): carried on as their own unit.
U('eng-malfosse', 'eng', 'English rallied at the Malfosse', 'Rallied English', 'infantry', 'battalion', 600, null, [
  ['17:36', [0.4800, 50.9285], 160, 140, 20, 'formed', '"Nactis ad renovandum certamen maximam opportunitatem praerupti vallis et frequentium fossarum" (finding a great chance to renew the fight in a steep valley and many ditches: Poitiers p. 137; B16). Placed at Oakwood Gill (Chevallier, Lemmon; topography.md 7).'],
  ['17:44', [0.4800, 50.9285], 160, null, null, 'engaged'],
  ['18:02', [0.4800, 50.9285], 160, null, null, 'routed', null, 300],
  ['18:20', [0.4770, 50.9360], 340, 140, 30, 'routed'],
  ['18:30', [0.4750, 50.9400], 340, 140, 30, 'gone'],
]);
units.find((u) => u.id === 'eng-left').pts.push(['17:37', [0.4815, 50.9262], 345, 120, 40, 'gone']);
// The pursuers of the Bretons, cut off and destroyed, the last of them on the hillock (B9; topography.md 3).
U('eng-pursuers', 'eng', 'English pursuers of the Bretons', 'Pursuers', 'infantry', 'battalion', 1000, null, [
  ['10:46', F(100, 8), EF(100), 150, 12, 'moving', 'Out of the line after the fleeing Bretons, down the slope (Poitiers p. 134; B7).'],
  ['10:56', F(80, 380), EF(80), 150, 25, 'moving'],
  ['10:58', F(80, 380), EF(80), 150, 25, 'engaged', 'The duke\'s men turn on them: "circumvenerunt, et protinus peremerunt" (they surrounded them and killed them at once: Poitiers p. 134; B9).'],
  ['11:04', [0.48228, 50.91397], 200, 60, 40, 'engaged', 'A knot of them holds a hillock (Tapestry; Malmesbury, late; Freeman; Lawson) until overwhelmed (B9).', 300],
  ['11:14', [0.48228, 50.91397], 200, 50, 40, 'destroyed', null, 100],
  ['11:30', [0.48228, 50.91397], 200, 50, 40, 'gone'],
]);
U('eng-pursuers-1', 'eng', 'English drawn out by the first feigned flight', 'Drawn out', 'infantry', 'battalion', 500, null, [
  ['14:16', F(600, 10), EF(600), 120, 12, 'engaged', 'After the French horse (Poitiers p. 135: "aliquot millia", some thousands, in each feigned flight; here fewer).'],
  ['14:25', F(600, 236), EF(600), 120, 20, 'engaged'],
  ['14:36', F(600, 236), EF(600), 100, 20, 'destroyed', null, 100],
  ['14:46', F(600, 236), EF(600), 100, 20, 'gone'],
]);
U('eng-pursuers-2', 'eng', 'English drawn out by the second feigned flight', 'Drawn out', 'infantry', 'battalion', 600, null, [
  ['15:01', F(300, 10), EF(300), 150, 12, 'engaged', 'After the Norman horse (Poitiers p. 135).'],
  ['15:10', F(320, 236), EF(320), 150, 20, 'engaged'],
  ['15:21', F(320, 236), EF(320), 100, 20, 'destroyed', null, 100],
  ['15:31', F(320, 236), EF(320), 100, 20, 'gone'],
]);
U('eng-horses', 'eng', 'Horses of the English and the camp', 'Horse lines', 'baggage', 'battalion', 300, null, [
  ['05:30', [0.4820, 50.9200], 170, 150, 80, 'formed', 'The English rode to the field and fought on foot (Poitiers p. 133; ASC). Their horses held behind the line, on the isthmus toward Caldbec Hill (forces.md 2.6; place inferred).'],
  ['17:05', [0.4820, 50.9200], 170, null, null, 'formed'],
  ['17:10', [0.4820, 50.9200], 340, null, null, 'routed', 'Fugitives take horses and ride off (Poitiers p. 137 "partim equis").'],
  ['17:30', [0.4740, 50.9330], 330, 150, 60, 'routed'],
  ['17:40', [0.4710, 50.9370], 330, 150, 60, 'gone'],
]);
// Eustace's fifty knights at the Malfosse (B16): split off from the French horse.
U('nor-eustace-fifty', 'nor', "Eustace's fifty knights", 'Eustace', 'cavalry', 'squadron', 50, 'eustace', [
  ['17:15', F(600, -60), 330, 40, 10, 'moving', 'Eustace with fifty knights after the fleeing English (Poitiers p. 137 "cum militibus quinquaginta").'],
  ['17:42', [0.4838, 50.9255], 330, 40, 10, 'moving'],
  ['17:46', [0.4838, 50.9255], 150, 40, 10, 'moving', 'He has turned back and wants the retreat sounded; he urges the duke to go back too (Poitiers p. 137).'],
  ['17:50', [0.4845, 50.9245], 150, 40, 10, 'engaged', 'Struck between the shoulders, blood from nose and mouth; his companions get him away half dead (Poitiers pp. 137-138).'],
  ['18:00', [0.4855, 50.9215], 160, 40, 10, 'moving'],
  ['18:20', F(600, -60), 160, 40, 10, 'formed'],
  ['18:30', F(600, -60), 160, 40, 10, 'gone'],
]);
units.find((u) => u.id === 'nor-right-horse').pts.push(['17:31', F(600, -110), NF(600), null, null, 'formed', null, 250]);

// ======================= People =======================
// [id, name, role, side, track points [[time, unit] | [time, [lon, lat]]], events [[time, kind, text, at?]]]
const people = [];
const P = (id, name, role, side, track, events = []) => people.push({ id, name, role, side, track, events });
/** Where unit `id` is at time t (straight between its points). */
function where(id, t) {
  const u = units.find((x) => x.id === id), m = minutes(t), pts = u.pts.map((p) => [minutes(p[0]), p[1]]);
  let i = 0; while (i < pts.length - 1 && pts[i + 1][0] <= m) i++;
  const [a, b] = [pts[i], pts[i + 1]]; if (!b) return a[1];
  const k = Math.max(0, Math.min(1, (m - a[0]) / (b[0] - a[0]))); return [a[1][0] + (b[1][0] - a[1][0]) * k, a[1][1] + (b[1][1] - a[1][1]) * k];
}
const ev = (t, kind, text, unit) => [t, kind, text, unit ? where(unit, t) : null];
const ALTAR = [0.48778, 50.91450];

P('william', 'William, duke of Normandy', 'Commander of the Norman army', 'nor', [['05:30', 'nor-duke']], [
  ev('05:30', 'action', 'Hears mass and takes communion; hangs round his neck the relics on which Harold had sworn (Poitiers p. 131; B1).', null),
  ev('07:50', 'action', 'At Hechelande he puts on his hauberk, which is handed to him back to front, and laughs off the omen (Wace, late); Vital brings word of the English (Tapestry; B2).', 'nor-duke'),
  ev('10:54', 'action', 'The rumour runs that he is dead. He rides across the fugitives with his helmet pushed back: "Look at me. I live, and with God\'s help I shall win" (Poitiers p. 134; Tapestry scene 55; B8).', 'nor-duke'),
  ev('15:45', 'action', 'Three horses are killed under him in the day (Poitiers p. 136); the Carmen has Gyrth spear one and the son of Helloc another, and Eustace give him his own (B13).', 'nor-duke'),
  ev('17:52', 'action', 'At the Malfosse he orders Eustace back and leads the attack that scatters the rallied English (Poitiers pp. 137-138; B16).', 'nor-duke'),
]);
P('odo', 'Odo, bishop of Bayeux', "William's half-brother", 'nor', [['05:30', 'nor-duke']], [
  ev('10:56', 'action', '"Hic Odo eps baculum tenens confortat pueros": holding a club, he heartens the young men in the flight (Tapestry scene 54; B8).', 'nor-duke'),
]);
P('robert-mortain', 'Robert, count of Mortain', "William's half-brother; bore the banner of St Michael", 'nor', [['05:30', 'nor-duke']]);
P('toustain', 'Toustain fitz Rou', 'Bearer of the Norman banner (Orderic, late)', 'nor', [['05:30', 'nor-duke']]);
P('eustace', 'Eustace II, count of Boulogne', 'With the French horse on the right (modern scheme); one of Harold\'s killers in the Carmen', 'nor', [['05:30', 'nor-right-horse'], ['17:15', 'nor-eustace-fifty'], ['18:29', 'nor-right-horse']], [
  ev('17:50', 'wounded', 'Struck between the shoulders with a blow heard aloud; blood from his nose and mouth, he is carried off half dead (Poitiers pp. 137-138; B16). He lived.', 'nor-eustace-fifty'),
]);
P('fitzosbern', 'William FitzOsbern', "The duke's steward; with the right (Wace, late)", 'nor', [['05:30', 'nor-right-horse']]);
P('beaumont', 'Robert de Beaumont', 'Led a troop on the right wing in his first battle (Poitiers)', 'nor', [['05:30', 'nor-beaumont']], [
  ev('11:25', 'action', 'Charges with his troop on the right "magna cum audacia" (with great daring: Poitiers p. 134).', 'nor-beaumont'),
]);
P('alan', 'Alan the Red?', 'Leader of the Bretons (Wace and Gaimar, late)', 'nor', [['05:30', 'nor-left-horse']]);
P('aimeri', 'Aimeri of Thouars', 'With the Bretons and Poitevins on the left (Poitiers lists him; the place is Wace\'s)', 'nor', [['05:30', 'nor-left-horse']]);
P('taillefer', 'Taillefer', 'A player who rode out before the lines (Carmen)', 'nor', [['05:30', 'nor-centre-horse'], ['08:50', F(350, H_D - 30)], ['08:55', F(330, 60)], ['08:59', F(330, 60)]], [
  ev('08:57', 'action', 'Rides out before the duke\'s lines tossing his sword and catching it; an Englishman runs out and Taillefer kills him and shows the head: "Belli principium monstrat et esse suum" (he shows the battle\'s beginning was his: Carmen p. 38; B5).', null),
  ev('08:59', 'killed', 'Killed at his third blow (Henry of Huntingdon, Wace; both late; the Carmen does not say he died).', null),
]);
people.at(-1).events.forEach((e) => { if (!e[3]) e[3] = F(330, 60); });
P('engenulf', 'Engenulf of Laigle', 'A Norman lord, in the horse of the centre', 'nor', [['05:30', 'nor-centre-horse']], [
  ev('17:46', 'killed', 'Killed at the Malfosse, where many nobles fell (Orderic pp. 485-486, late; B16).', 'nor-centre-horse'),
]);
P('giffard', 'Walter Giffard', 'A Norman lord, in the horse of the centre (Poitiers lists him)', 'nor', [['05:30', 'nor-centre-horse']]);
P('montfort', 'Hugh of Montfort', 'The constable, in the horse of the centre (Poitiers lists him)', 'nor', [['05:30', 'nor-centre-horse']]);
P('geoffrey', 'Geoffrey, bishop of Coutances', 'With the clergy, "to fight by prayer" (Poitiers)', 'nor', [['05:30', 'nor-clergy']]);

P('harold', 'Harold II, king of England', 'Commander of the English army', 'eng', [['05:30', 'eng-household'], ['16:55', ALTAR]], [
  ev('16:55', 'killed', 'Killed by the Standard at dusk: struck by an arrow (Amatus, Malmesbury, Henry of Huntingdon, Wace) and cut down by horsemen (the Carmen\'s four, Wace\'s knight); the Tapestry\'s "Harold rex interfectus est" (B14). The high altar of the abbey was later set on the spot (Battle chronicle, late).', null),
]);
people.at(-1).events[0][3] = ALTAR;
P('gyrth', 'Gyrth Godwinson, earl of East Anglia', "Harold's brother", 'eng', [['05:30', 'eng-household']], [
  ev('11:05', 'killed', 'Killed with Leofwine. The Tapestry shows their deaths early, before the first flight\'s end; Poitiers only finds their bodies by Harold\'s, and Wace (late) has Gyrth fall late in the day (B10).', 'eng-household'),
]);
P('leofwine', 'Leofwine Godwinson, earl', "Harold's brother", 'eng', [['05:30', 'eng-household']], [
  ev('11:04', 'killed', 'Killed with Gyrth (Tapestry scene 52; ASC D; B10).', 'eng-household'),
]);
P('aelfwig', 'Ælfwig, abbot of the New Minster, Winchester', "Harold's uncle", 'eng', [['05:30', 'eng-household']], [
  ev('16:58', 'killed', 'Killed in the battle with twelve of his monks (the Hyde chronicle, late; the hour unknown).', 'eng-household'),
]);
P('ansgar', 'Ansgar the Staller', 'Sheriff of Middlesex; led the Londoners (Carmen, as Ansgardus)', 'eng', [['05:30', 'eng-household'], ['17:02', ALTAR], ['17:20', [0.4840, 50.9220]], ['17:40', [0.4870, 50.9330]]], [
  ev('16:40', 'wounded', 'Badly wounded and carried from the field; he lived to hold London for a time against William (Carmen; Freeman; the hour unknown).', 'eng-household'),
  ev('17:40', 'leaves', 'Carried off north on a litter (sketch).', null),
]);
people.at(-1).events.at(-1)[3] = [0.4870, 50.9330];
P('leofric', 'Leofric, abbot of Peterborough', 'With the English army', 'eng', [['05:30', 'eng-household'], ['12:40', ALTAR], ['13:10', [0.4840, 50.9220]], ['13:40', [0.4900, 50.9330]]], [
  ev('13:40', 'leaves', '"He was there, and fell sick, and came home": he died soon after at Peterborough (ASC E 1066; the hour unknown).', null),
]);
people.at(-1).events.at(-1)[3] = [0.4900, 50.9330];

// ---- Print: units (carrying frontage and depth on; a column turning into a line deploys in its last minutes), then people.
const DEPLOY = 4;
const wet = (() => { const m = JSON.parse(readFileSync(new URL('downloads/wet.json', import.meta.url), 'utf8')), b = readFileSync(new URL('downloads/wet.bin', import.meta.url));
  const kx2 = 111320 * Math.cos((((m.frame.s + m.frame.n) / 2) * Math.PI) / 180);
  return ([lon, lat]) => { const i = Math.floor(((lon - m.frame.w) / (m.frame.e - m.frame.w)) * m.nx), j = Math.floor(((m.frame.n - lat) / (m.frame.n - m.frame.s)) * m.ny); void kx2; return i >= 0 && j >= 0 && i < m.nx && j < m.ny && b[j * m.nx + i]; }; })();
const out = [];
for (const u of units) {
  out.push(`  - id: ${u.id}\n    side: ${u.side}\n    name: ${JSON.stringify(u.name)}\n    short: ${JSON.stringify(u.short)}\n    type: ${u.type}\n    echelon: ${u.echelon}\n    strength: ${u.strength}${u.commander ? `\n    commander: ${u.commander}` : ''}\n    track:`);
  let fr = null, d = null;
  const pts = u.pts.map(([t, at, facing, f, dd, state, note, strength]) => { if (f != null) fr = f; if (dd != null) d = dd; return { m: minutes(t), at, facing, fr, d, state, note, strength }; })
    .sort((a, b) => a.m - b.m);
  const all = [];
  pts.forEach((p, i) => {
    const q = pts[i - 1];
    if (q && (q.d > q.fr) !== (p.d > p.fr) && p.m - q.m > 2 * DEPLOY) {
      all.push(q.d > q.fr ? { ...q, m: p.m - DEPLOY, at: p.at, facing: p.facing, state: q.state === 'formed' ? 'moving' : q.state, note: null, strength: null }
        : { ...p, m: q.m + DEPLOY, at: q.at, facing: q.facing, state: q.state === 'formed' ? 'moving' : q.state, note: null, strength: null });
    }
    all.push(p);
  });
  all.forEach((p, i) => { const n = all[i + 1]; if (n && p.state === 'formed' && dist(p.at, n.at) > 60) p.state = 'moving'; });
  // A point without a facing turns the unit toward its next point; a still unit keeps the facing it had.
  all.forEach((p, i) => { if (p.facing == null) { const n = all.slice(i + 1).find((x) => dist(x.at, p.at) > 5); const b = all[i - 1]; p.facing = Math.round(n ? bearing(p.at, n.at) : b ? b.facing : 0); } });
  let last = -1;
  for (const p of all) {
    if (p.m <= last) warn(`${u.id} ${hhmm(p.m)}: out of time order`);
    last = p.m;
    if (wet(p.at) && p.state !== 'gone') warn(`${u.id} ${hhmm(p.m)}: in the sea or a tidal inlet`);
    out.push(`      - { t: "1066-10-14T${hhmm(p.m)}", at: [${p.at.map((v) => +v.toFixed(5)).join(', ')}], facing: ${((p.facing % 360) + 360) % 360}, frontage_m: ${p.fr}, depth_m: ${p.d}, state: ${p.state}${p.strength ? `, strength: ${p.strength}` : ''}${p.note ? `, note: ${JSON.stringify(p.note)}` : ''} }`);
  }
}
const pout = [];
for (const p of people) {
  pout.push(`  - id: ${p.id}\n    name: ${JSON.stringify(p.name)}\n    role: ${JSON.stringify(p.role)}\n    side: ${p.side}\n    track:`);
  for (const [t, w] of p.track) pout.push(`      - { t: "1066-10-14T${t}", ${typeof w === 'string' ? `with: ${w}` : `at: [${w.map((v) => +v.toFixed(5)).join(', ')}]`} }`);
  if (p.events.length) { pout.push('    events:'); for (const [t, kind, text, at] of p.events) pout.push(`      - { t: "1066-10-14T${t}", kind: ${kind}, text: ${JSON.stringify(text)}${at ? `, at: [${at.map((v) => +v.toFixed(5)).join(', ')}]` : ''} }`); }
}
console.log(JSON.stringify({ units: out.join('\n'), people: pout.join('\n') }));
warn(`${units.length} units, ${people.length} people`);
