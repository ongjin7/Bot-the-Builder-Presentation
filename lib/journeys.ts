import { IMG } from "./assets";

/**
 * The app's three published demo journeys (GET /api/demo-journeys and the source projects, 15 Dec 2026).
 * Every text below is copied from BOT's saved outputs; nothing is generated here.
 */
export type Journey = {
  slot: "A" | "B" | "C";
  name: string;
  subtitle: string;
  building: string;
  location: string;
  operatorNote?: string;
  site: string;
  ingredients: { name: string; origin: "BOT" | "Architect"; distance: string; principle?: string }[];
  concepts: { name: string; img?: string }[];
  move: { label: string; detail: string };
  result: { name: string; proposition: string; img?: string };
  review: { o: number; i: number; u: number; d: number; f: number; strongest?: string; challenge: string };
  refinement?: { chosen: string; detail: string; result: string; img?: string; challenge: string };
  novelty?: { verdict: string; precedents: string[]; gaps: string };
  sheet: string;
  views: { day: string; night: string; rain: string };
  note?: string;
};

export const JOURNEYS: Journey[] = [
  {
    slot: "C",
    name: "Garden Oasis",
    subtitle: "Weaving shops, stays and workplaces into a green, heritage-rich waterside destination.",
    building: "Mixed-use development",
    location: "Jurong East · Science Centre site (hypothetical adaptive reuse)",
    site: IMG.goSite,
    ingredients: [
      { name: "Garden Spine", origin: "BOT", distance: "near", principle: "One clear route links all uses" },
      { name: "Lake Edge Rooms", origin: "BOT", distance: "near", principle: "Step spaces toward the view" },
      { name: "Market Street", origin: "BOT", distance: "middle", principle: "Mix uses along active edges" },
      { name: "Tool Belt", origin: "BOT", distance: "far", principle: "Keep essentials close at hand" },
      { name: "heritage accents on buildings", origin: "Architect", distance: "own idea" },
    ],
    concepts: [
      { name: "Garden Spine Exchange", img: IMG.goC1 },
      { name: "Lake Room Cascades", img: IMG.goC2 },
      { name: "Amenity Tool Belt", img: IMG.goC3 },
    ],
    move: { label: "Go wild + My twist", detail: "Architect’s twist: “add an internal water feature”" },
    result: { name: "Water Court Exchange", proposition: "A mixed-use garden street wraps an internal water court.", img: IMG.goWild },
    review: {
      o: 4,
      i: 5,
      u: 4,
      d: 4,
      f: 3,
      strongest: "A single water court connects retail, work, stays and garden movement.",
      challenge: "Can the water court organise public movement without compromising quiet hotel and apartment stays?",
    },
    refinement: {
      chosen: "Layer Public Routes",
      detail: "Keep retail low; make upper bridges progressively quieter and access-controlled.",
      result: "Layered Water Court: layered bridges separate public retail from quieter stays.",
      img: IMG.goRefined,
      challenge: "How can security thresholds feel calm and hospitable, not like barriers across the garden route?",
    },
    novelty: {
      verdict: "Partnership: a typical practice could lead it with specialist input",
      precedents: ["Jewel Changi Airport (verified)", "Kampung Admiralty (verified)"],
      gaps: "Water feature engineering, tropical planting, acoustic separation, security planning, fire strategy",
    },
    sheet: IMG.goSheet,
    views: { day: IMG.goDay, night: IMG.goNight, rain: IMG.goRain },
  },
  {
    slot: "A",
    name: "LKCSB — Residential Transformation",
    subtitle: "Reimagining an educational landmark as a contemporary urban residential community.",
    building: "Residential condominium (adaptive reuse study)",
    location: "Lee Kong Chian School of Business, 50 Stamford Road",
    operatorNote: "Selections in this run were made by an automated test operator (Claude), not by an architect.",
    site: IMG.lkSite,
    ingredients: [
      { name: "Campus cloister", origin: "BOT", distance: "near", principle: "Shared courts organise privacy and community" },
      { name: "Tropical verandah", origin: "BOT", distance: "middle", principle: "Shaded edges extend usable living space" },
      { name: "Terraced hillside", origin: "BOT", distance: "far", principle: "Stepped massing creates outlooks and gardens" },
    ],
    concepts: [
      { name: "Cloister Spine", img: IMG.lkC1 },
      { name: "Verandah Weave", img: IMG.lkC2 },
      { name: "Hillside Commons", img: IMG.lkC3 },
    ],
    move: { label: "Fuse it", detail: "Cloister Spine + Verandah Weave" },
    result: { name: "Verandah Cloister", proposition: "Homes gather around shaded courts wrapped by breezy social verandahs.", img: IMG.lkFuse },
    review: {
      o: 4,
      i: 4,
      u: 4,
      d: 5,
      f: 3,
      challenge: "Can the existing educational frame support residential courts, verandahs and terraces without losing efficient apartment layouts?",
    },
    sheet: IMG.lkSheet,
    views: { day: IMG.lkDay, night: IMG.lkNight, rain: IMG.lkRain },
  },
  {
    slot: "B",
    name: "The Tidal Canopy — Sentosa Resort",
    subtitle: "Exploring a new vision for tropical hospitality through architecture and creative blending.",
    building: "Luxury resort hotel",
    location: "Singapore Oceanarium site, Sentosa",
    operatorNote: "Selections in this run were made by an automated test operator (Claude), not by an architect.",
    site: IMG.tdSite,
    ingredients: [
      { name: "Resort Promenade", origin: "BOT", distance: "near", principle: "Sequence public arrival into layered privacy" },
      { name: "Sentosa Waterfront", origin: "BOT", distance: "middle", principle: "Stack views over shaded communal edges" },
      { name: "Cipher System", origin: "BOT", distance: "far", principle: "Reveal patterns through controlled variation" },
    ],
    concepts: [{ name: "Layered Promenade" }, { name: "Cipher Reef" }, { name: "Tidal Courtyards" }],
    move: { label: "Break it", detail: "Challenge the most conventional feature of Layered Promenade" },
    result: { name: "Cipher Promenade", proposition: "Offset garden courts reveal views while separating guests, visitors and service." },
    review: {
      o: 4,
      i: 5,
      u: 4,
      d: 4,
      f: 3,
      strongest: "Staggered garden courts that organise privacy, views and resort identity together.",
      challenge: "Can angled guest wings keep clear views and privacy without making circulation and servicing inefficient?",
    },
    sheet: IMG.tdSheet,
    views: { day: IMG.tdDay, night: IMG.tdNight, rain: IMG.tdRain },
    note: "The concept sheet was revised once (approved image edit) after review found it placed the resort on a shoreline the site map does not show.",
  },
];
