# Proktus

A prototype computer-based examination platform that gives every candidate a different but
equivalent paper, built from one syllabus and one concept map.

> Student project / hackathon prototype. Not affiliated with the NTA or any examination body.
> The question bank is original demonstration data, not official NEET material.

---

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build     # production build into dist/
npm run preview   # serve the production build
```

No API keys, no backend, no database. Everything runs in the browser; demo state is kept in
`localStorage`.

---

## The problem

Indian competitive examinations such as NEET and CUET serve millions of candidates the same paper
in the same order. That design concentrates risk in three ways:

1. **A single leak compromises the whole session.** One photographed paper is enough.
2. **Copying is trivially easy.** If the candidate at the next terminal sees the same Q14 with the
   same options in the same order, a glance is worth a mark.
3. **Trust collapses faster than it can be rebuilt.** Candidates who prepared for a year lose
   confidence in the result long before any inquiry reports.

Randomising question order alone does not fix this. The same questions are still on the screen, and
option order can be matched by content.

## The approach

Proktus stores the bank as **concepts**, not as questions. Each concept carries several
equivalent formulations that differ in wording, numbers, scenario, or framing while testing the same
underlying idea:

```
Concept  PHY-01 — Newton's second law, a ∝ F at constant m
  A  The net force on a body is doubled while its mass stays the same...
  B  A trolley of unchanging mass is pushed twice as hard as before...
  C  A 4 kg block accelerates at 3 m/s² under a net force F. If 2F...
  D  Which graph correctly describes acceleration against net force...
  E  Two identical crates are pushed with 20 N and 40 N. The ratio...
```

A paper is assembled by walking the selected concept list and taking **one formulation per
concept**. Five candidates therefore receive five genuinely different papers that cover the same
syllabus in the same proportions.

## How equivalence is maintained

Every variant is built from the same concept selection, so these are identical by construction:

- subject split (Physics 25% / Chemistry 25% / Biology 50%)
- topic list and concept coverage
- difficulty band mix (Easy 20% / Medium 60% / Hard 20%)
- question count

What differs per variant: which formulation is used, the order of the questions, and the order of
the answer options. Both shuffles are driven by a seeded pseudo-random generator keyed to the
variant label, so any paper can be reproduced exactly for audit after the exam.

Paper selection uses largest-remainder apportionment against the blueprint, followed by a repair
pass that swaps items *within* a subject when rounding pushes the difficulty mix off target. That
keeps the subject split exact while pulling the difficulty split back toward the blueprint.

### Two metrics, reported separately

| Metric | What it measures |
|---|---|
| **Equivalence score** | How far a paper sits from the mean profile of the batch, including mean item difficulty drift |
| **Blueprint deviation** | How far the batch sits from the stated target split — rounding moves this on shorter papers |

Both are prototype quality signals. **Neither is a validated psychometric equating statistic.**

## Proctoring

Browser-level signals only:

- camera permission and a live presence preview (nothing is recorded, uploaded or analysed)
- tab visibility changes
- window focus loss
- fullscreen exit
- blocked copy attempts

Each signal is timestamped into a proctoring log shown on the results page and in the admin
analytics table. **No claim is made that cheating can be detected from eye or face movement.**
Prototype proctoring only — production deployments would require validated privacy, security,
accessibility, and anti-cheating systems.

## Normalisation

Equivalent variants can still show small differences in observed difficulty. The results page shows
an illustrative adjustment:

```
raw score ÷ variant difficulty index = illustrative normalised score
```

where the difficulty index is the paper's mean item difficulty over the batch mean. This is a
teaching device for the product concept. **It is not a defensible real-world normalisation
algorithm** — genuine equating uses item response theory, anchor items, and live candidate response
data.

---

## What is real and what is simulated

**Real in this prototype**

- the concept bank and all formulations (hand-authored for the project)
- variant assembly, seeded shuffling, and answer-key scoring
- coverage, difficulty and equivalence calculations — computed from the actual generated papers
- the full exam sitting: timer, navigator, mark-for-review, submission, scoring, review
- proctoring signals, which are genuine browser events

**Simulated**

- the "AI generation" sequence on the admin dashboard is a staged log; formulations are curated,
  not model-generated at runtime
- item difficulty values are hand-assigned, not calibrated from response data
- the 1,250-candidate cohort and its per-variant averages on the analytics page
- the seeded rows in the flagged-events table (your own session is added live)

## Current limitations

- The bank holds 20 concepts and 100 formulations. A real session needs thousands of calibrated
  items, so paper length is capped at 20 questions here.
- Difficulty is a hand-assigned scalar, not an IRT parameter.
- No authentication, no persistence beyond `localStorage`, no server, no result integrity controls.
- Proctoring is client-side and trivially bypassable; nothing here is tamper-resistant.
- Accessibility has been considered (keyboard focus, reduced motion, contrast) but not audited.

## Future improvements

- Model-assisted formulation drafting with mandatory subject-expert review before an item enters
  the bank
- IRT-based calibration and proper equating designs with anchor items
- Server-side paper assembly and delivery so the answer key never reaches the client
- Item exposure control across sessions
- Independent security review, privacy impact assessment, and accessibility conformance testing

---

## Project structure

```
src/
  data/questionBank.js   concepts, formulations, blueprint
  lib/engine.js          seeded RNG, paper assembly, equivalence, normalisation
  lib/store.js           localStorage demo state
  components/            shell, shared UI, concept lattice, pipeline
  pages/                 Landing, Admin, Variants, Exam, Results, Analytics
```

Stack: React 18, Vite 5, Tailwind CSS 3, lucide-react, recharts. JavaScript, no TypeScript.

---

This prototype demonstrates the product architecture and user experience. Production deployment
would require validated psychometric models, secure infrastructure, privacy safeguards,
accessibility testing, independent security audits, and regulatory compliance.
