# The ground of Hastings, 14 October 1066

What the ground was like on the day, for drawing `terrain` in `battle.yaml`:
where the battle was, the ridge at Battle and the English line on it, the
slope and the wet valley below, Telham and Caldbec Hills, the hillock, the
Malfosse candidates, the road from Hastings, the Norman camp and Hastings,
the coast and the two estuaries, the Domesday manors, the woods, and which
modern works to leave out of the relief. Every coordinate is `[lon, lat]`
(WGS 84); heights are metres above Ordnance Datum Newlyn from the EA LIDAR
Composite DTM (`node research/dem.mjs at lon,lat`) unless said otherwise.
**sure**, **fair** and **guess** say how far to trust a position.

Sources are marked **[attested: author, place; file]** or **[modern: scholar,
work, page; file]**. Near-contemporary sources (written before c. 1100):
William of Poitiers, William of Jumièges, the *Carmen de Hastingae proelio*,
the Bayeux Tapestry, the Anglo-Saxon Chronicle, and John of Worcester (who
wrote c. 1120 but copied an earlier chronicle). **Late** sources (12th century,
marked *late*): the Battle Abbey chronicle (c. 1180) and the *Brevis Relatio*
(1110s, written at Battle), William of Malmesbury (c. 1125), Henry of
Huntingdon (c. 1130), Orderic Vitalis (c. 1125–40), and Wace (c. 1170).

The forces, people and timing are in the other notes of this folder. This
note only places things.

## Files

| File | What it is |
|---|---|
| `fetch.d/topography.sh` | Fetches everything below into `downloads/` (git-ignored), then builds the elevation grid with `node dem.mjs fetch-ea` if it is missing. |
| `dem.mjs` | Builds the grid (`fetch-ea`) and samples it: `at`, `top` (highest cell near a point), `low`, `line` (profile), `compare` (GLO-30 minus EA), `bng`. |
| `downloads/topo-ea-dtm.json` + `.bin` | **The elevation grid.** EA LIDAR Composite DTM 2022 (bare earth, 10 m), resampled bilinearly to 5 m over lon 0.40–0.63, lat 50.845–50.955: 3230 × 2447 float32, little-endian, north row first, metres OD. No gaps in this frame. The composite fills the sea itself at about −3.6 to −3.9 m. That value is kept: it lies below the beach, so it draws as sea. Any no-data cell would be NaN. Open Government Licence v3.0, © Environment Agency 2022. |
| `downloads/topo-ea-10m-index.json` | Tile offsets of the frame inside the national BigTIFF (cache for pass 2 of `fetch-ea`). |
| `queries/osm-modern.overpassql`, `osm-water.overpassql`, `osm-named.overpassql`, `osm-landcover.overpassql` | OpenStreetMap queries, bbox 50.845–50.955 N, 0.40–0.63 E. The answers are in `downloads/osm-*.json`. |
| `queries/osm-abbey.overpassql` | Everything mapped round the abbey (50.906–50.920 N, 0.480–0.500 E). |
| `osm-features.mjs` → `notes/osm-features.geojson` | Today's streams, ponds, coast, wetlands and woods, the sites, and the modern works to leave out, simplified to about 5 m. Each feature lists its OSM ids. |
| `downloads/topo-domesday/*.html` | Open Domesday pages for the 22 manors in and near the frame. |
| `downloads/topo-ne-ancient-woodland-{0,500}.json` | Natural England Ancient Woodland Inventory, the frame (743 polygons). |

To rebuild: `sh research/fetch.sh`, then
`node research/osm-features.mjs > research/notes/osm-features.geojson`.
`fetch-ea` streams a 5.3 GB file twice (about 5 minutes a pass at 20 MB/s), so
it runs only when the grid is missing or `REFETCH=1`.

### How the grid was obtained

The brief's first choice, the EA LIDAR Composite DTM, was reachable only one
way:
- The WCS (1 m and 2 m) answered every `GetCoverage` with
  `429 You are making too many requests` all evening (12 December 2026). Its
  `GetCapabilities` and WMS answered, but the WMS GeoTIFF is a rendered
  8-bit picture.
- The survey portal's tile API refuses requests that do not come from its own
  web page.
- The 10 m national composite (`LIDAR_Composite_10m_DTM_2022.zip`, 5.3 GB:
  one BigTIFF, LZW, float32, EPSG:27700) downloads whole. There is not room
  to save it. So `dem.mjs` streams it and inflates it on the fly, twice:
  pass 1 reads the directory at the end of the TIFF, and pass 2 keeps only
  the frame's 154 tiles.

10 m is coarser than the 5 m asked for, but it is bare earth and far better
than GLO-30. The grid is resampled to 5 m so it meets the requested spacing.
The OS Terrain 50 fallback was not needed.

Checks against published heights (all on the abbey ridge, 0–5 m apart):

| Point | EA DTM | Published |
|---|---|---|
| Abbey high altar | 85.6 m | — |
| Ridge top by the gatehouse | 86.7 m | |
| Abbey and parish church | 81–86 m | "c.82m OD" [Harris 2009 §2.2] |
| Upper Lake | 77–83 m | "c.80m OD" |
| North end of High Street | 85–86 m | 88 m |
| Station | 66 m | "c.60m OD" (the station yard is cut lower) |

## Sources used

Near-contemporary:
- William of Poitiers, *Gesta Guillelmi*, ed. Giles 1845 pp. 132–137 (`topo-poitiers-giles-1845.txt`).
- The *Carmen de Hastingae proelio*, vv. 363–380 (same volume).
- John of Worcester, tr. Forester p. 170 (`topo-worcester-forester-1854.txt`).
- The Anglo-Saxon Chronicle, D text 1066 (Ingram 1823; quoted through Freeman and Round).

Late:
- The *Brevis Relatio*, Giles p. 7 (through Freeman).
- The Battle Abbey chronicle, tr. Lower 1851 (`topo-battle-chronicle-lower-1851.txt`).
- Wace, tr. Taylor 1837 (`topo-wace-taylor-1837.txt`).
- Malmesbury, Orderic and Huntingdon (Forester and Giles translations, `topo-*-forester-*`, `topo-malmesbury-giles-1847.txt`).

