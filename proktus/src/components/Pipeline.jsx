import {
  BookOpen, Cpu, GitBranch, Layers, Shuffle, Eye, Scale
} from 'lucide-react';

const STAGES = [
  { icon: BookOpen, title: 'Source material', body: 'Syllabus units and a curated concept map for Class 11 and 12.' },
  { icon: Cpu, title: 'Question generation', body: 'Multiple worded formulations authored against each concept.' },
  { icon: GitBranch, title: 'Difficulty and topic analysis', body: 'Every item is tagged with subject, topic, concept and difficulty band.' },
  { icon: Layers, title: 'Five equivalent variants', body: 'Papers assembled to the same blueprint, one formulation per concept.' },
  { icon: Shuffle, title: 'Randomised assignment', body: 'A variant is allocated to the candidate at the moment the exam starts.' },
  { icon: Eye, title: 'Proctored session', body: 'Browser-level focus, fullscreen and camera-presence signals are logged.' },
  { icon: Scale, title: 'Normalised results', body: 'Raw scores reported alongside an illustrative variant adjustment.' }
];

export default function Pipeline() {
  return (
    <ol className="relative space-y-0">
      {STAGES.map((s, i) => {
        const Icon = s.icon;
        return (
          <li key={s.title} className="relative flex gap-5 pb-7 last:pb-0">
            {i < STAGES.length - 1 && (
              <span className="absolute left-[19px] top-10 h-[calc(100%-2.5rem)] w-px bg-line" />
            )}
            <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded border border-line bg-slab">
              <Icon size={17} className="text-blue" />
            </span>
            <div className="pt-1.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
                Stage {String(i + 1).padStart(2, '0')}
              </p>
              <p className="mt-1 font-display text-[18px] leading-tight">{s.title}</p>
              <p className="mt-1 max-w-md text-[13px] leading-relaxed text-mute">{s.body}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
