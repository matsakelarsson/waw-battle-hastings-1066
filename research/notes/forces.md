# Hastings: the forces, for drawing units

Marks: **[attested: source, place]** is quoted from a text of the period or
the Tapestry, from a downloaded file; **[late: source, place]** is a source
written two or more generations after 1066 (Wace, Henry of Huntingdon,
William of Malmesbury, Orderic, the Battle Abbey chronicle), kept apart
from the near-contemporary ones; **[modern: scholar, work, page]** is a
modern view, with the file it was read in (or "via" the file that reports
it); **[inferred]** is our own arithmetic or reading, with how it was done.
Translations from Latin marked "my translation" are ours.

Texts and editions (all in `downloads/`):
- William of Poitiers, *Gesta Willelmi*, and the *Carmen de Hastingae
  proelio*, both in Latin in Giles, *Scriptores rerum gestarum Willelmi
  Conquestoris* (1845), `giles-1845-scriptores.txt`. Cited by Giles' page
  (Poitiers' battle is pp. 127–139; the Carmen's pp. 30–44). Giles prints
  the Carmen without line numbers; the line numbers given here
  ("Carmen l. 413") are those of the older editions as quoted by Oman 1898
  (`oman-1898-art-of-war.txt`) and Freeman, not counted by us.
- William of Jumièges, *Gesta Normannorum ducum* VII.35–36, in Duchesne,
  *Historiae Normannorum scriptores* (1619), `duchesne-1619.txt` (fetched by
  `fetch.d/chronology.sh`). That edition carries Orderic's interpolations;
  where it matters it is said.
- Orderic Vitalis, *Historia ecclesiastica* book III, Forester's translation
  (1853) vol. 1, `orderic-forester-1853-v1.txt` (pp. 482–487), with the
  Latin in Duchesne.
- Wace, *Roman de Rou*, Taylor's translation (1837), `wace-taylor-1837.txt`
  (Taylor's pages). Late (c. 1160–75).
- John of Worcester, Forester (1854), `worcester-forester-1854.txt`, p. 170.
- William of Malmesbury, *Gesta regum*, Giles (1847),
  `malmesbury-giles-1847.txt`, pp. 257 and 274–278. Late (c. 1125).
- Henry of Huntingdon, Forester (1853), `huntingdon-forester-1853.txt`,
  pp. 209–212. Late (c. 1130s).
- The Battle Abbey chronicle, Lower (1851), `battel-lower-1851.txt`,
  pp. 3–8. Late (later 12th century).
- The Anglo-Saxon Chronicle, Ingram (1823), `asc-ingram.txt` (D and E for
  1066 are around lines 6955–6990 and 7115–7130).
- Bayeux Tapestry tituli: Wikipedia "Bayeux Tapestry tituli"
  (`wp-Bayeux_Tapestry_tituli.wikitext`), scene numbers as there.
- Freeman, *Norman Conquest* III (1869), `freeman-1869-v3.txt`; Oman, *Art
  of War in the Middle Ages* (1898), `oman-1898-art-of-war.txt`, pp.
  149–164; Spatz, *Die Schlacht von Hastings* (1896), `spatz-1896.txt`;
  Baring, *Domesday Tables* (1909), appendix "Battle of Hastings",
  `baring-1909-domesday-tables.txt`, pp. 217–232.
- Lawson, "Observations upon a scene in the Bayeux Tapestry ..." (2017
  reprint on De Re Militari), `deremilitari-lawson-hillock.html`.
- Momentous Britain, "Evolution of the traditional Battle of Hastings
  engagement narrative", `momentous-boh-evolution.html`: a survey of the
  English lines drawn by twenty-odd writers (James, Burne, Fuller, Lemmon,
  Barclay, Humphrys, DeVries and others), whose books could not be fetched.
  The site argues the battle was fought elsewhere (Sedlescombe); it is used
  here only for what it reports of other writers' figures, marked "via
  Momentous Britain", and those figures are second-hand.
- Wikipedia "Battle of Hastings" (`wp-Battle_of_Hastings.*`), for Lawson
  2002, Gravett 1992, Bennett 2001, Marren 2004, which were not open to
  fetch.

Not fetched: Lemmon, *The Field of Hastings* (1956/7) and Burne,
*Battlefields of England* (1950) are on the Internet Archive only as
lending copies without text; Bradbury, *The Battle of Hastings* (1998) and
Lawson, *The Battle of Hastings 1066* (2002) are not open. English
Heritage's pages on the battle load their text by script and gave nothing to
`curl`; Historic England's register entry answered 403. So Lemmon's, Burne's
and Bradbury's figures below are second-hand.

---

## 1. Norman side

### 1.1 Strength

| Figure | Source |
|---|---|
| At the Dives, waiting a month for wind, "stipendio ipsius millia militum quinquaginta alebantur" (fifty thousand *milites* were fed at his cost, my translation) | **[attested: Poitiers, Giles p. 122]** |
| To Robert fitz Wimarc's warning: he would fight "tametsi decem sola millia virorum haberem, quales ad sexaginta millia adduxi" (even if I had only ten thousand men of the kind of whom I have brought sixty thousand, my translation) | **[attested: Poitiers, Giles p. 128]** |
| At the embarkation, "decem decies, decies et milia quinque" voices (150,000) | **[attested: Carmen, Giles p. 30]** |
| "quinquaginta millia militum cum copia peditum" | **[late: Orderic, Duchesne 500 B, via Freeman III p. 387 n.2]** |
| "Fertur habuisse in exercitu suo quatuordecim millia hominum" (14,000) | **[attested: Chronicle of Saint-Maixent, via Freeman III p. 387 n.2]** |
| Wace: William had "man for man" with Harold, "not more numerous; but he had certainly more barons" | **[late: Wace, Taylor p. 176]** |
| Ships: "700 all but 4" (Wace); 776 in the ship list; 1,000 and more; 3,000 | **[late: Wace, via Baring p. 220; modern: Gravett 20 and Bennett 25 via Wikipedia; Spatz p. 28 n.2 for Poitiers' "mehr als 1000" and Baldric's 3,000]** |

Modern estimates:

| Writer | William's army in the field | File |
|---|---|---|
| Oman 1898 | "ten thousand or twelve thousand mounted men, and fifteen thousand or twenty thousand foot", "wholly arbitrary" | `oman-1898-art-of-war.txt` p. 156 |
| Ramsay 1898 | 5,000 | via Baring p. 219 n.3 |
| Spatz 1896 | "nicht viel mehr als 6–7000 Mann" on the morning of the 14th (garrisons left at Pevensey and Hastings); 10–12,000 before deductions, from 1,500 boats × 7 | `spatz-1896.txt` pp. 28–30 |
| Baring 1909 | "need not have had more than 8,000 to 10,000 ... perhaps not so many" | `baring-1909-domesday-tables.txt` p. 219 |
| Bennett 2001 | 7,000–8,000 including 1,000–2,000 cavalry | via Wikipedia (Bennett p. 26) |
| Lawson 2002 | 10,000–12,000 | via Wikipedia (Lawson pp. 163–164) |
| Marren 2004 | 10,000 including 3,000 cavalry | via Wikipedia (Marren pp. 89–90) |
| Gravett 1992 | 7,500; "about one-half infantry, one-quarter cavalry, and one-quarter archers or crossbowmen" | via Wikipedia (Gravett pp. 20, 27) |
| Lawson 2017 | refuses the Spatz limit; armies of "tens of thousands" "within the bounds of possibility" | `deremilitari-lawson-hillock.html` |

Notes:
- Baring treats Poitiers' 50,000 and 60,000 as "purely descriptive
  epithets, rhetorical equivalents of 'many'", like *sescenti*
  **[modern: Baring p. 220]**. Freeman suggested the low figures may count
  only knights and the high ones every armed man **[modern: Freeman III
  p. 387]**.
- Spatz's Domesday check: about 4,000 Norman warriors provided with land,
  so with the dead "kaum eine grössere Stärke als 7–8000 Mann" **[modern:
  Spatz pp. 29–30]**. Lawson rejects Spatz's landing-time and marching-time
  arguments **[modern: Lawson 2017, n. to "Spatz, Baring and Ramsay"]**.
- **Recommendation:** 7,500 in the field (Gravett; between Spatz and
  Marren), split by Gravett's ratio into about 3,700 armoured foot, 1,900
  archers and crossbowmen and 1,900 horse **[inferred: 7,500 × ½, ¼, ¼]**.
  Show the uncertainty in the about-text (5,000 to 12,000; Oman's old
  30,000).

### 1.2 Arms

- Poitiers: in front "pedites ... sagittis armatos et balistis", then "pedites
  in ordine secundo firmiores et loricatos", last "turmas equitum"
  **[attested: Poitiers, Giles p. 132]**. The Carmen: foot with arrows sent
  ahead, "Et balistantes inserit in medio" (and he set crossbowmen in the
  middle, my translation); "Quadratis jaculis scuta nihil faciunt" (shields
  are no use against square-headed bolts) **[attested: Carmen, Giles pp. 37,
  38]**.
- John of Worcester: William came "with an innumerable host of horsemen,
  slingers, archers, and foot soldiers" **[attested: John of Worcester,
  Forester p. 170]**.