Modern, fetched and read:
- E. A. Freeman, *Norman Conquest* iii (1869), pp. 442–503 and Appendix KK
  (`topo-freeman-3-1869.txt`).
- M. A. Lower, notes to the Battle chronicle (1851), and "On the battlefield"
  in *Sussex Arch. Coll.* vi (1853) (`topo-sac-06-1853.txt`).
- T. H. Cole, *Antiquities of Hastings and the Battlefield* (1884)
  (`topo-cole-1884.txt`).
- J. H. Round, *Feudal England* (1895) (`topo-round-1895.txt`).
- W. Spatz, *Die Schlacht von Hastings* (1896) (`topo-spatz-1896.txt`).
- F. H. Baring, *Domesday Tables* (1909), Appendix B, pp. 217–232
  (`topo-baring-1909.txt`).
- W. H. Stevenson, "Senlac and the Malfosse", *EHR* 28 (1913), pp. 292–303
  (`topo-ehr-28-1913.txt`).
- C. T. Chevallier, "Where was Malfosse?", *SAC* 101 (1963)
  (`topo-sac-101-1963.txt`).
- J. Smyth and S. Jennings, "Mid- to late-Holocene forest composition … Combe
  Haven", *SAC* 126 (1988) (`topo-smyth-jennings-1988-combe-haven.txt`).
- R. B. Harris, *Battle: Historic Character Assessment Report*, Sussex EUS
  (2009) (`topo-harris-2009-battle-eus.txt`).
- M. K. Lawson, "Observations upon a scene in the Bayeux Tapestry…", in *The
  Medieval State* (2000), De Re Militari reprint
  (`deremilitari-lawson-hillock.html`, fetched by another note; the page does
  not print the author, the file name and the essay collection give him).
- English Heritage, "Where did the Battle of Hastings happen?"
  (`topo-eh-location.txt`).
- G. Foard on Time Team 2013 (`topo-hud-foard-2013.txt`).
- Momentous Britain's Malfosse survey (`topo-momentous-malfosse.txt`).
- Wikipedia articles (`topo-wp-en-*.wikitext`).
- Open Domesday.

Could not get:
- Historic England's battlefield report and list entries 1000013 and 1013226
  (403 to scripts).
- The 2013 landscape study EH cites (unpublished).
- The Sussex Express report on Time Team (403). Its wording is known only
  from a search-engine summary; see 1.
- Current Archaeology 286 (paywalled; only the caption).

Not open, so cited only through the above: Lemmon (1957, 1966), Bradbury
(1998), Lawson *Battle of Hastings* (2002), Marren (2004), Grehan & Mace
(2012), Austin (Crowhurst), Gardiner's PhD (1995).

## 1. Where: the abbey ridge, Caldbec Hill, Crowhurst or the roundabout

### What the sources say

- The Chronicle (D) puts the battle "æt þære haran apuldran", at the hoar apple
  tree **[attested: ASC D 1066, quoted by Round, `topo-round-1895.txt`:
  "He com him tógenes æt þære haran apuldran"; Freeman iii p. 443 n.]**.
  Ingram's 1823 translation "estuary of Appledore" is a misreading **[modern:
  Freeman iii p. 443]**.
- The English took "locum editiorem … montem silvae, per quam advenere,
  vicinum" (a higher place, a hill next to the wood through which they had
  come) **[attested: Poitiers, Giles p. 133, `topo-poitiers-giles-1845.txt`;
  my translation]**.
- "Mons silvae vicinus erat, vicinaque vallis, / Et non cultus ager
  asperitate sui" (There was a hill next to a wood, and a valley next to it,
  and ground left untilled for its roughness) **[attested: Carmen vv. 365–366,
  same file; my translation]**.
- "In summo montis vexillum vertice fixit" (he set his standard on the very
  top of the hill) **[attested: Carmen, same file]**.
- John of Worcester: "at a place nine miles from Hastings, where they had
  built a fort. The English being crowded in a confined position…" **[attested:
  John of Worcester, Forester p. 170, `topo-worcester-forester-1854.txt`]**.
- *Late*: the Normans halted "ad unum collem qui erat a parte Hastingarum contra
  illum collem in quo erat Heraldus" (at a hill on the Hastings side, facing
  the hill where Harold was) **[attested, late: Brevis Relatio p. 7, quoted by
  Freeman iii, `topo-freeman-3-1869.txt`]**.
- *Late*: Harold "erected his standard… right where THE ABBEY OF THE BATTLE is
  now built" **[attested, late: Wace, tr. Taylor, `topo-wace-taylor-1837.txt`]**.
- *Late*: the high altar stands "upon the precise spot where the ensign of King
  Harold… was observed to fall" **[attested, late: Battle chronicle, tr. Lower
  1851, `topo-battle-chronicle-lower-1851.txt`]**.
- *Late*: the monks found the hill "with a parched soil, dry, and destitute of
  water", and first built "a lower place on the western side of the hill"
  (same file).
