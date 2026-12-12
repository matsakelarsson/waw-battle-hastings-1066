#!/bin/sh
# --- Forces and people (notes/forces.md, notes/people.md): the texts of the
# period and the late chroniclers as Internet Archive OCR (Giles' Scriptores
# with William of Poitiers, Michel's Chroniques anglo-normandes with the
# Carmen, Taylor's Wace, Forester's Orderic, Henry of Huntingdon and John of
# Worcester, Giles' Malmesbury, Lower's Battel Abbey chronicle); the
# Anglo-Saxon Chronicle (Project Gutenberg); older modern studies (Freeman,
# Round, Spatz, Oman, Baring); English Wikipedia (plain text through the API,
# and wikitext for its references); Historic England's battlefield entry.
# Skips files already present unless REFETCH=1; stops on the first failure.
set -e
cd "$(dirname "$0")/.."
mkdir -p downloads
UA="battle-map-research/1.0"
src() { # src <file> <url>
  if [ -s "downloads/$1" ] && [ -z "$REFETCH" ]; then return 0; fi
  curl -fsSL --retry 5 --retry-delay 30 -A "$UA" -o "downloads/$1" "$2" || { echo "fetch failed: $2" >&2; exit 1; }
  [ -s "downloads/$1" ] || { echo "fetch gave nothing: $2" >&2; exit 1; }
  echo "downloads/$1"
  FETCHED=1
}
ia() { # ia <file> <identifier>: an Internet Archive item's OCR text
  src "$1" "https://archive.org/download/$2/$2_djvu.txt"
}

# Texts of the period (Latin), and the late chroniclers in translation. The
# same items as fetch.d/chronology.sh, under the same names, so either block
# fetches them once.
# Giles, Scriptores rerum gestarum Willelmi Conquestoris (1845): William of
# Poitiers' Gesta Willelmi (Latin), with other short Norman pieces.
ia giles-1845-scriptores.txt scriptoresrerum00gilegoog
# Michel, Chroniques anglo-normandes III (1840): the Carmen de Hastingae
# proelio ("Widonis carmen") in Latin.
ia michel-1840-chroniques-3.txt chroniquesanglo03michgoog
# Wace, Roman de Rou, the conquest part, Old French with Taylor's English (1837).
ia wace-taylor-1837.txt masterwacehischr00waceuoft
# Orderic Vitalis, tr. Forester (1853): vol. 1 (book III, the battle) and
# vol. 2 (book IV, the companions after 1066).
ia orderic-forester-1853-v1.txt ecclesiasticalhi01orde
ia orderic-forester-1853-v2.txt ecclesiasticalhi02ordeuoft
# John ("Florence") of Worcester, tr. Forester (1854).
ia worcester-forester-1854.txt chronicleofflore00flor
# Henry of Huntingdon, tr. Forester (1853).
ia huntingdon-forester-1853.txt chroniclehenryh00foregoog
# William of Malmesbury, Gesta regum, tr. Sharpe, ed. Giles (1847).
ia malmesbury-giles-1847.txt williamofmalmesb1847will
# The Chronicle of Battel Abbey, tr. Lower (1851).
ia battel-lower-1851.txt chronicleofbatte00batt
# The Anglo-Saxon Chronicle, tr. Ingram (1823), Project Gutenberg.
src asc-ingram.txt "https://www.gutenberg.org/cache/epub/657/pg657.txt"

# Older modern studies.
# Freeman, The Norman Conquest III (1869): the battle, ch. XV, and its notes.
ia freeman-1869-v3.txt 10279842bsb
# Round, Feudal England (1895): "Mr. Freeman and the Battle of Hastings".
ia round-1895-feudal-england.txt feudalenglandhis00rounuoft
# Spatz, Die Schlacht von Hastings (1896): numbers and frontage.
ia spatz-1896.txt dieschlachtvonha00spatuoft
# Oman, A History of the Art of War: the Middle Ages (1898).
ia oman-1898-art-of-war.txt historyofartofw00oman
# Baring, Domesday Tables (1909), with the appendix on the battle of Hastings.
ia baring-1909-domesday-tables.txt domesdaytablesfo00bariuoft

# English Wikipedia: the battle, the arms and the people.
for p in Battle_of_Hastings Norman_conquest_of_England Harold_Godwinson William_the_Conqueror Odo_of_Bayeux Robert_of_Mortain Eustace_II_of_Boulogne "William_FitzOsbern,_1st_Earl_of_Hereford" Alan_Rufus Brian_of_Brittany "Robert_de_Beaumont,_1st_Earl_of_Leicester" Turstin_FitzRolf Taillefer "Hugh_de_Montfort,_Lord_of_Montfort-sur-Risle" "Walter_Giffard,_Lord_of_Longueville" Aimery_IV_of_Thouars Geoffrey_II_of_Perche Raoul_II_of_Tosny Hugh_de_Grandmesnil "William_Malet_(companion_of_William_the_Conqueror)" "William_de_Warenne,_1st_Earl_of_Surrey" "Roger_de_Montgomery,_1st_Earl_of_Shrewsbury" Geoffrey_de_Montbray Wadard "L'Aigle_family" Gyrth_Godwinson Leofwine_Godwinson "Ælfwig_(abbot_of_New_Minster)" Abbot_of_Peterborough Ansgar_the_Staller Companions_of_William_the_Conqueror Housecarl Thegn Fyrd Shield_wall Wyvern Bayeux_Tapestry Bayeux_Tapestry_tituli Battle_of_Stamford_Bridge Carmen_de_Hastingae_Proelio William_of_Poitiers; do
  f=$(echo "$p" | tr -d "(),'" | sed 's/Æ/AE/g')
  q=$(echo "$p" | sed "s/(/%28/g; s/)/%29/g; s/,/%2C/g; s/'/%27/g; s/Æ/%C3%86/g")
  FETCHED=
  src "wp-$f.json" "https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&formatversion=2&redirects=1&titles=$q"
  src "wp-$f.wikitext" "https://en.wikipedia.org/w/index.php?title=$q&action=raw"
  [ -z "$FETCHED" ] || sleep 15 # Wikipedia limits the request rate
done

# Lawson, "Observations upon a scene in the Bayeux Tapestry, the Battle of
# Hastings and the military system of the late Anglo-Saxon state" (De Re
# Militari, 2017 reprint): the case for a longer English line and a larger army.
src deremilitari-lawson-hillock.html "https://deremilitari.org/2017/10/observations-upon-a-scene-in-the-bayeux-tapestry-the-battle-of-hastings-and-the-military-system-of-the-late-anglo-saxon-state/"
# Momentous Britain, "Evolution of the traditional Battle of Hastings
# engagement narrative": a survey of the shield-wall lengths drawn by Creasy,
# Freeman, Ramsay, James, Baring, Oman, Burne, Fuller, Lemmon, Barclay and
# later writers. The site argues for another battlefield; used only for what
# it reports of those books.
src momentous-boh-evolution.html "https://momentousbritain.co.uk/go/BOH_Evolution"
