[out:json][timeout:180];
// Modern works to leave out of the relief, frame 50.845-50.955 N, 0.40-0.63 E:
// the railway (Hastings line, 1851-52) with its cuttings, embankments and tunnels,
// the trunk and main roads (A21, A2100, A259, A28, A271) and their cuttings and
// bridges, quarries, landfill, built-up land, dams and reservoirs.
(
  way["highway"~"^(motorway|trunk|primary|secondary|tertiary)(_link)?$"](50.845,0.40,50.955,0.63);
  way["railway"~"^(rail|disused|abandoned|construction|narrow_gauge|light_rail)$"](50.845,0.40,50.955,0.63);
  way["cutting"](50.845,0.40,50.955,0.63);
  way["embankment"](50.845,0.40,50.955,0.63);
  way["tunnel"]["railway"](50.845,0.40,50.955,0.63);
  way["bridge"]["railway"](50.845,0.40,50.955,0.63);
  nwr["man_made"~"^(dam|dyke|embankment|cutting|breakwater|pier|groyne|reservoir_covered|wastewater_plant|weir|spoil_heap)$"](50.845,0.40,50.955,0.63);
  nwr["landuse"~"^(quarry|landfill|construction|brownfield|railway|industrial|residential|commercial|retail|military|reservoir|basin)$"](50.845,0.40,50.955,0.63);
  nwr["water"~"^(reservoir|basin|lake|pond|fishpond|lagoon)$"](50.845,0.40,50.955,0.63);
  nwr["waterway"~"^(dam|weir)$"](50.845,0.40,50.955,0.63);
  nwr["leisure"~"^(golf_course|stadium|pitch|sports_centre)$"](50.845,0.40,50.955,0.63);
  nwr["power"="plant"](50.845,0.40,50.955,0.63);
  nwr["aeroway"](50.845,0.40,50.955,0.63);
);
out geom;