- English Heritage cites the 1086 Chronicle obituary of William ("on the very
  spot where God granted him the conquest"). It also cites Malmesbury and the
  Battle life of the 1110s. All three tie the abbey to the battle well before
  the chronicle of c. 1180 **[modern: English Heritage,
  `topo-eh-location.txt`]**.

### The candidates

| Site | Where | For | Against |
|---|---|---|---|
| **Abbey ridge** (traditional) | High altar [0.48778, 50.91450], 85.6 m | All the sources above. A ridge facing a hill on the Hastings side 3 km off (Telham). Seven miles from Hastings Castle by road (John: "nine miles"). Consensus of historians **[modern: EH]**. | No battle finds. Re-enactment finds contaminate the field, so detecting cannot settle it **[modern: Foard 2013, `topo-hud-foard-2013.txt`]**. The abbey terracing removed the top of the ridge **[modern: EH]**. |
| **Caldbec Hill** | Summit [0.48492, 50.92232], 109.1 m, 860 m NNW of the altar | Higher, and a better meeting place. Harold's camp of the night before is often put here **[modern: Marren pp. 94–95, via `topo-wp-en-Battle_of_Hastings.wikitext`]**. Grehan & Mace (2012) put the battle here **[modern: via EH]**. | It contradicts the abbey tradition, which goes back to 1086. The hill is broad and rounded, not "confined" (John). |
| **Crowhurst** | About 3 miles south (village [0.49790, 50.88241]) | N. Austin's claim **[modern: via EH]**. | Rejected by EH and by Time Team 2013 **[modern: EH]**. Crowhurst lies at the head of the 1066 tidal estuary (see 9), so it is not on the road to London. |
| **Lower Lake roundabout** (Time Team 2013) | The mini-roundabout where Upper Lake, Lower Lake and Marley Lane meet, OSM node 26805336, [0.49050, 50.91437], 76.7 m, 190 m east of the altar | LiDAR and landscape analysis. The neck of high ground where the Hastings road enters Battle. | **Not a different site**: it is inside the traditional battlefield. EH: the findings "do not redraw or relocate the battlefield but they do strengthen the possible strategic importance of a specific area within it". Less than 1% of the field was dug **[modern: Sussex Express, Dec 2013, via a search summary; the page refused scripts]**. Headline: "Battle of Hastings 'fought at site of mini roundabout'" **[modern: `topo-blog-2013-timeteam.txt`]**. |
| Fringe: Hurst Lane (Sedlescombe), Old Heathfield, Crowhurst Park / Blackhorse Hill | | | Listed by Momentous Britain (`topo-momentous-malfosse.txt`). No support in the sources. |

### Chosen: the abbey ridge, facing south and south-east

Draw the battle on the traditional ridge. The relief also supports English
Heritage's 2013 variant:
- William approached "from the south-east, along a ridge of high ground
  leading from Hastings".
- The open ground south of the abbey "was bisected by streams and probably
  marshy".
- So Harold's shield wall may have faced south-east too, "and much of the
  fighting would have taken place where the streets and houses of Battle
  town now stand" **[modern: EH, `topo-eh-location.txt`]**.

The DTM shows why (section 3): the road from Hastings keeps to a ridge at
124–141 m from The Ridge to Telham. It then comes down over Telham Hill
(~110 m) and Battle Hill (~93–100 m) to a saddle at 66 m by the station. From
there it climbs Lower Lake to the neck at 77 m and the abbey at 86 m. The only
dry approach to the English position is along this ridge. The south face
below the abbey drops to a stream-cut valley at 42 m.

So the map can draw the traditional south-facing line with its left (east)
end at the neck by Lower Lake. That is the point Time Team stressed, where
the Norman left would have pressed up the road.

## 2. The ridge at Battle

Its shape, from the DTM (5 m cells):
- **A spur at 80–87 m** under the abbey and its terrace, about 0.484–0.492 E,
  50.9135–50.9160 N. Highest cell 86.7 m at [0.48677, 50.91477] (by the
  gatehouse). OSM "Senlac Hill" summit node 3790561098 [0.48717, 50.91429], tagged 84 m.
- **The isthmus**: High Street and Mount Street run NNW from the gatehouse at
  79–86 m (80 m at the dip near [0.4855, 50.9158]). They reach Caldbec Hill
  (109.1 m) 0.86 km off. Freeman: the hill "is united by a narrow isthmus to the
  great mass of the high ground to the north". The Watch Oak "is still borne by a tree on
  the isthmus" **[modern: Freeman iii pp. 443–444, 470]**. Harris places the
  Watch Oak cross "by the junction of Chain Lane and London Road"
  **[modern: Harris 2009 §3; `topo-harris-2009-battle-eus.txt`]**: the
  roundabout at [0.48220, 50.91861], 85.8 m.
- **The crossridge**: west of High Street the high ground runs west at 75–95 m
  (top 95.3 m at [0.47899, 50.91989]). It falls south to the field.
  Baring: the ground is shaped like ⊥, "the stalk" pointing NNW and the
  "crossridge" facing south, with the abbey at the junction **[modern: Baring
  1909 pp. 217–218]**.
- **North side**: steep. It falls from 86 m to 45–55 m in 300 m into the head
  of a Brede-side valley, at about [0.4908, 50.9175] (45 m). Freeman: "the ground on the north side, near the present
  parish church, is exceedingly steep, almost precipitous" **[modern: Freeman iii
  p. 443]**.
- **South face** (the front): it falls from 85.6 m at the altar to 50.5 m at
  [0.48736, 50.91103], 390 m south. That is an average of 9%, steepest in
  the upper 200 m (85→64 m, about 11%).
  - West of the abbey the face is broken by a trough (below) and the
    hillock.
  - East of the abbey the face swings south-east to the saddle at the station.
- **Geology**: the abbey stands on Tunbridge Wells Sand, with Ashdown Beds to
  the east. The northern core and the western part of the field are on
  Wadhurst Clay **[modern: Harris 2009 §2.2]**. The western field "becomes
  noticeably waterlogged after rain" **[modern: Lawson, n. on Spatz]**.

**Profiles** (`node research/dem.mjs line …`):

| Line | Heights |
|---|---|
| N→S through the altar, lon 0.48778, 50.930 to 50.903 | 73 (Line valley side) → 102 (Caldbec flank, 50.9228) → 57 (head of the north valley, 50.9183) → 64 → **85.6 (altar)** → 51 (50.9111) → 44 (valley floor, 50.9075) → 63 (Telham-side slope, 50.9048) → 37 (Asten at Powdermill, 50.903) |
| W→E along 50.9135 (the front, 100 m below the crest) | 68 at 0.472 → **49 (the west ravine, 0.477)** → 71–74 from 0.480 to 0.490 → 60 at 0.4944 → 52 at 0.496 (Asten head) |
| Along the Hastings road, A2100 | 141 (Telham top, 0.5259) → 112 (0.510) → 99 (0.503) → 87 (Battle Hill foot, 0.4961) → **66 (saddle at the station roundabout, node 26805339, [0.49191, 50.91225])** → 77 (neck at Lower/Upper Lake) → 82 (abbey gate) |

## 3. The English line

### Views

