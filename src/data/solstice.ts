import type {
  EstateLocationNode,
  SanctuaryMoodScene,
  SanctuaryRitual,
  SanctuarySuite,
} from "@/types/hospitality";

export const SANCTUARY_MOODS: SanctuaryMoodScene[] = [
  {
    id: "dawn",
    timeLabel: "06:15 · DAWN MIST",
    title: "Discover a world beyond the ordinary.",
    subtitle: "Cool pine sea air crossing sunlit travertine piers at first light.",
    solarPhase: 0.15,
    image: "/images/solstice-hero-sanctuary.jpg",
  },
  {
    id: "noon",
    timeLabel: "12:30 · OLIVE CLOISTER",
    title: "Architecture shaped by shadow and stone.",
    subtitle: "Limestone colonnades filtering summer glare over shallow water rills.",
    solarPhase: 0.48,
    image: "/images/solstice-cypress-courtyard.jpg",
  },
  {
    id: "golden",
    timeLabel: "18:45 · GOLDEN COVE",
    title: "Time slows at the edge of the cliffs.",
    subtitle: "Timber terraces suspended thirty meters above calm emerald tides.",
    solarPhase: 0.78,
    image: "/images/solstice-cliffside-suite.jpg",
  },
  {
    id: "dusk",
    timeLabel: "20:15 · LANTERN DUSK",
    title: "Gathered beneath cypress silhouettes.",
    subtitle: "Candlelight on raw travertine, wild fennel smoke, and quiet conversation.",
    solarPhase: 0.96,
    image: "/images/solstice-dining-pavilion.jpg",
  },
];

export const ESTATE_ZONES: EstateLocationNode[] = [
  {
    id: "cove-terrace",
    code: "Z1",
    name: "Infinity Headland Terrace",
    elevation: "+18 m ASL",
    walkTime: "Center Estate",
    mapX: 165,
    mapY: 235,
    description:
      "Cantilevered sandstone pool deck overlooking the protected pine cove and western horizon line.",
    image: "/images/solstice-hero-sanctuary.jpg",
  },
  {
    id: "olive-cloister",
    code: "Z2",
    name: "Olive Cloister Courtyard",
    elevation: "+24 m ASL",
    walkTime: "3 min walk",
    mapX: 300,
    mapY: 165,
    description:
      "Quiet inner library and shaded colonnade framing a continuous spring-fed limestone rill.",
    image: "/images/solstice-cypress-courtyard.jpg",
  },
  {
    id: "thermal-baths",
    code: "Z3",
    name: "Subterranean Mineral Baths",
    elevation: "+9 m ASL",
    walkTime: "5 min descent",
    mapX: 430,
    mapY: 255,
    description:
      "Carved into coastal limestone with an overhead oculus letting narrow shafts of daylight meet steam.",
    image: "/images/solstice-thermal-baths.jpg",
  },
  {
    id: "cliff-villas",
    code: "Z4",
    name: "Western Cliffside Villas",
    elevation: "+38 m ASL",
    walkTime: "7 min path",
    mapX: 545,
    mapY: 135,
    description:
      "Secluded cedar and raw-plaster sanctuaries tucked directly into coastal pine slopes.",
    image: "/images/solstice-cliffside-suite.jpg",
  },
  {
    id: "dusk-table",
    code: "Z5",
    name: "Botanical Orchard Table",
    elevation: "+31 m ASL",
    walkTime: "4 min path",
    mapX: 470,
    mapY: 75,
    description:
      "Open-hearth kitchen set among heirloom citrus trees and aromatic rosemary terraces.",
    image: "/images/solstice-dining-pavilion.jpg",
  },
];

export const SANCTUARY_SUITES: SanctuarySuite[] = [
  {
    id: "cliff-villa-iv",
    code: "SUITE 01",
    name: "Cliff Villa IV",
    category: "Cliffside",
    areaSqm: 145,
    nightlyUsd: 1280,
    orientation: "West · Open Horizon",
    poolSpec: "11m Heated Saltwater Lap Edge",
    narrative:
      "Elevated timber deck cantilevered above emerald swells, paired with hand-troweled lime walls and an outdoor rain shower.",
    image: "/images/solstice-cliffside-suite.jpg",
  },
  {
    id: "cloister-garden",
    code: "SUITE 02",
    name: "Cloister Garden Suite",
    category: "Courtyard",
    areaSqm: 112,
    nightlyUsd: 890,
    orientation: "South · Olive Orchard",
    poolSpec: "Private Travertine Plunge Court",
    narrative:
      "Surrounded by wild thyme gardens and dappled cypress shadows with floor-to-ceiling pivot shutters.",
    image: "/images/solstice-cypress-courtyard.jpg",
  },
  {
    id: "cypress-pavilion",
    code: "SUITE 03",
    name: "Cypress Pavilion",
    category: "Cliffside",
    areaSqm: 190,
    nightlyUsd: 1650,
    orientation: "Southwest · Sunset Ridge",
    poolSpec: "14m Horizon Infinity Basin",
    narrative:
      "Two-bedroom coastal sanctuary anchored by a sunken stone hearth and unobstructed cove views.",
    image: "/images/solstice-hero-sanctuary.jpg",
  },
  {
    id: "horizon-residence",
    code: "SUITE 04",
    name: "The Sanctuary Residence",
    category: "Residence",
    areaSqm: 280,
    nightlyUsd: 2450,
    orientation: "270° Sea & Grove Panorama",
    poolSpec: "Private Thermal Circuit + Infinity Pool",
    narrative:
      "Our flagship private estate wing featuring dedicated chef pantry, private spa chamber, and coastal boat mooring access.",
    image: "/images/solstice-thermal-baths.jpg",
  },
];

export const SANCTUARY_RITUALS: SanctuaryRitual[] = [
  {
    id: "thermal-ritual",
    code: "RITUAL 01",
    title: "Private Mineral Thermal Immersion",
    duration: "90 Minutes",
    priceUsd: 190,
    description:
      "Alternating warm sea-salt soaking pools, cedar steam chamber, and cold spring plunge beneath filtered zenith light.",
    image: "/images/solstice-thermal-baths.jpg",
  },
  {
    id: "orchard-dinner",
    code: "RITUAL 02",
    title: "Orchard Long-Table Dusk Supper",
    duration: "3 Courses · Wine",
    priceUsd: 260,
    description:
      "Harvested coastal greens, wood-fired line fish, and biodynamic Mediterranean cellar pairings under lanterns.",
    image: "/images/solstice-dining-pavilion.jpg",
  },
  {
    id: "llaut-crossing",
    code: "RITUAL 03",
    title: "Dawn Silent Cove Boat Crossing",
    duration: "2.5 Hours",
    priceUsd: 340,
    description:
      "Electric wooden vessel glide past limestone caves and secluded swimming anchorages before breakfast.",
    image: "/images/solstice-hero-sanctuary.jpg",
  },
];
