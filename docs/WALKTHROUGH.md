# Seven-minute walkthrough: what BOT can build

Presenter guide for the demo that follows slide 8. It is not part of the slides.

**The aim:** show *how a creative inspiration becomes an architectural concept, how the architect shapes it, and how BOT helps evaluate and refine it*. Cover both required functions:

- **Function 1:** idea generation and development (SPARK, REMIX).
- **Function 2:** evaluation and refinement (BUILD, with novelty and fit).

Don't let it become an image showcase. Spend real time in BUILD.

---

## Which journey to show

| Journey | What it shows best | Who made the choices |
|---|---|---|
| **C · Garden Oasis** (recommended) | Architect's **own idea** ("heritage accents on buildings"), a **Go wild + My twist** remix ("add an internal water feature"), then a full **review → refine → re-review** cycle, with web-verified precedents | A person in our team |
| A · LKCSB — Residential Transformation | **Fuse it** (two concepts blended into *Verandah Cloister*); our own school reimagined as homes | Automated test operator (Claude) |
| B · The Tidal Canopy — Sentosa | **Break it** on *Layered Promenade* → *Cipher Promenade* | Automated test operator (Claude) |

Journeys A and B were run by an automated test operator, and the app records this. If you show them, say "a test run", not "an architect's choices".

## Live generation or saved demo? Say which, every time

- **Demo Mode (default):** replays a real Live AI run, word for word and sketch for sketch. It makes no AI calls and is instant. **Say so out loud:** *"This replays a real Live AI run we captured. Live, each image takes one to two minutes, so we've cached it."*
- **Live AI Mode:** needs the owner code (header badge → owner code → Switch to Live AI). Each image takes about 1–2 minutes (77–116 s in our 14 Dec test), and a full build costs roughly US$0.60–0.80. **Don't run a full live build inside seven minutes.** If you want one live moment, rehearse it first and time it. We haven't measured the latency of individual live steps on stage.

---

## Before you present (5 minutes earlier)

1. Open the app at https://mgmt-6114-bot-the-builder.vercel.app/ in the presenting browser. If you see the welcome screen, click **Enter my studio** (one click, no password).
2. Open journey C directly at https://mgmt-6114-bot-the-builder.vercel.app/setup?mode=demo&journey=C and check the brief loads ("Demo build · pre-generated, no AI calls").
3. Keep the backup tab open at **`<presentation URL>/backup`** (slide 8 → *View prepared demo*). It shows the same saved outputs without the app.
4. Set browser zoom to 110–125% so the projector can read the UI.
5. Close other tabs and turn off notifications.

---

## Script and timing

### 0:00–0:45 · The brief and the site (45 s)

**Click:** *Launch BOT the Builder →* on slide 8 → app → **Start creating** → **Garden Oasis — Mixed-Use Development** (or use the direct link above).

**Show:** Project Setup.
- **Building type:** mixed-use development.
- **Users:** young professionals, travellers seeking a quiet escape, office employees.
- **Components:** retail, serviced apartments, hotel, offices.
- **Design question:** *"How can we create a project in the heart of Chinese Gardens that combines greenery, modern design, while highlighting the Singapore unique heritage?"*
- **Sliders:** Function 3, Aesthetic Ambition 5.
- **Site reference:** the Jurong Lake site context map (existing Science Centre site, a hypothetical adaptive reuse).

**Say:** "This is what our interview told us to collect: the site plan, the building type, the users and the style. Only three fields are required. BOT reads the site map itself in the next step."

**Click:** **Let's spark something →**

### 0:45–2:00 · SPARK: discover and combine inspirations (1 min 15 s)

**Show:** the ingredient cards. Each one is a source domain at a **near, middle or far** distance, with a transferable principle rather than a look: *Garden Spine* (near: one clear route links all uses), *Lake Edge Rooms* (near), *Market Street* (middle: mix uses along active edges), *Tool Belt* (far: keep essentials close at hand).

**Point out (no need to click):** **Surprise me** (a far-domain wildcard) and **Shuffle**. That's Analogical Thinking at work.

**Do:**
1. Drag or tap *Garden Spine*, *Lake Edge Rooms*, *Market Street* and *Tool Belt* into **The Blender**.
2. Add **My own idea:** type exactly `heritage accents on buildings`. In Demo Mode an own idea only replays if it's typed identically.
3. Click **Blend my ideas**.