| Scholar | Line | Length | Ends |
|---|---|---|---|
| The usual 19th-century line (Freeman's map) | Along the crossridge, about 800 yd W and 800 yd E of the church | "a front of about 1,600 yards" (1,460 m) | **[modern: Baring 1909 p. 218, describing it]** |
| Freeman | The whole western part of the ridge, plus an outpost on the hillock | as above | W end over the western ravine that cuts off the south-west end **[modern: Freeman iii pp. 443–444, 471]** |
| Baring | The crest only, "a shorter and for the left flank much stronger position, only 600 to 800 yards long instead of 1,600" | 550–730 m | E flank "some 200 yards east of the church, opposite the Chequers Inn", over a bank more than 50 ft high. W flank about 400 yd W of the church, on a brook with a 20 ft bank **[modern: Baring pp. 218–219]** |
| Lawson | More than the crest: the hillock was held from the start, so the line reached well west | not given | **[modern: Lawson, `deremilitari-lawson-hillock.html`]** |
| Spatz | "a narrow hill with a depth of roughly 150 yards and length of only about one mile" | ~1,600 m | **[modern: Spatz p. 33, via Lawson]** |
| English Heritage (2013) | Facing south-east as much as south; the right flank on the open land south of the abbey | — | **[modern: EH]** |

### On today's ground

- **The streams fix Baring's flanks** (OSM streams with DTM heights):
  - **West flank**: two streams rise beside High Street. Way 306531211 rises
    at [0.4816, 50.9167], 70 m, and way 306531212 at [0.4831, 50.9150],
    72 m. They run south-west into a trough (56 m at [0.4798, 50.9145]) and
    on into the ravine (46 m at [0.4769, 50.9136]). Way 306530424 joins them
    there, coming down from Manser's Shaw, and way 552596547 carries the
    water on to Powdermill Lake. Baring's brook 400 yd west of the church is
    this pair. Freeman's "western ravine" is their lower course.
  - **East flank**: the Asten rises at [0.4890, 50.9130], 68 m, and runs
    south (ways 1178279916/7). A Brede-side stream rises at [0.4898,
    50.9154], 73 m, and runs east (ways 1500285966, 306531213). Between
    their heads the ridge narrows to ~200 m at the Lower Lake / Upper Lake
    junction, [0.4905, 50.9143], 76.7 m, by The Chequers (way 491962354,
    [0.49040, 50.91413]). That is Baring's east flank, and Time Team's
    roundabout.
- **Recommended line (fair)**: along the 72–80 m level of the south face, from
  the west flank to the neck:
  - W end [0.4815, 50.9158] (72 m)
  - centre at the altar, a little forward of it: [0.4878, 50.9142] (82 m)
  - E end [0.4905, 50.9143] (77 m)
  - **Length about 680 m (740 yd)**, slightly convex to the south.
  - That is Baring's figure, and the modern consensus.
  - The altar and the standard sit 0–30 m behind the line centre.
- **Long variant (guess)**: west along the crossridge to the top of the west
  ravine, [0.4775, 50.9160] (68 m). Total about 1,000 m. Add the hillock
  outpost (below) for Freeman's or Lawson's reading.
- **EH variant**: the same east end, but the east wing bent back north-east
  along the neck to face south-east down Lower Lake, toward the station
  saddle (66 m).

### The hillock(s)

- *Late*: "occupato tumulo, Normannos … ad superiora nitentes, in vallem
  dejiciunt" (seizing a hillock, they threw the Normans, who were struggling
  up, down into the valley) **[attested, late: Malmesbury, quoted by Freeman
  iii, `topo-freeman-3-1869.txt`; my translation]**.
- The Tapestry shows a hillock held by lightly armed English after "Hic
  ceciderunt simul Angli et Franci", with horses falling in a watercourse
  to the left **[attested: Bayeux Tapestry, as described by Lawson]**.
- Freeman: "the small detached hill … doubtless occupied as an English
  outpost", in front of the English right ("The English Outpost" on his map), where the Bretons attacked and the first slaughter
  happened **[modern: Freeman iii pp. 471, 477, 490–491]**.
- Lawson places it "just to the south of the ridge … and just to the north of
  a drainage area often containing much water, which now flows into New
  Pond". He describes it as "an element of a small but noticeable ridge … with
  a steep slope to the south but a much more accessible approach from the
  north", with "another pond on the northern edge of the hillock". He puts it
  "some quarter of a mile from the point where he fell" **[modern: Lawson]**.
- **On the DTM**: a detached rise, 0.479–0.483 E, 50.9123–50.9142 N. Top
  73.5 m at **[0.48228, 50.91397]**, with a shoulder at [0.4795, 50.9131]
  (69.8 m).
  - North side: cut off from the main ridge by the trough of the two streams
    (56–65 m along 50.9145).
  - South side: falls to the valley at 42–45 m.
  - Distance: ~380 m (a quarter mile) WSW of the altar.
  - This fits Freeman and Lawson: **fair**.
- Draw it as a landform; it is in the DTM already. Mark it as the hillock of
  the Breton rout.

## 4. The slope and the valley: streams and wet ground

- The valley below the front runs W–E at 50.907–50.910 N:
  - Floor at 42 m below the abbey, [0.48643, 50.90803], falling to 34 m at
    [0.4789, 50.9080] and 30 m at Powdermill Lake.
  - Today's Asten (OSM ways 1178279908/09/10/15/16/17 and 937787972) rises
    by the station and runs south, then west. Lower: the Asten "rises in the western part of Battel Park, and …
    ultimately flows by Crowhurst and Bulverhithe into the sea". He records,
    and rejects, a conjecture that the Malfosse lay on it **[modern: Lower
    1851, notes; `topo-battle-chronicle-lower-1851.txt`]**.
  - Side streams from the south (ways 791794828, 1220233028, 1076872959)
    come off the Telham slope.
- **1066**:
  - "Landscape analysis undertaken in 2013 … suggests that in 1066 this
    ground was bisected by streams and probably marshy" **[modern: EH]**.
  - Freeman: the ground between Telham and Senlac is "rolling … swampy", with
    marsh and wood alternating **[modern: Freeman iii p. 444]**.
  - Wace (*late*): "In the plain was a fosse, which the Normans had now behind
    them, having passed it in the fight without regarding it" **[attested,
    late: Wace, tr. Taylor]**.
  - Draw the valley floor below ~45 m, and each stream ~30 m either side, as
    **wet meadow / marsh (guess)**.