- Wace's foot: "each bearing bow and sword", caps, buskins, some in hides,
  many in frocks, "quivers and bows hung to their girdles" **[late: Wace,
  Taylor pp. 171–172]**.
- Hauberks knee-length; conical helmet with nasal; horsemen with kite shield
  and lance; couched lance "probably not used at Hastings" **[modern:
  Wikipedia "Norman forces at Hastings", citing Gravett, Bennett]**.

### 1.3 Order of battle

The near-contemporary sources give two things: three kinds of troops one
behind another, and three national divisions side by side.

**Lines (front to back).**
- "Pedites in fronte locavit, sagittis armatos et balistis, item pedites in
  ordine secundo firmiores et loricatos; ultimo turmas equitum, quorum ipse
  fuit in medio cum firmissimo robore, unde in omnem partem consuleret manu
  et voce" (He placed foot armed with arrows and crossbows in front, and
  likewise foot in the second line, stronger and in mail; last the squadrons
  of horse, in whose middle he was himself with the strongest force, from
  where he could direct every part by hand and voice; my translation)
  **[attested: Poitiers, Giles p. 132]**. Orderic copies it: archers and
  crossbowmen first, "the infantry in armour formed the second rank; and in
  the third were placed the cavalry, in the centre of which the duke
  stationed himself with the flower of his troops" **[late: Orderic,
  Forester p. 483]**.
- The Carmen: foot archers in front, crossbowmen "in medio", "Ordine post
  pedites sperat stabilire Quirites; Occursu belli sed sibi non licuit"
  (after the foot he hoped to set the knights in order, but the onset of the
  battle did not allow it, my translation) **[attested: Carmen, Giles
  p. 37]**. So the Carmen implies the horse were not fully formed when the
  fighting began.
- Jumièges: "legiones militum in tribus ordinibus disposuit" (he drew up
  the companies of knights in three *ordines*, my translation) **[attested:
  Jumièges VII.36, Duchesne p. 287 of that edition]**. *Ordines* can be
  lines or divisions.
- Malmesbury: "their infantry, with bows and arrows, formed the vanguard,
  while their cavalry, divided into wings, were thrown back" **[late:
  Malmesbury, Giles p. 276]**. Henry of Huntingdon: William "commenced the
  attack with five squadrons of his splendid cavalry" **[late: Huntingdon,
  Forester p. 210]**; Spatz dismisses the five *catervae* **[modern: Spatz
  p. 48 n.2]**.
- Spatz warns against reading Poitiers' three lines as true *Treffen*
  (lines with tactical bodies): Poitiers may have given the "pedites
  firmiores" a whole line to get a Roman *triplex acies* **[modern: Spatz
  pp. 48–49]**.

