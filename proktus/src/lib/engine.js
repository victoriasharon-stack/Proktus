import { CONCEPTS, BLUEPRINT } from '../data/questionBank';

export const VARIANT_LABELS = ['A', 'B', 'C', 'D', 'E'];

/* ------------------------------------------------------------------ *
 * Deterministic pseudo-random generator.
 * A seeded RNG means a variant can be rebuilt exactly from its label,
 * which is what makes the papers auditable after the exam.
 * ------------------------------------------------------------------ */
export function rng(seed) {
  let s = 0;
  const key = String(seed);
  for (let i = 0; i < key.length; i++) s = (s * 31 + key.charCodeAt(i)) >>> 0;
  s = s || 1;
  return function next() {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5;  s >>>= 0;
    return s / 4294967296;
  };
}

function shuffle(arr, next) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ------------------------------------------------------------------ *
 * Paper construction
 *
 * Every variant walks the SAME ordered list of concepts, so subject,
 * topic, concept and difficulty coverage are identical by construction.
 * What changes is (1) which of the five formulations of each concept is
 * used, (2) the order the items appear in, and (3) the order of options.
 * ------------------------------------------------------------------ */
/**
 * Largest-remainder apportionment: turns a percentage blueprint into whole
 * question counts that still add up to the requested paper length.
 */
function apportion(total, split) {
  const keys = Object.keys(split);
  const exact = keys.map((k) => (split[k] / 100) * total);
  const counts = exact.map(Math.floor);
  let left = total - counts.reduce((a, b) => a + b, 0);
  const order = exact
    .map((v, i) => ({ i, frac: v - Math.floor(v) }))
    .sort((a, b) => b.frac - a.frac);
  let p = 0;
  while (left > 0) {
    counts[order[p % order.length].i] += 1;
    left--;
    p++;
  }
  return Object.fromEntries(keys.map((k, i) => [k, counts[i]]));
}

/**
 * Choose which concepts go into a paper of the requested length while holding
 * the subject split, and within each subject the difficulty split, as close to
 * the blueprint as the bank allows. Every variant uses this same selection, so
 * coverage differences between variants stay at zero by construction.
 */
export function selectConcepts(size = CONCEPTS.length) {
  if (size >= CONCEPTS.length) return CONCEPTS;
  const perSubject = apportion(size, BLUEPRINT.subjectSplit);
  const chosen = [];

  Object.entries(perSubject).forEach(([subject, want]) => {
    const pool = CONCEPTS.filter((c) => c.subject === subject);
    const perBand = apportion(want, BLUEPRINT.difficultySplit);
    Object.entries(perBand).forEach(([band, n]) => {
      chosen.push(...pool.filter((c) => c.difficulty === band).slice(0, n));
    });
    // top up if a band ran short in the bank
    for (const c of pool) {
      if (chosen.filter((x) => x.subject === subject).length >= want) break;
      if (!chosen.includes(c)) chosen.push(c);
    }
  });

  /* Repair pass: rounding inside each subject can push the paper away from the
     global difficulty budget. Swap items within a subject — which leaves the
     subject split untouched — until the band counts match the budget or no
     further swap is possible. */
  const budget = apportion(size, BLUEPRINT.difficultySplit);
  const bands = Object.keys(BLUEPRINT.difficultySplit);
  for (let guard = 0; guard < 20; guard++) {
    const have = Object.fromEntries(
      bands.map((b) => [b, chosen.filter((c) => c.difficulty === b).length])
    );
    const over = bands.find((b) => have[b] > budget[b]);
    const under = bands.find((b) => have[b] < budget[b]);
    if (!over || !under) break;

    const drop = chosen.find(
      (c) =>
        c.difficulty === over &&
        CONCEPTS.some(
          (x) => x.subject === c.subject && x.difficulty === under && !chosen.includes(x)
        )
    );
    if (!drop) break;
    const add = CONCEPTS.find(
      (x) => x.subject === drop.subject && x.difficulty === under && !chosen.includes(x)
    );
    chosen.splice(chosen.indexOf(drop), 1, add);
  }

  return CONCEPTS.filter((c) => chosen.includes(c));
}

export function buildVariant(label, variantIndex, size = CONCEPTS.length) {
  const next = rng(`proktus-${label}`);
  const concepts = selectConcepts(size);

  const items = concepts.map((c, ci) => {
    const formIndex = (ci + variantIndex) % c.forms.length;
    const f = c.forms[formIndex];
    const correctText = f.o[f.a];
    const options = shuffle(f.o, rng(`${label}-${c.id}-opt`));
    return {
      id: `${c.id}-${VARIANT_LABELS[formIndex] || formIndex}`,
      conceptId: c.id,
      subject: c.subject,
      topic: c.topic,
      concept: c.concept,
      difficulty: c.difficulty,
      question: f.q,
      options,
      correctAnswer: correctText,
      explanation: f.e,
      itemDifficulty: f.d,
      formulation: formIndex + 1
    };
  });

  const ordered = shuffle(items, next).map((q, i) => ({ ...q, number: i + 1 }));

  return {
    label,
    questions: ordered,
    ...analyse(ordered)
  };
}

