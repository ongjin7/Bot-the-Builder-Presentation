# Speaker notes

The same notes appear in the deck: press **N** for an overlay or **P** for the presenter window, which has a timer and next-slide preview.

| # | Slide | Target | Words |
|---|---|---:|---:|
| 1 | BOT the Builder | 10 s | 20 |
| 2 | Today, we build something different | 20 s | 41 |
| 3 | It started with eleven ideas | 40 s | 115 |
| 4 | Understanding how architects create | 50 s | 128 |
| 5 | Our early prototypes | 80 s | 145 |
| 6 | How our experiments shaped BOT | 80 s | 138 |
| 7 | The architecture behind BOT | 40 s | 122 |
| 8 | Product walkthrough | 20 s | 40 |
| 9 | Conclusion (after the walkthrough) | 30 s | 78 |
| | **Slides 1–8 (before the demo)** | **5:40** | **749** (≈ 132 words a minute) |

## 01 · BOT the Builder (10 s)

Good afternoon. We're Group 5, and this is BOT the Builder: an AI creativity partner for architects. Borrow. Blend. Build.

## 02 · Today, we build something different (20 s)

BOT the Builder is an architect and a bot, spinning ideas together, until those ideas become a building, like this LKCSB concept BOT rendered.

Today, two parts: first, the process that got us to design and build BOT; then a demo of the platform.

## 03 · It started with eleven ideas (40 s)

We didn't start with architecture. We began with divergent thinking and deferred judgement: following March's Technology of Foolishness, we treated goals as hypotheses and let our direction emerge, which gave us eleven domains. We then converged on a shortlist of five. To assess them, we used IDEO's three lenses and added our own, creative opportunity: the scope for unconventional ideation and human–AI creative exploration. Gaming was the familiar choice. We had the expertise, but generative AI was already established in game ideation and prototyping. Architecture was the exploratory choice. We chose it for its untapped creative potential, despite not having existing expertise in this domain. But we went one step further, and engaged a practising architect to validate it.

## 04 · Understanding how architects create (50 s)

Jin interviewed Mr Ong Eng Woon, founder and director of Mode Architects, face to face. First, architects draw inspiration from experience, books, online references and brainstorming. Our own observation: in a compact city like Singapore, our everyday exposure to other cultures and landscapes is limited, so BOT should bring in ideas from unfamiliar cultures, environments and disciplines. Second, good architecture responds to its site, surroundings and client, so BOT grounds exploration in the brief, site plan and surroundings. Third, and most important, ordinary ChatGPT already produced a useful proposal for a Katong competition. So BOT has to go beyond image generation, through structured human–AI co-creation. He also valued seeing a building in different conditions, which became our day, night and rain views. That gave us our design brief.

## 05 · Our early prototypes (80 s)

Before our experiments, we prototyped. Prototypes one and two were a guided path: BOT suggests, the architect chooses. It looked finished, but felt like a phone app and led nowhere. Too rigid. So we went back to the whiteboard and drew the whole journey as four screens. That taught us to start with the project: building type, site and brief. Prototype three, ARC1, put that context on one page, but it was still a form to fill in. Prototype four was a working studio, with a board for ideas, live AI, and the day, night and rain views the architect valued. Yet our test architect never used the creative tools. What was missing was a creative engine. Better screens did not give us better ideas. Our prototypes showed us how architects should meet the tool; what the AI should actually do, we had to test.

## 06 · How our experiments shaped BOT (80 s)

We ran two small experiments. Experiment one compared three creativity techniques against ordinary AI prompting. Creative Blending scored highest overall, Analogical Thinking was useful for adapting principles from other domains, and TRIZ produced interesting ideas, though some were less practical. Ordinary AI scored lowest. So we combined Analogical Thinking and Creative Blending: the Borrow and the Blend in BOT. We also noticed that in two recorded sessions, all sixteen responses simply picked AI options. So experiment two compared Fast Ideation, selecting from AI options, with Deep Co-creation, starting from open-ended questions. Deep Co-creation was rated 4.82 against 4.03, and open questions drew out more of participants' own ideas. BOT already had My Own Idea and My Twist; next, we would add more open-ended prompts and iterative refinement. The samples were small and self-assessed, so these results are directional.

## 07 · The architecture behind BOT (40 s)

On the left is our ARCHITECT master prompt. Its heuristics carry Analogical Thinking and Creative Blending, the techniques our experiments pointed to, and it governs every AI request. On the right is the product, drawn as a building. At its core is BOT's Creative Engine: the master prompt, the two creativity mechanisms, the project context and earlier decisions, and a record of who contributed what. It powers the workspace above it, which covers both required functions: Spark and Remix for idea generation and development, Build for evaluation and refinement. The architect adds, selects, challenges and refines at every step. The results are crowned in the Concept Gallery. Underneath, OpenAI and our web app do the work. We built it with Claude Code.

## 08 · Product walkthrough (20 s)

Everything you have just seen comes together in the product. Let's walk through it, from project brief to architectural concept: Spark, Remix, Build and the Concept Gallery. (Click LAUNCH BOT THE BUILDER to open the app in a new tab.)

## 09 · Conclusion (30 s, after the walkthrough)

Press **9** when you return from the app.

Today we took you through our ideation, design, prototypes, experiments and iterations, which led to BOT the Builder as it is today. Our key learning: AI can indeed spark creativity in architecture. But it takes three things: design a process that captures the required features, brief and requirements; build a strong creative engine; and empower human–AI collaboration, with the architect always in control. Every concept then becomes information that helps spark better designs in the future. Thank you.

## Delivery tips

- Five minutes is tight. Rehearse with the presenter window's timer. Slides 5 and 6 (prototypes and experiments) get 80 s each; if you're behind, shorten slides 3 and 4.
- Each slide opens with everything showing: one press, one slide.
- On slide 8, click **LAUNCH BOT THE BUILDER →**. It opens the app in a new tab, so the deck stays open behind it.
