import { useCallback, useEffect, useRef, useState } from 'react';
import { HOME_DAYS } from '../links/HomeLinks';
import { PLANET_META } from '../links/planetMeta';
import {
  playAirlockHiss,
  playLandingThud,
  playMoonJump,
  playRocketBlast,
  playCountdownBeep,
  stopAllSpeech,
} from '../utils/spaceAudio';

const STAR_POSITIONS = [
  { top: '6%', left: '7%', size: 'h-1 w-1', delay: '0s' },
  { top: '12%', left: '19%', size: 'h-1.5 w-1.5', delay: '1.1s' },
  { top: '8%', left: '34%', size: 'h-1 w-1', delay: '2.2s' },
  { top: '16%', left: '49%', size: 'h-1.5 w-1.5', delay: '0.6s' },
  { top: '9%', left: '63%', size: 'h-1 w-1', delay: '1.7s' },
  { top: '18%', left: '77%', size: 'h-1.5 w-1.5', delay: '2.8s' },
  { top: '7%', left: '90%', size: 'h-1 w-1', delay: '0.9s' },
  { top: '24%', left: '12%', size: 'h-1 w-1', delay: '1.4s' },
  { top: '26%', left: '42%', size: 'h-1 w-1', delay: '2.4s' },
  { top: '22%', left: '69%', size: 'h-1.5 w-1.5', delay: '0.4s' },
  { top: '28%', left: '88%', size: 'h-1 w-1', delay: '1.9s' },
  { top: '15%', left: '28%', size: 'h-1 w-1', delay: '3.1s' },
];

const ROVER_TRACK_POINTS = HOME_DAYS.map((day) => {
  const c = PLANET_META[day.id].craterCoords;
  return `${c.x * 10},${c.y * 5}`;
}).join(' ');

