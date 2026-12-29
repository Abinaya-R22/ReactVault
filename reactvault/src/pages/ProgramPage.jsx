import { Component, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSpaceTheme } from '../context/useSpaceTheme';
import { playBeep, playWarpWhoosh } from '../utils/spaceAudio';

class PlaygroundErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-800">
          <div className="font-bold mb-1">Runtime Error in Task</div>
          <pre className="whitespace-pre-wrap font-mono text-xs text-rose-700">
            {this.state.error?.message || 'Unknown error'}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}

const VIEWPORT_WIDTHS = {
  full: 'max-w-full',
  tablet: 'max-w-2xl mx-auto',
  mobile: 'max-w-sm mx-auto',
};

export default function ProgramPage({ day, programs, programIndex }) {
  const { mode } = useSpaceTheme();
  const isLunar = mode === 'lunar';

  const [viewport, setViewport] = useState('full');
  const [remountKey, setRemountKey] = useState(0);

  const program = programs[programIndex];
  const prevProgram = programIndex > 0 ? programs[programIndex - 1] : null;
  const nextProgram =
    programIndex < programs.length - 1 ? programs[programIndex + 1] : null;
  const LiveComponent = program.component;

  return (
    <div className="space-y-5">
      {/* Holo-Deck / Lunar Lander Action Bar */}
      <div
        className={`rounded-3xl border p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
          isLunar
            ? 'border-slate-200 bg-white text-slate-900 shadow-sm'
            : 'border-sky-400/25 bg-[#091126]/90 backdrop-blur-xl text-slate-100 shadow-[0_0_30px_rgba(56,189,248,0.08)]'
        }`}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
              isLunar
                ? 'bg-orange-100 text-orange-800 border border-orange-300'
                : 'bg-sky-500/20 text-sky-300 border border-sky-400/40'
            }`}
          >
            {isLunar ? 'LUNAR LANDER' : 'HOLO-DECK'}
          </span>
          <h1
            className={`text-lg sm:text-xl font-black tracking-tight ${
              isLunar ? 'text-slate-900' : 'text-white'
            }`}
          >
            {program.title}
          </h1>
          <span
            className={`rounded-lg px-2.5 py-1 font-mono text-xs ${
              isLunar
                ? 'bg-slate-100 border border-slate-200 text-slate-600'
                : 'bg-slate-950/80 border border-sky-400/20 text-sky-200'
            }`}
          >
            {program.source}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to={day.path}
            onClick={() => playWarpWhoosh()}
            className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
              isLunar
                ? 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                : 'border-sky-400/30 bg-white/5 text-sky-100 hover:bg-white/10'
            }`}
          >
            ← {day.label} Surface
          </Link>
          <Link
            to="/"
            onClick={() => playWarpWhoosh()}
            className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
              isLunar
                ? 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                : 'border-sky-400/30 bg-white/5 text-sky-100 hover:bg-white/10'
            }`}
          >
            {isLunar ? 'Lunar Base' : 'Solar System'}
          </Link>

          {prevProgram && (
            <Link
              to={prevProgram.path}
              onClick={() => playBeep(523.25, 0.1, 'sine', 0.1)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                isLunar
                  ? 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                  : 'bg-white/10 text-slate-100 hover:bg-white/20'
              }`}
            >
              ← Prev Warp
            </Link>
          )}
          {nextProgram && (
            <Link
              to={nextProgram.path}
              onClick={() => playBeep(659.25, 0.1, 'sine', 0.1)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all ${
                isLunar
                  ? 'bg-orange-600 text-white hover:bg-orange-500'
                  : 'bg-gradient-to-r from-amber-400 to-sky-400 text-slate-950 hover:brightness-110'
              }`}
            >
              Next Warp →
            </Link>
          )}
        </div>
      </div>

      {/* Holo-Deck Viewport Frame */}
      <div
        className={`rounded-3xl border overflow-hidden shadow-xl ${
          isLunar
            ? 'border-slate-300 bg-slate-100'
            : 'border-sky-400/30 bg-[#050A18] shadow-[0_0_40px_rgba(56,189,248,0.12)]'
        }`}
      >
        {/* Viewport Window Header */}
        <div
          className={`flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 ${
            isLunar
              ? 'border-slate-200 bg-white'
              : 'border-sky-400/20 bg-[#0B142B]'
          }`}
        >
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <span
              className={`ml-2 rounded-md border px-2.5 py-0.5 font-mono text-[11px] ${
                isLunar
                  ? 'bg-slate-50 border-slate-200 text-slate-600'
                  : 'bg-[#040814] border-sky-400/25 text-sky-200'
              }`}
            >
              {program.path}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Viewport Width Switcher */}
            <div
              className={`hidden sm:flex items-center gap-1 rounded-full p-0.5 border text-[11px] font-semibold ${
                isLunar
                  ? 'border-slate-200 bg-slate-100'
                  : 'border-sky-400/25 bg-white/5'
              }`}
            >
              {['full', 'tablet', 'mobile'].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setViewport(size)}
                  className={`px-2.5 py-0.5 rounded-full capitalize cursor-pointer ${
                    viewport === size
                      ? isLunar
                        ? 'bg-slate-900 text-white'
                        : 'bg-sky-400 text-slate-950 font-bold'
                      : isLunar
                        ? 'text-slate-600'
                        : 'text-slate-300'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setRemountKey((k) => k + 1);
                playBeep(784, 0.08, 'triangle', 0.1);
              }}
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold cursor-pointer ${
                isLunar
                  ? 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  : 'border-sky-400/30 bg-white/5 text-sky-200 hover:bg-white/10'
              }`}
            >
              ↻ Reload
            </button>

            <span
              className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${
                isLunar ? 'text-emerald-700' : 'text-emerald-300'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Live Output
            </span>
          </div>
        </div>

        {/* Isolated Clean White Live Output */}
        <div className="p-2 sm:p-4">
          <div
            className={`${VIEWPORT_WIDTHS[viewport]} rounded-2xl overflow-hidden shadow-md border ${
              isLunar ? 'border-slate-200' : 'border-sky-400/20'
            }`}
          >
            <div className="playground-scope p-6 min-h-[340px] [transform:translateZ(0)] overflow-x-auto">
              <PlaygroundErrorBoundary key={`${program.path}-${remountKey}`}>
                <LiveComponent />
              </PlaygroundErrorBoundary>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