**Divisions (left to right, as William faced north).**
- Left: "pedites pariter atque equites Britanni, et quotquot auxiliares erant
  in sinistro cornu" (the Breton foot and horse alike, and all the
  auxiliaries on the left wing, my translation) **[attested: Poitiers,
  Giles p. 133]**; the same in Orderic: "the Bretons, both horse and foot,
  and the other auxiliary troops composing the left wing" **[late: Orderic,
  Forester p. 484]**.
- Right: "Robertus, Rogerii de Bellomonte filius ... cum legione, quam in
  dextro cornu duxit, irruens ac sternens magna cum audacia" (with the
  *legio* which he led on the right wing, my translation) **[attested:
  Poitiers, Giles p. 134]**. Oman reads *legio* as "a thousand men"
  **[modern: Oman p. 157 n.]**; Poitiers' *legio* is a literary word and
  need not mean a number **[inferred]**.
- Centre: "Sed levam Galli, dextram petiere Britanni; Dux cum Normannis
  dimicat in medio" (but the French attacked the left, the Bretons the
  right; the duke fights in the middle with the Normans, my translation)
  **[attested: Carmen, Giles p. 39; l. 413–414 per Oman]**. Oman: "This
  means that the French attacked Harold's left, not that they formed
  William's left" **[modern: Oman p. 157 n.]**; Spatz reads it the same way
  with Poitiers **[modern: Spatz p. 48]**. So the Carmen and Poitiers agree:
  Bretons on William's left, French on his right, Normans in the centre.
- Other contingents named: "Cenomanici, Francigenae, Britanni, Aquitani, sed
  cum praecipua virtute Normanni" (men of Maine, Frenchmen, Bretons,
  Aquitanians, but above all Normans) **[attested: Poitiers, Giles
  p. 134]**; the duke's speech in the Carmen names Franks, Bretons, men of
  Maine, men of Apulia, Calabria and Sicily, Normans **[attested: Carmen,
  Giles p. 34]**.

**Commanders of the divisions.** No near-contemporary source names a
commander for each division. The usual modern scheme is:
- Left (Bretons, with men of Maine, Anjou, Poitou): "Alan the Red, a
  relative of the Breton count" **[modern: Gravett p. 64 via Wikipedia]**;
  Oman: "the Breton Count Alan Fergant" **[modern: Oman p. 157]**; Wace has
  "Alain Fergant and Aimeri" lead "the Poitevins and the Bretons, and all
  the barons of Maine" **[late: Wace, Taylor p. 171]**. On who this Alan was,
  see `people.md`.
- Centre (Normans): William, "with many of his relatives and kinsmen grouped
  around the ducal party" **[modern: Gravett p. 64 via Wikipedia]**; "I with
  my own great men, my friends and kindred, will fight in the middle throng"
  **[late: Wace, Taylor p. 171]**.
- Right (French, Picards, men of Boulogne, Flemings): "William fitzOsbern
  and Count Eustace II of Boulogne" **[modern: Gravett p. 64 via
  Wikipedia]**; Oman: Eustace, "with the latter was associated Roger of
  Montgomery" **[modern: Oman p. 157]**; Wace: Roger of Montgomery and
  William FitzOsbern "thitherward" with "the men of Boilogne and Poix, and all
  my soldiers" (*soldeiers*, hired men) **[late: Wace, Taylor p. 171]**.
  Taylor already notes that Orderic has Roger of Montgomery stay in
  Normandy **[modern: Taylor p. 171 n.8]**, so his place here rests on Wace
  alone. Robert de Beaumont led a *legio* on the right **[attested:
  Poitiers, Giles p. 134]**.
- Wace does not say which of his two wings was left or right. Matching his
  Bretons to Poitiers' left gives Montgomery/FitzOsbern the right
  **[inferred]**.

**Banners.** "progreditur, vexillo praevio quod Apostolicus transmiserat"
(he advanced with the banner the Pope had sent going before, my
translation) **[attested: Poitiers, Giles p. 132]**. "Turstinus filius
Rollonis vexillum Normannorum portavit" **[late: Orderic, Duchesne; Forester
p. 483]**; Wace makes the gonfanon the Pope's and has Raoul de Conches
(Tosny) and Walter Giffard refuse it before Toustain takes it **[late:
Wace, Taylor pp. 168–171]**. Robert of Mortain later said he fought "habens
in bello Sancti Michaelis vexillum" **[attested: Robert of Mortain's charter
for St Michael's Mount, via Wikipedia "Robert of Mortain"]**. The Tapestry
shows a horseman labelled E[USTA]TIUS with a banner beside the duke (scene
56) **[attested: Tapestry scene 56]**.

### 1.4 Depth and frontage

No source gives a Norman frontage. Working figures **[inferred]**:
- The three divisions faced the English line and were "within voice and
  hand" of the duke (Poitiers' "unde in omnem partem consuleret manu et
  voce"). So the Norman front was about as long as the English one, 600–800
  m (see 2.4), perhaps a little longer at the start.
- Archers and crossbowmen: open order, about 1–1.5 m a man, 2–3 deep;
  about 3–5 m deep.
- Armoured foot: close order like any shield line, about 0.75–0.9 m a file,
  4–6 deep, about 4–6 m deep.
- Horse: knee-to-knee about 1 m a horse; in practice small *conrois*
  (10–40 riders) with gaps, so about 1.3–1.5 m a rider over the whole
  front, 2–3 ranks, each rank about 3 m: about 8–12 m deep **[inferred:
  from horse length ~2.5–3 m; conroi size is the usual modern figure, not
  checked in a fetched text]**.
- Gaps between the lines: 20–50 m, so the archers can fall back through the
  foot **[inferred]**.

### 1.5 The rear: clergy, varlets and camp

