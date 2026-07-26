import { useMemo } from 'react';
import {
  BarChart, Bar as RBar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine
} from 'recharts';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { useDemo } from '../App';
import { SectionHead, Stat, Note } from '../components/UI';
import { equivalenceScores, difficultyIndex, rng } from '../lib/engine';

const COHORT = 1250;

export default function Analytics() {
  const { papers, state } = useDemo();
  const scores = equivalenceScores(papers);

  /* Simulated cohort. Deterministic, so the demo shows the same figures on every
     reload. Averages are nudged by each paper's difficulty index, which is the
     effect the normalisation step is meant to correct for. */
  const rows = useMemo(() => {
    const base = 67.4;
    return papers.map((p, i) => {
      const noise = (rng(`cohort-${p.label}`)() - 0.5) * 1.2;
      const idx = difficultyIndex(p, papers);
      const avg = base - (idx - 1) * 42 + noise;
      const sat = Math.round(COHORT / papers.length) + (i === 0 ? COHORT % papers.length : 0);
      return {
        variant: p.label,
        average: Math.round(avg * 10) / 10,
        index: idx,
        candidates: sat,
        meanDifficulty: p.meanDifficulty,
        equivalence: scores[i].score,
        pass: scores[i].pass
      };
    });
  }, [papers, scores]);

  const overall =
    Math.round((rows.reduce((s, r) => s + r.average * r.candidates, 0) / COHORT) * 10) / 10;

  const flagged = buildFlagged(state.lastAttempt);

  return (
    <div className="shell space-y-14">
      <SectionHead
        eyebrow="Admin analytics"
        title="Session results"
        note="Cohort figures on this page are simulated demonstration data for a single prototype session. Your own attempt, if you have sat the demo, appears in the flagged events table below."
      />

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Candidates" value={COHORT.toLocaleString('en-IN')} sub="simulated cohort" />
        <Stat label="Average score" value={`${overall}%`} tone="blue" />
        <Stat label="Variants in session" value={papers.length} />
        <Stat
          label="Consistency checks"
          value={`${rows.filter((r) => r.pass).length} / ${rows.length}`}
          tone={rows.every((r) => r.pass) ? 'ok' : 'warn'}
        />
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <div className="panel p-5">
          <p className="eyebrow mb-5">Average score by variant</p>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={rows} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid stroke="#1F3355" vertical={false} />
                <XAxis dataKey="variant" stroke="#7D93B4" tickLine={false} axisLine={{ stroke: '#1F3355' }} fontSize={12} />
                <YAxis domain={[60, 74]} stroke="#7D93B4" tickLine={false} axisLine={false} fontSize={12} />
                <Tooltip
                  cursor={{ fill: 'rgba(76,141,255,0.07)' }}
                  contentStyle={{
                    background: '#0C1526', border: '1px solid #1F3355', borderRadius: 4, fontSize: 12
                  }}
                  labelStyle={{ color: '#E8EEF7' }}
                  formatter={(v, n) => [n === 'average' ? `${v}%` : v, n === 'average' ? 'Average' : n]}
                />
                <ReferenceLine y={overall} stroke="#43C59E" strokeDasharray="4 4" />
                <RBar dataKey="average" fill="#4C8DFF" radius={[2, 2, 0, 0]} maxBarSize={54} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-3 font-mono text-[11px] text-mute">
            dashed line · cohort mean {overall}%
          </p>
        </div>

        <div className="panel overflow-hidden">
          <p className="eyebrow px-5 py-4">Variant consistency check</p>
          <table className="w-full text-[13px]">
            <thead>
              <tr className="hair bg-slab/60 text-left font-mono text-[11px] text-mute">
                <th className="px-5 py-2 font-normal">Variant</th>
                <th className="px-3 py-2 font-normal">Avg</th>
                <th className="px-3 py-2 font-normal">Index</th>
                <th className="px-3 py-2 font-normal">Status</th>
              </tr>
            </thead>
            <tbody className="font-mono text-[12.5px]">
              {rows.map((r) => (
                <tr key={r.variant} className="border-b border-line/60 last:border-0">
                  <td className="px-5 py-3 text-paper">{r.variant}</td>
                  <td className="px-3 py-3">{r.average}%</td>
                  <td className="px-3 py-3 text-mute">{r.index.toFixed(3)}</td>
                  <td className="px-3 py-3">
                    <span className={`inline-flex items-center gap-1.5 ${r.pass ? 'text-ok' : 'text-warn'}`}>
                      {r.pass ? <CheckCircle2 size={13} /> : <AlertTriangle size={13} />}
                      {r.pass ? 'PASS' : 'REVIEW'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="border-t border-line px-5 py-3 text-[12px] leading-relaxed text-mute">
            A variant passes when its blueprint deviation and difficulty drift stay inside the
            prototype thresholds set in the equivalence engine.
          </p>
        </div>
      </section>

      <section>
        <SectionHead eyebrow="Integrity" title="Flagged proctoring events" />
        <div className="panel overflow-x-auto scroll-thin">
          <table className="w-full min-w-[560px] text-[13px]">
            <thead>
              <tr className="hair bg-slab/60 text-left font-mono text-[11px] text-mute">
                <th className="px-5 py-2.5 font-normal">Candidate</th>
                <th className="px-3 py-2.5 font-normal">Variant</th>
                <th className="px-3 py-2.5 font-normal">Signal</th>
                <th className="px-3 py-2.5 font-normal">Events</th>
                <th className="px-3 py-2.5 font-normal">Action</th>
              </tr>
            </thead>
            <tbody className="font-mono text-[12.5px]">
              {flagged.map((f) => (
                <tr key={f.id} className="border-b border-line/60 last:border-0">
                  <td className="px-5 py-3 text-paper">{f.id}</td>
                  <td className="px-3 py-3">{f.variant}</td>
                  <td className="px-3 py-3 text-mute">{f.signal}</td>
                  <td className="px-3 py-3">
                    <span className={f.count > 2 ? 'text-bad' : 'text-warn'}>{f.count}</span>
                  </td>
                  <td className="px-3 py-3 text-mute">{f.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4">
          <Note>
            Flags are browser-level signals only: lost focus, exited fullscreen, blocked copy,
            camera permission. They indicate sessions worth a human look, not proof of misconduct.
          </Note>
        </div>
      </section>
    </div>
  );
}

function buildFlagged(attempt) {
  const seeded = [
    { id: 'CND-10428', variant: 'B', signal: 'Window lost focus', count: 3, action: 'Escalated' },
    { id: 'CND-10731', variant: 'D', signal: 'Fullscreen exited', count: 1, action: 'Logged' },
    { id: 'CND-11095', variant: 'A', signal: 'Camera permission denied', count: 1, action: 'Under review' },
    { id: 'CND-11340', variant: 'E', signal: 'Copy attempt blocked', count: 2, action: 'Logged' }
  ];
  if (attempt && attempt.events.length) {
    seeded.unshift({
      id: 'YOU — demo session',
      variant: attempt.variant,
      signal: attempt.events[attempt.events.length - 1].message.replace('Warning: ', ''),
      count: attempt.events.length,
      action: 'Under review'
    });
  }
  return seeded;
}
