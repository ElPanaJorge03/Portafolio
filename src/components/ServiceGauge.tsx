"use client";

import { useEffect, useId, useState } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";

interface ServiceGaugeProps {
  /** Target calibrated angle in degrees (-52 left rest pin, 0 center-right, +42 crimson peak). */
  angle: number;
  /** Whether a live probe is currently sweeping / loading. */
  probing?: boolean;
  /** Whether the service is healthy/online. False powers down dial and parks needle at left pin. */
  ok?: boolean;
  /** Visual scale variant of the instrument. */
  size?: "flagship" | "card" | "mini";
  /** Accessible label for screen readers. */
  label: string;
}

/**
 * Dark-glass VU ballistic meter styled for jorge.sys (Dark Void + Crimson peak + Maui Mist needle).
 * Powered-on meters illuminate with a deep #390007/#E11D38 dial glow; offline meters dim cleanly
 * to unlit slate and park their needle on the left rest pin.
 */
export function ServiceGauge({
  angle,
  probing = false,
  ok = true,
  size = "card",
  label,
}: ServiceGaugeProps) {
  const uid = useId();
  const prefersReduced = useReducedMotion();
  const [jitter, setJitter] = useState(0);

  useEffect(() => {
    if (prefersReduced || !ok || probing) {
      setJitter(0);
      return;
    }
    const spread = size === "mini" ? 1.6 : 2.4;
    const interval = window.setInterval(() => {
      setJitter((Math.random() * 2 - 1) * spread);
    }, 1900 + Math.floor(Math.random() * 700));
    return () => window.clearInterval(interval);
  }, [prefersReduced, ok, probing, size]);

  const targetAngle = !ok ? -52 : probing ? -46 : Math.max(-52, Math.min(44, angle + jitter));

  // Always start at -52 identically on SSR and client to prevent hydration mismatches
  const springRotation = useSpring(-52, {
    mass: 1,
    stiffness: size === "mini" ? 120 : 92,
    damping: size === "mini" ? 16 : 13,
  });

  useEffect(() => {
    if (prefersReduced) {
      springRotation.jump(targetAngle);
    } else {
      springRotation.set(targetAngle);
    }
  }, [targetAngle, prefersReduced, springRotation]);

  if (size === "mini") {
    const cx = 32;
    const cy = 32;
    const needleLen = 24;

    return (
      <div
        className="relative h-7 w-12 shrink-0 overflow-hidden rounded-[5px] border border-[var(--rule-strong)] bg-[var(--dial)]"
        role="img"
        aria-label={label}
      >
        <svg viewBox="0 0 64 36" className="block h-full w-full" aria-hidden="true">
          <path
            d="M 12 29 A 22 22 0 0 1 41 12"
            fill="none"
            stroke={ok ? "#58626B" : "#343A40"}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M 41 12 A 22 22 0 0 1 52 29"
            fill="none"
            stroke={ok ? "#E11D38" : "#444B52"}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <g transform={`translate(${cx} ${cy})`}>
            <motion.g style={{ rotate: springRotation }}>
              <circle cx={0} cy={0} r={needleLen} fill="none" />
              <line
                x1={0}
                y1={0}
                x2={0}
                y2={-needleLen}
                stroke={ok ? "#F0F4F5" : "#5A636C"}
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              {ok && (
                <line
                  x1={0}
                  y1={-(needleLen - 6)}
                  x2={0}
                  y2={-needleLen}
                  stroke="#E11D38"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              )}
            </motion.g>
          </g>
          <circle cx={cx} cy={cy} r="3.4" fill="#1C191B" stroke="#3A3034" strokeWidth="1" />
          <circle cx={cx} cy={cy} r="1.6" fill={ok ? "#E11D38" : "#5A636C"} />
        </svg>
      </div>
    );
  }

  const isFlagship = size === "flagship";
  const vbWidth = isFlagship ? 260 : 180;
  const vbHeight = isFlagship ? 92 : 70;
  const cx = vbWidth / 2;
  const cy = isFlagship ? 82 : 62;
  const r = isFlagship ? 70 : 50;
  const needleLen = r + 2;

  const ticks = [-54, -40, -26, -12, 0, 12, 24, 36, 46];
  const tickLines = ticks.map((deg) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    const isPeak = deg >= 12;
    const isMajor = deg === -54 || deg === -26 || deg === 0 || deg === 24 || deg === 46;
    const innerR = r - (isMajor ? 7.5 : 4.2);
    const outerR = r + 1;
    return {
      deg,
      isPeak,
      x1: cx + Math.cos(rad) * innerR,
      y1: cy + Math.sin(rad) * innerR,
      x2: cx + Math.cos(rad) * outerR,
      y2: cy + Math.sin(rad) * outerR,
    };
  });

  const polar = (deg: number, radius: number) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return { x: cx + Math.cos(rad) * radius, y: cy + Math.sin(rad) * radius };
  };

  const pStart = polar(-54, r);
  const pZero = polar(10, r);
  const pEnd = polar(46, r);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[7px] border border-[var(--rule)] bg-[var(--dial)] ${
        isFlagship ? "h-[86px]" : "h-[64px]"
      }`}
      role="img"
      aria-label={label}
    >
      <svg
        viewBox={`0 0 ${vbWidth} ${vbHeight}`}
        className="block h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`glow-${uid}`} cx="50%" cy="100%" r="85%">
            <stop offset="0%" stopColor="#E11D38" stopOpacity={ok ? "0.22" : "0.0"} />
            <stop offset="48%" stopColor="#390007" stopOpacity={ok ? "0.28" : "0.0"} />
            <stop offset="100%" stopColor="#090809" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Deep oxblood/crimson backlight when meter is powered on */}
        <rect x="0" y="0" width={vbWidth} height={vbHeight} fill={`url(#glow-${uid})`} />

        {/* Subtle instrument glass top sheen hairline */}
        <line x1="0" y1="0.5" x2={vbWidth} y2="0.5" stroke="#F0F4F5" strokeOpacity="0.06" />

        {/* Scale arc: steel normal band + classic VU Signal Crimson peak past zero */}
        <path
          d={`M ${pStart.x.toFixed(1)} ${pStart.y.toFixed(1)} A ${r} ${r} 0 0 1 ${pZero.x.toFixed(1)} ${pZero.y.toFixed(1)}`}
          fill="none"
          stroke={ok ? "#545F69" : "#34393F"}
          strokeWidth={isFlagship ? "1.8" : "1.5"}
          strokeLinecap="round"
        />
        <path
          d={`M ${pZero.x.toFixed(1)} ${pZero.y.toFixed(1)} A ${r} ${r} 0 0 1 ${pEnd.x.toFixed(1)} ${pEnd.y.toFixed(1)}`}
          fill="none"
          stroke={ok ? "#E11D38" : "#444B52"}
          strokeWidth={isFlagship ? "2.8" : "2.3"}
          strokeLinecap="round"
        />

        {/* Hairline calibration ticks */}
        {tickLines.map((tk) => (
          <line
            key={tk.deg}
            x1={tk.x1.toFixed(1)}
            y1={tk.y1.toFixed(1)}
            x2={tk.x2.toFixed(1)}
            y2={tk.y2.toFixed(1)}
            stroke={tk.isPeak ? (ok ? "#E11D38" : "#444B52") : ok ? "#424B54" : "#2D3238"}
            strokeWidth={tk.isPeak ? "1.4" : "1"}
          />
        ))}

        {/* Scale numerals on flagship dial */}
        {isFlagship && (
          <g fill="#7F8A94" fontFamily="var(--font-mono), monospace" fontSize="8">
            <text x={cx - 50} y={cy - 24} textAnchor="middle">
              -20
            </text>
            <text x={cx - 16} y={cy - 48} textAnchor="middle">
              -6
            </text>
            <text x={cx + 12} y={cy - 49} textAnchor="middle" fill="#B5C0C6">
              0
            </text>
            <text x={cx + 46} y={cy - 30} textAnchor="middle" fill={ok ? "#F24E64" : "#5A636C"}>
              +3
            </text>
          </g>
        )}

        {/* Ballistic spring-damped needle locked cleanly at (cx, cy) */}
        <g transform={`translate(${cx} ${cy})`}>
          <motion.g style={{ rotate: springRotation }}>
            <circle cx={0} cy={0} r={needleLen} fill="none" />
            <line
              x1={0}
              y1={0}
              x2={0}
              y2={-needleLen}
              stroke={ok ? "#F0F4F5" : "#5A636C"}
              strokeWidth={isFlagship ? "2.1" : "1.8"}
              strokeLinecap="round"
            />
            {ok && (
              <line
                x1={0}
                y1={-(needleLen - 12)}
                x2={0}
                y2={-needleLen}
                stroke="#E11D38"
                strokeWidth={isFlagship ? "2.1" : "1.8"}
                strokeLinecap="round"
              />
            )}
          </motion.g>
        </g>

        {/* Brushed bezel pivot screw */}
        <circle
          cx={cx}
          cy={cy}
          r={isFlagship ? "6.8" : "5.4"}
          fill="#1C191B"
          stroke="#46353B"
          strokeWidth="1.2"
        />
        <circle cx={cx} cy={cy} r={isFlagship ? "2.8" : "2.2"} fill={ok ? "#E11D38" : "#5A636C"} />
      </svg>
    </div>
  );
}