- "Aderant comitati e Normannia duo Pontifices; Odo Baiocensis, et Goisfredus
  Constantinus; una multus Clerus, et Monachi nonnulli. Id Collegium
  precibus pugnare disponitur" (two bishops, Odo of Bayeux and Geoffrey of
  Coutances, many clergy and some monks; this company was set to fight by
  prayer, my translation) **[attested: Poitiers, Giles p. 131]**. "A small
  group of clergymen and servants situated at the base of Telham Hill was
  not expected to take part in the fighting" **[modern: Gravett p. 64 via
  Wikipedia]**.
- Wace's "varlets who were set to guard the harness" began to abandon it
  when the French were thrown back on the fosse; Odo galloped up and held
  them **[late: Wace, Taylor p. 194]**. So there was a baggage and horse
  park behind the line.
- The duke armed on "a hill called Hechelande, situated in the direction of
  Hastings" **[late: Battle Abbey chronicle, Lower p. 3]**; Lower: "the name
  is now lost" (index: "Hetheland or Hecheland"; Telham is near)
  **[modern: Lower p. 3 n.6]**.
- Main camp: the castle at Hastings: "they constructed a castle at the port
  of Hastings" **[attested: ASC D 1066]**; "Penevesellum ... Hastingas
  occupavere; quae sibi receptaculo, navibus propugnaculo forent" **[attested:
  Poitiers, Giles p. 127]**. Spatz assumes garrisons left there and at
  Pevensey **[modern: Spatz p. 30]**.
- Many were out foraging when the scouts reported Harold: "pleraque enim
  sociorum pars eo die pabulatum ierat" **[attested: Poitiers, Giles
  p. 131]**; Lawson doubts it as a Caesarian borrowing **[modern: Lawson
  2017, n. to Spatz]**.

### 1.6 Reserve

No source names a Norman reserve. The horse in the third line, with the
duke "in medio cum firmissimo robore ... unde in omnem partem consuleret",
acted as one **[attested: Poitiers, Giles p. 132; inferred as reserve]**.
"The cavalry was held in reserve" **[modern: Gravett via Wikipedia]**.
Malmesbury's horse "divided into wings ... thrown back" **[late:
Malmesbury p. 276]**.

---

## 2. English side

### 2.1 Strength

| Figure | Source |
|---|---|
| "Maximae enim ex omnibus undique regionibus copiae Anglorum convenerant ... Copiosa quoque auxilia miserat eis cognata terra Danorum" (very great forces of the English had gathered from all regions ... the kindred land of the Danes had also sent large help, my translation) | **[attested: Poitiers, Giles p. 132]** |
| The monk's boast: "bis sex sibi milia centum Sunt pugnatorum" (twelve hundred thousand fighters) | **[attested: Carmen, Giles p. 33]** |
| Harold "gathered a large force", but "William ... came against him unawares, ere his army was collected" ("ær þis folc gefylced wære") | **[attested: ASC D 1066, Ingram]** |
| "fought against him before all his army had come up" | **[attested: ASC E 1066, Ingram]** |
| "one half of his troops was not yet assembled"; battle given "before a third of his army was in fighting order"; "The English being crowded in a confined position, many of them left their ranks, and few stood by him with resolute hearts" | **[attested: John of Worcester, Forester p. 170]** |
| "with the exception of his stipendiary and mercenary soldiers, he had very few of the people with him" | **[late: Malmesbury, Giles p. 257 (book II)]** |
| Harold went to Hastings "accompanied by very few forces" | **[late: Malmesbury, Giles p. 274]** |
| "Many and many have since said, that Harold had but a small force"; Harold boasts of 400,000 | **[late: Wace, Taylor p. 175; the 400,000 via Spatz p. 33 n.1 and Lawson 2002 p. 128 n.32 via Wikipedia]** |

Modern estimates:

| Writer | Harold's army | File |
|---|---|---|
| Oman 1898 | about a mile of front × 1,700–2,000 men a rank × 10–12 ranks: "some twenty-five thousand" | `oman-1898-art-of-war.txt` pp. 154–155 |
| Spatz 1896 | "nicht viel mehr als 6–7000 Mann" | `spatz-1896.txt` p. 33 |
| Baring 1909 | 650–800 yd × 10–12 ranks × 2–3 ft: "from 10,000 to 12,000 or 13,000 men"; inclines "to 10,000 men or less" | `baring-1909-domesday-tables.txt` p. 219 and n.2 |
| Freeman's line of about 1,600 yd would call for "some 20,000 to 30,000 men" | Baring's reckoning | Baring p. 218 |
| Lawson 2002 | "between 5000 and 13,000" (range of recent writers) | via Wikipedia (Lawson pp. 130–133) |
| Gravett, Marren | 7,000–8,000 ("most argue for") | via Wikipedia (Gravett p. 28, Marren p. 105) |
| Smurthwaite 1984 | about 7,500 each side | via Momentous Britain |
| Lawson 2017 | possibly "tens of thousands" | `deremilitari-lawson-hillock.html` |

**Recommendation:** 7,500 in the line (Gravett, Marren; within Baring's
"10,000 or less"; the ASC and John of Worcester say the army was not all
there). Note in the about-text that Lawson argues for much more.

### 2.2 Make-up

- The whole army on foot: "Protinus, equorum ope relicta, cuncti pedites
  constitere densius conglobati" (at once, leaving the help of their horses,
  all stood on foot, massed very densely, my translation) **[attested:
  Poitiers, Giles p. 133]**; "Omnes descendunt et equos post terga
  relinquunt" (all dismount and leave the horses behind them) **[attested:
  Carmen, Giles p. 38]**; "Dismounting from their horses ... they formed a
  solid column of infantry" **[late: Orderic, Forester p. 483]**.
- Housecarls: the core, "full-time professional soldiers", mail, helmet,
  shield, "most ... fought with the two-handed Danish battleaxe" **[modern:
  Wikipedia "English forces at Hastings"]**. Oman: "the well-armed
  housecarles — perhaps two thousand or three thousand strong — were grouped
  in the centre around the king and the royal standard" **[modern: Oman
  p. 155]**. No source of the period gives a number.