export function generatePapers(size = CONCEPTS.length, count = 5) {
  return VARIANT_LABELS.slice(0, count).map((l, i) => buildVariant(l, i, size));
}

/* ------------------------------------------------------------------ *
 * Coverage + equivalence analysis
 * ------------------------------------------------------------------ */
function pct(part, whole) {
  return whole ? Math.round((part / whole) * 1000) / 10 : 0;
}

export function analyse(questions) {
  const n = questions.length;
  const subjects = {};
  const difficulty = { Easy: 0, Medium: 0, Hard: 0 };
  const topics = new Set();
  const concepts = new Set();

  questions.forEach((q) => {
    subjects[q.subject] = (subjects[q.subject] || 0) + 1;
    difficulty[q.difficulty] += 1;
    topics.add(q.topic);
    concepts.add(q.conceptId);
  });

  const subjectPct = {};
  Object.keys(subjects).forEach((s) => (subjectPct[s] = pct(subjects[s], n)));
  const difficultyPct = {};
  Object.keys(difficulty).forEach((d) => (difficultyPct[d] = pct(difficulty[d], n)));

  const meanDifficulty =
    questions.reduce((sum, q) => sum + q.itemDifficulty, 0) / (n || 1);

  return {
    count: n,
    subjects,
    subjectPct,
    difficulty,
    difficultyPct,
    topicCount: topics.size,
    conceptCount: concepts.size,
    uniqueFormulations: new Set(questions.map((q) => q.id)).size,
    meanDifficulty: Math.round(meanDifficulty * 1000) / 1000
  };
}

/**
 * Prototype equivalence score.
 * Blends three deviations against the blueprint: subject mix, difficulty mix
 * and mean item difficulty relative to the set of papers generated together.
 * This is an internal quality signal for the prototype, not a psychometric
 * equating statistic.
 */
export function equivalenceScores(papers) {
  const n = papers.length || 1;
  const grandMean = papers.reduce((s, p) => s + p.meanDifficulty, 0) / n;

  // Mean coverage profile of the batch — every paper is compared to this.
  const keysS = Object.keys(BLUEPRINT.subjectSplit);
  const keysD = Object.keys(BLUEPRINT.difficultySplit);
  const meanS = Object.fromEntries(
    keysS.map((k) => [k, papers.reduce((s, p) => s + (p.subjectPct[k] || 0), 0) / n])
  );
  const meanD = Object.fromEntries(
    keysD.map((k) => [k, papers.reduce((s, p) => s + (p.difficultyPct[k] || 0), 0) / n])
  );

  return papers.map((p) => {
    // (1) how far this paper sits from the other papers in the batch
    const coverageDev =
      keysS.reduce((s, k) => s + Math.abs((p.subjectPct[k] || 0) - meanS[k]), 0) +
      keysD.reduce((s, k) => s + Math.abs((p.difficultyPct[k] || 0) - meanD[k]), 0);
    const drift = p.meanDifficulty - grandMean;
    const score = Math.max(70, Math.min(99, Math.round(100 - coverageDev * 0.6 - Math.abs(drift) * 160)));

    // (2) how far the batch as a whole sits from the stated blueprint
    const subjectDev = keysS.reduce(
      (s, k) => s + Math.abs((p.subjectPct[k] || 0) - BLUEPRINT.subjectSplit[k]), 0
    );
    const diffDev = keysD.reduce(
      (s, k) => s + Math.abs((p.difficultyPct[k] || 0) - BLUEPRINT.difficultySplit[k]), 0
    );
    const blueprintDev = Math.round((subjectDev + diffDev) * 10) / 10;

    return {
      label: p.label,
      score,
      blueprintDev,
      subjectDev: Math.round(subjectDev * 10) / 10,
      diffDev: Math.round(diffDev * 10) / 10,
      drift: Math.round(drift * 1000) / 1000,
      pass: score >= 95 && blueprintDev <= 16
    };
  });
}

/** Illustrative difficulty index — a paper harder than the mean gets an index above 1. */
export function difficultyIndex(paper, papers) {
  const grandMean =
    papers.reduce((s, p) => s + p.meanDifficulty, 0) / (papers.length || 1);
  if (!grandMean) return 1;
  return Math.round((paper.meanDifficulty / grandMean) * 1000) / 1000;
}

/** Illustrative normalisation only — see the note shown beside it in the UI. */
export function normalisedScore(raw, index) {
  return Math.round((raw / index) * 10) / 10;
}

export const GENERATION_STEPS = [
  'Loading syllabus',
  'Indexing source material',
  'Mapping concepts',
  'Generating questions',
  'Classifying difficulty',
  'Checking topic coverage',
  'Creating equivalent variants',
  'Randomising question order',
  'Running consistency checks'
];
