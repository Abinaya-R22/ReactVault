import { useState } from 'react';
import { Link } from 'react-router-dom';
import LunarScene3D from '../components/LunarScene3D';
import { HOME_DAYS } from '../links/HomeLinks';
import { DAY_PROGRAMS_MAP } from '../links/dayProgramsMap';
import { PLANET_META } from '../links/planetMeta';
import { STAGE_FILTERS } from '../context/spaceThemeContextValue';
import { useSpaceTheme } from '../context/useSpaceTheme';
import { playPlanetChime, playWarpWhoosh, speakCue } from '../utils/spaceAudio';

export default function Home() {
  const { mode } = useSpaceTheme();
  const isLunar = mode === 'lunar';

  const [selectedStage, setSelectedStage] = useState('All Days');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(2); // Day-03 initial showcase
  const [orbitsPaused, setOrbitsPaused] = useState(false);

  const q = searchQuery.trim().toLowerCase();
  const matchingIds = new Set(
    HOME_DAYS.filter((day) => {
      const matchesStage =
        selectedStage === 'All Days' || day.stage === selectedStage;
      const matchesSearch =
        !q ||
        day.label.toLowerCase().includes(q) ||
        day.title.toLowerCase().includes(q) ||
        day.description.toLowerCase().includes(q) ||
        day.tags.some((t) => t.toLowerCase().includes(q));
      return matchesStage && matchesSearch;
    }).map((d) => d.id)
  );

  const selectedDay = HOME_DAYS[selectedIndex] || HOME_DAYS[0];
  const selectedMeta = PLANET_META[selectedDay.id];
  const selectedPrograms = DAY_PROGRAMS_MAP[selectedDay.id] || [];

  const handleSelectDayId = (dayId) => {
    const idx = HOME_DAYS.findIndex((d) => d.id === dayId);
    if (idx !== -1) {
      setSelectedIndex(idx);
    }
  };

  const handleSelectPlanet = (idx) => {
    setSelectedIndex(idx);
    const day = HOME_DAYS[idx];
    const meta = PLANET_META[day.id];
    playPlanetChime(meta?.chimeFreq || 329.63);
    speakCue(`${day.label}, ${day.title}`, 1.15, 1.0);
  };

  return (
    <div className="space-y-6">
      {/* Shared Stage Filter & Search Bar */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {STAGE_FILTERS.map((stage) => {
            const active = selectedStage === stage;
            return (
              <button
                key={stage}
                type="button"
                onClick={() => {
                  setSelectedStage(stage);
                  const firstMatch = HOME_DAYS.findIndex(
                    (d) => stage === 'All Days' || d.stage === stage
                  );
                  if (firstMatch !== -1 && stage !== 'All Days') {
                    setSelectedIndex(firstMatch);
                  }
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold cursor-pointer transition-all ${
                  active
                    ? isLunar
                      ? 'bg-orange-600 text-white shadow'
                      : 'bg-sky-400 text-slate-950 shadow-[0_0_14px_rgba(56,189,248,0.45)]'
                    : isLunar
                      ? 'bg-white border border-slate-300 text-slate-700 hover:border-orange-400'
                      : 'bg-white/5 border border-sky-400/25 text-slate-200 hover:border-sky-400/60'
                }`}
              >
                {stage}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          {!isLunar && (
            <button
              type="button"
              onClick={() => setOrbitsPaused((p) => !p)}
              className="shrink-0 rounded-full border border-sky-400/30 bg-white/5 px-3 py-1.5 text-xs font-semibold text-sky-200 hover:bg-white/10 cursor-pointer"
            >
              {orbitsPaused ? '▶ Resume Orbits' : '⏸ Pause Orbits'}
            </button>
          )}
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isLunar ? 'Filter craters, tasks...' : 'Search planets, moons, hooks...'
            }
            className={`w-full md:w-64 rounded-full border px-4 py-1.5 text-xs sm:text-sm focus:outline-none focus:ring-2 ${
              isLunar
                ? 'border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:ring-orange-400/40'
                : 'border-sky-400/30 bg-[#081022] text-slate-100 placeholder:text-slate-400 focus:ring-sky-400/40'
            }`}
          />
        </div>
      </section>

      {/* ============================================================
          MODE 1: 3D WHITE-SNOW LUNAR BASE + ASTRONAUT-IN-ROCKET
      ============================================================ */}
      {isLunar ? (
        <div className="space-y-5">
          <LunarScene3D
            selectedDayId={selectedDay.id}
            onSelectDay={handleSelectDayId}
            matchesFilter={(day) => matchingIds.has(day.id)}
          />

          {/* Selected Crater White-Snow Mission Console */}
          <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-orange-100 border border-orange-300 px-2.5 py-0.5 text-xs font-extrabold text-orange-800">
                  CRATER {selectedDay.dayNumber} · {selectedMeta.craterName.toUpperCase()}
                </span>
                <span className="rounded-full bg-blue-50 border border-blue-200 px-2.5 py-0.5 text-xs font-semibold text-blue-800">
                  {selectedDay.stage}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-mono text-slate-600">
                  Elev {selectedMeta.elevation} · {selectedPrograms.length}{' '}
                  {selectedPrograms.length === 1 ? 'Moon Task' : 'Moon Tasks'}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                {selectedDay.label}: {selectedDay.title}
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                {selectedDay.description}
              </p>

              <div className="pt-1 flex flex-wrap gap-1.5">
                {selectedDay.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-slate-100 border border-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Crater Mission Tasks ({selectedPrograms.length})
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedPrograms.map((prog) => (
                  <Link
                    key={prog.id}
                    to={prog.path}
                    onClick={() => playWarpWhoosh()}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-orange-600 text-white px-3.5 py-2 text-xs font-bold transition-colors shadow-sm"
                  >
                    <span>👩‍🚀 {prog.title}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                ))}
              </div>
              <div className="pt-1">
                <Link
                  to={selectedDay.path}
                  onClick={() => playWarpWhoosh()}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-orange-600 hover:text-orange-700"
                >
                  <span>Open {selectedDay.label} Surface Scan</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Filtered Quick-Pick Strip when search/stage is active */}
          {(selectedStage !== 'All Days' || q) && (
            <section className="rounded-2xl border border-slate-200 bg-white/90 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                Matching Craters ({matchingIds.size})
              </div>
              {matchingIds.size === 0 ? (
                <p className="text-sm text-slate-500">
                  No craters match your filter. Select All Days or clear search.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {HOME_DAYS.map((day, idx) =>
                    matchingIds.has(day.id) ? (
                      <button
                        key={day.id}
                        type="button"
                        onClick={() => setSelectedIndex(idx)}
                        className={`rounded-xl border px-3 py-1.5 text-xs font-bold cursor-pointer transition-all ${
                          idx === selectedIndex
                            ? 'bg-orange-600 text-white border-orange-600'
                            : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-orange-400'
                        }`}
                      >
                        {day.label}: {day.title}
                      </button>
                    ) : null
                  )}
                </div>
              )}
            </section>
          )}
        </div>
      ) : (
        /* ============================================================
            MODE 2: 3D SOLAR SYSTEM & ORBITING PLANETS
        ============================================================ */
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Orbiting Galaxy Arena */}
          <div
            className={`lg:col-span-8 rounded-3xl border border-sky-400/25 bg-[#050816]/90 p-4 sm:p-6 relative overflow-hidden shadow-[0_0_50px_rgba(56,189,248,0.08)] ${
              orbitsPaused ? 'orbit-paused' : ''
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4 relative z-10">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-widest text-sky-300">
                  ReactUniverse // 3D Solar System
                </div>
                <h1 className="text-lg sm:text-xl font-extrabold text-amber-100">
                  10 Orbiting Planets · 18 Live Moons
                </h1>
              </div>
              <Link
                to="/day-10/crud"
                onClick={() => playWarpWhoosh()}
                className="rounded-full border border-amber-400/45 bg-amber-400/15 px-3 py-1 text-xs font-bold text-amber-200 hover:bg-amber-400/25 transition-colors"
              >
                ★ Warp to Day-10 CRUD →
              </Link>
            </div>

            {/* Desktop Concentric Elliptical 3D Orbits */}
            <div
              className="hidden md:flex items-center justify-center relative w-full h-[500px] select-none"
              style={{ perspective: '1200px' }}
            >
              {/* Tilted Elliptical Plane */}
              <div
                className="relative w-[500px] h-[500px] flex items-center justify-center"
                style={{
                  transform: 'rotateX(52deg)',
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Pulsing Glowing React Sun Core (counter-tilted to stay spherical) */}
                <div
                  className="react-sun-core z-20 h-20 w-20 rounded-full flex flex-col items-center justify-center text-slate-950 shadow-2xl"
                  style={{ transform: 'rotateX(-52deg)' }}
                >
                  <span className="text-xs font-black tracking-tight">REACT</span>
                  <span className="text-[10px] font-mono font-bold">SUN</span>
                </div>

                {/* 10 Concentric Orbits & 3D Spheres */}
                {HOME_DAYS.map((day, idx) => {
                  const meta = PLANET_META[day.id];
                  const isSelected = idx === selectedIndex;
                  const isDimmed = !matchingIds.has(day.id);
                  const diameterPct = meta.orbitRadiusPct * 1.9;
                  const delayStr = `-${(meta.startAngleDeg / 360) * meta.orbitDurationSec}s`;

                  return (
                    <div
                      key={day.id}
                      className="orbit-track-spin pointer-events-none absolute rounded-full border transition-opacity duration-300"
                      style={{
                        width: `${diameterPct}%`,
                        height: `${diameterPct}%`,
                        borderColor: isSelected
                          ? 'rgba(56, 189, 248, 0.58)'
                          : 'rgba(148, 163, 184, 0.16)',
                        opacity: isDimmed ? 0.2 : 1,
                        '--orbit-dur': `${meta.orbitDurationSec}s`,
                        animationDelay: delayStr,
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectPlanet(idx)}
                        title={`${day.label}: ${day.title} (${meta.planetName})`}
                        className="pointer-events-auto orbit-planet-counter absolute left-1/2 top-0 group cursor-pointer bg-transparent border-0 p-1 flex flex-col items-center"
                        style={{
                          '--orbit-dur': `${meta.orbitDurationSec}s`,
                          animationDelay: delayStr,
                        }}
                      >
                        <div
                          className="planet-sphere-3d group-hover:scale-115"
                          style={{
                            width: `${meta.sizePx}px`,
                            height: `${meta.sizePx}px`,
                            background: meta.gradient,
                            boxShadow: isSelected
                              ? `inset -10px -10px 18px rgba(0,0,0,0.8), 0 0 28px ${meta.glow}, 0 0 0 3px #38BDF8`
                              : `inset -10px -10px 18px rgba(0,0,0,0.8), 0 0 18px ${meta.glow}`,
                          }}
                        >
                          {meta.hasRing && (
                            <div
                              className="saturn-ring-3d"
                              style={{ borderColor: meta.ringColor }}
                            />
                          )}
                        </div>
                        <span
                          className={`mt-1.5 rounded-full px-2 py-0.5 text-[10px] font-mono font-bold whitespace-nowrap ${
                            isSelected
                              ? 'bg-sky-400 text-slate-950 shadow'
                              : 'bg-slate-950/85 text-slate-200 border border-white/15 group-hover:text-sky-300'
                          }`}
                        >
                          {day.dayNumber}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Mobile/Compact Planetary Constellation View */}
            <div className="md:hidden space-y-4 py-2">
              <div className="flex justify-center">
                <div className="react-sun-core h-16 w-16 rounded-full flex flex-col items-center justify-center text-slate-950">
                  <span className="text-[11px] font-black">REACT</span>
                  <span className="text-[9px] font-mono font-bold">SUN</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-5 pt-2">
                {HOME_DAYS.map((day, idx) => {
                  const meta = PLANET_META[day.id];
                  const isSelected = idx === selectedIndex;
                  const isDimmed = !matchingIds.has(day.id);
                  return (
                    <button
                      key={day.id}
                      type="button"
                      onClick={() => handleSelectPlanet(idx)}
                      className={`flex flex-col items-center gap-2 cursor-pointer bg-transparent border-0 p-1 transition-opacity ${
                        isDimmed ? 'opacity-25' : 'opacity-100'
                      }`}
                    >
                      <div
                        className="planet-sphere-3d"
                        style={{
                          width: `${meta.sizePx}px`,
                          height: `${meta.sizePx}px`,
                          background: meta.gradient,
                          boxShadow: `inset -8px -8px 14px rgba(0,0,0,0.8), 0 0 16px ${meta.glow}`,
                          outline: isSelected ? '2px solid #38BDF8' : 'none',
                          outlineOffset: '5px',
                        }}
                      >
                        {meta.hasRing && (
                          <div
                            className="saturn-ring-3d"
                            style={{ borderColor: meta.ringColor }}
                          />
                        )}
                      </div>
                      <span
                        className={`text-xs font-bold ${
                          isSelected ? 'text-sky-300' : 'text-slate-300'
                        }`}
                      >
                        {day.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sleek HUD Inspection Drawer / Panel */}
          <aside className="lg:col-span-4 rounded-3xl border border-amber-300/30 bg-[#091126]/90 backdrop-blur-xl p-5 sm:p-6 space-y-5 shadow-[0_0_35px_rgba(251,191,36,0.08)]">
            <div className="flex items-center gap-4">
              <div
                className="relative flex items-center justify-center shrink-0"
                style={{ width: '82px', height: '82px', perspective: '500px' }}
              >
                <div
                  className="planet-sphere-3d"
                  style={{
                    width: '66px',
                    height: '66px',
                    background: selectedMeta.gradient,
                    boxShadow: `inset -12px -12px 22px rgba(0,0,0,0.82), 0 0 28px ${selectedMeta.glow}`,
                  }}
                >
                  {selectedMeta.hasRing && (
                    <div
                      className="saturn-ring-3d"
                      style={{ borderColor: selectedMeta.ringColor }}
                    />
                  )}
                </div>
              </div>

              <div className="min-w-0">
                <div className="text-xs font-mono text-sky-300 uppercase">
                  Planet {selectedMeta.roman} · {selectedMeta.planetName}
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
                  {selectedDay.label}: {selectedDay.title}
                </h2>
                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                  <span className="inline-block rounded-full border border-amber-400/35 bg-amber-400/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
                    {selectedDay.stage}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    {selectedMeta.sectorLabel}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {selectedDay.description}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {selectedDay.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-white/5 border border-sky-400/20 px-2 py-0.5 text-[11px] font-medium text-sky-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Orbiting Moons (Tasks inside this Day) */}
            <div className="space-y-2 pt-2 border-t border-white/10">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-200">
                Orbiting Moons ({selectedPrograms.length})
              </div>
              {selectedPrograms.map((prog, idx) => (
                <Link
                  key={prog.id}
                  to={prog.path}
                  onClick={() => playPlanetChime(selectedMeta.chimeFreq * 1.25)}
                  className="flex items-center justify-between gap-2 rounded-xl bg-white/5 hover:bg-sky-500/20 border border-white/10 hover:border-sky-400/50 px-3.5 py-2.5 text-xs transition-all group"
                >
                  <div className="min-w-0">
                    <div className="font-bold text-slate-100 truncate">
                      🌑 Moon 0{idx + 1}: {prog.title}
                    </div>
                    <div className="font-mono text-[10px] text-slate-400 truncate">
                      {prog.source}
                    </div>
                  </div>
                  <span className="shrink-0 font-bold text-sky-300 group-hover:translate-x-0.5 transition-transform">
                    Launch →
                  </span>
                </Link>
              ))}
            </div>

            <Link
              to={selectedDay.path}
              onClick={() => playWarpWhoosh()}
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-sky-400 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-slate-950 hover:brightness-110 transition-all shadow-lg"
            >
              <span>Warp to Surface</span>
              <span aria-hidden="true">→</span>
            </Link>
          </aside>
        </section>
      )}
    </div>
  );
}
