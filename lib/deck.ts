/**
 * Deck content that is not layout: links, team, timings and speaker notes.
 * Sources: Group 5 report (13 Dec), report draft Sections 05/E–G, Appendix C interview
 * findings, the app's docs/PROTOTYPE-LOG.md and the live app (demo journeys A–C).
 */

/** The deployed BOT the Builder app (repo homepage of ongjin7/MGMT6114-BOT-THE-BUILDER). */
export const APP_URL = "https://mgmt-6114-bot-the-builder.vercel.app/";

/**
 * Backup: saved outputs from the app's three published demo journeys, served by this
 * presentation itself (no AI calls, works even if the app or the network is slow).
 */
export const DEMO_URL = "/backup";

export const TEAM = ["Jin", "Minh", "Rizwan", "Sean", "Yige"];
export const MODULE = { code: "MGMT6114", name: "Creative Idea Generation with AI", group: "Group 5", prof: "Prof. F. Ted Tschang", date: "17 December 2026" };

export type SlideMeta = {
  id: string;
  title: string;
  /** Target speaking time in seconds. */
  seconds: number;
  /** Number of progressive build steps (1 = everything at once). */
  steps: number;
  /** Speaker notes. */
  notes: string;
};

export const SLIDES: SlideMeta[] = [
  {
    id: "cover",
    title: "BOT the Builder",
    seconds: 10,
    steps: 1,
    notes:
      "Good afternoon. We're Group 5, and this is BOT the Builder: an AI creativity partner for architects. Borrow. Blend. Build.",
  },
  {
    id: "agenda",
    title: "Today, we build something different",
    seconds: 20,
    steps: 1,
    notes:
      "BOT the Builder is an architect and a bot, spinning ideas together, until those ideas become a building, like this LKCSB concept BOT rendered. Today, two parts: first, the process that got us to design and build BOT; then a demo of the platform.",
  },
  {
    id: "eleven",
    title: "It started with eleven ideas",
    seconds: 40,
    steps: 1,
    notes:
      "We didn't start with architecture. We began with divergent thinking and deferred judgement: following March's Technology of Foolishness, we treated goals as hypotheses and let our direction emerge, which gave us eleven domains. We then converged on a shortlist of five. To assess them, we used IDEO's three lenses and added our own, creative opportunity: the scope for unconventional ideation and human–AI creative exploration. Gaming was the familiar choice. We had the expertise, but generative AI was already established in game ideation and prototyping. Architecture was the exploratory choice. We chose it for its creative potential, not simply our existing expertise. But we went one step further, and engaged a practising architect to validate it.",
  },
  {
    id: "architects",
    title: "Understanding how architects create",
    seconds: 50,
    steps: 1,
    notes:
      "Jin interviewed Mr Ong Eng Woon, founder and director of Mode Architects, face to face. We heard three things. First, inspiration comes from experience, books, online references and brainstorming, so BOT should broaden it with ideas from other cultures, environments and disciplines. Second, context matters: good architecture responds to its site, surroundings and client, so BOT builds in briefs, site plans and context. Third, and most important, ordinary ChatGPT already produced a useful proposal for a Katong competition. So BOT has to go beyond image generation, pushing creativity through structured human–AI co-creation. He also valued seeing a building in different conditions, which became our day, night and rain views. That gave us our design brief.",
  },
  {
    id: "experiments",
    title: "Before building BOT, we tested how it should think",
    seconds: 80,
    steps: 1,
    notes:
      "Before writing any code, we made the idea tangible. We walked the architect through two showcase artefacts, challenged them as a team, and whiteboarded the journey we wanted an architect to experience, both its function and its feel. Then we tested how BOT should think. Five of us planned thirteen tests across three briefs, a school, a condominium and a hotel, comparing Analogical Thinking, Creative Blending and TRIZ with a strong ordinary-AI baseline. Creative Blending had the best weighted score; TRIZ had the highest creativity index. The clearest contrast came from one participant on the same condominium brief. Analogical Thinking produced Framed Grove, at 4.10. Ordinary AI produced Sky Commons, at 2.95, and it closely resembled Sky Habitat, a precedent in the brief: design fixation. What we took forward: Blending and Analogy complement each other, so BOT uses both. TRIZ was interesting, but its feasibility was weakest. And in two recorded sessions, all sixteen participant responses were selections of AI options, so agency is not the same as an original contribution. These were small, self-assessed samples, so they guided our design rather than proving superiority.",
  },
  {
    id: "iterations",
    title: "From experiments to experience",
    seconds: 80,
    steps: 1,
    notes:
      "We consolidated everything into our ARCHITECT master prompt: role, requirements, context, heuristics, intent, testing assumptions, exploring alternatives, constraints and target output. The heuristics carry Analogical Thinking and Creative Blending, and the prompt is sent, unchanged, with every AI request. We used Claude Code to build the web app, with OpenAI providing BOT's text, web search and images. We tested it with teammates who know the methods, friends who don't, and a practising architect. Cycle one: version one ran all six stages as questions and answers. It felt like a questionnaire and cost about a dollar a run. We kept the methods but simplified the experience into three rounds: SPARK, REMIX and BUILD. Cycle two: concepts were described rather than shown, and 'micro, meso, macro' read like coursework. So BOT now sketches every concept, shows each remix as a before and after, and speaks of The Home, The Spaces and The Building. And because our experiment showed people mostly picked AI options, we added My Own Idea, My Twist, and a record that separates human ideas from AI suggestions. BOT wasn't built in one attempt. It evolved.",
  },
  {
    id: "reveal",
    title: "Enough talking. Let's build.",
    seconds: 20,
    steps: 1,
    notes:
      "Everything you've just heard comes together in four steps: SPARK, REMIX, BUILD and the Concept Gallery. We won't explain them; we'll show you. Enough talking. Let's build. (Click LET'S BUILD to open the app in a new tab.)",
  },
];

export const TOTAL_SECONDS = SLIDES.reduce((s, x) => s + x.seconds, 0);