- **Modern ponds in the valley**: New Pond (way 34282285), Powdermill Lake
  (way 21018814, gunpowder works from 1676), and the specimen and fishing
  lakes west of it. These are dammed works (dams 1296817860, 1536516127;
  bank 1316146727), so draw them as stream and marsh, not water.

## 5. Telham Hill and the Norman approach

- *Late*: the Normans halted on a hill on the Hastings side facing Harold's
  (Brevis Relatio, above). *Late*: "Hechelande … situated in the direction of
  Hastings" **[attested, late: Battle chronicle, tr. Lower]**.
- Lower: Hetheland = Telham Hill, "more than a mile" from the English camp
  **[modern: Lower, SAC vi]**.
- Baring: Hechelande lies at the western end of Beauport Park, north-west of
  Breadsell, "over two miles from Battle, on the south-east side of
  Blackhorse hill, the summit of Telham". Below it the road ridge passes
  between two gills less than 200 yd wide **[modern: Baring 1909, Appendix]**.
- **On the DTM** (sure):
  - Telham top 145.6 m at **[0.52496, 50.89828]**, by the A2100 (141 m at
    [0.5259, 50.8981]), 3.2 km SE of the altar.
  - Blackhorse Hill (OSM node 457124710) [0.52275, 50.89990], 137.6 m.
  - Breadsell Farm [0.52996, 50.89462].
  - OSM's "Telham Hill" node 13167349185 [0.50065, 50.89836] is the lower
    western spur, 97.6 m.
  - Battle Hill: top 100.6 m at [0.50242, 50.90914]; OSM node 457124709
    [0.49740, 50.91100], 84 m.
- The Norman deployment ground: from the foot of Battle Hill to the valley,
  0.488–0.500 E, 50.905–50.910 N, rising south-east.

## 6. Caldbec Hill and the hoar apple tree

- Caldbec = "cold spring"; "a cold spring still exists on the spot" **[modern:
  Lower 1851 n. 12]**.
- Summit 109.1 m at [0.48492, 50.92232] (OSM peak node 5177949003 at
  [0.48435, 50.92232], 108 m). A windmill stood there.
- The hoar apple tree: the Chronicle names the place only by the tree. It is
  usually put on Caldbec Hill, where Harold camped the night before
  **[modern: Marren pp. 94–95, via Wikipedia]**. "Hoar" probably means a
  grey, lichen-covered crab apple, a landmark **[modern: same]**.
- The tradition that it marked a hundred boundary is not in the files fetched.
- **Position: Caldbec summit (guess)**.

## 7. The Malfosse: every candidate

The sources:
- "Rediit tamen fugientibus confidentia, nactis ad renovandum certamen maximam
  opportunitatem praerupti vallis et frequentium fossarum" (the fleeing English
  regained courage, finding a great chance to renew the fight in a steep
  valley [or rampart, *valli*] and many ditches) **[attested: Poitiers p. 137,
  quoted by Stevenson, `topo-ehr-28-1913.txt`; my translation]**.
- Jumièges and Orderic (*late*): "crescentes herbae antiquum aggerem tegebant"
  (grass growing over an old earthwork hid it), and the Normans rode into it
  **[attested: Orderic, quoted by Stevenson]**.
- Battle chronicle (*late*): "There lay between the hostile armies a certain
  dreadful precipice … overgrown with bushes or brambles … still called
  Malfosse" (`topo-battle-chronicle-lower-1851.txt`).
- The chronicle's manuscript reads *Malfossed* **[modern: Stevenson]**.

Two incidents may be mixed: a rout into a ditch between the armies during
the day (Wace, the chronicle), and a pursuit disaster at dusk, away from the
hill (Poitiers, Orderic) **[modern: Stevenson; Cole p. 200]**.

| Candidate | Who | Where | DTM / OSM | Weight |
|---|---|---|---|---|
| North side of the ridge, the valley behind the church ("Lake Field / Little Park") | Freeman (from Lower) **[modern: Freeman iii; Chevallier]** | Head of the Brede-side valley, ~[0.4908, 50.9175] | 45 m floor, 30–40 m below the ridge | Stevenson: Poitiers' Malfosse was "at some distance from the hill", which "rules out" the valley below the church. Chevallier: "insufficient thought". |
| Mountjoy to the stream running to Whatlington | Lower **[modern: Lower, SAC vi; 1851 nn. 6, 12]** | NW of town, Mount Street–Caldbec, the stream at its foot once "a morass, overgrown with flags, reeds, and similar bog vegetables", from Beech mill-pond to Whatlington | The Line valley N and NE of Caldbec, 60–75 m | Cole: the Monk's Malfosse lay "between the hostile armies", so not here. |
| Manser's Shaw | Baring **[modern: Baring p. 229]** | "800–900 yards NW of the abbey": the gill running south 500 yd from a spring south of the Ashburnham road into Saxon (Sextry) Wood | OSM wood Manser's Shaw, way 527860341, [0.47748, 50.91648]. The gill is streams 1074151417 and 306530424, 86 → 46 m, into the west ravine [0.4769, 50.9136]; Saxon Wood is way 34282297 | Stevenson: "Manfosse" must read *Maufosse*, and Manser is an owner's name (Manasser). Chevallier: the deeds read *Maufosse*. |
| **Oakwood Gill** | Chevallier 1953/1963; Lemmon **[modern: Chevallier, SAC 101]**; Bradbury and McLynn **[modern: via Momentous Britain]** | "600 yards N. of Caldbec Hill" | OSM Oakwood Gill, ways 1182671851 and 1211020134. Floor 34 m at [0.48064, 50.92850]. Crossed by the 1836 turnpike embankment (London Road, today's A2100) at [0.4816, 50.9268]: the bank stands 53 m against 41 m either side, **~12 m high**. Chevallier: "the deep ravine of the gill proper … silted up since it was blocked by the high turnpike road embankment in 1836". His "ancient causeway" lies under the embankment | Fits Poitiers (away from the hill, on the line of flight north toward London). The leading modern view: **fair**. |
| An old earthwork, unlocated | Stevenson **[modern: EHR 28]** | Orderic's *antiquum aggerem* | — | — |
| A ravine behind the Norman position | Cole **[modern: Cole pp. 192–220]** | "parallel to the lane", between the armies | Not placed. Probably the valley S of the field | — |
| "George Meadow" | Ramsay 1898 **[modern: via Chevallier/Momentous]** | — | — | — |
| Beauport, 3 miles away | rejected by Lower | — | — | — |
| Iron-ore pits near Sedlescombe | Momentous Britain | Hurst Lane | — | fringe |

**Map choice**: mark the day-time ditch as the wet valley floor below the
front (section 4). Put the dusk Malfosse at **Oakwood Gill, [0.4806, 50.9282]
(fair)**. Show the 1836 embankment as removed (see 11). Mention Baring's west
ravine as the alternative.

## 8. Harold's death

- *Late*: the high altar stands "upon the precise spot where the ensign of King
  Harold, which is called the Standard, was observed to fall" **[attested,
  late: Battle chronicle]**.
