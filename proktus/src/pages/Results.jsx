import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, XCircle, MinusCircle, Scale } from 'lucide-react';
import { useDemo } from '../App';
import { SectionHead, Stat, Note, SUBJECT_COLOR } from '../components/UI';
import { difficultyIndex, normalisedScore } from '../lib/engine';

export default function Results() {
  const { state, papers } = useDemo();
  const attempt = state.lastAttempt;
  const [filter, setFilter] = useState('all');

  if (!attempt) {
    return (
      <div className="shell">
        <div className="panel p-10 text-center">
          <p className="font-display text-[24px]">No attempt recorded yet</p>
          <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-relaxed text-mute">
            Sit the demo examination and your result, proctoring log and normalisation breakdown
            will appear here.
          </p>
          <Link to="/exam" className="btn-primary mt-6">Start examination</Link>
        </div>
      </div>
    );
  }

  const total = attempt.graded.length;
  const correct = attempt.graded.filter((g) => g.status === 'correct').length;
  const wrong = attempt.graded.filter((g) => g.status === 'wrong').length;
  const blank = attempt.graded.filter((g) => g.status === 'blank').length;
  const pctScore = Math.round((correct / total) * 1000) / 10;

  const bySubject = {};
  attempt.graded.forEach((g) => {
    bySubject[g.subject] = bySubject[g.subject] || { correct: 0, total: 0 };
    bySubject[g.subject].total += 1;
    if (g.status === 'correct') bySubject[g.subject].correct += 1;
  });

  const paper = papers[attempt.variantIndex] || papers[0];
  const index = difficultyIndex(paper, papers);
  const normalised = normalisedScore(correct, index);

  const shown = attempt.graded.filter((g) => filter === 'all' || g.status === filter);

  return (
    <div className="shell space-y-14">
      <div>
        <span className="chip border-ok/40 text-ok">Examination submitted</span>
        <h1 className="mt-4 font-display text-[34px] leading-tight sm:text-[40px]">
          {correct} <span className="text-mute">/ {total}</span>
        </h1>
        <p className="mt-2 text-[14px] text-mute">
          {pctScore}% · variant {attempt.variant} · {attempt.auto ? 'auto-submitted at time out' : 'submitted by candidate'}
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Stat label="Correct" value={correct} tone="ok" />
        <Stat label="Incorrect" value={wrong} tone="bad" />
        <Stat label="Unanswered" value={blank} tone="warn" />
        <Stat label="Assigned variant" value={attempt.variant} tone="blue" sub="allocated at start" />
        <Stat
          label="Proctoring events"
          value={attempt.events.length}
          tone={attempt.events.length ? 'warn' : 'ok'}
          sub={attempt.events.length ? 'flagged for review' : 'clean session'}
        />
      </section>

      {/* subject breakdown */}
      <section>
        <SectionHead eyebrow="Performance" title="Subject breakdown" />
        <div className="grid gap-4 md:grid-cols-3">
          {Object.entries(bySubject).map(([s, v]) => (
            <div key={s} className="panel p-5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[13.5px]">
                  <span className="h-2 w-2 rounded-sm" style={{ background: SUBJECT_COLOR[s] }} />
                  {s}
                </span>
                <span className="font-mono text-[12px] text-mute">
                  {Math.round((v.correct / v.total) * 100)}%
                </span>
              </div>
              <p className="mt-3 font-display text-[28px] leading-none">
                {v.correct} <span className="text-[18px] text-mute">/ {v.total}</span>
              </p>
              <div className="mt-4 h-1.5 rounded-sm bg-raise">
                <div
                  className="h-full rounded-sm"
                  style={{ width: `${(v.correct / v.total) * 100}%`, background: SUBJECT_COLOR[s] }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* normalisation */}
      <section>
        <SectionHead
          eyebrow="Equating"
          title="Variant normalisation"
          note="Because equivalent variants can still produce small differences in observed difficulty, large-scale examinations may require statistical equating or normalisation based on validated psychometric methods."
        />
        <div className="panel grid gap-px overflow-hidden bg-line sm:grid-cols-3">
          <div className="bg-panel p-5">
            <p className="eyebrow">Raw score</p>
            <p className="mt-2 font-display text-[30px] leading-none">{correct} / {total}</p>
          </div>
          <div className="bg-panel p-5">
            <p className="eyebrow">Variant difficulty index</p>
            <p className="mt-2 font-display text-[30px] leading-none text-blue">{index.toFixed(3)}</p>
            <p className="mt-2 font-mono text-[11px] text-mute">
              paper {attempt.variant} against the batch mean
            </p>
          </div>
          <div className="bg-panel p-5">
            <p className="eyebrow">Illustrative normalised score</p>
            <p className="mt-2 font-display text-[30px] leading-none text-ok">{normalised.toFixed(1)}</p>
            <p className="mt-2 flex items-center gap-1.5 font-mono text-[11px] text-mute">
              <Scale size={12} /> raw ÷ difficulty index
            </p>
          </div>
        </div>
        <div className="mt-4">
          <Note>
            Illustrative prototype calculation only. Real equating uses item response theory, anchor
            items and live candidate response data — a single ratio like this would not be defensible
            in a public examination.
          </Note>
        </div>
      </section>

      {/* proctoring log */}
      <section>
        <SectionHead eyebrow="Session integrity" title="Proctoring log" />
        {attempt.events.length === 0 ? (
          <div className="panel p-6 text-[13.5px] text-mute">
            No proctoring events were recorded during this session.
          </div>
        ) : (
          <div className="panel divide-y divide-line">
            {attempt.events.map((e, i) => (
              <div key={i} className="flex flex-wrap items-center gap-3 px-5 py-3 text-[13px]">
                <span className="chip border-warn/40 text-warn">{e.type}</span>
                <span className="text-mute">{e.message}</span>
                <span className="ml-auto font-mono text-[11px] text-mute">
                  {new Date(e.at).toLocaleTimeString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* review */}
      <section>
        <SectionHead
          eyebrow="Review"
          title="Answer key and explanations"
          right={
            <div className="flex gap-1.5">
              {[
                ['all', 'All'],
                ['correct', 'Correct'],
                ['wrong', 'Incorrect'],
                ['blank', 'Unanswered']
              ].map(([k, l]) => (
                <button
                  key={k}
                  onClick={() => setFilter(k)}
                  className={`rounded-sm border px-2.5 py-1.5 text-[12px] transition-colors ${
                    filter === k ? 'border-blue/70 bg-blueDim text-paper' : 'border-line text-mute hover:text-paper'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          }
        />
        <div className="panel divide-y divide-line">
          {shown.length === 0 && (
            <p className="p-6 text-[13.5px] text-mute">Nothing in this category.</p>
          )}
          {shown.map((g, i) => {
            const Icon =
              g.status === 'correct' ? CheckCircle2 : g.status === 'wrong' ? XCircle : MinusCircle;
            const tone =
              g.status === 'correct' ? 'text-ok' : g.status === 'wrong' ? 'text-bad' : 'text-warn';
            return (
              <div key={i} className="p-4 sm:px-5">
                <div className="flex items-start gap-3">
                  <Icon size={16} className={`mt-1 shrink-0 ${tone}`} />
                  <div className="min-w-0">
                    <p className="font-mono text-[10.5px] text-mute">
                      {g.subject} · {g.topic} · {g.difficulty}
                    </p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed">{g.question}</p>
                    <p className="mt-2 font-mono text-[11.5px] text-mute">
                      your answer · {g.given ?? 'not answered'}
                    </p>
                    <p className="font-mono text-[11.5px] text-ok">correct · {g.correctAnswer}</p>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-mute">{g.explanation}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link to="/exam" className="btn-ghost">Sit another variant</Link>
        <Link to="/analytics" className="btn-quiet">View cohort analytics</Link>
      </div>
    </div>
  );
}
