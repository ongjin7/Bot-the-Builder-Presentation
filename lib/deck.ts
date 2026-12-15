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
  /** Speaker notes. "[click]" marks where to advance a build step. */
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
    steps: 2,
    notes:
      "Here's BOT at work. An architect brings a brief, BOT offers unexpected ideas, they shape them together, and the result becomes a concept like this one: LKCSB, reimagined as homes. [click] Today, two parts: first, the process that got us to design and build BOT; then a live platform walkthrough.",
  },
  {
    id: "eleven",
    title: "It started with eleven ideas",
    seconds: 40,
    steps: 4,
    notes:
      "We didn't start with architecture. We started with an open brainstorm and no fixed goal. Following March's Technology of Foolishness, we treated goals as hypotheses and suspended judgement, which gave us eleven domains. [click] We shortlisted five, and each of us reflected on them individually before we reconvened. [click] To converge, we took IDEO's three lenses and added a fourth of our own, creative opportunity, drawing on Creative Problem Solving. [click] Gaming was the comfortable choice, since one of us is a former game designer. Architecture was the more exploratory choice, so we chose it deliberately.",
  },
  {
    id: "architects",
    title: "Understanding how architects create",
    seconds: 50,
    steps: 4,
    notes:
      "Next, we interviewed Mr Ong Eng Woon, founder and director of Mode Architects. Three insights stood out. First, inspiration today comes from experience, books, web searches and brainstorming, and the process is still largely manual. AI could widen that pool. [click] Second, context is a source of creativity: a slope suggests a basement, and a river or park can shape the building's identity. [click] Third, AI can offer more than visualisation. For a Katong competition, he gave ChatGPT a location plan and asked for a Peranakan concept, and got a good first cut. But research also shows AI images can increase design fixation. [click] These insights became our platform requirements and this problem statement.",
  },
  {
    id: "experiments",
    title: "Before building BOT, we tested how it should think",
    seconds: 80,
    steps: 4,
    notes:
      "Before writing any code, we made the idea tangible. We walked the architect through two showcase artefacts, challenged them as a team, and whiteboarded the journey we wanted an architect to experience, both its function and its feel. [click] Then we tested how BOT should think. Five of us planned thirteen tests across three briefs, a school, a condominium and a hotel, comparing Analogical Thinking, Creative Blending and TRIZ with a strong ordinary-AI baseline. Creative Blending had the best weighted score; TRIZ had the highest creativity index. [click] The clearest contrast came from one participant on the same condominium brief. Analogical Thinking produced Framed Grove, at 4.10. Ordinary AI produced Sky Commons, at 2.95, and it closely resembled Sky Habitat, a precedent in the brief: design fixation. [click] What we took forward: Blending and Analogy complement each other, so BOT uses both. TRIZ was interesting, but its feasibility was weakest. And in two recorded sessions, all sixteen participant responses were selections of AI options, so agency is not the same as an original contribution. These were small, self-assessed samples, so they guided our design rather than proving superiority.",
  },
  {
    id: "iterations",
    title: "From experiments to experience",
    seconds: 80,
    steps: 5,
    notes:
      "We consolidated everything into our ARCHITECT master prompt: role, requirements, context, heuristics, intent, testing assumptions, exploring alternatives, constraints and target output. The heuristics carry Analogical Thinking and Creative Blending, and the prompt is sent, unchanged, with every AI request. [click] We used Claude Code to build the web app, with OpenAI providing BOT's text, web search and images. We tested it with teammates who know the methods, friends who don't, and a practising architect. [click] Cycle one: version one ran all six stages as questions and answers. It felt like a questionnaire and cost about a dollar a run. We kept the methods but simplified the experience into three rounds: SPARK, REMIX and BUILD. [click] Cycle two: concepts were described rather than shown, and 'micro, meso, macro' read like coursework. So BOT now sketches every concept, shows each remix as a before and after, and speaks of The Home, The Spaces and The Building. [click] And because our experiment showed people mostly picked AI options, we added My Own Idea, My Twist, and a record that separates human ideas from AI suggestions. BOT wasn't built in one attempt. It evolved.",
  },
  {
    id: "reveal",
    title: "Enough talking. Let's build.",
    seconds: 20,
    steps: 2,
    notes:
      "Everything you've just heard comes together in four steps: SPARK, REMIX, BUILD and the Concept Gallery. We won't explain them; we'll show you. [click] Enough talking. Let's build. (Click LET'S BUILD to open the app in a new tab.)",
  },
];

export const TOTAL_SECONDS = SLIDES.reduce((s, x) => s + x.seconds, 0);