- Malmesbury (*late*): the church on the spot where Harold's body was found
  **[modern: EH, quoting him]**.
- **Position: the Harold Stone**, OSM node 11183175689, **[0.48778,
  50.91450]**, 85.6 m (**sure** as the abbey's site of the altar; **fair** as
  the spot of the standard). The church site ruins are way 271080102.
- The terrace has lowered or raised the ground here by an unknown amount
  **[modern: EH]**.
- Time Team's alternative: node 26805336, 190 m east (section 1).

## 9. The road from Hastings, the Norman camp, Hastings and the coast

### The road

- Hastings–Battle–London. In the 18th century it ran Mount Street–High
  Street–Upper Lake–Lower Lake–Battle Hill. The road north of Battle was
  turnpiked in 1753 and moved to London Road (A2100) in 1836. The
  Whatlington–Beauport road (A21) was made then too **[modern: Harris 2009
  §2.3]**.
- The main street is part of the "Fairlight–Battle–Netherfield ridgeway (LIN
  130), probable Prehistoric or Roman trackway [HER MES3434]" **[modern:
  Harris 2009]**.
- An old Roman road from Rochester to Hastings "has long been favoured" as
  Harold's road **[modern: Lawson pp. 183–187, via Wikipedia]**.
- **Line for 1066 (fair)**: follow the ridge:
  - Hastings, West Hill [0.5852, 50.8563]
  - The Ridge [0.555, 50.8915]
  - Beauport [0.5391, 50.8914]
  - Telham top [0.5259, 50.8981]
  - Battle Hill [0.4961, 50.9097]
  - station saddle [0.4919, 50.9123]
  - Lower Lake / Upper Lake neck [0.4905, 50.9143]
  - gatehouse [0.4857, 50.9150]
  - High Street [0.4826, 50.9184]
  - Caldbec [0.4849, 50.9223]
  - Today's A2100 (OSM ways 183890775, 884519750, 637183405, 183890773, 26710630, 497481427, 181570642, 105018336, 234907096, 867304651, 28589774) follows it closely south of Battle.
  - North of Caldbec, use the older line by Caldbec Hill (way 186000237) and
    Whatlington Road (867304650), not London Road.

### The Norman camp and Hastings

- John of Worcester: the battle was fought "where they had built a fort"
  (above).
- William "built a castle of wood" at Hastings **[attested, late: Battle
  chronicle]**. Wace (*late*): a fort with palisades and a fosse.
- Jumièges has the Normans at the battle site the night before; most
  historians prefer the march from Hastings **[modern: Lawson pp. 186–187,
  via Wikipedia]**.
- **Hastings castle**: Castle Mount, West Hill, OSM node 9283285253,
  [0.58522, 50.85628], 62 m. The first Norman castle is usually put here
  **[modern: Dawson 1909; Baring]**.
- The town of 1066 and its harbour lay in the Priory Valley, west of the old
  town, partly lost to the sea since (Baring, citing Cole and Lower). So
  **the 1066 coast at Hastings: about today's line, perhaps 100–300 m
  further out under the cliffs (guess)**.

### The estuaries

- **Combe Haven** (the lower Asten):
  - Today the floor is at 1.2–2.2 m OD from Crowhurst to the sea. Below 4 m:
    193 ha, reaching north to [0.4989, 50.8746], just below Crowhurst.
  - After Iron Age clearance the seaward valley filled with estuarine silty
    clay with salt-marsh plants. The tidal limit moved up-valley, and later
    the valley turned to fresh water **[modern: Smyth & Jennings 1988]**.
  - Bulverhythe had a small harbour (Wikipedia).
  - **1066 (fair)**: a tidal inlet with salt marsh over the ground below
    ~4 m, from Bulverhythe [0.512, 50.852] north to below Crowhurst
    [0.499, 50.875]. Open water in the channels at high tide.
- **Brede**:
  - Inside the frame only the upper valley lies low. Below 5 m: 217 ha from
    east of Sedlescombe [0.5654, 50.9343] to the east edge (1.8 m at
    [0.61538, 50.92870]).
  - It was tidal and navigable to Brede Bridge in the middle ages
    (Wikipedia, River Brede).
  - **1066 (fair)**: tidal marsh below ~4 m east of [0.59, 50.93]; reedy
    floodplain up to Sedlescombe.
- **Pevensey Levels**: their eastern fringe enters the frame at the west edge
  (below 4 m: 75 ha, at about 0.40–0.41 E, 50.85–50.86 N). It was a tidal
  inlet in 1066.
- Draw the coast as today's (OSM coastline, `coast-now`). Then add the
  estuaries as tidal water and marsh by the 4 m line: build them from the
  grid, `h < 4`, below 50.876 N in the Combe Haven and east of 0.59 E in the
  Brede.

## 10. Domesday manors in the frame

From Open Domesday (`downloads/topo-domesday/`). The positions are the site's
grid-square centres, so only **fair** to 1 km. Nearly all were "waste" at
some point after 1066: the harrying of the Rape of Hastings in October 1066.

