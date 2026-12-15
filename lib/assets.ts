/**
 * Every image used in the deck. All are real project material:
 * - BOT outputs: downloaded from the app's published demo journeys (LKCSB, Tidal Canopy, Garden Oasis).
 * - Report / interview figures: extracted from the Group 5 report, report draft and interview findings.
 * - App screens: V1 prototype evidence (13 Dec) and the app's QA screenshots (14 Dec).
 */
const img = (n: string) => `/img/${n}.webp`;

export const IMG = {
  smu: img("smu-logo"),
  // Garden Oasis — Mixed-Use Development (demo journey C)
  goDay: img("go-day"),
  goNight: img("go-night"),
  goRain: img("go-rain"),
  goSheet: img("go-sheet"),
  goSite: img("go-site"),
  goWild: img("go-sk1"), // Water Court Exchange (Go wild + My twist)
  goRefined: img("go-sk2"), // Layered Water Court (refined)
  goC1: img("go-sk3"), // Garden Spine Exchange
  goC2: img("go-sk4"), // Lake Room Cascades
  goC3: img("go-sk5"), // Amenity Tool Belt
  // LKCSB — Residential Transformation (demo journey A)
  lkDay: img("lk-day"),
  lkNight: img("lk-night"),
  lkRain: img("lk-rain"),
  lkSheet: img("lk-sheet"),
  lkSite: img("lk-site"),
  lkFuse: img("lk-sk-fuse"),
  lkC1: img("lk-sk1"),
  lkC2: img("lk-sk2"),
  lkC3: img("lk-sk3"),
  // The Tidal Canopy — Sentosa Resort (demo journey B)
  tdDay: img("td-day"),
  tdNight: img("td-night"),
  tdRain: img("td-rain"),
  tdSheet: img("td-sheet"),
  tdSite: img("td-site"),
  // Evidence
  whiteboard: img("whiteboard-closeup"),
  katongPlan: img("katong-plan"),
  katongConcept: img("katong-concept"),
  modeCard: img("mode-card"),
  srcBooks: img("src-books"),
  srcWeb: img("src-web"),
  expGrove: img("exp-framed-grove"),
  expSky: img("exp-sky-commons"),
  artefactJourney: img("artefact-journey"),
  artefactValley: img("artefact-valley"),
  v1Questionnaire: img("v1-questionnaire"),
  v1Options: img("v1-options"),
  v2Developed: img("v2-remix-developed"),
  v2Contributions: img("v2-contributions"),
  appSpark: img("app-spark"),
  appRemix: img("app-remix"),
} as const;

export const PRELOAD = Object.values(IMG);
