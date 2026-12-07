"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useSystemStatus } from "@/context/StatusContext";

interface LegSpec {
  id: string;
  side: -1 | 1;
  /** Pair index 0 (rear/silk-holding) to 3 (front reaching) */
  pair: 0 | 1 | 2 | 3;
  hipX: number;
  hipY: number;
  femurLen: number;
  tibiaLen: number;
  tarsusLen: number;
  baseHip: number;
  baseKnee: number;
  baseTarsus: number;
  /** Alternating tetrapod arachnid gait phase offset (radians) */
  phase: number;
  /** How expressive this pair is during click flurry & idle testing */
  amp: number;
}

/**
 * Anatomically proportioned 8-leg rig (head-down arachnid suspended from spinnerets at top).
 * Coordinate space: viewBox 0 0 84 96, body centerline x = 42.
 * Abdomen sits y = 12..44 (spinnerets attached to silk at y = 10);
 * Cephalothorax sits y = 44..60 with pedipalps extending down toward y = 68.
 * Angles are in SVG degrees (0 = pointing right +X, 90 = down +Y, -90 = up -Y, 180 = left -X).
 */
const LEG_RIG: LegSpec[] = [
  // Pair IV (rear legs, reaching upward toward the silk thread)
  {
    id: "L4",
    side: -1,
    pair: 0,
    hipX: 37.5,
    hipY: 46,
    femurLen: 15.5,
    tibiaLen: 15,
    tarsusLen: 8.5,
    baseHip: -132,
    baseKnee: 46,
    baseTarsus: 24,
    phase: 0,
    amp: 0.85,
  },
  {
    id: "R4",
    side: 1,
    pair: 0,
    hipX: 46.5,
    hipY: 46,
    femurLen: 15.5,
    tibiaLen: 15,
    tarsusLen: 8.5,
    baseHip: -48,
    baseKnee: -46,
    baseTarsus: -24,
    phase: Math.PI,
    amp: 0.85,
  },
  // Pair III (shorter mid-rear stabilizing legs)
  {
    id: "L3",
    side: -1,
    pair: 1,
    hipX: 36.8,
    hipY: 49.5,
    femurLen: 12.5,
    tibiaLen: 11.5,
    tarsusLen: 7,
    baseHip: -164,
    baseKnee: -34,
    baseTarsus: -22,
    phase: Math.PI,
    amp: 0.9,
  },
  {
    id: "R3",
    side: 1,
    pair: 1,
    hipX: 47.2,
    hipY: 49.5,
    femurLen: 12.5,
    tibiaLen: 11.5,
    tarsusLen: 7,
    baseHip: -16,
    baseKnee: 34,
    baseTarsus: 22,
    phase: 0,
    amp: 0.9,
  },
  // Pair II (mid-front striding legs)
  {
    id: "L2",
    side: -1,
    pair: 2,
    hipX: 37,
    hipY: 53,
    femurLen: 14.5,
    tibiaLen: 13.5,
    tarsusLen: 8,
    baseHip: 162,
    baseKnee: -52,
    baseTarsus: -24,
    phase: 0,
    amp: 1.05,
  },
  {
    id: "R2",
    side: 1,
    pair: 2,
    hipX: 47,
    hipY: 53,
    femurLen: 14.5,
    tibiaLen: 13.5,
    tarsusLen: 8,
    baseHip: 18,
    baseKnee: 52,
    baseTarsus: 24,
    phase: Math.PI,
    amp: 1.05,
  },
  // Pair I (longest front sensory / reaching legs)
  {
    id: "L1",
    side: -1,
    pair: 3,
    hipX: 38.2,
    hipY: 56.5,
    femurLen: 16.5,
    tibiaLen: 15.5,
    tarsusLen: 9,
    baseHip: 134,
    baseKnee: -44,
    baseTarsus: -22,
    phase: Math.PI,
    amp: 1.25,
  },
  {
    id: "R1",
    side: 1,
    pair: 3,
    hipX: 45.8,
    hipY: 56.5,
    femurLen: 16.5,
    tibiaLen: 15.5,
    tarsusLen: 9,
    baseHip: 46,
    baseKnee: 44,
    baseTarsus: 22,
    phase: 0,
    amp: 1.25,
  },
];

