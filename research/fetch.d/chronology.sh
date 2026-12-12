#!/bin/sh
# --- Chronology and the hour (notes/chronology.md, notes/time-of-day.md): the
# accounts of the campaign and the day. Near-contemporary: William of
# Poitiers, the Carmen de Hastingae Proelio and the Brevis relatio (Latin,
# Giles' Scriptores 1845), William of Jumieges (Latin, Duchesne 1619), the
# Anglo-Saxon Chronicle (Ingram 1823 on Gutenberg, Thorpe 1861, Gomme 1909),
# John of Worcester (Forester 1854). Later: Orderic Vitalis (Forester 1853),
# William of Malmesbury (Giles 1847), Henry of Huntingdon (Forester 1853),
# Wace (Taylor 1837), the Battle Abbey chronicle (Lower 1851, and the Latin,
# 1846). Modern: Freeman vol. 3 (1869), Round (1895), Spatz (1896), Oman
# (1885), Baring's Domesday Tables (1909); English Heritage; the Battlefields
# Trust; English Wikipedia (plain text through the API, and wikitext for its
# references). Archive.org texts are the OCR (_djvu.txt).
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
}
# HTML to plain text beside it (same name, .txt), for grep and quoting.
src_text() { # src_text <file.html>
  [ -s "downloads/${1%.html}.txt" ] && [ -z "$REFETCH" ] && return 0
  python3 -I -c '
import sys, html, re
t = open(sys.argv[1], encoding="utf-8", errors="replace").read()
t = re.sub(r"(?s)<(script|style).*?</\1>", "", t)
t = re.sub(r"<br\s*/?>|</p>|</div>|</h\d>|</li>|</tr>|</td>", "\n", t)
t = html.unescape(re.sub(r"<[^>]+>", "", t))
open(sys.argv[2], "w").write(re.sub(r"\n\s*\n+", "\n\n", t))' "downloads/$1" "downloads/${1%.html}.txt"
  echo "downloads/${1%.html}.txt"
}
ia() { # ia <file> <archive.org identifier>: the item's OCR text
  src "$1" "https://archive.org/download/$2/$2_djvu.txt"
}

# Near-contemporary accounts.
# Giles, Scriptores rerum gestarum Willelmi Conquestoris (1845): the Brevis
# relatio (pp. 1-23), the Carmen (pp. 27-50) and William of Poitiers' Gesta
# Guillelmi (pp. 77-158), Latin.
ia giles-1845-scriptores.txt scriptoresrerum00gilegoog
# The Anglo-Saxon Chronicle, Ingram's translation (1823), Project Gutenberg.
src asc-ingram.txt "https://www.gutenberg.org/cache/epub/657/pg657.txt"
# Florence (John) of Worcester, Forester's translation (1854).
ia worcester-forester-1854.txt chronicleofflore00flor

# Later medieval accounts.
ia huntingdon-forester-1853.txt chroniclehenryh00foregoog
ia malmesbury-giles-1847.txt williamofmalmesb1847will
ia orderic-forester-1853-v1.txt ecclesiasticalhi01orde
ia wace-taylor-1837.txt masterwacehischr00waceuoft
ia battel-lower-1851.txt chronicleofbatte00batt
ia battel-latin-1846.txt chroniconmonaste00battuoft

# Modern studies.
ia freeman-1869-v3.txt 10279842bsb
ia round-1895-feudal-england.txt feudalenglandhis00rounuoft
ia spatz-1896.txt dieschlachtvonha00spatuoft
ia oman-1885-art-of-war.txt artofwarinmiddle00omanuoft
ia baring-1909-domesday-tables.txt domesdaytablesfo00bariuoft

# Duchesne, Historiae Normannorum scriptores antiqui (1619): William of
# Jumieges, Gesta Normannorum ducum, in the redaction with Orderic's additions
# (book VII, ch. 34-37 on 1066), Latin, with the long s read as f by the OCR.
ia duchesne-1619.txt historiaenormannorumscriptor
# The Anglo-Saxon Chronicle: Gomme's translation (1909) and Thorpe's (1861,
# vol. 2), which give D's "hoar apple-tree" where Ingram has "Appledore".
ia asc-gomme-1909.txt anglosaxonchron00gommgoog
ia asc-thorpe-1861.txt 10281742bsb

# English Heritage: the battle, the site, the sources, the king, the abbey.
EH=https://www.english-heritage.org.uk/visit/places/1066-battle-of-hastings-abbey-and-battlefield/history-and-stories
for p in what-happened-battle-hastings battle-of-hastings-location history history/sources history/research king-harold the-foundation-of-battle-abbey description; do
  f="eh-$(echo "$p" | tr '/' '-').html"
  src "$f" "$EH/$p/"
  src_text "$f"
done
# English Heritage's learning page on the days after the battle.
src eh-after-the-battle.html "https://www.english-heritage.org.uk/learn/histories/1066-and-the-norman-conquest/after-the-battle/"
src_text eh-after-the-battle.html
# Battlefields Trust, UK Battlefields Resource Centre: Hastings.
src bt-hastings.html "https://www.battlefieldstrust.com/resource-centre/viking/battleview.asp?BattleFieldId=17"
src_text bt-hastings.html

# English Wikipedia: the battle, the run-up, the people, the Tapestry's
# captions.
for p in Battle_of_Hastings Battle_of_Stamford_Bridge Norman_conquest_of_England Harold_Godwinson Gyrth_Godwinson Leofwine_Godwinson William_the_Conqueror Eustace_II,_Count_of_Boulogne Taillefer Battle_Abbey Bayeux_Tapestry Bayeux_Tapestry_tituli Carmen_de_Hastingae_Proelio William_of_Poitiers William_of_Jumi%C3%A8ges Amatus_of_Montecassino Wace Orderic_Vitalis; do
  f=$(echo "$p" | sed 's/%C3%A8/e/; s/,//g')
  src "wp-$f.json" "https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&formatversion=2&redirects=1&titles=$p"
  src "wp-$f.wikitext" "https://en.wikipedia.org/w/index.php?title=$p&action=raw"
  sleep 4 # Wikipedia limits the request rate
done
