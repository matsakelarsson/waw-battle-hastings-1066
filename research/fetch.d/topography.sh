#!/bin/sh
# --- Topography (notes/topography.md): the ground of 14 October 1066, from
# Hastings to Caldbec Hill. The near-contemporary and later narratives on the
# site, the 19th- and 20th-century studies of the field and the Malfosse
# (Internet Archive OCR, the Sussex Archaeological Collections from the
# Archaeology Data Service), English Heritage's pages on the site question,
# the Sussex Extensive Urban Survey of Battle (2009), Wikipedia articles on
# the places, Open Domesday entries for the manors in the frame, Natural
# England's Ancient Woodland Inventory, OpenStreetMap extracts from Overpass
# (queries/osm-*.overpassql), and the Environment Agency LIDAR Composite DTM
# extract (dem.mjs fetch-ea, about 10 minutes and two 5.3 GB streams).
# Skips files already present unless REFETCH=1; stops on the first failure.
set -e
cd "$(dirname "$0")/.."
mkdir -p downloads downloads/topo-domesday
UA="battle-map-research/1.0"
topo_src() { # topo_src <file> <url>
  if [ -s "downloads/$1" ] && [ -z "$REFETCH" ]; then return 0; fi
  curl -fsSL --retry 3 --retry-delay 20 -A "$UA" -o "downloads/$1" "$2" || { echo "fetch failed: $2" >&2; exit 1; }
  [ -s "downloads/$1" ] || { echo "fetch gave nothing: $2" >&2; exit 1; }
  echo "downloads/$1"
}
# HTML to plain text beside it (same name, .txt), for grep and quoting.
topo_text() { # topo_text <file.html>
  [ -s "downloads/${1%.html}.txt" ] && [ -z "$REFETCH" ] && return 0
  python3 -I -c '
import sys, html, re
t = open(sys.argv[1], encoding="utf-8", errors="replace").read()
t = re.sub(r"(?s)<(script|style).*?</\1>", "", t)
t = re.sub(r"<br\s*/?>|</p>|</div>|</h\d>|</li>|</tr>", "\n", t)
t = html.unescape(re.sub(r"<[^>]+>", "", t))
open(sys.argv[2], "w").write(re.sub(r"\n\s*\n+", "\n\n", t))' "downloads/$1" "downloads/${1%.html}.txt"
}
# PDF to plain text beside it (same name, .txt).
topo_pdf() { # topo_pdf <file.pdf> <url>
  topo_src "$1" "$2"
  [ -s "downloads/${1%.pdf}.txt" ] && [ -z "$REFETCH" ] && return 0
  pdftotext -layout "downloads/$1" "downloads/${1%.pdf}.txt"
}