- Thegns and the "select fyrd": the man "furnished by every five hides of
  land" **[modern: Oman p. 155]**; Lawson cites Domesday for Berkshire, a
  man to the army from every five hides, and two Hampshire freemen killed at
  Hastings who held one estate jointly **[modern: Lawson 2017, text at
  n. 44–45]**.
- The general levy: "the rudely-armed levies of the fyrd must have
  constituted the great bulk of the army": "swords, javelins, clubs, axes, a
  few bows" **[modern: Oman p. 155]**. Wace's "English peasants carried
  hatchets, and keen edged bills" (*geldon*, *haches*, *gisarmes*) **[late:
  Wace, Taylor p. 176]**.
- What the English threw: "Jactant cuspides ac diversorum generum tela,
  saevissimas quasque secures, et lignis imposita saxa" (spears and missiles
  of every kind, the cruellest axes, and stones fixed on sticks, my
  translation) **[attested: Poitiers, Giles p. 133]**.
- Archers: Oman lists "a few bows" among the fyrd's arms from the Tapestry
  (above); "Harold had but very few bowmen in his ranks" **[modern:
  Oman p. 158]**; Henry's William calls the English "a people not even in
  possession of arrows" **[late: Huntingdon, Forester p. 211]**. **Map:**
  no English missile unit.
- Danes: "Copiosa quoque auxilia miserat eis cognata terra Danorum"
  **[attested: Poitiers, Giles p. 132]**, not confirmed by any English
  source **[inferred: none found in the English texts fetched]**.
- Contingents by place (Wace): the men of Kent take the first blow, "the men
  of London ... guard the king's body ... and to guard his standard; and they
  were accordingly placed by the standard" **[late: Wace, Taylor p. 177]**.
  Wace's list of shires is the earldoms of Harold, Gyrth, Leofwine and
  Waltheof and the shires Harold marched through **[modern: Freeman III
  p. 424 n.]**. Northumbria's levies did not come: "D'ultre li Humbre n'i
  vint gaires" **[late: Wace 12877, via Freeman III p. 424 n.]**. John of
  Worcester's Edwin and Morcar "withdrew with their troops from the battle"
  (Forester; the Latin may mean they kept away from it) **[attested: John of
  Worcester, Forester p. 170]**; "Eadwine and Morkere kept aloof from the
  great struggle" **[modern: Freeman III p. 426]**.
- Where the arms stood: Oman puts the housecarls in the centre round the
  king, the fyrd "divided no doubt according to its shires" on either flank,
  thegns in the front ranks, peasants behind **[modern: Oman p. 155]**.
  Freeman likewise puts housecarls in the centre and light-armed on the
  wings (his map has "forty-nine individual units") **[modern: Freeman III;
  Lawson 2017 text at n.5]**. Spatz rejects the split as conjecture without a
  source, and asks why Harold would give his worst troops the weakest ground
  **[modern: Spatz p. 44]**. Gravett, via Wikipedia: front ranks shield
  wall, "Behind them would have been axemen and javelins as well as
  archers"; after the feigned flights "the housecarls were replaced with
  members of the fyrd" **[modern: Wikipedia, citing Gravett, Marren]**.

### 2.3 The shield wall

- The near-contemporary words are about density, not a wall: "cuncti pedites
  constitere densius conglobati"; the English helped by the higher ground,
  "quem sine procursu tenent, et maxime conferti" (which they hold without
  running forward, and very close-packed, my translation); "Ob nimiam
  densitatem eorum labi vix potuerunt interempti" (because of their great
  density the slain could hardly fall, my translation) **[attested:
  Poitiers, Giles pp. 133–134]**. "Anglis ut mos est, densatim
  progredientes" (advancing, as is the English way, in a dense mass);
  "Anglorum stat fixa solo densissima turba"; "Nec penetrare valent spissum
  nemus Angligenarum" (nor could they pierce the thick forest of the
  English); "Festinant parmas galeati jungere parmis" (the helmeted men
  hasten to join shield to shield) **[attested: Carmen, Giles pp. 37–39]**.
- "covering themselves in front by the junction of their shields, they formed
  an impenetrable body" ("conserta ante se scutorum testudine, impenetrabilem
  cuneum faciunt") **[late: Malmesbury, Giles p. 276; Latin via Spatz
  p. 44]**. Henry: "Harold had formed his whole army in close column, making
  a rampart" ("quasi castellum", per Baring) **[late: Huntingdon, Forester
  p. 212; Baring p. 219 n.4]**.
- Wace's fence: "a fence before them with their shields, and with ash and
  other wood ... well joined and wattled", and a fosse across the field
  guarding one side **[late: Wace, Taylor pp. 176–178]**. Freeman built his
  palisade on it; Round and Spatz rejected it; Oman keeps a light wattled
  breastwork "no more than four feet high" **[modern: Freeman III; Spatz
  pp. 44–45; Oman pp. 153–154]**. Lawson 2017 revives field defences from
  the Tapestry's hillock scene **[modern: Lawson 2017]**. **Map:** no
  palisade; mention it in a moment as Wace's claim.
- Spatz thinks a long straight shield wall impossible for untrained levies,
  and incompatible with the English hail of missiles and two-handed axes
  **[modern: Spatz pp. 45–46]**. Lawson thinks levies were trained to it
  and that it was "probably many ranks deep and fronted by overlapping
  shields" **[modern: Lawson 2017]**.
- Files per metre: Oman allows "some three feet" a man to swing an axe or
  throw **[modern: Oman p. 154]**; Baring: 3 ft, or "only two feet"
  **[modern: Baring p. 219]**. So 0.6–0.9 m a file: 1.1 to 1.6 files a
  metre **[inferred]**. Ranks about 0.9–1.2 m apart **[inferred]**.
- Depth in ranks: "ten or twelve deep" **[modern: Oman p. 154–155; Baring
  p. 219]**; Freeman perhaps 8–10 (from the "forest" of spears) **[modern:
  via Momentous Britain]**.

### 2.4 The English line: length, depth and where Harold stood

