import { Link } from 'react-router-dom';
import { HOME_DAYS } from '../links/HomeLinks';
import { PLANET_META } from '../links/planetMeta';
import { useSpaceTheme } from '../context/useSpaceTheme';
import { playPlanetChime, playWarpWhoosh } from '../utils/spaceAudio';

export default function DayPage({ day, programs }) {
  const { mode } = useSpaceTheme();
  const isLunar = mode === 'lunar';

  const dayIdx = HOME_DAYS.findIndex((d) => d.id === day.id);
  const prevDay = dayIdx > 0 ? HOME_DAYS[dayIdx - 1] : null;
  const nextDay = dayIdx < HOME_DAYS.length - 1 ? HOME_DAYS[dayIdx + 1] : null;
  const meta = PLANET_META[day.id];

  return (
    <div className="space-y-6">
      {/* Planetary Surface Scan Header */}
      <div
        className={`rounded-3xl border p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 ${
          isLunar
            ? 'border-slate-200 bg-white text-slate-900 shadow-md'
            : 'border-sky-400/25 bg-[#091126]/90 backdrop-blur-xl text-slate-100 shadow-[0_0_35px_rgba(56,189,248,0.08)]'
        }`}
      >
        <div className="flex items-start gap-4">
          {/* 3D Planet Emblem */}
          <div
            className="hidden sm:flex relative items-center justify-center shrink-0"
            style={{ width: '76px', height: '76px', perspective: '500px' }}
          >
            <div
              className="planet-sphere-3d"
              style={{
                width: '60px',
                height: '60px',
                background: meta?.gradient,
                boxShadow: `inset -10px -10px 18px rgba(0,0,0,0.8), 0 0 22px ${meta?.glow}`,
              }}
            >
              {meta?.hasRing && (
                <div
                  className="saturn-ring-3d"
                  style={{ borderColor: meta.ringColor }}
                />
              )}
            </div>
          </div>

          <div>
            <Link
              to="/"
              onClick={() => playWarpWhoosh()}
              className={`inline-flex items-center gap-1.5 text-xs font-bold transition-colors ${
                isLunar
                  ? 'text-slate-500 hover:text-orange-600'
                  : 'text-sky-300 hover:text-amber-200'
              }`}
            >
              <span aria-hidden="true">←</span>
              <span>{isLunar ? 'Back to Lunar Base' : 'Return to Solar System'}</span>
            </Link>

            <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
              <span
                className={`rounded-full border px-2.5 py-0.5 text-xs font-extrabold ${
                  isLunar
                    ? 'border-orange-300 bg-orange-100 text-orange-800'
                    : 'border-sky-400/40 bg-sky-500/15 text-sky-200'
                }`}
              >
                {isLunar
                  ? `CRATER ${day.dayNumber} · ${meta?.craterName?.toUpperCase() || ''}`
                  : `SURFACE SCAN · PLANET ${meta?.roman || day.dayNumber} (${meta?.planetName || ''})`}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  isLunar
                    ? 'bg-blue-50 border border-blue-200 text-blue-800'
                    : 'bg-amber-400/15 border border-amber-400/35 text-amber-200'
                }`}
              >
                {day.stage}
              </span>
            </div>

            <h1
              className={`mt-2 text-2xl sm:text-3xl font-black tracking-tight ${
                isLunar ? 'text-slate-900' : 'text-white'
              }`}
            >
              {day.label}: {day.title}
            </h1>
            <p className={`mt-1 text-sm ${isLunar ? 'text-slate-600' : 'text-slate-300'}`}>
              {day.description}
            </p>
          </div>
        </div>

        {/* Prev / Next Planet Navigation */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {prevDay && (
            <Link
              to={prevDay.path}
              onClick={() => playPlanetChime(PLANET_META[prevDay.id]?.chimeFreq)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                isLunar
                  ? 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  : 'border-sky-400/30 bg-white/5 text-sky-200 hover:bg-white/10'
              }`}
            >
              ← {prevDay.label}
            </Link>
          )}
          <span
            className={`rounded-full px-3.5 py-1.5 text-xs font-mono font-bold ${
              isLunar
                ? 'bg-slate-100 text-slate-700'
                : 'bg-sky-500/15 border border-sky-400/30 text-sky-200'
            }`}
          >
            {programs.length} {programs.length === 1 ? 'Moon Station' : 'Moon Stations'}
          </span>
          {nextDay && (
            <Link
              to={nextDay.path}
              onClick={() => playPlanetChime(PLANET_META[nextDay.id]?.chimeFreq)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-colors ${
                isLunar
                  ? 'bg-orange-600 text-white hover:bg-orange-500'
                  : 'bg-gradient-to-r from-amber-400 to-sky-400 text-slate-950 hover:brightness-110'
              }`}
            >
              {nextDay.label} →
            </Link>
          )}
        </div>
      </div>

      {/* Floating Moon Station Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {programs.map((prog, idx) => (
          <div
            key={prog.id}
            className={`rounded-3xl border p-6 transition-all flex flex-col justify-between ${
              isLunar
                ? 'border-slate-200 bg-white shadow-sm hover:shadow-lg hover:border-orange-400'
                : 'border-sky-400/25 bg-[#0C152E]/85 backdrop-blur-md hover:border-amber-300/60 hover:shadow-[0_0_26px_rgba(56,189,248,0.16)]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider ${
                    isLunar ? 'text-orange-600' : 'text-sky-300'
                  }`}
                >
                  <span>🌑 Moon Station 0{idx + 1}</span>
                  <span className="opacity-50">·</span>
                  <span>{prog.number}</span>
                </span>
                <span
                  className={`rounded-lg px-2.5 py-1 font-mono text-[11px] ${
                    isLunar
                      ? 'bg-slate-100 border border-slate-200 text-slate-700'
                      : 'bg-slate-950/80 border border-sky-400/20 text-sky-200'
                  }`}
                >
                  {prog.source}
                </span>
              </div>

              <h2
                className={`mt-3 text-lg font-extrabold ${
                  isLunar ? 'text-slate-900' : 'text-white'
                }`}
              >
                {prog.title}
              </h2>
              <p
                className={`mt-1.5 text-sm leading-relaxed ${
                  isLunar ? 'text-slate-600' : 'text-slate-300'
                }`}
              >
                {prog.description}
              </p>
            </div>

            <div
              className={`mt-6 pt-4 border-t ${
                isLunar ? 'border-slate-100' : 'border-white/10'
              }`}
            >
              <Link
                to={prog.path}
                onClick={() => playPlanetChime((meta?.chimeFreq || 329.63) * 1.25)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold transition-all ${
                  isLunar
                    ? 'bg-slate-900 text-white hover:bg-orange-600'
                    : 'bg-gradient-to-r from-amber-400 to-sky-400 text-slate-950 hover:brightness-110'
                }`}
              >
                <span>Open in Holo-Deck</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
