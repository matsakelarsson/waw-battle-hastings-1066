[out:json][timeout:180];
// Woods, heath, scrub, grassland and farmland today, frame 50.845-50.955 N,
// 0.40-0.63 E, and the ancient-woodland names (Gill, Wood, Shaw).
(
  nwr["natural"~"^(wood|scrub|heath|grassland|wetland)$"](50.845,0.40,50.955,0.63);
  nwr["landuse"~"^(forest|meadow|grass|farmland|orchard|allotments)$"](50.845,0.40,50.955,0.63);
);
out geom;