**Ground (for the topography notes).** The ridge "about a mile long and 150
yards broad" with a narrow isthmus behind; the road "bisects the hill at its
highest point"; Telham 441 ft, Harold's hill 260 ft **[modern: Oman
pp. 150–151]**. Spatz: front 1,500 m, about 150 m broad, highest point
about 60 m above the valley **[modern: Spatz pp. 33, 38]**.

**Lengths proposed.**

| Writer | English line | Depth | Source |
|---|---|---|---|
| Freeman 1869 | most of the ridge, "every inch"; about 1,600 yd (Baring) or 1,800 m (Momentous Britain) | 49 units | Baring p. 218; Lawson 2017; via Momentous Britain |
| Oman 1898 | "about a mile" | 10–12 ranks | Oman p. 154 |
| Spatz 1896 | the hill, about 1.5 km × 150 m | — | Spatz p. 33 |
| Oman 1924 (2nd ed.) | "reduced in length by a half and in depth by two-thirds", deeply refused flanks | — | via Momentous Britain |
| Ramsay 1898 | "three sides of a square" on the crest; right flank just west of the gatehouse, about 200 yd west of the church | — | Baring p. 219 n.; via Momentous Britain |
| James 1907 | gentle curve with refused flanks, 750 m; 8,000–10,000 men | — | via Momentous Britain |
| Baring 1909 | 650–800 yd, "probably nearer to 600 than 800"; flanks thrown back on the two banks: left about 200 yd east of the church (above the 50-ft bank by the Chequers Inn), right about 400 yd west | 10–12 ranks | Baring pp. 218–219 |
| Stenton 1943 | straight, about 450 m west of the ridgeway to 250 m east | — | via Momentous Britain |
| Burne 1950 | straight, about 800 m | — | via Momentous Britain |
| Fuller 1953 | gentle curve, about 750 m | — | via Momentous Britain |
| Lemmon 1956/1966 | gently curving, about 750 m | — | via Momentous Britain |
| Barclay 1966 | straight, about 1,250 m | — | via Momentous Britain |
| Howarth 1978 | straight, about 1,100 m | — | via Momentous Britain |
| Smurthwaite 1984 | "deep phalanx 700m long on the crest of the ridge" | — | via Momentous Britain |
| Humphrys 2006 (English Heritage, Battlefields Trust) | straight, about 500 m | — | via Momentous Britain |
| DeVries 2006 | about 600 m | — | via Momentous Britain |
| Gravett 1992 | "small, dense formation at the top of a steep slope" | — | via Wikipedia (Gravett p. 59) |
| Lawson 2002, 2017 | longer; "may have extended far enough to be anchored on a nearby stream"; troops on the western ridge and the hillock near New Pond | — | via Wikipedia (Lawson pp. 190–191); Lawson 2017 |
| English Heritage | "almost half a mile" (search snippet only; page not fetched) | — | not verified |

Momentous Britain sums up: "estimates vary between 400m and 800m" for most
writers after Spatz **[modern: via Momentous Britain]**.

**Recommendation for the map.** A line of about 700 m (Baring's 600–730 m,
Lemmon's and James' 750 m, Smurthwaite's 700 m), gently curved with the
flanks drawn back, running about 400 m west and 300 m east of the abbey
high altar (Baring's banks; the topography notes should place it on the
ground). With 7,500 men at 0.75 m a file that is about 930 files and 8 ranks
**[inferred: 700 / 0.75 = 933; 7,500 / 933 = 8.0]**. At about 1 m a rank
the formed body is 8–10 m deep; draw it 10 m deep, with the horses and
camp-followers well behind. Baring's ranks (10–12) would need 9,300–11,200
men on this front; keep 8 ranks to stay with 7,500, or widen to 9–10 ranks
in the centre and thin the wings **[inferred]**.

**Where Harold stood.**
- "In summo montis vexillum vertice fixit, Affigique jubet caetera signa
  sibi" (he fixed his standard on the very top of the hill, and had the other
  banners fixed by it, my translation); "Nobilibusque viris munit utrumque
  latus" (and guards both his sides with noblemen) **[attested: Carmen,
  Giles p. 38]**.
- "The king himself on foot, stood, with his brother, near the standard"
  **[late: Malmesbury, Giles p. 276]**. Wace: Harold "came into the midst of
  the English, and dismounted by the side of the standard. Leofwin and Gurth,
  his brothers, were with him" **[late: Wace, Taylor p. 177]**.
- The end: "Propius Regem fratres ejus duo reperti sunt" (his two brothers
  were found near the king) **[attested: Poitiers, Giles p. 138]**; the
  abbey church's altar "placed where the body of Harold ... was found"
  **[attested: John of Worcester's later notice, via Momentous Britain]**;
  "the principal church is to be seen on the very spot where, according to
  tradition, among the piled heaps of corpses Harold was found"
  **[late: Malmesbury, via Momentous Britain]**; Battle Abbey: "The place
  being marked where the standard ... fell" **[late: Battle Abbey chronicle,
  Lower p. 8]**.
- Baring: the standard was "near this point", the highest point (the abbey
  house), and fell "on the spot marked later by the high altar"; perhaps
  first at the very top and moved "70 yards east, to the site of the abbey
  church" later **[modern: Baring pp. 217, 219 n.]**. **Map:** start
  Harold's household at the ridge top by the abbey house, and let it end at
  the high altar; both points from the topography notes.

### 2.5 Standards

- Harold's own: "Memorabile quoque vexillum Heraldi, hominis armati
  imaginem intextam habens ex auro purissimo" (Harold's notable banner,
  with the image of an armed man woven in purest gold, my translation), sent
  by William to Pope Alexander **[attested: Poitiers, Giles p. 144]**;
  "sumptuously embroidered, with gold and precious stones, in the form of a
  man fighting" **[late: Malmesbury, Giles p. 276]**. This is the "Fighting
  Man".
