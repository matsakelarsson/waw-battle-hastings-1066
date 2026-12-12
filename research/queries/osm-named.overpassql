[out:json][timeout:120];
// Named places and features, frame 50.845-50.955 N, 0.40-0.63 E: settlements,
// hills, woods, farms, historic sites (Battle Abbey, Hastings Castle, the
// battlefield marker, Senlac), churches.
(
  node["place"](50.845,0.40,50.955,0.63);
  nwr["natural"~"^(peak|hill|ridge|valley|saddle|wood)$"]["name"](50.845,0.40,50.955,0.63);
  nwr["historic"](50.845,0.40,50.955,0.63);
  nwr["heritage"](50.845,0.40,50.955,0.63);
  nwr["amenity"="place_of_worship"]["name"](50.845,0.40,50.955,0.63);
  nwr["landuse"~"^(forest|farmyard)$"]["name"](50.845,0.40,50.955,0.63);
  nwr["name"~"Senlac|Malfosse|Caldbec|Telham|Abbey|Battle|Oakwood|Hoar|Mount Street|Starr|Powdermill|Saxonwood|Norman",i](50.845,0.40,50.955,0.63);
);
out geom;
