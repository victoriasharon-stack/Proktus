import { Info } from 'lucide-react';

export function SectionHead({ eyebrow, title, note, right }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h2 className="font-display text-[26px] leading-tight text-paper sm:text-[30px]">{title}</h2>
        {note && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mute">{note}</p>}
      </div>
      {right}
    </div>
  );
}

export function Stat({ label, value, sub, tone = 'default' }) {
  const tones = {
    default: 'text-paper',
    blue: 'text-blue',
    ok: 'text-ok',
    warn: 'text-warn',
    bad: 'text-bad'
  };
  return (
    <div className="panel-flat p-4">
      <p className="eyebrow">{label}</p>
      <p className={`mt-2 font-display text-[28px] leading-none ${tones[tone]}`}>{value}</p>
      {sub && <p className="mt-2 font-mono text-[11px] text-mute">{sub}</p>}
    </div>
  );
}

export function Bar({ segments, height = 8 }) {
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  return (
    <div className="flex w-full overflow-hidden rounded-sm bg-raise" style={{ height }}>
      {segments.map((s) => (
        <div
          key={s.key}
          title={`${s.key}: ${s.value}`}
          style={{ width: `${(s.value / total) * 100}%`, background: s.color }}
        />
      ))}
    </div>
  );
}

export function Note({ children }) {
  return (
    <div className="flex items-start gap-2.5 rounded border border-warn/25 bg-warn/[0.06] px-3.5 py-3">
      <Info size={15} className="mt-0.5 shrink-0 text-warn" />
      <p className="text-[13px] leading-relaxed text-warn/90">{children}</p>
    </div>
  );
}

export const SUBJECT_COLOR = {
  Physics: '#4C8DFF',
  Chemistry: '#43C59E',
  Biology: '#B48CF2'
};

export const DIFF_COLOR = {
  Easy: '#43C59E',
  Medium: '#4C8DFF',
  Hard: '#E3A84C'
};
