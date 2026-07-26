import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { useDemo } from '../App';
import { SectionHead, Note, SUBJECT_COLOR, DIFF_COLOR } from '../components/UI';
import { equivalenceScores, VARIANT_LABELS, selectConcepts } from '../lib/engine';
import { BLUEPRINT } from '../data/questionBank';

export default function Variants() {
  const { papers, generated } = useDemo();
  const [open, setOpen] = useState('A');
  const [concept, setConcept] = useState(null);

  const scores = equivalenceScores(papers);
  const paper = papers.find((p) => p.label === open);
  const concepts = selectConcepts(papers[0].questions.length);

  if (!generated) {
    return (
      <div className="shell">
        <div className="panel p-10 text-center">
          <p className="font-display text-[24px]">No papers generated yet</p>
          <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-relaxed text-mute">
            Run the generator in the admin dashboard to build five variants, then come back here to
            compare their coverage.
          </p>
          <Link to="/admin" className="btn-primary mt-6">Open admin dashboard</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="shell space-y-14">
      <SectionHead
        eyebrow="Equivalence engine"
        title="Variant equivalence analysis"
        note="Two separate things are reported. The equivalence score measures how close each paper sits to the others in the same batch — coverage is identical by construction, so the residual gap comes from mean item difficulty. The blueprint deviation measures how close the batch as a whole sits to the stated target split, which rounding can shift on shorter papers."
      />

      {/* Comparison table */}
      <section className="panel overflow-hidden">
        <div className="overflow-x-auto scroll-thin">
          <table className="w-full min-w-[620px] text-[13px]">
            <thead>
              <tr className="hair bg-slab/60 text-left">
                <th className="px-5 py-3 font-normal text-mute">Measure</th>
                <th className="px-3 py-3 font-normal text-mute">Target</th>
                {VARIANT_LABELS.map((l) => (
                  <th key={l} className="px-3 py-3 text-center font-mono text-[12px] text-paper">{l}</th>
                ))}
              </tr>
            </thead>
            <tbody className="font-mono text-[12.5px]">
              <Group label="Subject coverage" />
              {Object.keys(BLUEPRINT.subjectSplit).map((s) => (
                <tr key={s} className="border-b border-line/60">
                  <td className="px-5 py-2.5">
                    <span className="flex items-center gap-2 font-sans text-[13px]">
                      <span className="h-2 w-2 rounded-sm" style={{ background: SUBJECT_COLOR[s] }} />
                      {s}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-mute">{BLUEPRINT.subjectSplit[s]}%</td>
                  {papers.map((p) => (
                    <td key={p.label} className="px-3 py-2.5 text-center">{(p.subjectPct[s] || 0).toFixed(0)}%</td>
                  ))}
                </tr>
              ))}

              <Group label="Difficulty distribution" />
              {Object.keys(BLUEPRINT.difficultySplit).map((d) => (
                <tr key={d} className="border-b border-line/60">
                  <td className="px-5 py-2.5">
                    <span className="flex items-center gap-2 font-sans text-[13px]">
                      <span className="h-2 w-2 rounded-sm" style={{ background: DIFF_COLOR[d] }} />
                      {d}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-mute">{BLUEPRINT.difficultySplit[d]}%</td>
                  {papers.map((p) => (
                    <td key={p.label} className="px-3 py-2.5 text-center">{(p.difficultyPct[d] || 0).toFixed(0)}%</td>
                  ))}
                </tr>
              ))}

              <Group label="Structure" />
              <Line label="Questions" target="—" values={papers.map((p) => p.count)} />
              <Line label="Concepts covered" target={concepts.length} values={papers.map((p) => p.conceptCount)} />
              <Line label="Mean item difficulty" target="—" values={papers.map((p) => p.meanDifficulty.toFixed(3))} />
              <Line
                label="Blueprint deviation"
                target="≤ 16 pts"
                values={scores.map((s) => s.blueprintDev.toFixed(1))}
              />
              <Line
                label="Equivalence score"
                target="≥ 90%"
                values={scores.map((s) => `${s.score}%`)}
                strong
              />
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {scores.map((s) => (
          <div key={s.label} className="panel-flat p-4">
            <div className="flex items-center justify-between">
              <p className="font-display text-[18px]">Variant {s.label}</p>
              {s.pass ? (
                <CheckCircle2 size={16} className="text-ok" />
              ) : (
                <AlertTriangle size={16} className="text-warn" />
              )}
            </div>
            <p className="mt-3 font-display text-[30px] leading-none text-blue">{s.score}%</p>
            <p className="mt-2 font-mono text-[10.5px] text-mute">
              drift {s.drift >= 0 ? '+' : ''}{s.drift.toFixed(3)} · {s.pass ? 'consistency pass' : 'review'}
            </p>
          </div>
        ))}
      </div>

      <Note>
        Prototype metric. A production system would use item response theory and equating designs
        with anchor items and live response data before any two papers could be treated as
        interchangeable.
      </Note>

      {/* Paper preview */}
      <section>
        <SectionHead
          eyebrow="Inspect"
          title="Read the generated papers"
          note="Open a variant to see the exact items a candidate would receive, in the order they would receive them."
          right={
            <div className="flex gap-1.5">
              {papers.map((p) => (
                <button
                  key={p.label}
                  onClick={() => setOpen(p.label)}
                  className={`rounded-sm border px-3 py-1.5 font-mono text-[12px] transition-colors ${
                    p.label === open
                      ? 'border-blue/70 bg-blueDim text-paper'
                      : 'border-line text-mute hover:text-paper'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          }
        />

        <div className="panel divide-y divide-line">
          {paper.questions.map((q) => (
            <div key={q.id} className="p-4 sm:px-5">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] text-mute">
                <span className="text-paper">Q{q.number}</span>
                <span style={{ color: SUBJECT_COLOR[q.subject] }}>{q.subject}</span>
                <span>· {q.topic}</span>
                <span>· {q.difficulty}</span>
                <button
                  onClick={() => setConcept(concept === q.conceptId ? null : q.conceptId)}
                  className="ml-auto text-blue hover:underline"
                >
                  {concept === q.conceptId ? 'hide' : 'compare across variants'}
                </button>
              </div>
              <p className="mt-2 text-[13.5px] leading-relaxed">{q.question}</p>
              <p className="mt-1.5 font-mono text-[11px] text-mute">answer · {q.correctAnswer}</p>

              {concept === q.conceptId && (
                <div className="rise mt-3 space-y-2 rounded border border-line bg-slab p-3.5">
                  {papers.map((p) => {
                    const match = p.questions.find((x) => x.conceptId === q.conceptId);
                    return (
                      <div key={p.label} className="flex gap-3">
                        <span className="mt-0.5 font-mono text-[11px] text-blue">{p.label}</span>
                        <p className="text-[12.5px] leading-relaxed text-mute">{match.question}</p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Group({ label }) {
  return (
    <tr>
      <td colSpan={7} className="bg-slab/50 px-5 py-2 font-sans text-[10.5px] uppercase tracking-[0.16em] text-mute">
        {label}
      </td>
    </tr>
  );
}

function Line({ label, target, values, strong }) {
  return (
    <tr className="border-b border-line/60">
      <td className="px-5 py-2.5 font-sans text-[13px]">{label}</td>
      <td className="px-3 py-2.5 text-mute">{target}</td>
      {values.map((v, i) => (
        <td key={i} className={`px-3 py-2.5 text-center ${strong ? 'text-blue' : ''}`}>{v}</td>
      ))}
    </tr>
  );
}
