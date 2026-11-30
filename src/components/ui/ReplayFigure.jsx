import { useEffect, useState } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

/**
 * ReplayFigure — "worth re-watching": a neon line figure framed in a camera
 * viewfinder, with a REC indicator, running timecode and a replay bar that
 * fills and loops. Pure SVG + CSS; all motion stops under reduced motion.
 */

const LOOP_SECONDS = 8;

function formatTimecode(totalFrames) {
  const fps = 24;
  const frames = totalFrames % fps;
  const secs = Math.floor(totalFrames / fps) % 60;
  const mins = Math.floor(totalFrames / (fps * 60)) % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return `00:${pad(mins)}:${pad(secs)}:${pad(frames)}`;
}

export default function ReplayFigure({ className = "" }) {
  const prefersReduced = useReducedMotion();
  const [frame, setFrame] = useState(24 * 27 + 11);

  useEffect(() => {
    if (prefersReduced) return;
    const id = setInterval(() => setFrame((f) => f + 1), 1000 / 24);
    return () => clearInterval(id);
  }, [prefersReduced]);

  return (
    <div className={`replay-figure ${prefersReduced ? "is-still" : ""} ${className}`}>
      <svg
        viewBox="0 0 320 320"
        width="100%"
        height="100%"
        role="img"
        aria-label="A neon line figure framed in a camera viewfinder, recording, with a replay bar beneath"
      >
        <defs>
          <radialGradient id="rf-bg" cx="50%" cy="42%" r="65%">
            <stop offset="0%" stopColor="#101a33" />
            <stop offset="60%" stopColor="#0a0d18" />
            <stop offset="100%" stopColor="#07080d" />
          </radialGradient>
          <linearGradient id="rf-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="55%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
          <linearGradient id="rf-bar" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
          <filter id="rf-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <clipPath id="rf-frame">
            <rect x="0" y="0" width="320" height="320" />
          </clipPath>
        </defs>

        <rect width="320" height="320" fill="url(#rf-bg)" />

        {/* Faint scan grid */}
        <g stroke="#3B82F6" strokeOpacity="0.07" strokeWidth="1">
          {Array.from({ length: 9 }, (_, i) => (
            <line key={`h${i}`} x1="0" x2="320" y1={32 * (i + 1)} y2={32 * (i + 1)} />
          ))}
        </g>

        {/* Floating particles */}
        <g fill="#818cf8" clipPath="url(#rf-frame)">
          {[
            [58, 92, 1.6, 0], [262, 70, 1.4, 1.2], [84, 210, 1.2, 2.1], [246, 186, 1.8, 0.6],
            [40, 150, 1.1, 2.8], [282, 128, 1.2, 1.7], [120, 58, 1, 3.3], [210, 240, 1.3, 0.9],
          ].map(([cx, cy, r, d], i) => (
            <circle key={i} className="rf-particle" cx={cx} cy={cy} r={r} style={{ animationDelay: `${d}s` }} />
          ))}
        </g>

        {/* Figure */}
        <g filter="url(#rf-glow)" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="160" cy="98" r="27" stroke="#60a5fa" strokeWidth="2.2" />
          <path
            d="M147 124 L147 138 C104 144 92 166 92 198 L92 268 M173 124 L173 138 C216 144 228 166 228 198 L228 268"
            stroke="url(#rf-body)"
            strokeWidth="2.2"
          />
          <g className="rf-circuit" stroke="#3B82F6" strokeWidth="1.1" strokeOpacity="0.85">
            <path d="M160 148 L160 236" />
            <path d="M132 170 L188 170" />
            <path d="M140 194 L180 194" />
            <path d="M160 170 L128 204 L128 236" />
            <path d="M160 170 L192 204 L192 236" />
            <path d="M118 158 L132 170 M202 158 L188 170" />
          </g>
          <g fill="#a78bfa" stroke="none">
            <circle className="rf-node" cx="160" cy="148" r="2.6" />
            <circle className="rf-node" cx="132" cy="170" r="2.6" style={{ animationDelay: "0.4s" }} />
            <circle className="rf-node" cx="188" cy="170" r="2.6" style={{ animationDelay: "0.8s" }} />
            <circle className="rf-node" cx="160" cy="194" r="2.6" style={{ animationDelay: "1.2s" }} />
            <circle className="rf-node" cx="128" cy="236" r="2.2" style={{ animationDelay: "1.6s" }} />
            <circle className="rf-node" cx="192" cy="236" r="2.2" style={{ animationDelay: "2s" }} />
          </g>
        </g>

        {/* Viewfinder corners */}
        <g fill="none" stroke="#60a5fa" strokeWidth="2.4" strokeLinecap="round" opacity="0.9">
          <path d="M24 52 L24 28 L48 28" />
          <path d="M272 28 L296 28 L296 52" />
          <path d="M24 236 L24 260 L48 260" />
          <path d="M272 260 L296 260 L296 236" />
        </g>
        {/* Centre focus mark */}
        <g stroke="#60a5fa" strokeOpacity="0.35" strokeWidth="1">
          <path d="M154 40 L166 40 M160 34 L160 46" />
        </g>

        {/* REC + timecode */}
        <circle className="rf-rec" cx="44" cy="46" r="5" fill="#ef4444" />
        <text x="56" y="50" fill="#f5f5f7" fontFamily='"JetBrains Mono", monospace' fontSize="11" letterSpacing="1.5">
          REC
        </text>
        <text
          x="292"
          y="50"
          textAnchor="end"
          fill="#a1a1aa"
          fontFamily='"JetBrains Mono", monospace'
          fontSize="10.5"
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {formatTimecode(frame)}
        </text>

        {/* Replay bar */}
        <g transform="translate(0 286)">
          <g className="rf-replay" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round">
            <path d="M38 5 A9 9 0 1 0 42 -2" />
            <path d="M42 -7 L42 -1.5 L36.5 -1.5" />
          </g>
          <rect x="60" y="1" width="236" height="4" rx="2" fill="#26263a" />
          <rect className="rf-progress" x="60" y="1" width="236" height="4" rx="2" fill="url(#rf-bar)" />
          <circle className="rf-knob" cx="60" cy="3" r="6" fill="#a78bfa" />
        </g>
      </svg>

      <style>{`
        .replay-figure { width: 100%; height: 100%; display: block; }
        .replay-figure svg { display: block; }
        .replay-figure .rf-progress { transform-box: fill-box; transform-origin: left center; animation: rf-fill ${LOOP_SECONDS}s linear infinite; }
        .replay-figure .rf-knob { animation: rf-knob ${LOOP_SECONDS}s linear infinite; }
        .replay-figure .rf-replay { transform-box: fill-box; transform-origin: center; animation: rf-spin ${LOOP_SECONDS}s ease-in-out infinite; }
        .replay-figure .rf-rec { animation: rf-blink 1.2s steps(1, end) infinite; }
        .replay-figure .rf-node { animation: rf-pulse 2.4s ease-in-out infinite; }
        .replay-figure .rf-particle { animation: rf-drift 6s ease-in-out infinite alternate; }
        @keyframes rf-fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes rf-knob { from { transform: translateX(0); } to { transform: translateX(236px); } }
        @keyframes rf-spin { 0%, 92% { transform: rotate(0deg); } 100% { transform: rotate(-360deg); } }
        @keyframes rf-blink { 0% { opacity: 1; } 50% { opacity: 0.2; } }
        @keyframes rf-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes rf-drift { from { transform: translateY(0); opacity: 0.35; } to { transform: translateY(-8px); opacity: 0.9; } }
        .replay-figure.is-still * { animation: none !important; }
        .replay-figure.is-still .rf-progress { transform: scaleX(0.62); }
        .replay-figure.is-still .rf-knob { transform: translateX(146px); }
        @media (prefers-reduced-motion: reduce) { .replay-figure * { animation: none !important; } }
      `}</style>
    </div>
  );
}