- The Dragon of Wessex: the Tapestry shows a dragon standard among the
  English at the end **[attested: Tapestry, per Freeman III p. 475 n.2:
  "The Tapestry (pl. 16) very distinctly shows the Dragon, and the other
  writers describe the Standard"]**. Freeman takes the Carmen's "caetera
  signa" as the "double ensign" **[modern: Freeman III p. 475 n.1]**. Oman:
  "King Harold fixed his two banners, the Dragon of Wessex, and his own
  standard of the Fighting Man" **[modern: Oman p. 151]**.
- "Twenty of the bravest knights ... captured the royal ensign called The
  Standard" **[late: Huntingdon, Forester p. 212]**; Wace: "The standard was
  beaten down, the golden gonfanon was taken" **[late: Wace, Taylor
  p. 254]**.
- **Map:** both standards together at Harold's post, as one marker.

### 2.6 Reserve, camp and horses

- No English reserve is named. The horses were left behind ("equos post
  terga relinquunt", Carmen), and in the flight "alii raptis equis, nonnulli
  pedites" (some on seized horses, some on foot) **[attested: Poitiers,
  Giles p. 137]**. So a horse park lay behind the line, *inferred* on the
  isthmus towards Caldbec Hill.
- Camp: "Harold camped at Caldbec Hill on the night of 13 October, near a
  'hoar-apple tree'" **[modern: Wikipedia, citing Marren and Lawson]**; the
  Chronicle names the place "at the hoary apple tree" (Ingram's "estuary of
  Appledore" is his rendering of *æt þære haran apuldran*) **[attested: ASC
  D 1066; modern: Wikipedia for the reading]**.
- Latecomers: "subsidium quod expectent, nullum relictum" (no help left to
  wait for) at the end **[attested: Poitiers, Giles p. 137]**; John of
  Worcester's half not yet assembled. Optional: none on the map.

---

## 3. Losses

