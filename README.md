# The Battle of Hastings, 14 October 1066

The day hour by hour, from the Norman columns leaving Hastings before dawn to
the Malfosse in the dark: part of
[World at War](https://matsakelarsson.github.io/world-at-war/#/war/norman-conquest-of-england/2),
where it opens from the Norman Conquest's step "Hastings".

**Site:** https://matsakelarsson.github.io/waw-battle-hastings-1066/
(`#/t/10:54/follow/william` is the duke showing himself to his fleeing men).

- 23 units: the three Norman divisions, Bretons on the left, Normans in the
  centre and French on the right, each in three lines (archers and
  crossbowmen, armoured foot, horse), with the duke's household, Robert de
  Beaumont's troop, Eustace's fifty knights, the clergy and the harness; the
  English shield wall in four sections on the ridge, the men drawn out of it in
  the flights, the rally at the Malfosse, and the horse lines.
- 20 people to follow: William, Odo, Robert of Mortain, Toustain, Eustace,
  FitzOsbern, Beaumont, Alan, Aimeri, Taillefer, Engenulf of Laigle, Giffard,
  Montfort and Geoffrey of Coutances; Harold, Gyrth, Leofwine, Ælfwig, Ansgar
  and Leofric of Peterborough.
- 18 moments: the march out, the English on the ridge, Hechelande, the
  divisions, Taillefer, the third hour, the attacks up the slope, the Breton
  flight and the duke's rally, the hillock, the lull, the two feigned flights,
  the last attacks, Harold's death, the English collapse, the Malfosse and the
  night among the dead.

The sources give the start, "the third hour", and the end, at dusk; the clock
between, in local mean time, is a modern sketch fitted to them and to the sun
(sunrise 06:32, sunset 16:58). Where the sources disagree (the order of the
flights, when Gyrth and Leofwine fell, how Harold died, where the Malfosse
was) the text says so, and the later writers are marked as later.

## Sources

- William of Poitiers, William of Jumièges and the Carmen de Hastingae
  Proelio (Latin, in Giles 1845 and Duchesne 1619), the Anglo-Saxon Chronicle,
  John of Worcester and the Bayeux Tapestry; later, Orderic, Malmesbury, Henry
  of Huntingdon, the Battle Abbey chronicle and Wace
- Freeman (1869), Round (1895), Spatz (1896), Baring (1909), Oman, the Sussex
  Archaeological Collections, English Heritage and the Wikipedias
- The Environment Agency's lidar terrain model, Natural England's ancient
  woodland inventory, Open Domesday and OpenStreetMap

What each source says, marked attested, late, modern or inferred, is in
`research/notes/`.

## The ground

The map runs about 16 km by 12 km, from the Pevensey Levels to the Brede and
from the coast at Hastings to beyond Caldbec Hill.

**Relief.** From the Environment Agency's LIDAR Composite DTM 2022, a
bare-earth model (Open Government Licence v3.0), with Copernicus GLO-30 at the
edges (© DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018,
provided under COPERNICUS by the European Union and ESA). It is smoothed over
40 m. The railways, the road cuttings and banks made since 1836, the dams and
ponds, the reservoirs and the quarries are left out and filled in from the
ground round them. Contours are every 5 m.

**The field.** The battle is placed on the abbey ridge at Battle, where the
abbey founded on it has placed it since at least 1086; the English line follows
Baring's shorter position, about 680 m along the crest. The ridge and its south
face are open heath, the Carmen's "untilled field"; the valley floors are wet.
No town stood there before the abbey.

**Estimates.** These are drawn by estimate, and each says so on the map: the
heath and the wet valleys; the woods (those wooded since at least 1600, a
minimum for the Weald of 1066); the tidal inlets of the Combe Haven and the
Brede, as the ground up to 4 m above today's datum; the Domesday hamlets and
their fields, placed only to their kilometre square; the course of the ridge
road; the town of Hastings and William's castle; the place of the Malfosse
(Oakwood Gill); and the units' positions between the moments the sources tell,
which each unit's note marks.

How each was made: `research/README.md`.

## Working on it

`battle.yaml` is made by `node research/assemble.mjs` from
`research/battle.in.yaml` and the scripts beside it; edit those, not
`battle.yaml`. Then `node tools/terrain.mjs` (when the relief changes) and
`npm run build`. `npm run tracks` lists what the build does not check
(findings the battle means are in `research/check-allow.txt`). The rest is
in `BATTLES.md`.

## Licence

GPL-3.0, as World at War, with the attribution terms in NOTICE.md.
