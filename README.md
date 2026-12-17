# BOT the Builder: how we built BOT

A nine-slide, browser-based presentation for **MGMT6114 Creative Idea Generation with AI** (Group 5, Singapore Management University).

**Five minutes to understand how we built BOT. Seven minutes to experience what BOT can build.**

| # | Slide | Time |
|---|---|---:|
| 1 | BOT the Builder (cover) | 10 s |
| 2 | Today, we build something different | 20 s |
| 3 | It started with eleven ideas | 40 s |
| 4 | Understanding how architects create | 50 s |
| 5 | Our early prototypes | 80 s |
| 6 | How our experiments shaped BOT | 80 s |
| 7 | The architecture behind BOT | 40 s |
| 8 | Product walkthrough | 20 s |
| 9 | Conclusion (after the walkthrough) | 30 s |

The live app is **BOT the Builder** at https://mgmt-6114-bot-the-builder.vercel.app/ (a separate repository and deployment).

The deck makes **no AI or API calls**. All images are pre-sized WebP files in `public/img`, taken from the report, the interview findings and BOT's saved outputs.

## Presenting

| Key | Action |
|---|---|
| → · Space · Enter · Page Down | Next slide |
| ← · Backspace · Page Up | Previous |
| 1–9 | Jump to a slide |
| F | Full screen |
| N | Speaker-notes overlay |
| P | Presenter window: notes, next slide, slide and total timers. It controls the main deck. |
| ? | Shortcut help |

- The URL tracks the position: `#/5` is slide 5.
- There are no click-through builds: each slide opens with all of its content showing, so one press moves to the next slide.
- The slide is a fixed 1920 × 1080 canvas, scaled to any screen and letterboxed. Nothing scrolls.
- On-screen controls appear when the mouse moves and hide after about 3 seconds.
- On slide 8:
  - **LAUNCH BOT THE BUILDER →** opens the live app in a new tab.
  - **View prepared demo** opens `/backup` in a new tab: the saved outputs of the app's three demo journeys, with links that replay each journey in the app's Demo Mode.

## Exporting a PDF

Open the deck with `?export` (for example `http://localhost:3000/?export#/1`). Export mode hides the on-screen controls, removes drop shadows and shows every animation in its final frame. Screenshot each slide at 2× (3840 × 2160) and combine the images into a PDF. An image-based PDF looks identical in Preview, iOS Files, Books and Keynote.

Speaker notes are in `docs/SPEAKER-NOTES.md`, the demo script is in `docs/WALKTHROUGH.md`, and the sources are in `docs/EVIDENCE.md`. Read EVIDENCE.md's *Please confirm* list before presenting.

## Local development

Requires Node.js 20.9 or later.

```powershell
npm install
npm run dev
```

Open http://localhost:3000.

Checks:

```powershell
npm run lint
npm run typecheck
npm run build
```

## Deploying to Vercel

The deck is a standard Next.js app with no environment variables and no storage. Keep it separate from the BOT the Builder app's Vercel project.

1. Go to https://vercel.com/new, import `ongjin7/Bot-the-Builder-Presentation`, and keep the detected Next.js settings.
2. Click **Deploy**. No environment variables are needed.
3. Open the deployment and check slide 8's two buttons.

Or use the CLI from this folder:

```powershell
npx vercel --prod
```

## Structure

```
app/
  page.tsx            the deck
  presenter/          presenter window (BroadcastChannel sync)
  backup/             prepared demo: saved outputs of demo journeys A–C
  globals.css         design tokens (from the BOT app and report), reveal and motion
components/
  Deck.tsx            stage scaling, navigation, progress, notes, full screen
  ui.tsx              BOT mascot, level marker, reveal helper, tags
  slides/S1…S7.tsx    one file per slide
lib/
  deck.ts             links, team, timings, speaker notes
  assets.ts           every image used
  journeys.ts         demo journey content for /backup
docs/                 speaker notes, walkthrough, evidence map
```

## Design system

The design system is adapted from the BOT the Builder app and the group report:

- **Colours:** cream paper `#f4f1e7`, cobalt `#293fd5`, navy `#17258f`, ink `#1c1d24`, signal yellow `#f1cf54`, and the red "route" line `#e2402a`.
- **Type:** Barlow Condensed for display, IBM Plex Mono for labels, Newsreader italic for the editorial voice, IBM Plex Sans for body.
- **Motifs:** the report's blueprint grid, the BOT mascot, and the isometric city.