interface RigPose {
  /** Per-leg joint offsets [dHip, dKnee, dTarsus] */
  legs: [number, number, number][];
  pedipalp: number;
  sway: number;
  drop: number;
  breathe: number;
}

const NEUTRAL_POSE: RigPose = {
  legs: LEG_RIG.map(() => [0, 0, 0]),
  pedipalp: 0,
  sway: 0,
  drop: 0,
  breathe: 1,
};

/**
 * Realistic articulated Spider-Man cameo suspended from a silk scroll-progress thread.
 * Features a 3-segment forward-kinematics leg rig (femur -> tibia -> tarsus) on all 8 legs:
 * - Cycles in true alternating tetrapod gait as the visitor scrolls
 * - Performs subtle living idle twitches & front-leg sensing
 * - Reacts to hover (front legs perk up) and click/tap (rapid startled leg flurry, silk bounce,
 *   pendulum sway, subtle Spider-Sense cue, and live re-ping of all production gauges)
 */
export function SpiderThread() {
  const uid = useId();
  const { t } = useLanguage();
  const { refresh, refreshing } = useSystemStatus();
  const prefersReduced = useReducedMotion();

  const railRef = useRef<HTMLDivElement>(null);
  const [railHeight, setRailHeight] = useState(520);
  const [pose, setPose] = useState<RigPose>(NEUTRAL_POSE);
  const [showSense, setShowSense] = useState(false);

  // Imperative kinematic simulation state (zero GC pressure per frame)
  const simRef = useRef({
    gaitPhase: 0,
    scrollEnergy: 0,
    lastScrollY: 0,
    burstEnergy: 0,
    burstTime: 0,
    hovered: false,
    idleClock: 0,
  });

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 165,
    damping: 24,
    mass: 0.7,
  });
  const activeProgress = prefersReduced ? scrollYProgress : smoothProgress;

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const measure = () => setRailHeight(Math.max(140, el.clientHeight - 54));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Feed scroll velocity into the arachnid gait engine
  useEffect(() => {
    if (prefersReduced) return;
    simRef.current.lastScrollY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - simRef.current.lastScrollY;
      simRef.current.lastScrollY = y;
      simRef.current.gaitPhase += delta * 0.055;
      simRef.current.scrollEnergy = Math.min(1, simRef.current.scrollEnergy + Math.abs(delta) * 0.016);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [prefersReduced]);

  // Real-time procedural arachnid kinematics loop (pauses when tab is hidden)
  useEffect(() => {
    if (prefersReduced) {
      setPose(NEUTRAL_POSE);
      return;
    }

    let rafId = 0;
    let lastTs = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (!document.hidden) {
        const s = simRef.current;
        s.idleClock += dt;
        s.scrollEnergy = Math.max(0, s.scrollEnergy - dt * 2.4);

        if (s.burstEnergy > 0.004) {
          s.burstTime += dt;
          s.burstEnergy *= Math.exp(-dt * 2.5);
        } else {
          s.burstEnergy = 0;
        }

        const time = s.idleClock;
        const burst = s.burstEnergy;
        const scroll = s.scrollEnergy;
        const hoverBoost = s.hovered ? 1 : 0;

        // Subtle periodic front-leg "tasting the air" pulse every ~4.5s
        const curiousWindow = Math.max(0, Math.sin(time * 0.72) - 0.55) / 0.45;
        const curiousWave = curiousWindow * Math.sin(time * 5.2);

        const legs: [number, number, number][] = LEG_RIG.map((leg) => {
          // 1. Alternating tetrapod climbing motion driven by scroll
          const climbWave = Math.sin(s.gaitPhase + leg.phase) * scroll * 14 * leg.amp;
          const climbKnee = Math.cos(s.gaitPhase + leg.phase) * scroll * 18 * leg.amp;

          // 2. Rapid startled leg flurry on click/tap (organic multi-frequency wave)
          const flurryFreq = 22 + leg.pair * 2.2;
          const flurryHip =
            Math.sin(s.burstTime * flurryFreq + leg.phase) * burst * 22 * leg.amp * leg.side;
          const flurryKnee =
            Math.cos(s.burstTime * (flurryFreq + 4) + leg.phase * 0.7) *
            burst *
            28 *
            leg.amp *
            leg.side;
          const flurryTarsus =
            Math.sin(s.burstTime * (flurryFreq + 7) + leg.phase) * burst * 20 * leg.side;

          // 3. Organic idle breathing & front-leg curiosity + hover alertness
          const idleSway = Math.sin(time * 1.45 + leg.phase * 0.6) * 2.1 * leg.amp;
          const frontSense =
            leg.pair === 3 ? curiousWave * 10 * leg.side + hoverBoost * 8 * leg.side : 0;
          const midAlert = leg.pair === 2 ? hoverBoost * 4 * leg.side : 0;

          const dHip = climbWave * leg.side + flurryHip + idleSway + frontSense + midAlert;
          const dKnee = climbKnee * leg.side + flurryKnee - idleSway * 1.15 - frontSense * 0.7;
          const dTarsus = flurryTarsus + (leg.pair === 3 ? curiousWave * 8 * leg.side : 0);

          return [dHip, dKnee, dTarsus];
        });

        const pedipalp =
          Math.sin(time * 3.1) * 5 +
          curiousWave * 10 +
          hoverBoost * 8 +
          Math.sin(s.burstTime * 28) * burst * 18;

        // Damped pendulum swing + vertical silk bounce on click
        const sway =
          Math.sin(time * 0.9) * 1.4 +
          Math.sin(s.gaitPhase * 0.35) * scroll * 4.5 +
          Math.sin(s.burstTime * 9.5) * burst * 13;

        const drop = Math.max(0, Math.sin(s.burstTime * 7.5)) * burst * 14;
        const breathe = 1 + Math.sin(time * 2.1) * 0.018;

        setPose({ legs, pedipalp, sway, drop, breathe });
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReduced]);

  const spiderY = useTransform(activeProgress, [0, 1], [16, railHeight]);
  const threadScale = useTransform(activeProgress, [0, 1], [0.032, 1]);

  const handleActivate = () => {
    simRef.current.burstEnergy = 1;
    simRef.current.burstTime = 0;
    setShowSense(true);
    void refresh();
    window.setTimeout(() => setShowSense(false), 1850);
  };

  return (
    <div
      ref={railRef}
      className="pointer-events-none fixed top-14 right-0.5 bottom-6 z-30 flex w-10 justify-center sm:right-2.5 sm:w-12"
    >
      {/* Faint guide silk (sits behind spider) */}
      <div className="z-0 h-full w-px bg-[#F0F4F5]/10" aria-hidden="true" />

      {/* Active descending crimson silk strand (sits behind spider) */}
      <motion.div
        aria-hidden="true"
        className="absolute top-0 z-0 h-full w-px bg-gradient-to-b from-[#E11D38]/25 via-[#E11D38]/75 to-[#F0F4F5]/80"
        style={{ scaleY: threadScale, transformOrigin: "top" }}
      />

      {/* Articulated Spider suspended from thread tip (in front of guide line) */}
      <motion.div
        style={{ y: spiderY }}
        className="pointer-events-auto absolute top-0 z-10 flex items-start justify-center"
      >
        {/* Origin-right transient Spider-Sense telemetry readout */}
        <span
          role="status"
          aria-live="polite"
          className={`font-mono-code pointer-events-none absolute top-3 right-11 rounded border border-[var(--crimson-wine)] bg-[#140B0D]/95 px-2.5 py-1 text-[10.5px] whitespace-nowrap text-[var(--ink)] transition-[opacity,transform] duration-200 sm:right-13 ${
            showSense
              ? "translate-x-0 scale-100 opacity-100"
              : "translate-x-1 scale-95 opacity-0"
          }`}
          style={{ transformOrigin: "right center" }}
        >
          {refreshing
            ? t("spider-sense · sondeando", "spider-sense · probing")
            : t("spider-sense · re-ping ok", "spider-sense · re-ping ok")}
        </span>

        <button
          type="button"
          onClick={handleActivate}
          onPointerEnter={() => {
            simRef.current.hovered = true;
          }}
          onPointerLeave={() => {
            simRef.current.hovered = false;
          }}
          aria-label={t(
            "Cameo Spider-Man: tocar para mover las patas y re-sondear los medidores en vivo",
            "Spider-Man cameo: click to animate legs and re-ping live service gauges"
          )}
          title={t("Tocar para activar Spider-Sense y re-sondear", "Click to trigger Spider-Sense & re-ping")}
          className="relative -mt-1.5 flex h-12 w-11 cursor-pointer items-start justify-center border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-[var(--accent)] sm:h-14 sm:w-12"
          style={{
            transform: `translateY(${pose.drop.toFixed(1)}px) rotate(${pose.sway.toFixed(2)}deg)`,
            transformOrigin: "50% 6px",
          }}
        >
          {/* Extra silk stretch line visible during bounce drop */}
          {pose.drop > 0.4 && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[calc(100%-6px)] left-1/2 w-px -translate-x-1/2 bg-[#F0F4F5]/70"
              style={{ height: `${(pose.drop + 4).toFixed(1)}px` }}
            />
          )}

          {/* Brief crimson Spider-Sense zags on click */}
          {showSense && !prefersReduced && (
            <svg
              viewBox="0 0 84 96"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <g
                fill="none"
                stroke="#F24E64"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M 10 58 L 16 62 L 11 67 L 17 70" />
                <path d="M 74 58 L 68 62 L 73 67 L 67 70" />
                <path d="M 22 78 L 26 74 L 24 81" />
                <path d="M 62 78 L 58 74 L 60 81" />
              </g>
            </svg>
          )}

          {/* Realistic 3-segment articulated obsidian + crimson spider */}
          <svg
            viewBox="0 0 84 96"
            className="h-[40px] w-[36px] overflow-visible drop-shadow-[0_6px_8px_rgba(0,0,0,0.8)] sm:h-[56px] sm:w-[50px]"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id={`abd-${uid}`} cx="38%" cy="32%" r="68%">
                <stop offset="0%" stopColor="#4A4E57" />
                <stop offset="44%" stopColor="#1B1B20" />
                <stop offset="100%" stopColor="#08080A" />
              </radialGradient>
              <radialGradient id={`ceph-${uid}`} cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#42464F" />
                <stop offset="55%" stopColor="#18191E" />
                <stop offset="100%" stopColor="#09090B" />
              </radialGradient>
              <linearGradient id={`leg-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#353942" />
                <stop offset="55%" stopColor="#202229" />
                <stop offset="100%" stopColor="#101116" />
              </linearGradient>
              <linearGradient id={`sheen-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F0F4F5" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#F0F4F5" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Silk anchor filament meeting spinnerets */}
            <line x1="42" y1="0" x2="42" y2="13" stroke="#E11D38" strokeOpacity="0.85" strokeWidth="1" />

            {/* 8 articulated 3-segment legs (femur -> tibia -> tarsus) */}
            {LEG_RIG.map((leg, idx) => {
              const [dHip, dKnee, dTarsus] = pose.legs[idx];
              const hipA = leg.baseHip + dHip;
              const kneeA = leg.baseKnee + dKnee;
              const tarsusA = leg.baseTarsus + dTarsus;

              return (
                <g
                  key={leg.id}
                  transform={`translate(${leg.hipX} ${leg.hipY}) rotate(${hipA.toFixed(1)})`}
                >
                  {/* Femur */}
                  <path
                    d={`M 0 -1.55 L ${leg.femurLen} -0.95 L ${leg.femurLen} 0.95 L 0 1.55 Z`}
                    fill={`url(#leg-${uid})`}
                    stroke="#6B737E"
                    strokeWidth="0.55"
                  />
                  {/* Jointed knee knuckle with subtle crimson accent on front & rear pairs */}
                  <circle
                    cx={leg.femurLen}
                    cy={0}
                    r="1.2"
                    fill={leg.pair === 3 || leg.pair === 0 ? "#9E162A" : "#343842"}
                    stroke="#747D88"
                    strokeWidth="0.4"
                  />
                  {/* Tibia */}
                  <g transform={`translate(${leg.femurLen} 0) rotate(${kneeA.toFixed(1)})`}>
                    <path
                      d={`M 0 -0.95 L ${leg.tibiaLen} -0.52 L ${leg.tibiaLen} 0.52 L 0 0.95 Z`}
                      fill={`url(#leg-${uid})`}
                      stroke="#636B76"
                      strokeWidth="0.5"
                    />
                    <circle cx={leg.tibiaLen} cy={0} r="0.7" fill="#343842" />
                    {/* Tarsus (fine tapered foot tip) */}
                    <g transform={`translate(${leg.tibiaLen} 0) rotate(${tarsusA.toFixed(1)})`}>
                      <path
                        d={`M 0 -0.52 L ${leg.tarsusLen} 0 L 0 0.52 Z`}
                        fill="#262932"
                        stroke="#7B8490"
                        strokeWidth="0.45"
                      />
                    </g>
                  </g>
                </g>
              );
            })}

            {/* Articulated front pedipalps (feelers near head) */}
            <g transform={`translate(39.4 58.2) rotate(${(106 + pose.pedipalp).toFixed(1)})`}>
              <path d="M 0 -0.9 L 6.5 -0.4 L 9.5 0.6 L 6.5 0.6 L 0 0.9 Z" fill="#1E2026" stroke="#4D535C" strokeWidth="0.4" />
            </g>
            <g transform={`translate(44.6 58.2) rotate(${(74 - pose.pedipalp).toFixed(1)})`}>
              <path d="M 0 -0.9 L 6.5 -0.6 L 9.5 -0.6 L 6.5 0.4 L 0 0.9 Z" fill="#1E2026" stroke="#4D535C" strokeWidth="0.4" />
            </g>

            {/* Glossy sculpted abdomen with subtle breathing + crimson Black Widow / Spider-Man mark */}
            <g transform={`translate(42 29) scale(${pose.breathe.toFixed(3)}) translate(-42 -29)`}>
              {/* Spinneret tip */}
              <path d="M 40.3 13.5 L 42 10.6 L 43.7 13.5 Z" fill="#19191E" />
              {/* Main organic abdomen */}
              <ellipse
                cx="42"
                cy="29.5"
                rx="11.2"
                ry="15.5"
                fill={`url(#abd-${uid})`}
                stroke="#3A3D44"
                strokeWidth="0.8"
              />
              {/* Specular wet-chitin highlight on upper-left curve */}
              <ellipse
                cx="37.6"
                cy="22.8"
                rx="3.4"
                ry="6.6"
                transform="rotate(-14 37.6 22.8)"
                fill={`url(#sheen-${uid})`}
              />
              {/* Authentic glossy crimson hourglass marking */}
              <path
                d="M 38.6 23.2 L 45.4 23.2 L 43.1 29.3 L 45.6 35.6 L 38.4 35.6 L 40.9 29.3 Z"
                fill="#E11D38"
              />
              <path
                d="M 39.4 23.9 L 44.6 23.9 L 42.6 29.1 L 41.4 29.1 Z"
                fill="#F24E64"
                fillOpacity="0.45"
              />
            </g>

            {/* Pedicel waist */}
            <ellipse cx="42" cy="44.8" rx="3.2" ry="2.2" fill="#0B0B0D" />

            {/* Sculpted cephalothorax (prosoma) */}
            <path
              d="M 35.4 49.5 C 35.4 45.2 38.2 43.8 42 43.8 C 45.8 43.8 48.6 45.2 48.6 49.5 C 48.6 54.4 46.2 58.6 42 59.2 C 37.8 58.6 35.4 54.4 35.4 49.5 Z"
              fill={`url(#ceph-${uid})`}
              stroke="#454952"
              strokeWidth="0.75"
            />
            {/* Subtle thoracic ridge sheen */}
            <ellipse cx="40.3" cy="49.2" rx="2.1" ry="4.1" fill={`url(#sheen-${uid})`} />

            {/* Subtle eye cluster glint at head apex */}
            <circle cx="40.2" cy="57.4" r="0.85" fill="#F0F4F5" fillOpacity="0.82" />
            <circle cx="43.8" cy="57.4" r="0.85" fill="#F0F4F5" fillOpacity="0.82" />
            <circle cx="38.5" cy="56.2" r="0.55" fill="#E11D38" fillOpacity="0.8" />
            <circle cx="45.5" cy="56.2" r="0.55" fill="#E11D38" fillOpacity="0.8" />
          </svg>
        </button>
      </motion.div>
    </div>
  );
}
