# Evidence map

Where every claim and image in the deck comes from. The rule throughout: no invented evidence.

## Sources used

| Source | Used for |
|---|---|
| *BOT the Builder – Group 5 report (13 Dec).pdf*, Sections 01–04 and Appendices A–C | Slides 3 and 4: eleven domains, shortlist, adapted lenses (Table 1 / B1), March (1971, 1991), the interview findings F1–F11, the Katong example, the problem statement |
| *MGMT6114 Group5 Project – Report Draft.pdf*: Section 5.1 and Appendices E, F and G | Slide 5: Experiment 01 design, the weighted scores and creativity index (G1.4), criterion means (G1.5), Framed Grove vs Sky Commons (F1.3–F1.4), "16 of 16 responses were selections", limitations. Slide 6: the ARCHITECT framework (E1.2) |
| *Prototype 1/BOT_the_Builder_V1_Prototype_Evidence.pdf* (13 Dec) | Slide 6 cycle 1: questionnaire-like V1, ≈ $1 a run, the "before" screenshots |
| App repo `docs/PROTOTYPE-LOG.md`, `docs/WORKFLOW.md`, `README.md` | Slide 6: V1 → V2 → V3/V4 observations and changes; the prompt sent unchanged with every request; ≈ 4 text calls + 1 image |
| App repo `docs/LIVE-TEST-2026-12-14.md` | Walkthrough: image timings (77–116 s), costs, operator attribution, the Tidal Canopy correction |
| App repo `docs/evidence/v2/*`, `docs/qa/2026-12-14/*` | Slide 6 "before" (V2) and "after" (current app) screenshots |
| Live app, `GET /api/demo-journeys` and the three source projects (15 Dec) | Slide 7 render, `/backup` page, walkthrough text (ingredients, concepts, scores, challenges, refinements, precedents) |
| *Interview Findings (MGMT6114).pdf* | The Mode Architects card image |
| *Group Project (finalized…).docx* (course brief) | Function 1 and 2 requirements, the rubric, the 12-minute limit |

## Please confirm or replace before presenting

1. **Slide 5, A · "Make it tangible": the two thumbnails.** The report's Fig. 4 placeholders for the *two showcase artefacts* are still empty, so I couldn't find those files. The slide currently shows:
   - `public/img/artefact-journey.webp`: the *Complete User Journey* mock-up from the Claude Code build kit (`docs/reference/workflow-reference.png`).
   - `public/img/artefact-valley.webp`: *The Forgotten Valley* concept board from your Desktop.

   If these aren't the artefacts you walked the architect through, replace both files with the real screenshots (any image, same file names). Captions are in `components/slides/S5Experiments.tsx`.
2. **Whiteboarding photo of the architect's journey** (report Fig. 5) is also a placeholder in the report, so it isn't on the slide. If you have the photo, it can replace the concept-board thumbnail.
3. **Slide 6, "Tested with":** friends and a practising architect. Your brief says the app was tested with these groups, but I found no written findings from those sessions (report Appendix I is empty). So the slide only says what each group examined and attributes no findings to them. The documented cycles come from team testing, developer walkthroughs and Experiment 01. If you have notes from the friend or architect sessions, add them to the report and, if you like, to the cycle cards.
4. **Experiment participant name:** Appendix F1.1 says "Participant: Ming". The team list says *Minh*. This isn't shown on a slide, but check it in the report.
5. **Course brief:** it says *"Final presentation not to exceed 12 mins (no more than 1-2 slides on the process)"*. This deck follows your instruction that the professor asked for five minutes on process. If that instruction is newer than the brief, no action is needed.

## Slide 5 · Experiment 02 (added 15 Dec)

- **Source:** the team's experiment summary slide (`Experiment.pptx`, 14 Dec 2026): Fast Ideation (selection-led) vs Deep Co-creation (open-ended-first), **4.03 vs 4.82**, labelled there as *mean self-ratings*; "E02: six tests, one matched pair"; the interaction-design implication is marked as a *proposed refinement direction*.
- Neither report version (13 Dec, draft) contains Experiment 02, so the slide labels the figures only as "mean participant self-rating (/5)". **Please confirm what participants rated** (e.g. their own contribution, or overall creativity) and add the raw records to the report appendix.
- "Already in BOT: My Own Idea · My Twist" is from the app history (My Twist since V2; My Own Idea present by 13 Dec), i.e. before Experiment 02. Open-ended prompts and iterative refinement are shown as *proposed next*.
- The Framed Grove (Analogical, 4.10) vs Sky Commons (ordinary AI, 2.95) comparison was removed from the slide; it remains in report Appendix G1 and can be mentioned verbally.

## Deck order change (16 Dec)

The old slide 6, *From experiments to experience* (ARCHITECT prompt, testing cycles), was removed. A placeholder slide 5, *Our early prototypes*, now sits before the experiments slide (now slide 6) for a teammate's design. References above to "slide 5" (experiments) and "slide 6" (iterations) describe the earlier order.

## Slide 7 · The architecture behind BOT (added 16 Dec)

- ARCHITECT letters and meanings: the app repo's `prompts/bot-the-builder.md` and report draft Appendix E1.2. The prompt is the instructions of every AI request (`docs/WORKFLOW.md`).
- SPARK / REMIX / BUILD / Concept Gallery, "You" and "BOT" lines, power-ups, the contribution record and "4 text calls + 1 image per default build": `docs/WORKFLOW.md`.
- Stack: Next.js (`package.json`), OpenAI text models, web search and an image model (`.env.example`), Demo Mode vs Live AI Mode (`docs/WORKFLOW.md`).
- Exploded-section version (16 Dec): "web search for precedents" is `lib/server/ai/openai-provider.ts`; "project context & earlier decisions" is the design history and previous review sent with each request (`lib/server/ai/studio.ts`); "project & image storage" is Neon Postgres + Vercel Blob (`lib/server/projects/store.ts`); AI runs in server routes (`app/api/*`).
- With this slide added, the deck now has nine slides and "Let's build" is slide 8.

## Slide 5 · Our early prototypes (added 16 Dec)

- Content and layout: our teammate's slide design (shared as an image on 16 Dec). Prototype names, "what we built / learnt" and the "creative engine" conclusion are theirs.
- The four screenshots (`public/img/proto-1..4.webp`) are cropped and upscaled from that 1024 × 576 image, so they are soft. **Replace them with the original full-resolution screenshots** (same file names) when available.