# Texts and studies, OCR from the Internet Archive (file: identifier).
#  battle-chronicle-lower-1851  Chronicle of Battel Abbey, tr. M. A. Lower (late source, c.1180)
#  poitiers-giles-1845          Giles, Scriptores rerum gestarum Willelmi: William of Poitiers,
#                               the Carmen de Hastingae proelio, the Brevis Relatio
#  wace-taylor-1837             Wace, Roman de Rou, tr. E. Taylor (late source, c.1170)
#  worcester-forester-1854      John of Worcester, tr. T. Forester
#  baring-1909                  F. H. Baring, Domesday tables ... with an appendix on the battle
#  cole-1884                    T. H. Cole, The antiquities of Hastings and the battlefield
#  sac-06-1853                  Sussex Arch. Coll. vi (M. A. Lower on the battlefield and the Malfosse)
#  spatz-1896                   W. Spatz, Die Schlacht von Hastings
#  round-1895                   J. H. Round, Feudal England
#  freeman-3-1869               E. A. Freeman, History of the Norman Conquest iii
#  orderic-forester-1/2         Orderic Vitalis, tr. T. Forester (late source)
#  huntingdon-forester-1853     Henry of Huntingdon, tr. T. Forester (late source)
#  malmesbury-giles-1847        William of Malmesbury, tr. J. A. Giles (late source)
#  asc-ingram-1823              Anglo-Saxon Chronicle, ed. and tr. J. Ingram
#  dawson-1909-1/2              C. Dawson, History of Hastings Castle
#  ehr-28-1913                  English Historical Review 28 (W. H. Stevenson, "Senlac and the Malfosse")
for spec in battle-chronicle-lower-1851:chronicleofbatte00batt poitiers-giles-1845:scriptoresrerumg00gile \
  wace-taylor-1837:masterwacehischr00waceuoft worcester-forester-1854:chronicleofflore00flor \
  baring-1909:domesdaytablesfo00bariuoft cole-1884:antiquitieshast00colegoog sac-06-1853:sussexarchaeolog06suss \
  spatz-1896:dieschlachtvonha00spatuoft round-1895:feudalenglandhis00rounuoft freeman-3-1869:historyofnormanc03free \
  orderic-forester-1:ecclesiasticalhi01ordeuoft orderic-forester-2:ecclesiasticalhi02ordeuoft \
  huntingdon-forester-1853:chroniclehenryh00foregoog malmesbury-giles-1847:williamofmalmesb47will \
  asc-ingram-1823:saxonchroniclewi00ingr dawson-1909-1:historyofhasting01dawsuoft dawson-1909-2:historyofhasting02dawsuoft \
  ehr-28-1913:englishhistorica28londuoft; do
  f=${spec%%:*}; id=${spec#*:}
  topo_src "topo-$f.txt" "https://archive.org/download/$id/${id}_djvu.txt"
done

# Sussex Archaeological Collections from the ADS: vol. 101 (1963, whole volume,
# 77 MB), with C. T. Chevallier, "Where was Malfosse?"; vol. 126 (1988),
# Smyth and Jennings on the Combe Haven valley deposits.
topo_pdf topo-sac-101-1963.pdf "https://archaeologydataservice.ac.uk/catalogue/adsdata/arch-285-1/dissemination/pdf/Vol_101_1963/SAC_v101pdfa.pdf"
topo_pdf topo-smyth-jennings-1988-combe-haven.pdf "https://archaeologydataservice.ac.uk/catalogue/adsdata/arch-285-1/dissemination/pdf/Vol_126_1988/SAC126_Smyth_and_Jennings.pdf"
# Sussex Extensive Urban Survey: R. B. Harris, Battle: Historic Character Assessment Report (2009).
topo_pdf topo-harris-2009-battle-eus.pdf "https://www.westsussex.gov.uk/media/1716/battle_eus_report_maps.pdf"

# Web pages: English Heritage on the site question, its history page and the
# battlefield walk; G. Foard on Time Team's 2013 programme; the Momentous
# Britain survey of Malfosse candidates; a 2013 blog post quoting the press on the Time Team
# claim and English Heritage's answer (2013); Current Archaeology 286 (paywalled:
# the open part only).
EH=https://www.english-heritage.org.uk/visit/places/1066-battle-of-hastings-abbey-and-battlefield
topo_src topo-eh-location.html "$EH/history-and-stories/battle-of-hastings-location/"
topo_src topo-eh-history.html "$EH/history-and-stories/history/"
topo_src topo-eh-battlefield.html "$EH/things-to-do/the-1066-battlefield/"
topo_src topo-hud-foard-2013.html "https://blogs.hud.ac.uk/historians-at-work/2013/drglennfoardtimeteamandthebattleofhastings/"
topo_src topo-momentous-malfosse.html "https://momentousbritain.co.uk/go/BOH_Malfosse"
topo_src topo-blog-2013-timeteam.html "https://early-med-europe.blogspot.com/2013/12/battle-of-hastings-fought-at-site-of.html"
topo_src topo-past-ca286.html "https://the-past.com/feature/the-battle-for-hastings-searching-for-the-truth-about-1066/"
for f in topo-eh-location topo-eh-history topo-eh-battlefield topo-hud-foard-2013 topo-momentous-malfosse topo-past-ca286 topo-blog-2013-timeteam; do
  topo_text "$f.html"
done

# Wikipedia (raw wikitext): the battle, the abbey, the town and the places in the frame.
for t in Battle_of_Hastings Battle_Abbey Battle,_East_Sussex Senlac_Hill Crowhurst,_East_Sussex Combe_Haven \
  River_Brede Bulverhythe Hastings_Castle Hastings Hastings_line Whatlington Baldslow Sedlescombe \
  Westfield,_East_Sussex Ninfield Catsfield Bexhill-on-Sea Ore,_East_Sussex Guestling Fairlight,_East_Sussex \
  Beauport_Park Powdermill_Reservoir Darwell_Reservoir Weald Wealden_iron_industry Battle_railway_station \
  Netherfield,_East_Sussex Normans_Bay; do
  topo_src "topo-wp-en-$(echo "$t" | tr -d '(),').wikitext" "https://en.wikipedia.org/w/index.php?title=$t&action=raw"
  sleep 1
done

# Open Domesday: the manors in the frame (grid square and name, as the site lists
# them under the hundreds of Baldslow, Hailesaltede, Ninfield, Guestling, Staple).
for p in TQ7512/crowhurst TQ7708/cortesley TQ7809/filsham TQ7911/hollington TQ8009/hastings TQ8116/westfield \
  XX0000/lower-and-upper-wilting TQ7118/netherfield TQ7213/broomham TQ7320/mountfield TQ7415/battle TQ7516/uckham \
  TQ7615/bathurst TQ7615/branshill TQ7618/whatlington TQ7719/beech TQ7012/ninfield TQ7213/catsfield \
  TQ8514/guestling TQ7718/sedlescombe TQ7819/hurst TQ7720/footland; do
  topo_src "topo-domesday/$(echo "$p" | tr / -).html" "https://opendomesday.org/place/$p/"
  sleep 1
done

# Natural England, Ancient Woodland Inventory (ArcGIS feature service), the frame, in two pages.
AW="https://services.arcgis.com/JJzESW51TqeY9uat/arcgis/rest/services/Ancient_Woodland_England/FeatureServer/0/query"
for off in 0 500; do
  topo_src "topo-ne-ancient-woodland-$off.json" "$AW?where=1%3D1&geometry=0.40%2C50.845%2C0.63%2C50.955&geometryType=esriGeometryEnvelope&inSR=4326&outSR=4326&spatialRel=esriSpatialRelIntersects&outFields=*&resultOffset=$off&resultRecordCount=500&f=geojson"
done

# OpenStreetMap extracts from Overpass, one per file in queries/, tried on three
# servers in turn, with backoff when all are busy.
for q in osm-modern osm-water osm-named osm-landcover osm-abbey; do
  head -c 1 "downloads/$q.json" 2>/dev/null | grep -q "{" && [ -z "$REFETCH" ] && continue
  wait=15
  for round in 1 2 3 4 5; do
    for ep in https://overpass-api.de/api/interpreter https://overpass.kumi.systems/api/interpreter https://overpass.private.coffee/api/interpreter; do
      curl -s -A "$UA" --data-urlencode "data@queries/$q.overpassql" "$ep" -o "downloads/$q.json" || true
      head -c 1 "downloads/$q.json" 2>/dev/null | grep -q '{' && break 2
      rm -f "downloads/$q.json"
    done
    sleep $wait; wait=$((wait * 2))
  done
  [ -f "downloads/$q.json" ] || { echo "Overpass gave no answer for queries/$q.overpassql" >&2; exit 1; }
  echo "downloads/$q.json"
done

# The EA LIDAR Composite DTM 2022 extract: downloads/topo-ea-dtm.{json,bin}
# (5 m lon/lat grid over the frame, from the 10 m national composite; see dem.mjs).
if [ ! -s downloads/topo-ea-dtm.bin ] || [ -n "$REFETCH" ]; then
  node dem.mjs fetch-ea
fi
