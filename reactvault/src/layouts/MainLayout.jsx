import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import AppLinks from '../links/AppLinks';
import { HOME_DAYS } from '../links/HomeLinks';
import { PLANET_META } from '../links/planetMeta';
import { useSpaceTheme } from '../context/useSpaceTheme';
import { playPlanetChime, playWarpWhoosh } from '../utils/spaceAudio';

export default function MainLayout() {
  const { mode, setMode, soundOn, toggleSound } = useSpaceTheme();
  const isLunar = mode === 'lunar';

  const location = useLocation();
  const navigate = useNavigate();

  const segments = location.pathname.split('/').filter(Boolean);
  const currentDay = HOME_DAYS.find((d) => d.id === segments[0]);
  const currentMeta = currentDay ? PLANET_META[currentDay.id] : null;

  const formatSegment = (seg) =>
    seg
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');

  const handleModeSwitch = (nextMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    playWarpWhoosh();
    if (nextMode === 'planets') {
      playPlanetChime(currentMeta?.chimeFreq || 329.63);
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col relative overflow-x-hidden transition-colors duration-300 pb-20 ${
        isLunar
          ? 'bg-gradient-to-b from-[#EFF6FF] via-[#F8FAFC] to-[#E2E8F0] text-slate-900'
          : 'bg-[#030712] text-slate-100'
      }`}
    >
      {/* Cosmic Starfield Backdrop for Planets Mode */}
      {!isLunar && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
          style={{
            background:
              'radial-gradient(circle at 50% 18%, rgba(56,189,248,0.12), transparent 45%), radial-gradient(circle at 82% 75%, rgba(251,191,36,0.08), transparent 42%)',
          }}
        >
          <span className="arcane-star absolute top-16 left-[14%] h-1.5 w-1.5 rounded-full bg-sky-300" />
          <span
            className="arcane-star absolute top-1/4 right-[18%] h-2 w-2 rounded-full bg-amber-300"
            style={{ animationDelay: '1.2s' }}
          />
          <span
            className="arcane-star absolute bottom-1/3 left-[28%] h-1 w-1 rounded-full bg-white"
            style={{ animationDelay: '2.4s' }}
          />
          <span
            className="arcane-star absolute bottom-24 right-[26%] h-1.5 w-1.5 rounded-full bg-indigo-300"
            style={{ animationDelay: '1.8s' }}
          />
        </div>
      )}

      {/* Slim Top Starship Telemetry Bar (No Left Sidebar) */}
      <header
        className={`sticky top-0 z-30 backdrop-blur-xl border-b transition-colors ${
          isLunar
            ? 'bg-white/90 border-slate-200 text-slate-900'
            : 'bg-[#060B19]/85 border-sky-400/20 text-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          {/* Brand + Telemetry Breadcrumb */}
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to="/"
              onClick={() => playPlanetChime(293.66)}
              className="flex items-center gap-2.5 group shrink-0"
            >
              <div
                className={`h-9 w-9 rounded-full flex items-center justify-center shadow ${
                  isLunar
                    ? 'bg-gradient-to-br from-slate-900 via-blue-800 to-orange-500 text-white'
                    : 'react-sun-core text-slate-950 font-black'
                }`}
              >
                {isLunar ? '🚀' : '☀'}
              </div>
              <div>
                <div
                  className={`font-extrabold text-sm sm:text-base tracking-tight ${
                    isLunar ? 'text-slate-900' : 'text-amber-100'
                  }`}
                >
                  ReactVault
                </div>
                <div
                  className={`text-[11px] font-mono ${
                    isLunar ? 'text-orange-600 font-semibold' : 'text-sky-300/80'
                  }`}
                >
                  {isLunar ? 'Lunar Snow Base' : 'Starship Telemetry'}
                </div>
              </div>
            </Link>

            <nav
              aria-label="Telemetry Breadcrumb"
              className="hidden md:flex items-center gap-1.5 text-xs font-mono truncate pl-2 border-l border-slate-400/25"
            >
              <Link
                to="/"
                className={isLunar ? 'text-slate-500 hover:text-slate-900' : 'text-slate-400 hover:text-white'}
              >
                SECTOR-00
              </Link>
              {segments.map((seg, idx) => (
                <span key={seg} className="flex items-center gap-1.5 truncate">
                  <span className="opacity-40">/</span>
                  <span
                    className={
                      idx === segments.length - 1
                        ? isLunar
                          ? 'font-bold text-orange-600 truncate'
                          : 'font-bold text-sky-300 truncate'
                        : 'truncate opacity-80'
                    }
                  >
                    {idx === 0 && currentDay
                      ? `${currentDay.label}${currentMeta ? ` (${currentMeta.planetName})` : ''}`
                      : formatSegment(seg)}
                  </span>
                </span>
              ))}
            </nav>
          </div>

          {/* 1 | 2 Mode Switcher + Sound Toggle + Quick Warp */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              className={`flex items-center gap-1 rounded-full p-1 border ${
                isLunar
                  ? 'bg-slate-100 border-slate-200'
                  : 'bg-white/5 border-sky-400/25'
              }`}
            >
              <button
                type="button"
                onClick={() => handleModeSwitch('lunar')}
                className={`px-3 py-1 rounded-full text-xs font-extrabold cursor-pointer transition-all ${
                  isLunar
                    ? 'bg-orange-600 text-white shadow-sm'
                    : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                1 · Lunar Moon
              </button>
              <button
                type="button"
                onClick={() => handleModeSwitch('planets')}
                className={`px-3 py-1 rounded-full text-xs font-extrabold cursor-pointer transition-all ${
                  !isLunar
                    ? 'bg-sky-400 text-slate-950 shadow-[0_0_14px_rgba(56,189,248,0.5)]'
                    : 'text-slate-700 hover:bg-white'
                }`}
              >
                2 · 3D Planets
              </button>
            </div>

            <button
              type="button"
              onClick={toggleSound}
              title={soundOn ? 'Mute Space Audio' : 'Enable Space Audio'}
              className={`rounded-full px-3 py-1.5 text-xs font-bold border cursor-pointer transition-colors ${
                isLunar
                  ? 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                  : 'bg-white/5 border-sky-400/25 text-sky-100 hover:bg-white/10'
              }`}
            >
              {soundOn ? '🔊 Sound' : '🔇 Muted'}
            </button>

            <select
              aria-label="Quick Warp to Day"
              value={currentDay ? currentDay.path : ''}
              onChange={(e) => {
                if (e.target.value) {
                  playWarpWhoosh();
                  navigate(e.target.value);
                }
              }}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold focus:outline-none focus:ring-2 ${
                isLunar
                  ? 'border-slate-300 bg-white text-slate-800 focus:ring-orange-400/40'
                  : 'border-sky-400/30 bg-[#0B142B] text-sky-100 focus:ring-sky-400/40'
              }`}
            >
              <option value="" disabled>
                Warp to Day...
              </option>
              {HOME_DAYS.map((day) => (
                <option key={day.id} value={day.path}>
                  {day.label} — {day.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto relative z-10">
        <Outlet />
      </main>

      {/* Bottom Floating Planet Dock */}
      <AppLinks />
    </div>
  );
}
