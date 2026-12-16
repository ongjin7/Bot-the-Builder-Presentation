/**
 * Deck content that is not layout: links, team, timings and speaker notes.
 * Sources: Group 5 report (13 Dec), report draft Sections 05/E–G, Appendix C interview
 * findings, the app's docs/PROTOTYPE-LOG.md and the live app (demo journeys A–C).
 */

/** The deployed BOT the Builder app (repo homepage of ongjin7/MGMT6114-BOT-THE-BUILDER). */
export const APP_URL = "https://mgmt-6114-bot-the-builder.vercel.app/";

/** Where "Launch BOT the Builder" on the walkthrough slide goes: the app's login page. */
export const LAUNCH_URL = "https://mgmt-6114-bot-the-builder.vercel.app/login";

/**
 * Backup: saved outputs from the app's three published demo journeys, served by this
 * presentation itself (no AI calls, works even if the app or the network is slow).
 */
export const DEMO_URL = "/backup";

export const TEAM = ["Jin", "Minh", "Rizwan", "Sean", "Yige"];
export const MODULE = {
  code: "MGMT6114",
  name: "Creative Idea Generation with AI",
  group: "Group 5",
  prof: "Prof. F. Ted Tschang",
  date: "17 December 2026",
};

export type SlideMeta = {
  id: string;
  title: string;
  /** Target speaking time in seconds. */
  seconds: number;
  /** Number of progressive build steps (1 = everything at once). */
  steps: number;
  /** Speaker notes. */
  notes: string;
  /** True when the bottom-right corner is dark, so the slide number turns light. */
  dark?: boolean;
};

export const SLIDES: SlideMeta[] = [
  {
    id: "cover",
    dark: true,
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
      "We didn't start with architecture. We began with divergent thinking and deferred judgement: following March's Technology of Foolishness, we treated goals as hypotheses and let our direction emerge, which gave us eleven domains. We then converged on a shortlist of five. To assess them, we used IDEO's three lenses and added our own, creative opportunity: the scope for unconventional ideation and human–AI creative exploration. Gaming was the familiar choice. We had the expertise, but generative AI was already established in game ideation and prototyping. Architecture was the exploratory choice. We chose it for its untapped creative potential, despite not having existing expertise in this domain. But we went one step further, and engaged a practising architect to validate it.",
  },
  {
    id: "architects",
    title: "Understanding how architects create",
    seconds: 50,
    steps: 1,
    notes:
      "Jin interviewed Mr Ong Eng Woon, founder and director of Mode Architects, face to face. First, architects draw inspiration from experience, books, online references and brainstorming. Our own observation: in a compact city like Singapore, our everyday exposure to other cultures and landscapes is limited, so BOT should bring in ideas from unfamiliar cultures, environments and disciplines. Second, good architecture responds to its site, surroundings and client, so BOT grounds exploration in the brief, site plan and surroundings. Third, and most important, ordinary ChatGPT already produced a useful proposal for a Katong competition. So BOT has to go beyond image generation, through structured human–AI co-creation. He also valued seeing a building in different conditions, which became our day, night and rain views. That gave us our design brief.",
  },
  {
    id: "prototypes",
    title: "Our early prototypes",
    seconds: 80,
    steps: 1,
    notes:
      "Before our experiments, we prototyped. Prototypes one and two were a guided path: BOT suggests, the architect chooses. It looked finished, but felt like a phone app and led nowhere. Too rigid. So we went back to the whiteboard and drew the whole journey as four screens. That taught us to start with the project: building type, site and brief. Prototype three, ARC1, put that context on one page, but it was still a form to fill in. Prototype four was a working studio, with a board for ideas, live AI, and the day, night and rain views the architect valued. Yet our test architect never used the creative tools. What was missing was a creative engine. Better screens did not give us better ideas. Our prototypes showed us how architects should meet the tool; what the AI should actually do, we had to test.",
  },
  {
    id: "experiments",
    title: "How our experiments shaped BOT",
    seconds: 80,
    steps: 1,
    notes:
      "We ran two small experiments. Experiment one compared three creativity techniques against ordinary AI prompting. Creative Blending scored highest overall, Analogical Thinking was useful for adapting principles from other domains, and TRIZ produced interesting ideas, though some were less practical. Ordinary AI scored lowest. So we combined Analogical Thinking and Creative Blending: the Borrow and the Blend in BOT. We also noticed that in two recorded sessions, all sixteen responses simply picked AI options. So experiment two compared Fast Ideation, selecting from AI options, with Deep Co-creation, starting from open-ended questions. Deep Co-creation was rated 4.82 against 4.03, and open questions drew out more of participants' own ideas. BOT already had My Own Idea and My Twist; next, we would add more open-ended prompts and iterative refinement. The samples were small and self-assessed, so these results are directional.",
  },
  {
    id: "architecture",
    title: "The architecture behind BOT",
    seconds: 40,
    steps: 1,
    notes:
      "On the left is our ARCHITECT master prompt. Its heuristics carry Analogical Thinking and Creative Blending, the techniques our experiments pointed to, and it governs every AI request. On the right is the product, drawn as a building. At its core is BOT's Creative Engine: the master prompt, the two creativity mechanisms, the project context and earlier decisions, and a record of who contributed what. It powers the workspace above it, which covers both required functions: Spark and Remix for idea generation and development, Build for evaluation and refinement. The architect adds, selects, challenges and refines at every step. The results are crowned in the Concept Gallery. Underneath, OpenAI and our web app do the work. We built it with Claude Code.",
  },
  {
    id: "reveal",
    dark: true,
    title: "Product walkthrough",
    seconds: 20,
    steps: 1,
    notes:
      "Everything you have just seen comes together in the product. Let's walk through it, from project brief to architectural concept: Spark, Remix, Build and the Concept Gallery. (Click LAUNCH BOT THE BUILDER to open the app in a new tab.)",
  },
  {
    id: "conclusion",
    dark: true,
    title: "Conclusion: AI can spark creativity in architecture",
    seconds: 30,
    steps: 1,
    notes:
      "Today we took you through our ideation, design, prototypes, experiments and iterations, which led to BOT the Builder as it is today. Our key learning: AI can indeed spark creativity in architecture. But it takes three things: design a process that captures the required features, brief and requirements; build a strong creative engine; and empower human–AI collaboration, with the architect always in control. Every concept then becomes information that helps spark better designs in the future. Thank you.",
  },
];

export const TOTAL_SECONDS = SLIDES.reduce((s, x) => s + x.seconds, 0);