| Manor | Lon, lat | Hundred | 1086 households | 1066 lord | Note |
|---|---|---|---|---|---|
| Battle (the leuga) | [0.48206, 50.91259] | Hailesaltede | — | — | No settlement before the abbey; "probably a down covered with heath and furze … without houses and almost without trees" **[modern: Lower, SAC vi]** |
| Uckham | [0.49677, 50.92127] | Hailesaltede | 4 | Wulfbald | Woodland 2 swine |
| Bathurst, Branshill | [0.51052, 50.91198] | Hailesaltede | — | — | Woodland 2 swine |
| Whatlington | [0.51197, 50.93893] | Hailesaltede | 9 | Earl Harold | waste |
| Beech | [0.52670, 50.94761] | Hailesaltede | 3 | Wulfbald | |
| Netherfield | [0.44078, 50.94044] | Hailesaltede | 13 | Countess Goda | 8 salthouses, woodland 10 swine |
| Mountfield | [0.47021, 50.95781] | Hailesaltede | 11 | Countess Goda | woodland 10 swine |
| Broomham | [0.45265, 50.89522] | Hailesaltede | 6 | Edith | waste |
| Catsfield | [0.45265, 50.89522] | Ninfield | 13 | Alfhelm | |
| Ninfield | [0.42373, 50.88683] | Ninfield | 11 | Blaec | |
| Crowhurst | [0.49484, 50.88533] | Baldslow | 22 | **Earl Harold** | waste; 8 £ in 1066 |
| Wilting | [0.52232, 50.86675] | Baldslow | 14 | free men | waste; site not fixed by Open Domesday |
| Cortesley | [0.52135, 50.84879] | Baldslow | 27 | Goldwin | |
| Filsham | [0.53604, 50.85746] | Baldslow | 89 | — | waste |
| Hollington | [0.55124, 50.87512] | Baldslow | 18 | — | |
| Hastings | [0.56447, 50.85684] | Baldslow | — | — | borough |
| Westfield | [0.58217, 50.91941] | Baldslow | 8 | Wynstan | |
| Sedlescombe | [0.52621, 50.93862] | Staple | 11 | Leofsi | waste |
| Hurst | [0.54094, 50.94730] | Staple | — | Wulfwin | |
| Footland | [0.52719, 50.95659] | Staple | — | Wynstan | |
| Guestling | [0.63808, 50.90018] | Guestling | 21 | Wulfbald | waste; just east of the frame |

Draw these as small hamlets (a church and a few houses at most) on dry ground
near the grid-square centres. Crowhurst's church, and its manor ruins (OSM way
1323201868), sit on the spur above the estuary head.

## 11. Ground cover in 1066

- **The battle hill: open rough ground.** The sources and scholars:
  - "non cultus ager asperitate sui" **[attested: Carmen]**.
  - Freeman: "The spot was then quite unoccupied and untilled".
  - Baring: "it was all open heath without any quantity of scrub on either
    face of it" **[modern: Baring p. 218]**.
  - Lower: heath and furze, "almost without trees".
  - *Late*: the chronicle's monks found it dry and waterless.
  - Draw **heath / rough grass** over the ridge and its south face above
    ~50 m, from the west ravine to the station saddle and north to Caldbec.
- **Wood close by.** The sources:
  - "montem silvae … vicinum"; "Ex inproviso diffudit silva cohortes, / Et
    nemoris latebris agmina prosiliunt" (the wood suddenly poured out the
    troops, and columns leapt from the wood's hiding places)
    **[attested: Carmen vv. 363–364; my translation]**.
  - *Late*: "the ground being woody for some distance round" **[attested,
    late: Battle chronicle]**.
  - So the English came out of woods to the north and north-west.
  - Draw **woodland** north and west of Caldbec (Line valley, Netherfield
    ridge, Great Wood) and on the steep gills.
- **How much was tilled.** "In 1066 probably around 25% of the c.4,300 acre
  … lowy" of the abbey was under cultivation **[modern: Gardiner 1995,
  via Harris 2009 §3]**. Domesday woodland renders are small (2–10 swine),
  but Wealden woodland was often counted with the downland parent manors, so
  they undercount it **[modern: Brandon, via `topo-wp-en-Weald.wikitext`]**.
- **The Ancient Woodland Inventory** (wood since at least 1600, not 1066)
  covers 3,817 ha of the frame's ~19,800 ha (19%) and 207 ha (13%) of the
  4 × 4 km round the field. The big blocks:
  - Great Woods (183 ha, 577041 115922 BNG, east of Battle)
  - Petley Wood (66 ha, N of Battle)
  - Fore Wood (59 ha, S of Telham)
  - Crowhurst Wood
  - Beechdown, Float, Spray's and Creep Woods (243 ha, W)
  - Footland and Darwell Woods (N)

  These are a reasonable **minimum** for 1066 woodland (guess).
- **Valleys**: wet meadow and alder carr along the streams (section 4).
  Tidal marsh in the estuaries (section 9).

## 12. Modern works to leave out of the relief

All are in `notes/osm-features.geojson` (kinds `modern*`), with their ids.

| Work | OSM | Note |
|---|---|---|
| Abbey terrace bank, south front | way 1563838993 (0.48499,50.91388 → 0.48716,50.91352) | The terrace scarp on the battlefield. The terrace levelled the crest, the abbey buildings stand on it, and the dorter range is built out down the slope. Smoothing 40 m will soften it, but the 85–86 m crest is partly made ground |
| Small bank by Upper Lake | way 1205194948 | |
| Hastings Line railway (1852) | 26 ways, e.g. 1441701718/9 (through Battle), 27436760/310341191 (to Crowhurst), 500508053, 679422808 | In cutting through the station saddle (66 m). Embankments S of the station across the Asten head (ways 847272363/4, 846690433/4) and N of town (842974550–55). Bridges 500508055/6, 679422806/7 |
| Bexhill West branch (1902–64) | way 804673143, bridge 28914899 | Embankment and viaduct over Combe Haven at Crowhurst |
| London Road, A2100 (1836) | ways 226514294, 1313589827 (cuttings at 0.4815, 50.920–50.922); embankment ways 858014880/1 over **Oakwood Gill** | The cutting N of Watch Oak and the ~12 m bank over Oakwood Gill: restore the gill |
| A21 (1836 line Whatlington–Beauport; dual road at Baldslow) | 104 ways (e.g. 866807544, 4389149, 118704755, 185088139) | Cuttings at Whydown Hill and Kent Street |
| Powdermill Lane (B2095) and Marley Lane cuttings | ways 1460730864, 867304652, 842594956 | |
| Other embankments | ways 858233427, 863782254, 857776271 (W of town), 1316146727, 1490150621/2, 1416960909, 1517479753 | |
| Dams | ways 1296817860, 1536516127 | Powdermill Lake |
| Ponds and lakes | New Pond 34282285; Powdermill Lake 21018814; Powdermill Reservoir 27437342 (1930s); Forewood Reservoir 1577460218; Hammer Ponds relation 19268140, Furnace Pond 936375754, Mill Pond 936375755 (Wealden iron works, 16th–17th c.); 169 smaller ponds in the field area | All post-1066 (abbey fishponds, iron and powder works, farm ponds). Draw them as stream and marsh |
| Quarries and works | British Gypsum works and quarry, way 38588280 (0.448, 50.950); Battle Wastewater Works 276465787 | |
| Built-up land | 280 ways and relations | Battle, Hastings, St Leonards, Bexhill |
| Sports grounds and golf | 67 ways (Beauport Park golf course 28692659, etc.) | Levelled |

