[out:json][timeout:180];
// Today's water, frame 50.845-50.955 N, 0.40-0.63 E: streams and drains, rivers
// (Brede, Combe Haven, Asten, Powdermill/Watermill streams), ponds and lakes,
// wetlands and marsh, the coastline, the beach.
(
  way["waterway"](50.845,0.40,50.955,0.63);
  relation["waterway"](50.845,0.40,50.955,0.63);
  nwr["natural"~"^(water|wetland|coastline|beach|shingle|bay|spring|cliff|mud|reef)$"](50.845,0.40,50.955,0.63);
  nwr["landuse"="basin"](50.845,0.40,50.955,0.63);
);
out geom;