**Say:** "Our experiment showed people mostly just picked AI options, so the architect can always add their own idea. BOT records it as theirs."

### 2:00–3:30 · REMIX: explore and develop the concept (1 min 30 s)

**Show:** the three directions, each with its own sketch and the logic *inspiration → principle → application*:
- *Garden Spine Exchange*
- *Lake Room Cascades*
- *Amenity Tool Belt*

**Say:** "These are three genuinely different organisations, not three styles."

**Do:**
1. Select **Garden Spine Exchange**.
2. Choose the power-ups **Go wild** and **My twist**. Type `add an internal water feature`.
3. Click **Remix my design**.

**Show:** the transformation reveal, *before → creative action → after*. The result is **Water Court Exchange**: *"A mixed-use garden street wraps an internal water court."* Point to the "what changed" line and to **The Home / The Spaces / The Building**: the idea scales up to the whole building.

**Show (briefly):** **Design DNA**, which separates inspirations, design features and *your* decisions.

**Click:** **Continue to Build**

### 3:30–5:00 · BUILD: evaluate and refine (1 min 30 s). Function 2, so don't rush it.

**Show the indicative review.** These are BOT's scores, not user testing: originality 4, interestingness 5, usefulness 4, integrative depth 4, preliminary feasibility 3.
- **Strongest feature:** a single water court connects retail, work, stays and garden movement.
- **One last challenge:** *Can the water court organise public movement without compromising quiet hotel and apartment stays?*

**Show novelty and fit.** BOT searched the web:
- **Closest verified precedents:** Jewel Changi Airport and Kampung Admiralty.
- **Verdict: partnership.** A typical practice could lead it with specialist input.
- **Capability gaps:** water feature engineering, tropical planting, acoustic separation, security planning, fire strategy.

**Say:** "This matches the brief's ask: ideas beyond a firm's current capabilities aren't rejected. BOT says who you'd partner with."

**Do:** pick the refinement **Layer Public Routes** (*keep retail low; make upper bridges progressively quieter and access-controlled*) → **Apply this refinement**.

**Show:** the result, **Layered Water Court** (*"Layered bridges separate public retail from quieter stays."*). The new challenge moves on to calm, hospitable security thresholds.

**Say:** "Refinement fixed a practical problem without dumbing the idea down: originality and interestingness held at 4 and 5."

**Click:** **Bring it to life**

### 5:00–6:30 · Concept Gallery: outputs and the creative journey (1 min 30 s)

**Show:**
1. The **concept sheet**: the whole-building form on the left, how the creative idea works on the right.
2. **Day / Night / Rain** under *Views*. The architect asked for these in our interview (F11).
3. **The creative journey** and **How the concept evolved**.
4. **Human–AI contributions**: the architect's own idea and twist, BOT's suggestions, what was developed together, and the human decisions. *Selecting an AI option is a decision, not an original idea.*
5. **Detailed novelty & fit** and **Development steps** (expand one).

**Say once:** "These are illustrative concepts. They aren't verified structural, site or regulatory designs."

### 6:30–7:00 · Closing reflection (30 s)

Switch back to the deck tab and press **9** for the conclusion slide. Its speaker notes are the closing reflection: what we covered, our key learning (AI can spark creativity in architecture, but the process design and human interjection points matter most), humans stay in control, and every concept becomes information for better future designs.

---

## If something goes wrong

| Problem | Do this |
|---|---|
| App slow or offline | Slide 8 → **View prepared demo** (`/backup`). Walk journey C top to bottom: setup → SPARK → REMIX → BUILD → gallery. Every image and text there is a saved BOT output. |
| A demo step says "isn't in the demo" | You left the captured path. Use the exact cards, concept, power-ups and typed text above, or use the guided step button. |
| Own idea not accepted in the replay | Check the spelling: `heritage accents on buildings`. Otherwise skip it and point to it in the gallery's *Human–AI contributions*. |
| Out of time | Skip to **Bring it to life** after showing the scorecard and novelty and fit. Don't skip BUILD. |

## Honesty checklist (say these where they apply)

- Demo Mode replays a real Live AI run. Nothing is being generated live unless you say so.
- Scores in BUILD are **BOT's indicative AI evaluation**, separate from our human testing.
- Journeys A and B were run by an automated test operator.
- The Tidal Canopy's concept sheet was corrected once after review because it showed a shoreline that isn't on the site map.
- No image is a verified engineering, site or regulatory design.
