import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, ArrowRight, Download, ChevronDown } from "lucide-react";
import gsap from "../../utils/gsap.config";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useTouchDevice } from "../../hooks/useTouchDevice";
import { HERO } from "../../data/portfolio.data";

const ICON_MAP = { github: Github, linkedin: Linkedin, mail: Mail };

function RippleButton({ className = "", children, href, to, target, rel, "aria-label": ariaLabel, style }) {
  const handleClick = (e) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement("span");
    const size = Math.max(rect.width, rect.height) * 1.5;
    ripple.style.cssText = `
      position:absolute;width:${size}px;height:${size}px;border-radius:50%;
      background:rgba(255,255,255,0.2);pointer-events:none;
      top:${e.clientY - rect.top - size / 2}px;
      left:${e.clientX - rect.left - size / 2}px;
      animation:ripple 0.7s ease-out forwards;
    `;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 800);
  };

  const props = { className: `relative overflow-hidden ${className}`, style, onClick: handleClick, "aria-label": ariaLabel };
  if (to) return <Link to={to} {...props}>{children}</Link>;
  return <a href={href} target={target} rel={rel} {...props}>{children}</a>;
}

export default function HeroSection() {
  const sectionRef = useRef(null);
  const badgeRef  = useRef(null);
  const h1Ref     = useRef(null);
  const subRef    = useRef(null);
  const btnRef    = useRef(null);
  const socialsRef = useRef(null);
  const glowRef   = useRef(null);
  const scrollIndicatorRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const isTouch = useTouchDevice();

  useEffect(() => {
    if (prefersReduced) return;

    const h1Spans     = h1Ref.current      ? [...h1Ref.current.querySelectorAll("span")] : [];
    const btnChildren = btnRef.current     ? [...btnRef.current.children]                : [];
    const socChildren = socialsRef.current ? [...socialsRef.current.children]            : [];

    gsap.set([badgeRef.current, subRef.current, scrollIndicatorRef.current], { opacity: 0, y: 30 });
    gsap.set(h1Spans,     { opacity: 0, y: 50 });
    gsap.set(btnChildren, { opacity: 0, y: 20 });
    gsap.set(socChildren, { opacity: 0, y: 15 });

    const tl = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.05 });
    tl.to(badgeRef.current, { opacity: 1, y: 0, duration: 0.6 })
      .to(h1Spans,     { opacity: 1, y: 0, stagger: 0.12, duration: 0.75 }, "-=0.3")
      .to(subRef.current, { opacity: 1, y: 0, duration: 0.6 }, "-=0.4")
      .to(btnChildren, { opacity: 1, y: 0, stagger: 0.12, duration: 0.5 }, "-=0.3")
      .to(socChildren, { opacity: 1, y: 0, stagger: 0.08, duration: 0.4 }, "-=0.2")
      .to(scrollIndicatorRef.current, { opacity: 1, y: 0, duration: 0.5 }, "-=0.2");

    if (glowRef.current) {
      gsap.to(glowRef.current, {
        scale: 1.15, opacity: 0.7, duration: 4,
        repeat: -1, yoyo: true, ease: "sine.inOut",
      });
    }

    return () => tl.kill();
  }, [prefersReduced]);

  useEffect(() => {
    if (prefersReduced || isTouch || !glowRef.current) return;
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top", end: "bottom top", scrub: true,
      onUpdate: (self) => gsap.set(glowRef.current, { y: self.progress * 100 }),
    });
    return () => trigger.kill();
  }, [prefersReduced, isTouch]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* ── Dot grid ───────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.055) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      {/* ── Blue radial glow ───────────────────────────────────── */}
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "5%", right: "8%",
          width: 600, height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(59,130,246,0.20) 0%, rgba(59,130,246,0.07) 40%, transparent 70%)",
          pointerEvents: "none",
          filter: "blur(2px)",
        }}
      />

      {/* ── Purple accent glow ─────────────────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-5%", left: "-5%",
          width: 480, height: 480,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
          filter: "blur(30px)",
        }}
      />

      {/* ── Vignette ───────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, transparent 50%, rgba(8,8,8,0.5) 100%)" }}
      />

      {/* ── Bottom fade ────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{ height: 140, background: "linear-gradient(to bottom, transparent, var(--bg-base))" }}
      />

      {/* ── Content ────────────────────────────────────────────── */}
      <div
        className="relative z-10 w-full max-w-7xl mx-auto"
        style={{ padding: "clamp(6rem, 10vw, 9rem) clamp(1.5rem, 6vw, 6rem) clamp(3rem, 6vw, 5rem)" }}
      >
        <div className="max-w-5xl">

          {/* Availability badge */}
          <div ref={badgeRef} style={{ marginBottom: "2rem" }}>
            <span
              className="inline-flex items-center gap-2.5 text-xs font-mono font-medium"
              style={{
                padding: "8px 16px",
                borderRadius: 40,
                border: "1px solid rgba(255,255,255,0.1)",
                background: "rgba(15,15,15,0.7)",
                backdropFilter: "blur(12px)",
                color: "var(--text-secondary)",
                boxShadow: "0 0 30px rgba(59,130,246,0.08)",
              }}
            >
              <span
                style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: "#34d399", boxShadow: "0 0 8px #34d399",
                  animation: "hero-pulse 2s ease-in-out infinite",
                  flexShrink: 0,
                }}
              />
              {HERO.badge}
            </span>
          </div>

          {/* Headline */}
          <h1
            ref={h1Ref}
            className="font-display font-extrabold leading-none"
            style={{ letterSpacing: "-0.03em", marginBottom: "2rem" }}
            aria-label={HERO.headlineParts.map((p) => p.text).join(" ")}
          >
            {HERO.headlineParts.map(({ text, gradient }) => (
              <span
                key={text}
                aria-hidden="true"
                className="block"
                style={{
                  fontSize: "clamp(2.1rem, 4.6vw, 4.25rem)",
                  lineHeight: 1.02,
                  paddingBottom: "0.06em",
                  overflowWrap: "normal",
                  wordBreak: "keep-all",
                  hyphens: "manual",
                  ...(gradient
                    ? {
                        background: "linear-gradient(125deg, #3B82F6 0%, #818cf8 40%, #a78bfa 70%, #3B82F6 100%)",
                        backgroundSize: "200% auto",
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        animation: "shimmer 4s linear infinite",
                      }
                    : { color: "var(--text-primary)" }),
                }}
              >
                {/* Non-breaking hyphen keeps "re-watching" on one line */}
                {text.replace("-", "‑")}
              </span>
            ))}
          </h1>

          {/* Subheading */}
          <p
            ref={subRef}
            className="text-base sm:text-lg text-(--text-secondary) leading-relaxed"
            style={{ maxWidth: 640, marginBottom: "2.5rem" }}
          >
            {HERO.subheading}
          </p>

          {/* CTA buttons */}
          <div ref={btnRef} className="flex flex-wrap gap-4" style={{ marginBottom: "3rem" }}>
            <RippleButton
              to="/projects"
              aria-label="View my projects"
              className="inline-flex items-center justify-center gap-2.5 text-sm font-semibold text-white group"
              style={{
                padding: "14px 28px",
                borderRadius: 16,
                background: "linear-gradient(135deg, #3B82F6 0%, #6366f1 100%)",
                boxShadow: "0 0 0 1px rgba(99,102,241,0.3), 0 8px 32px rgba(59,130,246,0.4)",
                minHeight: 52,
              }}
            >
              <span>View My Projects</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
            </RippleButton>

            <RippleButton
              href="/Sambhav_Oswal_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download resume"
              className="inline-flex items-center justify-center gap-2.5 text-sm font-medium group"
              style={{
                padding: "14px 28px",
                borderRadius: 16,
                border: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(22,22,22,0.6)",
                backdropFilter: "blur(12px)",
                color: "var(--text-secondary)",
                minHeight: 52,
              }}
            >
              <Download size={16} className="group-hover:translate-y-0.5 transition-transform" />
              <span>Download Resume</span>
            </RippleButton>
          </div>

          {/* Social links */}
          <div ref={socialsRef} className="flex items-center gap-4">
            {HERO.socials.map(({ label, href, icon }) => {
              const Icon = ICON_MAP[icon];
              return (
                <a
                  key={label}
                  href={href}
                  target={icon !== "mail" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="group flex items-center gap-2 transition-all duration-200"
                  style={{ color: "var(--text-muted)" }}
                >
                  <span
                    className="flex items-center justify-center transition-all duration-200"
                    style={{
                      width: 38, height: 38, borderRadius: 12,
                      border: "1px solid rgba(255,255,255,0.08)",
                      background: "rgba(15,15,15,0.6)",
                    }}
                  >
                    <Icon size={15} />
                  </span>
                  <span className="hidden sm:block text-xs font-mono">{label}</span>
                </a>
              );
            })}

            <div className="hidden sm:flex items-center gap-3" style={{ marginLeft: "0.25rem" }}>
              <div style={{ width: 1, height: 20, background: "rgba(255,255,255,0.1)" }} />
              <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>Open to work</span>
            </div>
          </div>

        </div>
      </div>

      {/* ── Scroll indicator ───────────────────────────────────── */}
      <div
        ref={scrollIndicatorRef}
        aria-hidden="true"
        className="absolute flex flex-col items-center gap-2"
        style={{ bottom: 32, left: "50%", transform: "translateX(-50%)", zIndex: 10 }}
      >
        <span className="font-mono uppercase" style={{ fontSize: 9, letterSpacing: "0.2em", color: "var(--text-muted)" }}>
          scroll
        </span>
        <ChevronDown size={14} style={{ color: "var(--text-muted)", animation: "bounce-y 1.8s ease-in-out infinite" }} />
      </div>

      {/* ── Keyframes ──────────────────────────────────────────── */}
      <style>{`
        @keyframes shimmer {
          0%   { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        @keyframes hero-pulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 8px #34d399; }
          50%       { opacity: 0.5; box-shadow: 0 0 4px #34d399; }
        }
        @keyframes bounce-y {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(6px); }
        }
        @keyframes ripple {
          0%   { transform: scale(0); opacity: 0.5; }
          100% { transform: scale(1); opacity: 0; }
        }
      `}</style>
    </section>
  );
}