| Figure | Source |
|---|---|
| "Late solum operuit sordidatus in cruore flos Anglicae nobilitatis atque juventutis" (the flower of English nobility and youth covered the ground far and wide) | **[attested: Poitiers, Giles p. 138]** |
| In the first rally "millia aliquot" (some thousands) of pursuing English killed; again twice in the feigned flights "aliquot millia" | **[attested: Poitiers, Giles pp. 134–135]** |
| In the feigned flight "Milia namque decem sunt ibi passa necem" (ten thousand died there); the duke sent "duo milia" to Orcus "besides countless thousands" | **[attested: Carmen, Giles pp. 39, 43]** |
| "there was a great slaughter made on either side"; Harold, Leofwine, Gyrth "with many good men" | **[attested: ASC D 1066]** |
| Harold, Gyrth, Leofwine "and almost all the English nobles" | **[attested: John of Worcester, Forester p. 170]** |
| Normans: "nearly fifteen thousand", in the Malfosse and the battle, "as reported by some who were present" | **[late: Orderic, Forester p. 486; the same "ferme xv. millia" in the Duchesne Jumièges text, which carries Orderic's additions]** |
| Normans: "upon the lowest computation to have exceeded ten thousand" | **[late: Battle Abbey chronicle, Lower p. 7]** |
| "In eo congressu Normannorum aliqui nobiliores ceciderunt" (in that fight at the ditches some of the nobler Normans fell) | **[attested: Poitiers, Giles p. 138]** |

Modern: "a fatality rate of about 50 per cent" among the English known by
name; "one in seven" of named Normans killed (all noblemen); Orderic's ratio
of one in four "may be accurate"; "perhaps 2,000 Normans and 4,000
Englishmen" **[modern: Marren pp. 147–149 via Wikipedia]**.

**Recommendation:** English about 4,000 dead of 7,500 (53%), Normans about
2,000 of 7,500 (27%) **[modern: Marren]**. For unit states: the English
right (pursuers in the first flight and the feigned flights) and the
household at the standard end "destroyed"; the rest "routed". Norman units
end "formed" or "moving" (pursuit), the Breton left with the heaviest
losses of the morning **[inferred]**.

---

## 4. Proposed map units

Totals: Normans 7,500 in 12 units plus 2 non-combat; English 7,500 in 6
units plus 1 non-combat: **21 units** in all. All numbers **[inferred]**
from 1.1, 2.1 and the frontages above unless marked.

Facing at the start: Normans about north-north-west (up the slope),
English about south-south-east (down it); the topography notes should give
the exact bearing of the ridge.

### 4.1 Normans (William)

Division widths: left 250 m, centre 300 m, right 200 m (750 m, a little
wider than the English 700 m; the Bretons faced the longer western part of
the ridge in Baring's line) **[inferred]**.

| id | Unit | Men | Frontage m | Depth m | Note |
|---|---|---|---|---|---|
| N-L-A | Breton left: archers | 450 | 250 | 4 | 2 deep in open order |
| N-L-F | Breton left: foot (Bretons, Manceaux, Angevins, Poitevins) | 900 | 220 | 5 | 4–5 deep |
| N-L-H | Breton left: horse (Alan; Aimeri of Thouars) | 450 | 220 | 10 | 2 ranks |
| N-C-A | Norman centre: archers and crossbowmen | 950 | 300 | 6 | 3 deep; crossbowmen "in medio" (Carmen) |
| N-C-F | Norman centre: armoured foot | 1,900 | 280 | 7 | 6 deep |
| N-C-H | Norman centre: horse (Norman barons: Montfort, Tosny, Giffard, Grandmesnil, Warenne, Évreux …) | 800 | 220 | 12 | 3 ranks |
| N-C-D | The duke's household: William, Odo, Robert of Mortain, Toustain with the papal banner | 200 | 60 | 12 | "in medio cum firmissimo robore"; moves to wherever needed |
| N-R-A | French right: archers | 500 | 200 | 4 | |
| N-R-F | French right: foot (French, Picards, Flemings, Boulonnais) | 900 | 200 | 5 | |
| N-R-H | French right: horse (Eustace of Boulogne, FitzOsbern) | 300 | 150 | 10 | |
| N-R-B | Robert de Beaumont's *legio* | 150 | 60 | 10 | Poitiers names him on the right; give him his own block so his charge can be shown |
| N-R-H2 | (optional) split N-R-H into Eustace's and FitzOsbern's men | — | — | — | only if the map wants both leaders shown |

Sums: archers 1,900; foot 3,700; horse 1,900 (450+800+200+300+150).
Non-combat:

| id | Unit | Men | Frontage m | Depth m | Note |
|---|---|---|---|---|---|
| N-CL | Clergy: Geoffrey of Coutances, clerks and monks | 50 | 30 | 20 | rear, at the foot of Telham (Gravett); state "formed" all day |
| N-BG | Varlets, harness and spare horses | 500 | 150 | 60 | behind the centre; Wace's "harness"; wavers at the Malfosse moment, Odo steadies it |

(The castle and fleet at Hastings are off the map.)

### 4.2 English (Harold)

Line from west to east, 700 m. Harold's post at the centre-left of Baring's
asymmetric line (400 m of line west of the altar, 300 m east)
**[modern: Baring; split inferred]**.

| id | Unit | Men | Frontage m | Depth m | Note |
|---|---|---|---|---|---|
| E-R | English right (west end, facing the Bretons): fyrd, thegns in front | 1,600 | 180 | 7 | the part that pursued the Bretons; hillock fight below it |
| E-RC | English right-centre: fyrd and thegns | 1,600 | 170 | 7 | |
| E-H | Harold's household at the standard: housecarls, Gyrth, Leofwine, thegns of the king, the Londoners (Wace) | 1,300 | 100 | 10 | the Dragon and the Fighting Man; ends at the high altar |
| E-LC | English left-centre (facing the Normans): fyrd and thegns | 1,600 | 100 | 12 | deeper by the road, where the duke attacked |
| E-L | English left (east end, facing the French): fyrd and thegns | 1,400 | 150 | 7 | Wace's men of Kent "where the Normans were likely to make the attack" are not placed; they could go here or in E-LC |
| E-HL | Optional: the hillock party (Lawson 2017; Tapestry scene 53) | 200 | 40 | 15 | either detached from E-R at the first flight, or posted forward from the start (Lawson) |

Sums: 7,500 men (E-HL is drawn from E-R, not added); frontage 180 + 170 +
100 + 100 + 150 = 700 m. At 0.75 m a file and about 1 m a rank: E-R 240
files × 7 ranks, E-RC 227 × 7, E-H 133 × 10, E-LC 133 × 12, E-L 200 × 7
**[inferred]**; depth in metres = ranks.

Non-combat:

| id | Unit | Men | Frontage m | Depth m | Note |
|---|---|---|---|---|---|
| E-HP | Horse park and camp followers | 300 | 150 | 80 | on the isthmus north of the line towards Caldbec Hill (*inferred*); some fugitives take horses here at the end |

### 4.3 Splitting and merging during the battle

- E-R: after the Breton flight, part of it (say 1,000) leaves the line in
  pursuit and is cut off and destroyed; show as a child unit spun off from
  E-R. The line closes up (E-R frontage shrinks or E-RC widens).
- Feigned flights (two, Poitiers): each draws "aliquot millia" from the
  English line; show two more spin-offs, from E-L/E-LC and from E-R/E-RC
  (where is a choice; see `chronology.md`).
- Late afternoon: the English line contracts on the standard; Gyrth and
  Leofwine die (Tapestry scene 52 before the duke's rally; Poitiers: bodies
  by Harold's). E-H "destroyed" at Harold's death; the rest "routed".
- Norman: the three lines of each division soon merge in practice (the
  archers fall back through the foot; the horse come up, "qui posteriores
  fuere fiunt primi", Poitiers p. 133). From mid-morning the map can merge
  each division's foot and horse, keeping the archers as separate units
  for the later shooting.
- The Malfosse fight after dark: Eustace with fifty knights
  ("cum militibus quinquaginta", Poitiers p. 137), the duke, and a rallied
  English group; small units created then.

---

## 5. What the map has to choose

1. **Army sizes.** Recommend 7,500 a side (Gravett; Marren 7–8,000
   English). Alternatives: Spatz 6–7,000 each; Baring 8–10,000 Normans and
   up to 10,000 English; Lawson 10–12,000 Normans and perhaps far more
   English. The about-text should say the figures are modern guesses.
2. **The English line.** Recommend 700 m, gently curved, flanks drawn back,
   about 400 m west and 300 m east of the high altar (Baring), 8 ranks,
   10 m deep. Alternatives: Burne's straight 800 m; Humphrys' 500 m;
   Lawson's longer line with men on the western ridge and the hillock.
3. **Composition of the English line.** Recommend housecarls concentrated
   round the standard (Oman, Freeman), not along the whole front
   (Spatz's objection noted in the about-text). The wings are mixed
   thegns and fyrd, front ranks armoured.
4. **Norman divisions.** Three side by side (Poitiers' wings + Carmen),
   each in three lines (Poitiers): adopt it. Commanders: left Alan (with
   Aimeri), centre William, right Eustace and FitzOsbern with Robert de
   Beaumont's *legio*. Mark the commanders of the wings as modern
   attributions from Wace; Roger of Montgomery probably absent (Orderic).
5. **Norman frontage.** About 750 m in all; left 250, centre 300, right 200.
6. **Horse at the start.** Poitiers' third line, or the Carmen's horse not
   yet formed when the fight began. Recommend Poitiers (formed behind the
   foot), with the Carmen's remark in a moment.
7. **Palisade.** None on the map (Round, Spatz, most modern writers);
   mention Wace's fence and fosse as a claim.
8. **Banners.** Norman: papal banner with the duke's household (Toustain
   as bearer on Orderic's word, late). English: Dragon and Fighting Man
   together at Harold's post.
9. **Losses.** English about 4,000, Normans about 2,000 (Marren).
10. **Reserves.** Neither side had a named reserve; the duke's household is
    the only mobile reserve (N-C-D).
