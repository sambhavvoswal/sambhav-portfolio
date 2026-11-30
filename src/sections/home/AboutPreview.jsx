import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import gsap from "../../utils/gsap.config";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { ABOUT } from "../../data/portfolio.data";

// Seven slots around the 320px card: corners, mid-sides, bottom centre.
// No `transform` here — the float animation owns transform.
const CHIP_POSITIONS = [
  { top: -18, left: -28 },                                                // AI
  { top: -18, right: -28 },                                               // Full Stack
  { top: "calc(50% - 40px)", left: -64 },                                 // Content
  { top: "calc(50% - 40px)", right: -72 },                                // Public Speaking
  { bottom: 56, left: -40 },                                              // Stage
  { bottom: 56, right: -64 },                                             // Team Management
  { bottom: -18, left: 0, right: 0, margin: "0 auto", width: "fit-content" }, // Volunteering
];

const CHIP_STYLE = {
  padding: "5px 12px",
  borderRadius: 10,
  background: "var(--bg-elevated)",
  border: "1px solid var(--border-bright)",
  fontSize: 11,
  fontFamily: '"JetBrains Mono", monospace',
  color: "var(--text-secondary)",
  whiteSpace: "nowrap",
  boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
  listStyle: "none",
};

function StatCounter({ value, suffix, label }) {
  const numRef = useRef(null);
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = numRef.current;
    if (!el) return;

    if (prefersReduced) {
      el.textContent = value + suffix;
      return;
    }

    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top 90%",
      once: true,
      onEnter: () => {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: value,
          duration: 1.8,
          ease: "power2.out",
          onUpdate() {
            el.textContent = Math.round(obj.val) + suffix;
          },
        });
      },
    });
    return () => trigger.kill();
  }, [value, suffix, prefersReduced]);

  return (
    <div ref={containerRef} className="text-center sm:text-left">
      <div className="flex items-end gap-0.5">
        <span
          ref={numRef}
          className="font-display font-bold text-4xl sm:text-5xl leading-none"
          style={{
            background: "linear-gradient(135deg, #3B82F6, #818cf8)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {value}{suffix}
        </span>
      </div>
      <p className="text-xs font-mono text-(--text-muted) tracking-wide uppercase" style={{ marginTop: "0.375rem" }}>{label}</p>
    </div>
  );
}

export default function AboutPreview() {
  const sectionRef = useRef(null);
  const leftRef    = useRef(null);
  const rightRef   = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;

    const leftEls = leftRef.current?.children ? [...leftRef.current.children] : [];
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 80%",
      once: true,
      onEnter: () => {
        gsap.fromTo(
          leftEls,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, duration: 0.7, ease: "power3.out" }
        );
        if (rightRef.current) {
          gsap.fromTo(
            rightRef.current,
            { x: 40, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.2 }
          );
        }
      },
    });
    return () => trigger.kill();
  }, [prefersReduced]);

  return (
    <section
      ref={sectionRef}
      style={{ padding: "clamp(4rem, 8vw, 9rem) clamp(1.5rem, 6vw, 6rem)" }}
      className="relative"
      aria-labelledby="about-preview-heading"
    >
      {/* Subtle top border line */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: "linear-gradient(to right, transparent, rgba(255,255,255,0.08), transparent)" }}
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

        {/* ── Left: Text content ─────────────────────────── */}
        <div ref={leftRef}>
          {/* Section label */}
          <div className="flex items-center gap-3" style={{ marginBottom: "1.5rem" }}>
            <div className="w-6 h-px bg-(--accent)" />
            <span className="font-mono text-xs text-(--accent) tracking-[0.15em] uppercase">
              {ABOUT.sectionLabel}
            </span>
          </div>

          <h2
            id="about-preview-heading"
            className="font-display font-extrabold text-(--text-primary) leading-[1.05] tracking-tight"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.02em", marginBottom: "1.5rem" }}
          >
            {ABOUT.headingParts.plain}{" "}
            <span
              style={{
                background: "linear-gradient(125deg, #3B82F6 0%, #818cf8 50%, #a78bfa 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {ABOUT.headingParts.gradient}
            </span>
          </h2>

          <p className="text-base text-(--text-secondary) leading-relaxed max-w-lg" style={{ marginBottom: "2.5rem" }}>
            {ABOUT.bioShort}
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap gap-10 sm:gap-12" style={{ marginBottom: "2.5rem" }}>
            {ABOUT.stats.map((s) => (
              <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>

          {/* Read more */}
          <Link
            to="/about"
            className="inline-flex items-center gap-2.5 text-sm font-medium text-(--accent)
              hover:gap-4 transition-all duration-300 group"
            aria-label="Read more about Sambhav Oswal"
          >
            <span>Read full story</span>
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform duration-200"
            />
          </Link>
        </div>

        {/* ── Right: Avatar visual ────────────────────────── */}
        <div ref={rightRef} className="flex flex-col items-center justify-center">
          <div className="relative">
            {/* Outer glow ring */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: -40,
                borderRadius: "30px",
                background: "radial-gradient(ellipse at center, rgba(59,130,246,0.12) 0%, transparent 70%)",
                pointerEvents: "none",
              }}
            />

            {/* Avatar card */}
            <div
              className="relative w-60 h-60 lg:w-80 lg:h-80 rounded-3xl overflow-hidden"
              style={{
                background: "linear-gradient(135deg, var(--bg-elevated), var(--bg-surface))",
                border: "1px solid var(--border-bright)",
                boxShadow: "0 32px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(59,130,246,0.1)",
              }}
            >
              <img
                src="/avatar-placeholder.png"
                alt="Sambhav Oswal — Abstract developer avatar"
                className="w-full h-full object-cover"
                loading="lazy"
              />

              {/* Overlay shine */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "linear-gradient(135deg, rgba(59,130,246,0.08) 0%, transparent 50%, rgba(167,139,250,0.06) 100%)",
                }}
              />
            </div>

            {/* Floating interest chips — orbit the card on desktop */}
            {ABOUT.floatingTags.map((text, i) => {
              const delay = i * 0.3;
              return (
                <span
                  key={text}
                  aria-hidden="true"
                  className="about-chip hidden lg:block"
                  style={{
                    position: "absolute",
                    ...CHIP_POSITIONS[i % CHIP_POSITIONS.length],
                    ...CHIP_STYLE,
                    animation: `float-chip ${3 + delay * 0.3}s ease-in-out ${delay}s infinite alternate`,
                  }}
                >
                  {text}
                </span>
              );
            })}
          </div>

          {/* Interest chips — wrapped row below the card on tablet / mobile */}
          <ul
            className="lg:hidden flex flex-wrap justify-center gap-2 max-w-sm"
            style={{ marginTop: "2rem" }}
            aria-label="Interests"
          >
            {ABOUT.floatingTags.map((text) => (
              <li key={text} style={CHIP_STYLE}>{text}</li>
            ))}
          </ul>
        </div>
      </div>

      <style>{`
        @keyframes float-chip {
          from { transform: translateY(0px); }
          to   { transform: translateY(-10px); }
        }
      `}</style>
    </section>
  );
}
