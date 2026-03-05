import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import gsap from "../../utils/gsap.config";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { ABOUT } from "../../data/portfolio.data";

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
      <p className="text-xs font-mono text-[--text-muted] mt-1.5 tracking-wide uppercase">{label}</p>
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
          <div className="flex items-center gap-3 mb-6">
            <div className="w-6 h-px bg-[--accent]" />
            <span className="font-mono text-xs text-[--accent] tracking-[0.15em] uppercase">
              {ABOUT.sectionLabel}
            </span>
          </div>

          <h2
            id="about-preview-heading"
            className="font-display font-extrabold text-[--text-primary] leading-[1.05] tracking-tight mb-6"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.02em" }}
          >
            Crafting solutions at the{" "}
            <span
              style={{
                background: "linear-gradient(125deg, #3B82F6 0%, #818cf8 50%, #a78bfa 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              intersection of code &amp; creativity
            </span>
          </h2>

          <p className="text-base text-[--text-secondary] leading-relaxed mb-10 max-w-lg">
            {ABOUT.bioShort}
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap gap-10 sm:gap-12 mb-10">
            {ABOUT.stats.map((s) => (
              <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>

          {/* Read more */}
          <Link
            to="/about"
            className="inline-flex items-center gap-2.5 text-sm font-medium text-[--accent]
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

        {/* ── Right: Avatar visual (desktop) ─────────────── */}
        <div ref={rightRef} className="hidden lg:flex items-center justify-center">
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
              className="relative w-80 h-80 rounded-3xl overflow-hidden"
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

            {/* Floating skill chips */}
            {[
              { text: "React.js", pos: { top: -18, left: -28 },                              delay: 0   },
              { text: "Node.js",  pos: { top: -18, right: -28 },                             delay: 0.3 },
              { text: "MongoDB",  pos: { bottom: 60, left: -44 },                            delay: 0.6 },
              { text: "Express",  pos: { bottom: 60, right: -36 },                           delay: 0.9 },
              { text: "MERN",     pos: { bottom: -18, left: "50%", transform: "translateX(-50%)" }, delay: 1.2 },
            ].map(({ text, pos, delay }) => (
              <span
                key={text}
                aria-hidden="true"
                style={{
                  position: "absolute",
                  ...pos,
                  padding: "5px 12px",
                  borderRadius: 10,
                  background: "var(--bg-elevated)",
                  border: "1px solid var(--border-bright)",
                  fontSize: 11,
                  fontFamily: '"JetBrains Mono", monospace',
                  color: "var(--text-secondary)",
                  whiteSpace: "nowrap",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                  animation: `float-chip ${3 + delay * 0.3}s ease-in-out ${delay}s infinite alternate`,
                }}
              >
                {text}
              </span>
            ))}
          </div>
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
