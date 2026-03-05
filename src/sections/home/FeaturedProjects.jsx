import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Github, ExternalLink, ArrowRight } from "lucide-react";
import gsap from "../../utils/gsap.config";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useTouchDevice } from "../../hooks/useTouchDevice";
import { PROJECTS } from "../../data/portfolio.data";

const STATUS_COLORS = {
  Completed: { bg: "rgba(52,211,153,0.1)", border: "rgba(52,211,153,0.3)", dot: "#34d399", text: "#34d399" },
  "In Progress": { bg: "rgba(251,191,36,0.1)", border: "rgba(251,191,36,0.3)", dot: "#fbbf24", text: "#fbbf24" },
};

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const spotlightRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const isTouch = useTouchDevice();

  useEffect(() => {
    const card = cardRef.current;
    if (!card || prefersReduced) return;

    const trigger = ScrollTrigger.create({
      trigger: card,
      start: "top 88%",
      once: true,
      onEnter: () => {
        gsap.fromTo(
          card,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, delay: index * 0.1, ease: "power3.out" }
        );
      },
    });

    // 3D tilt + spotlight — desktop only
    if (!isTouch) {
      const onMove = (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotX = (y - 0.5) * -8;
        const rotY = (x - 0.5) * 8;

        gsap.to(card, {
          rotateX: rotX,
          rotateY: rotY,
          duration: 0.4,
          ease: "power2.out",
          transformPerspective: 1000,
        });

        // Moving spotlight
        if (spotlightRef.current) {
          spotlightRef.current.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(59,130,246,0.1) 0%, transparent 60%)`;
          spotlightRef.current.style.opacity = "1";
        }
      };

      const onLeave = () => {
        gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "power2.out" });
        if (spotlightRef.current) spotlightRef.current.style.opacity = "0";
      };

      card.addEventListener("mousemove", onMove);
      card.addEventListener("mouseleave", onLeave);
      return () => {
        trigger.kill();
        card.removeEventListener("mousemove", onMove);
        card.removeEventListener("mouseleave", onLeave);
      };
    }

    return () => trigger.kill();
  }, [prefersReduced, isTouch, index]);

  const statusStyle = STATUS_COLORS[project.status] || STATUS_COLORS.Completed;

  return (
    <article
      ref={cardRef}
      style={{ opacity: 0, transformStyle: "preserve-3d" }}
      className="group relative flex flex-col rounded-2xl overflow-hidden
        border border-[--border] bg-[--bg-surface]
        hover:border-[--border-bright]
        transition-colors duration-300"
    >
      {/* Moving spotlight overlay */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 pointer-events-none z-0 transition-opacity duration-200 opacity-0 rounded-2xl"
        aria-hidden="true"
      />

      {/* Top accent bar */}
      <div
        className="h-px w-full"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(59,130,246,0.4), transparent)",
          opacity: 0,
          transition: "opacity 0.3s",
        }}
        ref={(el) => {
          if (el) {
            const card = cardRef.current;
            if (card) {
              card.addEventListener("mouseenter", () => (el.style.opacity = "1"));
              card.addEventListener("mouseleave", () => (el.style.opacity = "0"));
            }
          }
        }}
      />

      <div className="relative z-10 flex flex-col flex-1 p-6 sm:p-7">
        {/* Header row: status + number */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-2">
            {/* Status badge */}
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono font-medium"
              style={{
                background: statusStyle.bg,
                border: `1px solid ${statusStyle.border}`,
                color: statusStyle.text,
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ background: statusStyle.dot }}
              />
              {project.status}
            </span>
          </div>

          {/* Project number */}
          <span
            className="font-mono font-bold text-5xl leading-none select-none pointer-events-none
              transition-colors duration-300 group-hover:text-[--border-bright]"
            style={{ color: "var(--border)", fontVariantNumeric: "tabular-nums" }}
            aria-hidden="true"
          >
            {project.numLabel}
          </span>
        </div>

        {/* Project type */}
        <p className="font-mono text-[11px] text-[--text-muted] tracking-wider uppercase mb-2">
          {project.type}
        </p>

        {/* Title */}
        <h3
          className="font-display font-bold text-xl sm:text-2xl text-[--text-primary] leading-snug mb-3
            group-hover:text-white transition-colors duration-200"
        >
          {project.title}
        </h3>

        {/* Timeline */}
        <p className="font-mono text-xs text-[--text-muted] mb-4">{project.timeline}</p>

        {/* Description */}
        <p className="text-sm text-[--text-secondary] leading-relaxed line-clamp-3 mb-5 flex-1">
          {project.description}
        </p>

        {/* Tech stack chips */}
        <div className="flex flex-wrap gap-1.5 mb-5" aria-label="Technology stack">
          {project.techStack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 rounded-md text-[10px] font-mono
                border border-[--border] text-[--text-muted] bg-[--bg-elevated]"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 5 && (
            <span className="px-2 py-1 rounded-md text-[10px] font-mono border border-[--border] text-[--text-muted] bg-[--bg-elevated]">
              +{project.techStack.length - 5}
            </span>
          )}
        </div>

        {/* Highlight tag */}
        <p className="text-[11px] font-mono text-[--accent] mb-5 leading-relaxed">
          ✦ {project.highlight}
        </p>

        {/* Divider */}
        <div className="h-px bg-[--border] mb-5" />

        {/* Action row */}
        <div className="flex items-center gap-2.5">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className="flex items-center justify-center w-9 h-9 rounded-xl
                border border-[--border] text-[--text-muted]
                hover:text-[--text-primary] hover:border-[--border-bright] hover:bg-[--bg-elevated]
                transition-all duration-200 shrink-0"
            >
              <Github size={15} />
            </a>
          )}
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} live demo`}
              className="flex items-center justify-center w-9 h-9 rounded-xl
                border border-[--border] text-[--text-muted]
                hover:text-[--text-primary] hover:border-[--border-bright] hover:bg-[--bg-elevated]
                transition-all duration-200 shrink-0"
            >
              <ExternalLink size={15} />
            </a>
          )}

          <Link
            to={`/projects/${project.id}`}
            className="ml-auto inline-flex items-center gap-1.5 text-xs font-mono font-medium
              text-[--text-secondary] hover:text-[--accent]
              group/link transition-all duration-200"
            aria-label={`View details for ${project.title}`}
          >
            View Details
            <ArrowRight
              size={13}
              className="group-hover/link:translate-x-1 transition-transform duration-200"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function FeaturedProjects() {
  const headRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const featured = PROJECTS.filter((p) => p.featured);

  useEffect(() => {
    if (prefersReduced || !headRef.current) return;
    const trigger = ScrollTrigger.create({
      trigger: headRef.current,
      start: "top 88%",
      once: true,
      onEnter: () =>
        gsap.fromTo(
          headRef.current,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 }
        ),
    });
    return () => trigger.kill();
  }, [prefersReduced]);

  return (
    <section
      style={{
        padding: "clamp(4rem, 8vw, 9rem) clamp(1.5rem, 6vw, 6rem)",
        background: "linear-gradient(180deg, var(--bg-base) 0%, var(--bg-surface) 30%, var(--bg-surface) 70%, var(--bg-base) 100%)",
      }}
      className="relative"
      aria-labelledby="featured-projects-heading"
    >
      {/* Top/bottom dividers */}
      <div className="absolute top-0 left-6 right-6 sm:left-8 sm:right-8 lg:left-16 lg:right-16 xl:left-24 xl:right-24
        h-px bg-gradient-to-r from-transparent via-[--border] to-transparent" />
      <div className="absolute bottom-0 left-6 right-6 sm:left-8 sm:right-8 lg:left-16 lg:right-16 xl:left-24 xl:right-24
        h-px bg-gradient-to-r from-transparent via-[--border] to-transparent" />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div
          ref={headRef}
          style={{ opacity: 0 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-px bg-[--accent]" />
              <span className="font-mono text-xs text-[--accent] tracking-[0.15em] uppercase">// Selected work</span>
            </div>
            <h2
              id="featured-projects-heading"
              className="font-display font-extrabold text-[clamp(2.2rem,5vw,3.5rem)] text-[--text-primary] leading-tight tracking-tight"
            >
              Things I've
              <span
                style={{
                  display: "inline-block",
                  marginLeft: "0.25em",
                  background: "linear-gradient(125deg, #3B82F6 0%, #818cf8 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Built
              </span>
            </h2>
          </div>

          <Link
            to="/projects"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-mono text-[--text-muted]
              hover:text-[--accent] transition-colors duration-200 group shrink-0 pb-1"
            aria-label="View all projects"
          >
            View all projects
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Mobile view all */}
        <div className="mt-10 flex justify-center sm:hidden">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl
              border border-[--border-bright] text-sm font-mono text-[--text-secondary]
              hover:border-[--accent] hover:text-[--accent]
              transition-all duration-200 min-h-[48px]"
          >
            View All Projects
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
