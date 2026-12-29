import { Link } from 'react-router-dom';
import { useSpaceTheme } from '../context/useSpaceTheme';
import { playWarpWhoosh } from '../utils/spaceAudio';

export default function NotFound() {
  const { mode } = useSpaceTheme();
  const isLunar = mode === 'lunar';

  return (
    <div
      className={`rounded-3xl border p-10 text-center max-w-lg mx-auto my-12 shadow-xl ${
        isLunar
          ? 'border-slate-200 bg-white text-slate-900'
          : 'border-sky-400/30 bg-[#091126]/90 backdrop-blur-xl text-slate-100'
      }`}
    >
      <span
        className={`inline-flex rounded-full border px-3 py-1 text-xs font-extrabold ${
          isLunar
            ? 'bg-orange-100 border-orange-300 text-orange-800'
            : 'bg-rose-500/15 border-rose-400/40 text-rose-300'
        }`}
      >
        404 — Deep Space Anomaly
      </span>
      <h1
        className={`mt-4 text-2xl font-black ${
          isLunar ? 'text-slate-900' : 'text-amber-100'
        }`}
      >
        Coordinates Not Found in ReactVault
      </h1>
      <p className={`mt-2 text-sm ${isLunar ? 'text-slate-600' : 'text-slate-300'}`}>
        The planetary sector or moon station route you requested does not exist.
      </p>
      <Link
        to="/"
        onClick={() => playWarpWhoosh()}
        className={`mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-extrabold transition-all ${
          isLunar
            ? 'bg-orange-600 text-white hover:bg-orange-500'
            : 'bg-gradient-to-r from-amber-400 to-sky-400 text-slate-950 hover:brightness-110'
        }`}
      >
        ← Warp Back to Home
      </Link>
    </div>
  );
}