function Rocket3DSvg({
  hatchOpen,
  astronautInside,
  thrustersOn,
  boosters,
  tiltDeg,
}) {
  return (
    <svg
      viewBox="0 0 110 145"
      className="h-24 w-20 sm:h-28 sm:w-24 drop-shadow-[0_12px_20px_rgba(2,6,23,0.7)]"
      style={{
        transform: `rotate(${tiltDeg}deg)`,
        transition: 'transform 120ms linear',
      }}
    >
      <defs>
        <linearGradient id="lunarRocketBody" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <linearGradient id="lunarFlame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={boosters ? '#67E8F9' : '#FEF08A'} />
          <stop offset="45%" stopColor={boosters ? '#38BDF8' : '#FB923C'} />
          <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Volumetric Thruster Flames */}
      {thrustersOn && (
        <g className="rocket-flame-flicker">
          <path
            d={boosters ? 'M38 106 L55 144 L72 106 Z' : 'M42 106 L55 138 L68 106 Z'}
            fill="url(#lunarFlame)"
          />
          <path d="M47 106 L55 128 L63 106 Z" fill="#FFFFFF" opacity="0.9" />
          {boosters && (
            <>
              <path d="M23 102 L29 132 L35 102 Z" fill="url(#lunarFlame)" />
              <path d="M75 102 L81 132 L87 102 Z" fill="url(#lunarFlame)" />
            </>
          )}
        </g>
      )}

      {/* Side Plasma Boosters when Boosters Toggle is Active */}
      {boosters && (
        <g>
          <rect
            x="23"
            y="64"
            width="10"
            height="38"
            rx="4"
            fill="#CBD5E1"
            stroke="#38BDF8"
            strokeWidth="1.5"
          />
          <path d="M23 68 L28 56 L33 68 Z" fill="#38BDF8" />
          <rect
            x="77"
            y="64"
            width="10"
            height="38"
            rx="4"
            fill="#CBD5E1"
            stroke="#38BDF8"
            strokeWidth="1.5"
          />
          <path d="M77 68 L82 56 L87 68 Z" fill="#38BDF8" />
        </g>
      )}

      {/* Landing Struts / Fins */}
      <path d="M36 82 L20 106 L37 100 Z" fill="#F97316" stroke="#FED7AA" strokeWidth="1.4" />
      <path d="M74 82 L90 106 L73 100 Z" fill="#F97316" stroke="#FED7AA" strokeWidth="1.4" />
      <line x1="36" y1="100" x2="29" y2="112" stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="74" y1="100" x2="81" y2="112" stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" />

      {/* Main Hull */}
      <path
        d="M55 12 C72 30, 75 62, 72 100 L38 100 C35 62, 38 30, 55 12 Z"
        fill="url(#lunarRocketBody)"
        stroke="#64748B"
        strokeWidth="1.6"
      />

      {/* Nose Cone */}
      <path d="M55 12 C64 24, 68 32, 69 38 L41 38 C42 32, 46 24, 55 12 Z" fill="#EA580C" />

      {/* Cockpit Porthole Window — Shows Astronaut Helmet + Gold Visor When Inside! */}
      <circle cx="55" cy="54" r="11" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.4" />
      {astronautInside ? (
        <g>
          {/* Mini Astronaut Helmet + Gold Visor inside Rocket Cabin */}
          <circle cx="55" cy="55" r="7" fill="#F8FAFC" />
          <ellipse cx="55" cy="55" rx="5.2" ry="3.8" fill="#F59E0B" stroke="#78350F" strokeWidth="0.9" />
          <path d="M52 53.5 Q55 52.2 58 53.5" fill="none" stroke="#FEF9C3" strokeWidth="1" strokeLinecap="round" />
        </g>
      ) : (
        <circle cx="51.5" cy="50.5" r="3" fill="#7DD3FC" opacity="0.55" />
      )}

      {/* Airlock Hatch on Lower Fuselage */}
      <rect
        x="47"
        y="74"
        width="16"
        height="20"
        rx="3"
        fill={hatchOpen ? '#020617' : '#CBD5E1'}
        stroke="#475569"
        strokeWidth="1.5"
      />
      {hatchOpen && (
        <rect
          x="36"
          y="74"
          width="11"
          height="20"
          rx="2"
          fill="#94A3B8"
          stroke="#475569"
          strokeWidth="1.2"
        />
      )}

      {/* Thruster Bell */}
      <path d="M45 100 L65 100 L68 107 L42 107 Z" fill="#334155" />
    </svg>
  );
}

function Astronaut3DSvg() {
  return (
    <svg viewBox="0 0 68 78" className="h-12 w-10 sm:h-14 sm:w-12 drop-shadow-[0_6px_12px_rgba(2,6,23,0.65)]">
      <defs>
        <linearGradient id="evaVisor" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>
      </defs>
      {/* Life-support pack */}
      <rect x="13" y="29" width="11" height="22" rx="4" fill="#94A3B8" stroke="#E2E8F0" strokeWidth="1.3" />
      {/* Suit Torso */}
      <rect x="22" y="30" width="22" height="23" rx="6" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.6" />
      <rect x="27" y="36" width="12" height="7" rx="2" fill="#0F172A" />
      <circle cx="30" cy="39.5" r="1.3" fill="#22D3EE" />
      <circle cx="35" cy="39.5" r="1.3" fill="#FBBF24" />
      {/* Helmet */}
      <circle cx="33" cy="19" r="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" />
      {/* Gold Visor */}
      <ellipse cx="35" cy="19" rx="8" ry="6" fill="url(#evaVisor)" stroke="#0284C7" strokeWidth="1.3" />
      <path d="M30 16.5 Q34 14.5 38 16.5" fill="none" stroke="#FEF9C3" strokeWidth="1.3" strokeLinecap="round" />
      {/* Arms */}
      <path d="M22 34 L12 43" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
      <path d="M44 34 L54 27" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
      {/* Legs & Lunar Boots */}
      <path d="M28 53 L25 66" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M38 53 L42 66" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" />
      <ellipse cx="24" cy="68" rx="4.5" ry="2.4" fill="#F59E0B" />
      <ellipse cx="43" cy="68" rx="4.5" ry="2.4" fill="#F59E0B" />
    </svg>
  );
}

