import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Camera, CameraOff, Maximize2, Eye, Clock, Flag, ChevronLeft, ChevronRight,
  ShieldAlert, X, Play
} from 'lucide-react';
import { useDemo } from '../App';
import { Note, SectionHead } from '../components/UI';
import { rng } from '../lib/engine';
import { BLUEPRINT } from '../data/questionBank';

const DURATION_MIN = 30;

export default function Exam() {
  const { papers, state, update } = useDemo();
  const navigate = useNavigate();

  const [phase, setPhase] = useState('brief'); // brief | running
  const [variantIdx, setVariantIdx] = useState(null);
  const [answers, setAnswers] = useState({});
  const [flags, setFlags] = useState({});
  const [current, setCurrent] = useState(0);
  const [left, setLeft] = useState(DURATION_MIN * 60);
  const [events, setEvents] = useState([]);
  const [alert, setAlert] = useState(null);
  const [camera, setCamera] = useState('off'); // off | on | denied
  const [fs, setFs] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const shellRef = useRef(null);
  const paper = variantIdx === null ? null : papers[variantIdx];

  const startedAt = useRef(0);

  const logEvent = useCallback((type, message) => {
    // short grace window: the camera and fullscreen prompts themselves steal
    // focus, and flagging that would be a false positive
    if (Date.now() - startedAt.current < 2500) return;
    setEvents((e) => [...e, { type, message, at: new Date().toISOString() }]);
    setAlert(message);
    setTimeout(() => setAlert(null), 4000);
  }, []);

  /* ---------------- proctoring signals ---------------- */
  useEffect(() => {
    if (phase !== 'running') return;

    const onVisibility = () => {
      if (document.hidden) logEvent('tab', 'Warning: exam window lost focus');
    };
    const onBlur = () => logEvent('blur', 'Warning: exam window lost focus');
    const onFsChange = () => {
      const active = Boolean(document.fullscreenElement);
      setFs(active);
      if (!active) logEvent('fullscreen', 'Warning: fullscreen mode exited');
    };
    const onCopy = (e) => {
      e.preventDefault();
      logEvent('copy', 'Warning: copy blocked during the examination');
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onBlur);
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('copy', onCopy);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('copy', onCopy);
    };
  }, [phase, logEvent]);

  /* ---------------- timer ---------------- */
  useEffect(() => {
    if (phase !== 'running') return;
    const t = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => {
    if (phase === 'running' && left === 0) submit(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left, phase]);

  /* ---------------- camera cleanup ---------------- */
  useEffect(() => () => stopCamera(), []);

  function stopCamera() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  }

  useEffect(() => {
    if (camera === 'on' && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [camera, phase]);

  async function start() {
    const idx = Math.floor(rng(`assign-${Date.now()}`)() * papers.length);
    startedAt.current = Date.now();
    setVariantIdx(idx);
    setPhase('running');
    setLeft(DURATION_MIN * 60);

    // fullscreen first: it must happen inside the click gesture
    try {
      const el = document.documentElement;
      if (el.requestFullscreen) {
        await el.requestFullscreen();
        setFs(true);
      }
    } catch {
      /* refused — the session continues and the status panel reports it honestly */
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      streamRef.current = stream;
      setCamera('on');
    } catch {
      setCamera('denied');
      setEvents((e) => [
        ...e,
        { type: 'camera', message: 'Camera permission not granted', at: new Date().toISOString() }
      ]);
    }
    startedAt.current = Date.now();
  }

  function submit(auto = false) {
    const graded = paper.questions.map((q) => {
      const given = answers[q.id];
      return {
        id: q.id,
        subject: q.subject,
        topic: q.topic,
        difficulty: q.difficulty,
        question: q.question,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        given: given ?? null,
        status: given == null ? 'blank' : given === q.correctAnswer ? 'correct' : 'wrong'
      };
    });

    const attempt = {
      variant: paper.label,
      variantIndex: variantIdx,
      submittedAt: new Date().toISOString(),
      auto,
      timeUsed: DURATION_MIN * 60 - left,
      graded,
      events
    };

    update({ lastAttempt: attempt, attempts: [...(state.attempts || []), attempt].slice(-10) });
    stopCamera();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    navigate('/results');
  }

  const answered = Object.keys(answers).length;
  const mmss = useMemo(() => {
    const m = String(Math.floor(left / 60)).padStart(2, '0');
    const s = String(left % 60).padStart(2, '0');
    return `${m}:${s}`;
  }, [left]);

  /* ---------------- pre-exam brief ---------------- */
  if (phase === 'brief') {
    return (
      <div className="shell max-w-3xl space-y-8">
        <SectionHead
          eyebrow="Student demo"
          title="Before you begin"
          note="No sign-in is required. A variant will be allocated automatically when the examination starts."
        />
        <div className="panel divide-y divide-line">
          <Field k="Examination" v={BLUEPRINT.examName} />
          <Field k="Assigned variant" v="Allocated at start" mono />
          <Field k="Questions" v={papers[0].questions.length} mono />
          <Field k="Duration" v={`${DURATION_MIN} minutes`} mono />
          <Field k="Marking" v="One mark per correct answer · no negative marking in this demo" />
          <Field k="Navigation" v="Move freely between questions, flag any question for review" />
        </div>

        <div className="panel p-5">
          <p className="eyebrow mb-3">The session will request</p>
          <ul className="space-y-2 text-[13px] text-mute">
            <li className="flex gap-2.5"><Camera size={15} className="mt-0.5 text-blue" /> Camera access, to show a presence indicator. Nothing is recorded, uploaded or analysed.</li>
            <li className="flex gap-2.5"><Maximize2 size={15} className="mt-0.5 text-blue" /> Fullscreen mode. Leaving fullscreen is logged as a proctoring event.</li>
            <li className="flex gap-2.5"><Eye size={15} className="mt-0.5 text-blue" /> Focus monitoring. Switching tabs or windows is logged.</li>
          </ul>
          <p className="mt-4 text-[12.5px] text-mute">
            Declining camera access does not block the demo — the session records it and continues.
          </p>
        </div>

        <Note>
          Prototype proctoring only — production deployments would require validated privacy,
          security, accessibility, and anti-cheating systems.
        </Note>

        <button onClick={start} className="btn-primary w-full py-3.5 text-[15px]">
          <Play size={16} /> Start examination
        </button>
      </div>
    );
  }

  /* ---------------- exam ---------------- */
  const q = paper.questions[current];

  return (
    <div ref={shellRef} className="bg-ink">
      <div className="shell space-y-5">
        {alert && (
          <div className="rise fixed left-1/2 top-4 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded border border-warn/50 bg-warn/15 px-4 py-2.5 text-[13px] text-warn backdrop-blur">
            <ShieldAlert size={16} /> {alert}
          </div>
        )}

        {/* status bar */}
        <div className="panel flex flex-wrap items-center gap-x-6 gap-y-3 px-5 py-3">
          <div>
            <p className="eyebrow">Examination</p>
            <p className="text-[13.5px]">{BLUEPRINT.examName}</p>
          </div>
          <div className="ml-auto flex items-center gap-2.5 font-mono text-[13px]">
            <Clock size={15} className={left < 120 ? 'text-bad' : 'text-blue'} />
            <span className={left < 120 ? 'text-bad' : ''}>{mmss}</span>
          </div>
          <button onClick={() => setConfirming(true)} className="btn-primary py-2 text-[13px]">
            Submit examination
          </button>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
          {/* question */}
          <div className="panel p-5 sm:p-7">
            <div className="flex items-center justify-between">
              <p className="eyebrow">Question {q.number} of {paper.questions.length}</p>
              <button
                onClick={() => setFlags((f) => ({ ...f, [q.id]: !f[q.id] }))}
                className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-[12px] transition-colors ${
                  flags[q.id] ? 'border-warn/60 bg-warn/10 text-warn' : 'border-line text-mute hover:text-paper'
                }`}
              >
                <Flag size={13} /> {flags[q.id] ? 'Marked for review' : 'Mark for review'}
              </button>
            </div>

            <p className="mt-5 font-display text-[21px] leading-snug sm:text-[23px]">{q.question}</p>

            <div className="mt-6 space-y-2.5">
              {q.options.map((opt, i) => {
                const picked = answers[q.id] === opt;
                return (
                  <button
                    key={opt}
                    onClick={() => setAnswers((a) => ({ ...a, [q.id]: opt }))}
                    className={`flex w-full items-start gap-3.5 rounded border px-4 py-3 text-left transition-colors ${
                      picked
                        ? 'border-blue bg-blueDim/70'
                        : 'border-line bg-slab hover:border-line2'
                    }`}
                  >
                    <span
                      className={`mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-sm font-mono text-[11px] ${
                        picked ? 'bg-blue text-ink' : 'bg-raise text-mute'
                      }`}
                    >
                      {'ABCD'[i]}
                    </span>
                    <span className="text-[14px] leading-relaxed">{opt}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex items-center justify-between gap-3">
              <button
                onClick={() => setCurrent((c) => Math.max(0, c - 1))}
                disabled={current === 0}
                className="btn-ghost"
              >
                <ChevronLeft size={16} /> Previous
              </button>
              <button
                onClick={() => setAnswers((a) => { const n = { ...a }; delete n[q.id]; return n; })}
                className="text-[12.5px] text-mute hover:text-paper"
              >
                Clear response
              </button>
              <button
                onClick={() => setCurrent((c) => Math.min(paper.questions.length - 1, c + 1))}
                disabled={current === paper.questions.length - 1}
                className="btn-ghost"
              >
                Next <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* side rail */}
          <aside className="space-y-5">
            <div className="panel p-4">
              <p className="eyebrow mb-3">Proctoring status</p>
              <ul className="space-y-2 text-[12.5px]">
                <Signal ok={camera === 'on'} label={camera === 'on' ? 'Camera active' : 'Camera unavailable'} icon={camera === 'on' ? Camera : CameraOff} />
                <Signal ok label="Exam window active" icon={Eye} />
                <Signal ok label="Focus monitoring active" icon={Eye} />
                <Signal ok={fs} label={fs ? 'Fullscreen active' : 'Fullscreen not active'} icon={Maximize2} />
              </ul>

              {camera === 'on' && (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="mt-3 h-24 w-full rounded-sm border border-line object-cover"
                />
              )}

              <div className="mt-3 flex items-center justify-between border-t border-line pt-3 font-mono text-[11.5px]">
                <span className="text-mute">Proctoring events</span>
                <span className={events.length ? 'text-warn' : 'text-ok'}>{events.length}</span>
              </div>
            </div>

            <div className="panel p-4">
              <p className="eyebrow mb-3">Question navigator</p>
              <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-8 lg:grid-cols-5">
                {paper.questions.map((item, i) => {
                  const done = answers[item.id] != null;
                  const flagged = flags[item.id];
                  return (
                    <button
                      key={item.id}
                      onClick={() => setCurrent(i)}
                      className={`h-8 rounded-sm border font-mono text-[11.5px] transition-colors ${
                        i === current
                          ? 'border-blue bg-blue text-ink'
                          : flagged
                          ? 'border-warn/60 bg-warn/10 text-warn'
                          : done
                          ? 'border-ok/50 bg-ok/10 text-ok'
                          : 'border-line bg-slab text-mute hover:text-paper'
                      }`}
                    >
                      {item.number}
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 space-y-1.5 font-mono text-[11px] text-mute">
                <p>answered · {answered} / {paper.questions.length}</p>
                <p>marked · {Object.values(flags).filter(Boolean).length}</p>
              </div>
              <div className="mt-3 h-1.5 rounded-sm bg-raise">
                <div
                  className="h-full rounded-sm bg-blue transition-all"
                  style={{ width: `${(answered / paper.questions.length) * 100}%` }}
                />
              </div>
            </div>
          </aside>
        </div>
      </div>

      {confirming && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-5 backdrop-blur">
          <div className="panel w-full max-w-md p-6">
            <div className="flex items-start justify-between">
              <p className="font-display text-[22px]">Submit examination?</p>
              <button onClick={() => setConfirming(false)} className="text-mute hover:text-paper">
                <X size={18} />
              </button>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-mute">
              {answered} of {paper.questions.length} questions answered.
              {answered < paper.questions.length &&
                ` ${paper.questions.length - answered} will be marked unanswered.`}
            </p>
            <div className="mt-6 flex gap-3">
              <button onClick={() => setConfirming(false)} className="btn-ghost flex-1">
                Keep working
              </button>
              <button onClick={() => submit(false)} className="btn-primary flex-1">
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Signal({ ok, label, icon: Icon }) {
  return (
    <li className="flex items-center gap-2.5">
      <span className={`h-1.5 w-1.5 rounded-full ${ok ? 'bg-ok dot-live' : 'bg-warn'}`} />
      <Icon size={14} className={ok ? 'text-mute' : 'text-warn'} />
      <span className={ok ? 'text-paper/90' : 'text-warn'}>{label}</span>
    </li>
  );
}

function Field({ k, v, mono }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5">
      <span className="text-[13px] text-mute">{k}</span>
      <span className={`text-[13.5px] ${mono ? 'font-mono text-[12.5px]' : ''}`}>{v}</span>
    </div>
  );
}
