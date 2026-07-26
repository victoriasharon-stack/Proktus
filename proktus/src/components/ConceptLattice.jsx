import { useState } from 'react';
import { CONCEPTS } from '../data/questionBank';
import { VARIANT_LABELS } from '../lib/engine';
import { SUBJECT_COLOR } from './UI';

const PICKS = ['PHY-01', 'CHE-02', 'BIO-03', 'PHY-05', 'BIO-10'];

export default function ConceptLattice() {
  const options = PICKS.map((id) => CONCEPTS.find((c) => c.id === id)).filter(Boolean);
  const [active, setActive] = useState(options[0].id);
  const concept = options.find((c) => c.id === active);

  return (
    <div className="panel overflow-hidden">
      <div className="hair flex flex-wrap items-center gap-2 px-5 py-3">
        <span className="eyebrow mr-2">Pick a concept</span>
        {options.map((c) => (
          <button
            key={c.id}
            onClick={() => setActive(c.id)}
            className={`rounded-sm border px-2.5 py-1 font-mono text-[11px] transition-colors ${
              c.id === active
                ? 'border-blue/70 bg-blueDim text-paper'
                : 'border-line text-mute hover:border-line2 hover:text-paper'
            }`}
          >
            {c.id}
          </button>
        ))}
      </div>

      <div className="grid gap-6 p-5 lg:grid-cols-[300px_1fr]">
        <div className="lg:border-r lg:border-line lg:pr-6">
          <span
            className="chip"
            style={{ color: SUBJECT_COLOR[concept.subject], borderColor: `${SUBJECT_COLOR[concept.subject]}55` }}
          >
            {concept.subject}
          </span>
          <p className="mt-3 font-display text-[19px] leading-snug">{concept.topic}</p>
          <p className="mt-2 text-[13px] leading-relaxed text-mute">{concept.concept}</p>
          <dl className="mt-5 space-y-2 font-mono text-[11px] text-mute">
            <div className="flex justify-between border-b border-line pb-2">
              <dt>Difficulty band</dt>
              <dd className="text-paper">{concept.difficulty}</dd>
            </div>
            <div className="flex justify-between border-b border-line pb-2">
              <dt>Formulations held</dt>
              <dd className="text-paper">{concept.forms.length}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Appears in</dt>
              <dd className="text-paper">every variant</dd>
            </div>
          </dl>
        </div>

        <ol className="space-y-2.5">
          {concept.forms.map((f, i) => (
            <li
              key={i}
              className="group flex gap-3 rounded border border-line bg-slab p-3.5 transition-colors hover:border-line2"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-blueDim font-mono text-[11px] text-blue">
                {VARIANT_LABELS[i]}
              </span>
              <div>
                <p className="text-[13.5px] leading-relaxed text-paper/95">{f.q}</p>
                <p className="mt-1.5 font-mono text-[10.5px] text-mute">
                  answer · {f.o[f.a]}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <p className="hair border-b-0 border-t border-line bg-slab/50 px-5 py-3 text-[12.5px] text-mute">
        Same concept, same difficulty band, five different papers. A student glancing at the next
        screen sees a question they are not being asked.
      </p>
    </div>
  );
}