## 13. The view

**Battle view: centre [0.5000, 50.9110], size [6.5, 4.4] km** (west 0.4537,
east 0.5463, south 50.8912, north 50.9308).

- North: Caldbec Hill (50.9223) and Oakwood Gill (50.928) with 300 m to spare.
- South-east: Telham top (0.5250, 50.8983) and the road from Hastings over
  it.
- West: the west ravine, Manser's Shaw and the crossridge to 0.47, with the
  Powdermill valley.
- The fight itself: zoom to **[0.4880, 50.9135], 2.0 × 1.4 km**.

**Approach view** (Hastings to Battle, morning of the 14th): **centre
[0.5350, 50.8860], size [10, 9] km** (0.464–0.606 E, 50.846–50.926 N). It
holds Hastings Castle, the Combe Haven inlet, the ridge road, Telham and
Battle.

**Terrain frame**: the grid as fetched, 0.40–0.63 E, 50.845–50.955 N (16.2 ×
12.2 km). It covers both views with margin. `elevation.grid` points at
`research/downloads/topo-ea-dtm.json`.

## 14. Proposed relief and ground

```yaml
relief:
  base_smoothing_m: 40     # keeps the hillock (~150 m across, 5-10 m high) and the gills, drops hedges, the railway cutting walls and the terrace edge
  exaggeration: 1.5        # 40-45 m of relief over 400 m reads at 1.5; more makes the Weald look alpine
  contour_interval_m: 5    # the line on 72-80 m, the hillock at 73.5, the valley at 42-45, the saddle at 66
  resolution_m: 5
  elevation:
    grid: research/downloads/topo-ea-dtm.json
    source: EA LIDAR Composite DTM 2022, 10 m (OGL v3.0)
  exclude: the works in section 12 (railway cuttings and banks, the 1836 London Road cutting and the Oakwood Gill embankment, A21 cuttings, ponds and dams, reservoirs, the quarry, built-up land)
  landforms:
    - hillock: [0.48228, 50.91397]   # in the DTM; label only ("the hillock")
    - malfosse: [0.4806, 50.9282]    # Oakwood Gill, under today's embankment (fair)
ground:
  default: woodland pasture        # the Weald round the field (guess)
  areas:
    - heath: the battle ridge and south face above ~50 m, from the west ravine (0.4775) to the station saddle (0.4920) and north along the isthmus to Caldbec (fair: Carmen, Baring, Lower)
    - marsh: valley floors below ~45 m south of the field and ~30 m either side of each stream (guess)
    - tidal marsh and water: Combe Haven below 4 m OD south of 50.876, Brede below 4 m east of 0.59, Pevensey fringe at the west edge (fair)
    - woodland: north and west of Caldbec, the Line valley, the steep gills, and at least today's ancient woodland (guess)
    - fields: small patches round the Domesday hamlets, ~25% of the land at most (fair: Gardiner)
```

## Estimates (every figure here that is not a measurement)

| Item | Value | Basis | Trust |
|---|---|---|---|
| English line ends | W [0.4815, 50.9158], E [0.4905, 50.9143] | Baring's flanks on today's streams | fair |
| English line length | ~680 m (Baring 550–730 m; the old line 1,460 m) | as above | fair |
| Standard / Harold's fall | [0.48778, 50.91450] | abbey tradition | fair |
| Hillock | top [0.48228, 50.91397] | Freeman, Lawson, DTM | fair |
| Norman halt on Telham | [0.5250, 50.8983] | Lower, Baring, DTM | fair |
| Norman deployment | 0.488–0.500 E, 50.905–50.910 N | valley and Battle Hill foot | guess |
| Malfosse (dusk) | Oakwood Gill [0.4806, 50.9282] | Chevallier, Lemmon | fair |
| Hoar apple tree | Caldbec summit [0.4849, 50.9223] | Marren, tradition | guess |
| Hastings castle | [0.5852, 50.8563] | West Hill | fair |
| 1066 tide in the estuaries | below 4 m OD | today's MHWS is ~3.7 m at Hastings; 11th-century sea level was a little lower, but the peat floors have shrunk since drainage, so the two roughly cancel | guess |
| 1066 coast | today's line | | guess |
| Woodland | ≥ today's ancient woodland | AWI | guess |

## Uncertainties, in short

- Site: the abbey ridge, **chosen** (the sources from 1086 on). Caldbec Hill
  and Crowhurst are rejected. Time Team's roundabout is inside the same field,
  at the east end of the line.
- Facing: south (Baring) or south-east (EH 2013). The recommended line serves
  both if its east wing bends back along Lower Lake.
- Line length: 680 m chosen, against 1,000–1,460 m for Freeman and Spatz.
- The crest is altered by the abbey terrace. Heights within ~100 m of the
  church may be off by a few metres.
- The Malfosse: Oakwood Gill (fair). Baring's west ravine and the north valley
  are the alternatives.
- The grid is 10 m data at 5 m spacing: the gills are slightly rounded.
- The 1066 water: the 4 m line is a guess. The streams' wet margins are
  guesses.
