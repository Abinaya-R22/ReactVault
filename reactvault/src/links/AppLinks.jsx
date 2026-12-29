import { NavLink } from 'react-router-dom';
import { HOME_DAYS } from './HomeLinks';
import { PLANET_META } from './planetMeta';
import { useSpaceTheme } from '../context/useSpaceTheme';
import { playPlanetChime } from '../utils/spaceAudio';

export default function AppLinks() {
  const { mode } = useSpaceTheme();
  const isLunar = mode === 'lunar';

  return (
    <div className="pointer-events-none fixed bottom-3 inset-x-0 z-40 flex justify-center px-3">
      <nav
        aria-label="Floating Planet Dock"
        className={`pointer-events-auto flex items-center gap-1.5 sm:gap-2 max-w-full overflow-x-auto no-scrollbar rounded-full px-3 py-2 backdrop-blur-xl shadow-2xl border transition-colors ${
          isLunar
            ? 'bg-white/92 border-slate-300/90 text-slate-900 shadow-slate-900/15'
            : 'bg-[#070D1F]/88 border-sky-400/30 text-slate-100 shadow-black/70'
        }`}
      >
        {/* Sun Core / Galaxy Home */}
        <NavLink
          to="/"
          end
          onClick={() => playPlanetChime(293.66)}
          className={({ isActive }) =>
            `shrink-0 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold transition-all ${
              isActive
                ? isLunar
                  ? 'bg-orange-600 text-white shadow'
                  : 'bg-amber-400 text-slate-950 shadow-[0_0_16px_rgba(251,191,36,0.6)]'
                : isLunar
                  ? 'text-slate-700 hover:bg-slate-100'
                  : 'text-amber-200 hover:bg-white/10'
            }`
          }
        >
          <span className="react-sun-core h-3.5 w-3.5 rounded-full inline-block" />
          <span>Galaxy</span>
        </NavLink>

        <span
          className={`h-4 w-px shrink-0 ${
            isLunar ? 'bg-slate-300' : 'bg-sky-400/25'
          }`}
        />

        {/* 01 - 10 Mini-Spheres */}
        {HOME_DAYS.map((day) => {
          const meta = PLANET_META[day.id];
          return (
            <NavLink
              key={day.id}
              to={day.path}
              title={`${day.label}: ${day.title} (${meta?.planetName || ''})`}
              onClick={() => playPlanetChime(meta?.chimeFreq || 329.63)}
              className={({ isActive }) =>
                `shrink-0 group flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-bold transition-all ${
                  isActive
                    ? isLunar
                      ? 'bg-slate-900 text-white ring-2 ring-orange-500'
                      : 'bg-sky-400/20 text-sky-200 ring-1 ring-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.45)]'
                    : isLunar
                      ? 'text-slate-700 hover:bg-slate-100'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <span
                className="planet-sphere-3d inline-block shrink-0"
                style={{
                  width: meta?.isSovereign ? '18px' : '14px',
                  height: meta?.isSovereign ? '18px' : '14px',
                  background: meta?.gradient,
                  boxShadow: meta?.glow
                    ? `inset -3px -3px 6px rgba(2,6,23,0.7), 0 0 8px ${meta.glow}`
                    : undefined,
                }}
              />
              <span className="font-mono text-[11px]">{day.dayNumber}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
