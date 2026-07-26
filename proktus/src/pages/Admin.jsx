import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Loader2, Sparkles, RotateCcw, ArrowRight } from 'lucide-react';
import { useDemo } from '../App';
import { SectionHead, Bar, Note, SUBJECT_COLOR, DIFF_COLOR } from '../components/UI';
import { GENERATION_STEPS, equivalenceScores } from '../lib/engine';
import { BANK_STATS, BLUEPRINT } from '../data/questionBank';

export default function Admin() {
  const { state, papers, update, clear, generated } = useDemo();
  const [size, setSize] = useState(state.paperSize);
  const [step, setStep] = useState(generated ? GENERATION_STEPS.length : -1);
  const [running, setRunning] = useState(false);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function generate() {
    setRunning(true);
    setStep(0);
    timers.current.forEach(clearTimeout);
    timers.current = GENERATION_STEPS.map((_, i) =>
      setTimeout(() => {
        setStep(i + 1);
        if (i === GENERATION_STEPS.length - 1) {
          setRunning(false);
          update({ paperSize: size, variantCount: 5, generatedAt: new Date().toISOString() });
        }
      }, 380 * (i + 1))
    );
  }

  function reset() {
    timers.current.forEach(clearTimeout);
    setStep(-1);
    setRunning(false);
    clear();
    setSize(20);
  }

  const scores = equivalenceScores(papers);

  return (
    <div className="shell space-y-14">
      <SectionHead
        eyebrow="Admin demo"
        title="Examination setup"
        note="Define the blueprint once. Every generated variant is assembled against it, and any drift from the blueprint is reported rather than hidden."
        right={
          generated && (
            <button onClick={reset} className="btn-quiet">
              <RotateCcw size={15} /> Reset demo
            </button>
          )
        }
      />

      <section className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
        {/* Config */}
        <div className="panel p-6">
          <p className="eyebrow mb-5">Blueprint</p>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="eyebrow" htmlFor="exam">Examination</label>
              <input id="exam" className="field mt-2" defaultValue={BLUEPRINT.examName} readOnly />
            </div>
            <div>
              <label className="eyebrow" htmlFor="size">Questions per paper</label>
              <select
                id="size"
                className="field mt-2"
                value={size}
                disabled={running}
                onChange={(e) => setSize(Number(e.target.value))}
              >
                <option value={20}>20 — full concept map</option>
                <option value={12}>12 — short demo sitting</option>
              </select>
            </div>
            <div>
              <label className="eyebrow" htmlFor="variants">Variants</label>
              <input id="variants" className="field mt-2" value="5" readOnly />
            </div>
            <div>
              <label className="eyebrow" htmlFor="diff">Difficulty profile</label>
              <input id="diff" className="field mt-2" value="Balanced (20 / 60 / 20)" readOnly />
            </div>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="eyebrow mb-2.5">Subjects and weighting</p>
              <div className="space-y-2">
                {Object.entries(BLUEPRINT.subjectSplit).map(([s, v]) => (
                  <div key={s} className="flex items-center gap-3">
                    <span className="w-24 text-[13px]">{s}</span>
                    <div className="h-1.5 flex-1 rounded-sm bg-raise">
                      <div className="h-full rounded-sm" style={{ width: `${v}%`, background: SUBJECT_COLOR[s] }} />
                    </div>
                    <span className="w-10 text-right font-mono text-[11px] text-mute">{v}%</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="eyebrow mb-2.5">Syllabus scope</p>
              <div className="flex flex-wrap gap-2">
                {BLUEPRINT.syllabus.map((s) => (
                  <span key={s} className="chip">{s}</span>
                ))}
                <span className="chip">{BANK_STATS.topics} topics</span>
                <span className="chip">{BANK_STATS.concepts} concepts</span>
              </div>
              <p className="mt-3 text-[12.5px] leading-relaxed text-mute">
                The prototype bank holds {BANK_STATS.formulations} authored formulations across{' '}
                {BANK_STATS.concepts} concepts. A live deployment would draw on a far larger
                calibrated item pool.
              </p>
            </div>
          </div>

          <button onClick={generate} disabled={running} className="btn-primary mt-7 w-full py-3">
            {running ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
            {running ? 'Generating…' : 'Generate 5 equivalent papers'}
          </button>
        </div>

        {/* Generation log */}
        <div className="panel p-6">
          <p className="eyebrow mb-5">Generation log</p>
          {step < 0 ? (
            <p className="text-[13px] leading-relaxed text-mute">
              Nothing generated yet. Run the generator to build the papers and unlock the
              equivalence report.
            </p>
          ) : (
            <ol className="space-y-2.5 font-mono text-[12.5px]">
              {GENERATION_STEPS.map((s, i) => {
                const done = step > i;
                const active = step === i;
                return (
                  <li
                    key={s}
                    className={`flex items-center gap-2.5 ${
                      done ? 'text-paper' : active ? 'text-blue' : 'text-mute/50'
                    }`}
                  >
                    {done ? (
                      <Check size={14} className="text-ok" />
                    ) : active ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <span className="h-[14px] w-[14px] rounded-sm border border-line" />
                    )}
                    {s}
                  </li>
                );
              })}
            </ol>
          )}

          {generated && !running && (
            <div className="rise mt-6 rounded border border-ok/30 bg-ok/[0.06] p-4">
              <p className="font-display text-[20px] text-ok">5 variants generated</p>
              <p className="mt-1 font-mono text-[11px] text-mute">
                {papers[0].questions.length} questions each · seeded and reproducible
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link to="/variants" className="btn-ghost py-2 text-[13px]">
                  Open equivalence report <ArrowRight size={14} />
                </Link>
                <Link to="/exam" className="btn-quiet py-2 text-[13px]">Run a student sitting</Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {generated && (
        <section>
          <SectionHead eyebrow="Output" title="Generated papers" />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {papers.map((p, i) => {
              const sc = scores[i];
              return (
                <article key={p.label} className="panel p-5">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-[22px]">Variant {p.label}</p>
                    <span className="chip border-blue/40 text-blue">{sc.score}% match</span>
                  </div>

                  <dl className="mt-4 space-y-2 font-mono text-[11.5px]">
                    <Row k="Questions" v={p.count} />
                    <Row k="Topics covered" v={p.topicCount} />
                    <Row k="Concepts covered" v={p.conceptCount} />
                    <Row k="Unique formulations" v={p.uniqueFormulations} />
                    <Row k="Mean item difficulty" v={p.meanDifficulty.toFixed(3)} />
                  </dl>

                  <p className="eyebrow mt-5 mb-2">Subject mix</p>
                  <Bar
                    segments={Object.entries(p.subjects).map(([k, v]) => ({
                      key: k, value: v, color: SUBJECT_COLOR[k]
                    }))}
                  />
                  <p className="eyebrow mt-4 mb-2">Difficulty mix</p>
                  <Bar
                    segments={Object.entries(p.difficulty).map(([k, v]) => ({
                      key: k, value: v, color: DIFF_COLOR[k]
                    }))}
                  />
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10.5px] text-mute">
                    {Object.entries(p.difficulty).map(([k, v]) => (
                      <span key={k} className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: DIFF_COLOR[k] }} />
                        {k} {v}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-6">
            <Note>
              The match percentage is a prototype quality signal computed from blueprint deviation.
              It is not a statistically validated psychometric measurement of equivalence.
            </Note>
          </div>
        </section>
      )}
    </div>
  );
}

function Row({ k, v }) {
  return (
    <div className="flex justify-between border-b border-line pb-1.5 last:border-0">
      <dt className="text-mute">{k}</dt>
      <dd className="text-paper">{v}</dd>
    </div>
  );
}
