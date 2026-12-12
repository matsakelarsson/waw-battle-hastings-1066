# Research for the Battle of Hastings (1066)

`downloads/` is git-ignored. Rebuild it with:

```sh
sh research/fetch.sh            # fetch what is missing (the elevation grid streams a 5.3 GB file twice, about 10 minutes)
REFETCH=1 sh research/fetch.sh  # fetch everything again
node research/osm-features.mjs > research/notes/osm-features.geojson
```

`fetch.sh` runs each block in `fetch.d/*.sh` in turn. They send the
User-Agent `battle-map-research/1.0` and stop at the first failed request; the
header of each block lists what it fetches.

## Notes

| File | What it holds |
|---|---|
| `notes/chronology.md` | The sources and how far to trust them; the run-up (A1–A7: Fulford, Stamford Bridge, the landing, Harold's march, the hoar apple tree); the day step by step (B1–B18, from mass and the march out to Sunday's burials and Harold's body); where the sources disagree (D1–D13). Every claim marked attested (late where it is) or modern, with the Latin and a translation. |
| `notes/time-of-day.md` | Every time word in the sources, the modern clocks, sun and moon at Battle on Julian 14 October 1066 (sunrise 06:32, sunset 16:58, local mean time; the third hour 08:16–09:08), how long each phase lasted, and the clock the map uses (§ 6). |
| `notes/forces.md` | Numbers, arms and order of battle on each side; the shield wall, its length and depth (twenty modern estimates); the standards; losses; the split into map units (§ 4) and the choices the map makes (§ 5). |
| `notes/people.md` | Each person to follow: role, place, time and fate, with who is attested and who only in Wace. |
| `notes/topography.md` | Where the battle was (the abbey ridge, against Caldbec Hill, Crowhurst and the 2013 roundabout); the ridge, the English line and the hillock on the elevation grid; the valley and its wet ground; Telham and Hechelande; Caldbec Hill; seven places proposed for the Malfosse; the road, Hastings, the coast and the tidal inlets; the Domesday manors; the ground cover of 1066; the modern works to leave out (§ 12, with OSM ids); the view. How the grid was obtained is at its head. |
| `notes/osm-features.geojson` | Today's streams, coast, wetlands, woods, the sites and the modern works, each with its OSM ids (`osm-features.mjs`). |

## Scripts

| File | What it does |
|---|---|
| `dem.mjs` | Builds the elevation grid (`fetch-ea`: the EA LIDAR Composite DTM 2022, 10 m, resampled to 5 m) and samples it: `at`, `top`, `low`, `line`, `compare`, `bng`. |
| `osm-features.mjs` | Writes `notes/osm-features.geojson` from the OpenStreetMap answers (`queries/*.overpassql`). |
| `grid.mjs` | A raster over the frame and the way back to polygons (from the Normandy battle). |
| `geometry.mjs` | The ground and features from the above: the sea and the tidal inlets (below 4 m), the heath of the battle ridge, the wet valleys, the woods (ancient woodland), the fields and hamlets of Domesday, the streams, the ridge road, Hastings and the castle, the named hills, the Malfosse, and the modern works left out of the relief. |
| `units.mjs` | The units and people, laid out along the English line (`s` metres along it from its west end, `d` metres forward of it), with the march from Hastings along the road; the clock is `time-of-day.md` § 6. |
| `battle.in.yaml`, `assemble.mjs` | `battle.yaml` is made, not written by hand: `battle.in.yaml` holds everything but the generated parts (`@@EXCLUDES@@`, `@@AREAS@@`, `@@FEATURES@@`, `@@UNITS@@`, `@@PEOPLE@@`), and `node research/assemble.mjs` fills them in. |
| `check.mjs` | What the build does not check: opposing units close with neither engaged, friendly blocks over each other, fast moves, events far from their person, units in the sea. A few overlaps remain on purpose: columns passing on the march and lines passing through each other at the attacks. |

## What could not be fetched

- Lemmon, *The Field of Hastings* (1957); Burne, *The Battlefields of England*
  (1950); Bradbury (1998); Morillo (1996); Lawson, *The Battle of Hastings 1066*
  (2002): not open online. Their figures are cited second-hand and marked so.
- Historic England's battlefield report and list entries: every request refused
  (403). English Heritage's "What happened" page loads its text by script.
- The 2013 landscape study English Heritage cites is unpublished.
- The Environment Agency's 1 m and 2 m lidar: the web service refused every
  download ("too many requests"), so the 10 m composite is used.
