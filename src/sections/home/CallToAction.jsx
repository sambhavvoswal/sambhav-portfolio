import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import gsap from "../../utils/gsap.config";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useReducedMotion } from "../../hooks/useReducedMotion";

function addRipple(e) {
  const btn = e.currentTarget;
  const rect = btn.getBoundingClientRect();
  const ripple = document.createElement("span");
  ripple.className = "ripple-effect";
  ripple.style.cssText = `width:60px;height:60px;top:${e.clientY - rect.top - 30}px;left:${e.clientX - rect.left - 30}px;`;
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 700);
}

export default function CallToAction() {
  const sectionRef = useRef(null);
  const innerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !innerRef.current) return;
    const trigger = ScrollTrigger.create({
      trigger: innerRef.current,
      start: "top 88%",
      once: true,
      onEnter: () =>
        gsap.fromTo(
          innerRef.current.children,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: "power3.out" }
        ),
    });
    return () => trigger.kill();
  }, [prefersReduced]);

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-16 relative overflow-hidden"
      aria-labelledby="cta-heading"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(59,130,246,0.07) 0%, transparent 70%)",
        }}
      />

      <div ref={innerRef} className="max-w-3xl mx-auto text-center relative z-10">
        <p className="font-mono text-xs text-[--accent] tracking-widest uppercase mb-3">
          // LET'S WORK TOGETHER
        </p>
        <h2
          id="cta-heading"
          className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[--text-primary] mb-4 leading-tight"
        >
          Have an idea?{" "}
          <span className="gradient-text">Let's build it.</span>
        </h2>
        <p className="text-sm sm:text-base text-[--text-secondary] mb-10 max-w-lg mx-auto">
          Open to internships, collaborations, and interesting conversations.
          Don't hesitate to reach out!
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/contact"
            onClick={addRipple}
            className="relative overflow-hidden inline-flex items-center justify-center gap-2 px-7 py-3.5
              rounded-xl bg-[--accent] text-white text-sm font-semibold
              hover:bg-blue-500 transition-all duration-200 hover:shadow-[0_0_24px_rgba(59,130,246,0.45)]
              min-h-[44px] min-w-[160px]"
            aria-label="Contact Sambhav Oswal"
          >
            <MessageCircle size={16} />
            Contact Me
          </Link>
          <Link
            to="/projects"
            onClick={addRipple}
            className="relative overflow-hidden inline-flex items-center justify-center gap-2 px-7 py-3.5
              rounded-xl border border-[--border-bright] text-[--text-secondary] text-sm font-medium
              hover:border-[--accent] hover:text-[--text-primary] hover:bg-[--accent-glow]
              transition-all duration-200 min-h-[44px] min-w-[160px]"
            aria-label="See all projects"
          >
            See All Projects
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