const PHASE_LABELS = {
  idle: 'ON SURFACE · 1.62 m/s²',
  boarding: 'BOARDING AIRLOCK',
  countdown: 'IGNITION COUNTDOWN',
  flying: 'PARABOLIC FLIGHT · MANNED',
  landing: 'TOUCHDOWN & EVA EXIT',
};

export default function LunarScene3D({
  selectedDayId,
  onSelectDay,
  matchesFilter,
}) {
  const [landedDayId, setLandedDayId] = useState(selectedDayId || 'day-01');
  const [phase, setPhase] = useState('idle');
  const [countdownText, setCountdownText] = useState('');
  const [hatchOpen, setHatchOpen] = useState(false);
  const [astronautInside, setAstronautInside] = useState(false);
  const [astronautOnPad, setAstronautOnPad] = useState(false);
  const [boosters, setBoosters] = useState(false);
  const [dustSplashPos, setDustSplashPos] = useState(null);

  const initialCoords = PLANET_META[selectedDayId || 'day-01'].craterCoords;
  const [rocketPose, setRocketPose] = useState({
    x: initialCoords.x,
    y: initialCoords.y,
    liftPx: 0,
    tiltDeg: 0,
  });

  // Mouse-draggable 3D snowy lunar terrain tilt
  const [tilt, setTilt] = useState({ pitch: 44, yaw: 0 });
  const dragRef = useRef({ active: false, startX: 0, startY: 0, basePitch: 44, baseYaw: 0, moved: false });

  const timersRef = useRef([]);
  const rafRef = useRef(null);
  const missionRunRef = useRef(0);
  const currentPoseRef = useRef({ x: initialCoords.x, y: initialCoords.y });
  const targetDayRef = useRef(selectedDayId || 'day-01');
  const prevSelectedIdRef = useRef(selectedDayId || 'day-01');

  const clearMissionTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearMissionTimers();
      stopAllSpeech();
    };
  }, [clearMissionTimers]);

  const schedule = useCallback((fn, delay) => {
    const id = setTimeout(fn, delay);
    timersRef.current.push(id);
    return id;
  }, []);

  const launchToDay = useCallback(
    (targetDayId) => {
      targetDayRef.current = targetDayId;
      onSelectDay?.(targetDayId);
      const targetCoords = PLANET_META[targetDayId]?.craterCoords;
      if (!targetCoords) return;

      // If already idle on this crater, give a subtle moon hop cue without full relaunch
      if (phase === 'idle' && landedDayId === targetDayId) {
        playMoonJump();
        return;
      }

      clearMissionTimers();
      const runId = missionRunRef.current + 1;
      missionRunRef.current = runId;

      const fromCoords = { ...currentPoseRef.current };
      const flightDuration = boosters ? 950 : 1400;

      // Step 1: Boarding (hatch opens, airlock hiss + moon jump, astronaut hops inside)
      setPhase('boarding');
      setCountdownText('');
      setDustSplashPos(null);
      setHatchOpen(true);
      setAstronautInside(false);
      setAstronautOnPad(true);
      playAirlockHiss();
      playMoonJump();

      schedule(() => {
        if (missionRunRef.current !== runId) return;
        setAstronautInside(true);
        setAstronautOnPad(false);
        setHatchOpen(false);
      }, 650);

      // Step 2: Countdown ("1, 2, 3, Start!")
      schedule(() => {
        if (missionRunRef.current !== runId) return;
        setPhase('countdown');
        setCountdownText('1');
        playCountdownBeep(0);
      }, 900);

      schedule(() => {
        if (missionRunRef.current !== runId) return;
        setCountdownText('2');
        playCountdownBeep(1);
      }, 1420);

      schedule(() => {
        if (missionRunRef.current !== runId) return;
        setCountdownText('3');
        playCountdownBeep(2);
      }, 1940);

      schedule(() => {
        if (missionRunRef.current !== runId) return;
        setCountdownText('Start!');
        playCountdownBeep(3);
      }, 2460);

      // Step 3: Parabolic 3D Flight (man inside cockpit window!)
      schedule(() => {
        if (missionRunRef.current !== runId) return;
        setCountdownText('');
        setPhase('flying');
        setDustSplashPos({ x: fromCoords.x, y: fromCoords.y, key: `takeoff-${runId}` });
        playRocketBlast(flightDuration / 1000, boosters);

        const startTime = performance.now();
        const peakLift = boosters ? 195 : 145;

        const stepFlight = (now) => {
          if (missionRunRef.current !== runId) return;
          const rawT = Math.min(1, (now - startTime) / flightDuration);
          // Smooth ease-in-out
          const t = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) / 2;

          const x = fromCoords.x + (targetCoords.x - fromCoords.x) * t;
          const y = fromCoords.y + (targetCoords.y - fromCoords.y) * t;
          const liftPx = 4 * peakLift * rawT * (1 - rawT);

          // Tilt rocket smoothly along horizontal & arc velocity
          const dx = targetCoords.x - fromCoords.x;
          const verticalSlope = (1 - 2 * rawT) * 2.2;
          const tiltDeg = Math.max(-34, Math.min(34, dx * 0.45 - verticalSlope * 3));

          currentPoseRef.current = { x, y };
          setRocketPose({
            x,
            y,
            liftPx,
            tiltDeg: rawT > 0.9 ? tiltDeg * (1 - (rawT - 0.9) * 10) : tiltDeg,
          });

          if (rawT < 1) {
            rafRef.current = requestAnimationFrame(stepFlight);
          } else {
            // Step 4: Touchdown -> ONLY AFTER landing does hatch open & astronaut jump out!
            currentPoseRef.current = { x: targetCoords.x, y: targetCoords.y };
            setRocketPose({ x: targetCoords.x, y: targetCoords.y, liftPx: 0, tiltDeg: 0 });
            setLandedDayId(targetDayId);
            setPhase('landing');
            setDustSplashPos({ x: targetCoords.x, y: targetCoords.y, key: `land-${runId}` });
            playLandingThud();

            schedule(() => {
              if (missionRunRef.current !== runId) return;
              setHatchOpen(true);
              setAstronautInside(false);
              setAstronautOnPad(true);
              playAirlockHiss();
              playMoonJump();
            }, 300);

            schedule(() => {
              if (missionRunRef.current !== runId) return;
              setAstronautOnPad(false);
              setHatchOpen(false);
              setPhase('idle');
            }, 920);
          }
        };

        rafRef.current = requestAnimationFrame(stepFlight);
      }, 2880);
    },
    [boosters, clearMissionTimers, landedDayId, onSelectDay, phase, schedule]
  );

  // Launch automatically when parent changes selectedDayId externally (e.g., stage filter or search strip)
  useEffect(() => {
    if (selectedDayId && selectedDayId !== prevSelectedIdRef.current) {
      prevSelectedIdRef.current = selectedDayId;
      if (targetDayRef.current !== selectedDayId) {
        launchToDay(selectedDayId);
      }
    }
  }, [launchToDay, selectedDayId]);

  // Sync if parent externally changes selectedDayId (e.g., via search/Next Day) only when triggered
  const handleNextDay = () => {
    const idx = HOME_DAYS.findIndex((d) => d.id === selectedDayId);
    const nextIdx = idx >= 0 && idx < HOME_DAYS.length - 1 ? idx + 1 : 0;
    launchToDay(HOME_DAYS[nextIdx].id);
  };

  const handlePointerDown = (e) => {
    if (e.target.closest('button')) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      basePitch: tilt.pitch,
      baseYaw: tilt.yaw,
      moved: false,
    };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragRef.current.moved = true;
    }
    const nextYaw = Math.max(-22, Math.min(22, dragRef.current.baseYaw + dx * 0.12));
    const nextPitch = Math.max(26, Math.min(58, dragRef.current.basePitch - dy * 0.12));
    setTilt({ pitch: nextPitch, yaw: nextYaw });
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div className="space-y-4">
      {/* Lunar Controls & Quick Day Crater Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-700/70 bg-slate-900/85 backdrop-blur-md p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {HOME_DAYS.map((day) => {
            const active = selectedDayId === day.id;
            const match = matchesFilter ? matchesFilter(day) : true;
            return (
              <button
                key={day.id}
                type="button"
                onClick={() => launchToDay(day.id)}
                className={`rounded-full px-2.5 py-1 font-mono text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-sky-400 to-cyan-300 text-slate-950 shadow-[0_0_14px_rgba(56,189,248,0.65)]'
                    : 'border border-slate-600/80 bg-slate-800/90 text-slate-200 hover:border-sky-400/70 hover:text-white'
                } ${match ? 'opacity-100' : 'opacity-35'}`}
              >
                {day.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setBoosters((b) => !b)}
            aria-pressed={boosters}
            className={`rounded-xl px-3 py-1.5 font-mono text-xs font-bold transition-all cursor-pointer ${
              boosters
                ? 'bg-gradient-to-r from-cyan-400 to-sky-500 text-slate-950 shadow-[0_0_16px_rgba(56,189,248,0.55)]'
                : 'border border-slate-600 bg-slate-800 text-slate-200 hover:border-sky-400/60'
            }`}
          >
            ⚡ Boosters {boosters ? 'ON' : 'OFF'}
          </button>

          <button
            type="button"
            onClick={handleNextDay}
            className="rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-3.5 py-1.5 font-mono text-xs font-extrabold text-slate-950 hover:from-amber-300 hover:to-orange-400 transition-all shadow-[0_0_16px_rgba(251,146,60,0.45)] cursor-pointer"
          >
            🚀 Next Day →
          </button>
        </div>
      </div>

      {/* 3D White-Snow Lunar Viewport (Pure Dark Starry Sky — NO Earth Globe) */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="relative rounded-3xl border border-slate-700/80 bg-[linear-gradient(180deg,#020510_0%,#050B1C_44%,#0C172D_58%,#0F172A_100%)] overflow-hidden h-[460px] sm:h-[520px] select-none cursor-grab active:cursor-grabbing shadow-[0_20px_60px_rgba(2,6,23,0.85)]"
      >
        {/* Starry Space Sky (Zero Earth Globe) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[48%]">
          {STAR_POSITIONS.map((star, idx) => (
            <span
              key={idx}
              className={`space-star absolute rounded-full bg-white ${star.size}`}
              style={{ top: star.top, left: star.left, animationDelay: star.delay }}
            />
          ))}
        </div>

        {/* Top Lunar Telemetry Overlay */}
        <div className="pointer-events-none absolute top-3.5 left-4 right-4 z-30 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-sky-400/35 bg-slate-950/75 px-3 py-1 font-bold text-sky-200 backdrop-blur-md">
              {PHASE_LABELS[phase]}
            </span>
            <span className="hidden sm:inline-flex rounded-full border border-slate-600/70 bg-slate-950/75 px-2.5 py-1 text-slate-300 backdrop-blur-md">
              CRATER: {PLANET_META[landedDayId]?.craterName.toUpperCase()}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setTilt({ pitch: 44, yaw: 0 })}
            className="pointer-events-auto rounded-full border border-slate-600/80 bg-slate-950/80 px-2.5 py-1 text-[10px] font-bold text-slate-300 hover:border-sky-400 hover:text-white cursor-pointer"
          >
            ↺ Reset 3D Tilt
          </button>
        </div>

        {/* Centered "1, 2, 3, Start!" Ignition Countdown Overlay */}
        {phase === 'countdown' && countdownText && (
          <div className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center">
            <div
              key={countdownText}
              className="countdown-pop flex flex-col items-center justify-center rounded-3xl border-2 border-amber-300/80 bg-slate-950/85 px-10 py-6 backdrop-blur-xl shadow-[0_0_50px_rgba(251,191,36,0.5)]"
            >
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-sky-300">
                Lunar Ignition Sequence
              </span>
              <span className="mt-1 font-mono text-4xl sm:text-5xl font-black text-amber-300 drop-shadow-[0_0_16px_rgba(251,191,36,0.85)]">
                {countdownText}
              </span>
            </div>
          </div>
        )}

        {/* 3D Perspective Snowy Lunar Terrain Plane */}
        <div
          className="absolute inset-x-[-6%] bottom-[-6%] top-[24%] flex items-center justify-center"
          style={{ perspective: '1100px' }}
        >
          <div
            className="relative h-full w-full rounded-[44px] border-t-4 border-white/90 transition-transform duration-150 ease-out"
            style={{
              transform: `rotateX(${tilt.pitch}deg) rotateZ(${tilt.yaw}deg)`,
              transformStyle: 'preserve-3d',
              background:
                'radial-gradient(ellipse at 50% 25%, #FFFFFF 0%, #F1F5F9 42%, #E2E8F0 76%, #CBD5E1 100%)',
              boxShadow:
                'inset 0 24px 60px rgba(255,255,255,0.9), inset 0 -45px 80px rgba(100,116,139,0.55), 0 30px 70px rgba(2,6,23,0.9)',
            }}
          >
            {/* Snowy Lunar Ridges & Dashed Rover Track SVG */}
            <svg
              viewBox="0 0 1000 500"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
            >
              {/* Soft snowy ridge contours */}
              <path
                d="M0 140 Q 220 95, 480 150 T 1000 120"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="5"
                opacity="0.7"
              />
              <path
                d="M0 320 Q 260 280, 560 335 T 1000 295"
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="4"
                opacity="0.65"
              />
              {/* Dashed Rover Track linking Day-01 to Day-10 craters */}
              <polyline
                points={ROVER_TRACK_POINTS}
                fill="none"
                stroke="#64748B"
                strokeWidth="3"
                strokeDasharray="10 8"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.55"
                className="rover-track-flow"
              />
            </svg>

            {/* 10 Concave Lunar Crater Bowls */}
            {HOME_DAYS.map((day) => {
              const meta = PLANET_META[day.id];
              const isSelected = selectedDayId === day.id;
              const isLanded = landedDayId === day.id;
              const isMatch = matchesFilter ? matchesFilter(day) : true;

              return (
                <button
                  key={day.id}
                  type="button"
                  onClick={() => {
                    if (dragRef.current.moved) return;
                    launchToDay(day.id);
                  }}
                  aria-label={`Launch to ${day.label} (${meta.craterName}): ${day.title}`}
                  style={{
                    left: `${meta.craterCoords.x}%`,
                    top: `${meta.craterCoords.y}%`,
                  }}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer transition-all duration-300 focus:outline-none ${
                    isSelected ? 'z-20 scale-110' : 'z-10 hover:scale-105'
                  } ${isMatch ? 'opacity-100' : 'opacity-30 hover:opacity-80'}`}
                >
                  {/* Concave Snowy Crater Bowl */}
                  <div
                    className={`relative flex items-center justify-center rounded-full transition-all ${
                      meta.isSovereign ? 'h-14 w-16 sm:h-16 sm:w-20' : 'h-11 w-14 sm:h-12 sm:w-16'
                    } ${
                      isSelected
                        ? 'ring-3 ring-sky-500 shadow-[0_0_22px_rgba(14,165,233,0.6)]'
                        : 'ring-2 ring-white/80'
                    }`}
                    style={{
                      background: isLanded
                        ? 'radial-gradient(ellipse at 50% 60%, #94A3B8 0%, #CBD5E1 48%, #F8FAFC 85%, #FFFFFF 100%)'
                        : 'radial-gradient(ellipse at 50% 60%, #94A3B8 0%, #CBD5E1 52%, #E2E8F0 85%, #FFFFFF 100%)',
                      boxShadow:
                        'inset 0 6px 12px rgba(71,85,105,0.55), 0 4px 10px rgba(15,23,42,0.22)',
                    }}
                  >
                    <span
                      className={`font-mono text-xs font-extrabold ${
                        isSelected ? 'text-sky-900' : 'text-slate-700'
                      }`}
                    >
                      {day.dayNumber}
                    </span>
                  </div>

                  {/* Crater Label Badge */}
                  <span
                    className={`mt-1 rounded-full px-2 py-0.5 font-mono text-[9px] sm:text-[10px] font-bold whitespace-nowrap shadow-sm ${
                      isSelected
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-900/85 text-slate-100'
                    }`}
                  >
                    {day.label}
                  </span>
                </button>
              );
            })}

            {/* Snow-Dust Splash Ring on Liftoff / Touchdown */}
            {dustSplashPos && (
              <div
                key={dustSplashPos.key}
                style={{ left: `${dustSplashPos.x}%`, top: `${dustSplashPos.y}%` }}
                className="snow-dust-splash pointer-events-none absolute z-20 h-20 w-24 rounded-full border-4 border-white/90 bg-slate-200/45 blur-[1px]"
              />
            )}

            {/* 3D Astronaut on Snowy Surface (Hidden while Inside Rocket!) */}
            {!astronautInside && (
              <div
                aria-hidden="true"
                style={{
                  left: astronautOnPad ? `${rocketPose.x}%` : `${rocketPose.x + 5.5}%`,
                  top: `${rocketPose.y + 1.5}%`,
                  transform: astronautOnPad
                    ? 'translate(-50%, -125%) scale(0.75)'
                    : undefined,
                  opacity: astronautOnPad ? 0.65 : 1,
                  transition:
                    'left 420ms cubic-bezier(0.22, 1, 0.36, 1), top 420ms ease, transform 420ms ease, opacity 420ms ease',
                }}
                className={`pointer-events-none absolute z-30 ${
                  astronautOnPad ? '' : 'astronaut-moon-bounce'
                }`}
              >
                <Astronaut3DSvg />
              </div>
            )}

            {/* 3D Lunar Rocket (Sits on Crater, Rumbles on Countdown, Arcs During Flight) */}
            <div
              aria-hidden="true"
              style={{
                left: `${rocketPose.x}%`,
                top: `${rocketPose.y}%`,
                transform:
                  phase === 'countdown'
                    ? undefined
                    : `translate(-50%, -100%) translateY(${-rocketPose.liftPx}px)`,
              }}
              className={`pointer-events-none absolute z-30 ${
                phase === 'countdown' ? 'rocket-rumble' : ''
              }`}
            >
              <Rocket3DSvg
                hatchOpen={hatchOpen}
                astronautInside={astronautInside}
                thrustersOn={phase === 'flying' || countdownText === 'Start!'}
                boosters={boosters}
                tiltDeg={rocketPose.tiltDeg}
              />
            </div>
          </div>
        </div>

        {/* Bottom Interactive Hint */}
        <div className="pointer-events-none absolute bottom-3 left-4 right-4 z-30 flex items-center justify-between font-mono text-[10px] sm:text-[11px] text-slate-800 font-bold">
          <span className="rounded-full bg-white/85 px-2.5 py-0.5 shadow-sm">
            DRAG TERRAIN TO TILT 3D · CLICK ANY CRATER TO LAUNCH
          </span>
          <span className="hidden sm:inline rounded-full bg-white/85 px-2.5 py-0.5 shadow-sm">
            GRAVITY: 1.62 m/s²
          </span>
        </div>
      </div>
    </div>
  );
}
