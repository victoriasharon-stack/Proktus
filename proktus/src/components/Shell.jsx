import { NavLink, Link, useLocation } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

const NAV = [
  { to: '/', label: 'Overview', end: true },
  { to: '/admin', label: 'Admin' },
  { to: '/variants', label: 'Variants' },
  { to: '/exam', label: 'Student exam' },
  { to: '/results', label: 'Results' },
  { to: '/analytics', label: 'Analytics' }
];

export default function Shell({ children }) {
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-full flex-col">
      <header className="sticky top-0 z-30 border-b border-line bg-ink/85 backdrop-blur">
        <div className="shell flex h-14 items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-2.5">
            <ShieldCheck size={18} className="text-blue" />
            <span className="font-display text-[17px] tracking-tight">Proktus</span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-mute sm:inline">
              prototype
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.end}
                className={({ isActive }) =>
                  `rounded px-3 py-1.5 text-[13px] transition-colors ${
                    isActive ? 'bg-blueDim text-paper' : 'text-mute hover:text-paper'
                  }`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>

          <span className="chip border-ok/40 text-ok">
            <span className="h-1.5 w-1.5 rounded-full bg-ok dot-live" />
            Demo mode
          </span>
        </div>

        <div className="shell flex gap-1 overflow-x-auto pb-2 md:hidden">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              className={({ isActive }) =>
                `whitespace-nowrap rounded px-2.5 py-1 text-[12px] ${
                  isActive ? 'bg-blueDim text-paper' : 'text-mute'
                }`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </div>
      </header>

      <main key={pathname} className="rise flex-1 pb-20 pt-8">
        {children}
      </main>

      <footer className="border-t border-line bg-slab/60">
        <div className="shell flex flex-col gap-2 py-6 text-[12px] text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>
            Proktus — student prototype. Question bank is demonstration data, not official
            NEET material.
          </p>
          <p className="font-mono text-[11px]">No accounts · no backend · runs entirely in the browser</p>
        </div>
      </footer>
    </div>
  );
}
