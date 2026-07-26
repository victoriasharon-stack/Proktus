import { Link } from 'react-router-dom';
import { ArrowRight, LayoutDashboard, FileWarning, Copy, KeyRound } from 'lucide-react';
import ConceptLattice from '../components/ConceptLattice';
import Pipeline from '../components/Pipeline';
import { SectionHead, Note } from '../components/UI';
import { BANK_STATS } from '../data/questionBank';

const PROBLEMS = [
  {
    icon: FileWarning,
    title: 'One paper, one point of failure',
    body: 'When every candidate in the country sits the identical paper, a single leaked copy compromises the entire session.'
  },
  {
    icon: Copy,
    title: 'Neighbour copying is cheap',
    body: 'Identical question order means an answer glimpsed from the next terminal is immediately usable.'
  },
  {
    icon: KeyRound,
    title: 'Trust is hard to rebuild',
    body: 'Candidates who prepare for a year lose confidence in the result long before any investigation concludes.'
  }
];

export default function Landing() {
  return (
    <div className="shell space-y-24">
      {/* Hero */}
      <section className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div>
          <span className="chip">Assessment security · prototype</span>
          <h1 className="mt-5 font-display text-[40px] leading-[1.08] tracking-tight sm:text-[54px]">
            Exams should test preparation,
            <span className="block text-blue">not luck.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-mute">
            A secure, AI-assisted examination platform designed to make large-scale assessments more
            randomised, equitable, and resistant to question-paper leaks.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/exam" className="btn-primary">
              Try the demo <ArrowRight size={16} />
            </Link>
            <Link to="/admin" className="btn-ghost">
              <LayoutDashboard size={16} /> View admin dashboard
            </Link>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-px overflow-hidden rounded border border-line bg-line">
            {[
              ['Concepts mapped', BANK_STATS.concepts],
              ['Formulations written', BANK_STATS.formulations],
              ['Papers per session', 5]
            ].map(([k, v]) => (
              <div key={k} className="bg-slab px-4 py-4">
                <dd className="font-display text-[26px] leading-none text-paper">{v}</dd>
                <dt className="eyebrow mt-2">{k}</dt>
              </div>
            ))}
          </dl>
        </div>

        <ConceptLattice />
      </section>

      {/* Problem */}
      <section>
        <SectionHead
          eyebrow="The problem"
          title="Identical papers concentrate risk"
          note="Recent examination cycles in India have been disrupted by paper leaks and allegations of unfair access. The format itself contributes: one paper, printed or served identically to everyone, is the easiest possible thing to steal or to copy from."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {PROBLEMS.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.title} className="panel p-5">
                <Icon size={18} className="text-blue" />
                <p className="mt-3.5 font-display text-[18px] leading-tight">{p.title}</p>
                <p className="mt-2 text-[13px] leading-relaxed text-mute">{p.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Solution */}
      <section className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHead
            eyebrow="The approach"
            title="Concept-preserving variation"
            note="The point is not to shuffle question order. The bank stores concepts, and each concept carries several equivalent formulations that differ in wording, numbers, scenario or framing. A paper is assembled by choosing one formulation per concept, so five candidates sit five genuinely different papers built to the same blueprint."
          />
          <ul className="space-y-3 text-[13.5px] leading-relaxed text-mute">
            {[
              'Same subject split, topic list and concept coverage in every variant.',
              'Same difficulty band mix, tracked against a stated blueprint.',
              'Question order and answer-option order randomised per candidate.',
              'Variant assignment happens at exam start and is recorded with the attempt.'
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-blue" />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <Note>
              Proktus does not claim to be leak-proof. It reduces the value of a single leaked or
              copied paper and makes divergence between candidates measurable.
            </Note>
          </div>
        </div>

        <div className="panel p-6">
          <p className="eyebrow mb-6">How a session runs</p>
          <Pipeline />
        </div>
      </section>

      {/* Entry points */}
      <section>
        <SectionHead
          eyebrow="Demo mode"
          title="Two ways in"
          note="Authentication is deliberately out of scope for this prototype. Pick a role and the demo starts immediately."
        />
        <div className="grid gap-4 md:grid-cols-2">
          <Link to="/exam" className="panel group p-6 transition-colors hover:border-blue/60">
            <p className="eyebrow">Student demo</p>
            <p className="mt-2 font-display text-[22px]">Sit the examination</p>
            <p className="mt-2 text-[13px] leading-relaxed text-mute">
              A variant is assigned at random, the timer starts, and proctoring signals are logged
              until you submit.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-[13px] text-blue">
              Start <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
          <Link to="/admin" className="panel group p-6 transition-colors hover:border-blue/60">
            <p className="eyebrow">Admin demo</p>
            <p className="mt-2 font-display text-[22px]">Generate the papers</p>
            <p className="mt-2 text-[13px] leading-relaxed text-mute">
              Configure the blueprint, run the generation sequence, and inspect the equivalence
              report for all five variants.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-[13px] text-blue">
              Open dashboard <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
