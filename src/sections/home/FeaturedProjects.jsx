import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Github, ExternalLink, ArrowRight } from "lucide-react";
import gsap from "../../utils/gsap.config";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useTouchDevice } from "../../hooks/useTouchDevice";
import { PROJECTS } from "../../data/portfolio.data";

// Note: globals.css has an unlayered `* { margin: 0; padding: 0 }` reset, which
// overrides Tailwind v4's (layered) padding/margin utilities. Spacing in this
// section is therefore done with inline padding and flex/grid `gap`.

const STATUS_COLORS = {
  Completed: { bg: "rgba(52,211,153,0.1)", border: "rgba(52,211,153,0.3)", dot: "#34d399", text: "#34d399" },
  "In Progress": { bg: "rgba(251,191,36,0.1)", border: "rgba(251,191,36,0.3)", dot: "#fbbf24", text: "#fbbf24" },
};

const chipStyle = {
  padding: "4px 8px",
  borderRadius: 6,
  border: "1px solid var(--border)",
  background: "var(--bg-elevated)",
  color: "var(--text-muted)",
  fontSize: 11,
  lineHeight: 1.3,
  whiteSpace: "nowrap",
};

const iconBtnStyle = {
  width: 38,
  height: 38,
  borderRadius: 12,
  border: "1px solid var(--border)",
  color: "var(--text-muted)",
};

function IconLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex items-center justify-center shrink-0 transition-colors duration-200
        hover:text-(--text-primary) hover:border-(--border-bright) hover:bg-(--bg-elevated)"
      style={iconBtnStyle}
    >
      {children}
    </a>
  );
}

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const spotlightRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const isTouch = useTouchDevice();

  // Reveal on scroll. The hidden state is set here (not inline), so cards stay
  // visible if GSAP never runs.
  useEffect(() => {
    const card = cardRef.current;
    if (!card || prefersReduced) return;

    gsap.set(card, { y: 40, opacity: 0 });
    const trigger = ScrollTrigger.create({
      trigger: card,
      start: "top 90%",
      once: true,
      onEnter: () =>
        gsap.to(card, { y: 0, opacity: 1, duration: 0.7, delay: index * 0.08, ease: "power3.out" }),
    });
    return () => {
      trigger.kill();
      gsap.set(card, { clearProps: "transform,opacity" });
    };
  }, [prefersReduced, index]);

  // Cursor spotlight — desktop only, no 3D tilt.
  useEffect(() => {
    const card = cardRef.current;
    const spot = spotlightRef.current;
    if (!card || !spot || isTouch || prefersReduced) return;

    const onMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      spot.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(59,130,246,0.10) 0%, transparent 60%)`;
      spot.style.opacity = "1";
    };
    const onLeave = () => { spot.style.opacity = "0"; };

    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseleave", onLeave);
    return () => {
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseleave", onLeave);
    };
  }, [isTouch, prefersReduced]);

  const statusStyle = STATUS_COLORS[project.status] || STATUS_COLORS.Completed;
  const techStack = project.techStack || [];
  const shownTech = techStack.slice(0, 5);
  const github = project.links?.github;
  const live = project.links?.live;

  return (
    <article
      ref={cardRef}
      className="group relative flex flex-col h-full min-w-0 overflow-hidden transition-colors duration-300
        border border-(--border) hover:border-(--border-bright)"
      style={{ borderRadius: 20, background: "var(--bg-surface)" }}
    >
      {/* Cursor spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-opacity duration-200"
        style={{ opacity: 0 }}
      />

      {/* Top accent line on hover */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: "linear-gradient(90deg, transparent, rgba(59,130,246,0.5), transparent)" }}
      />

      <div
        className="relative flex flex-col flex-1 min-w-0"
        style={{ padding: "clamp(22px, 2.2vw, 28px)", gap: 16 }}
      >
        {/* Header: status + number */}
        <div className="flex items-center justify-between" style={{ gap: 12 }}>
          <span
            className="inline-flex items-center font-mono font-medium"
            style={{
              gap: 6,
              padding: "4px 10px",
              borderRadius: 8,
              fontSize: 11,
              background: statusStyle.bg,
              border: `1px solid ${statusStyle.border}`,
              color: statusStyle.text,
            }}
          >
            <span className="rounded-full shrink-0" style={{ width: 6, height: 6, background: statusStyle.dot }} />
            {project.status}
          </span>

          <span
            aria-hidden="true"
            className="font-mono font-bold select-none transition-colors duration-300 group-hover:text-(--border-bright)"
            style={{ fontSize: 36, lineHeight: 1, color: "var(--border)", fontVariantNumeric: "tabular-nums" }}
          >
            {project.numLabel}
          </span>
        </div>

        {/* Type + title + timeline */}
        <div className="flex flex-col min-w-0" style={{ gap: 8 }}>
          <p
            className="font-mono uppercase"
            style={{ fontSize: 11, letterSpacing: "0.12em", color: "var(--text-muted)" }}
          >
            {project.type}
          </p>
          <h3
            className="font-display font-bold transition-colors duration-200 group-hover:text-white"
            style={{
              fontSize: "clamp(1.25rem, 1.6vw, 1.5rem)",
              lineHeight: 1.2,
              color: "var(--text-primary)",
              overflowWrap: "anywhere",
              textWrap: "balance",
            }}
          >
            {project.title}
          </h3>
          {project.timeline && (
            <p className="font-mono" style={{ fontSize: 12, color: "var(--text-muted)" }}>
              {project.timeline}
            </p>
          )}
        </div>

        {/* Description */}
        <p
          className="line-clamp-3"
          style={{ fontSize: 14, lineHeight: 1.65, color: "var(--text-secondary)" }}
        >
          {project.description}
        </p>

        {/* Tech chips */}
        {shownTech.length > 0 && (
          <ul className="flex flex-wrap font-mono" style={{ gap: 6, listStyle: "none" }} aria-label="Technology stack">
            {shownTech.map((tech) => (
              <li key={tech} style={chipStyle}>{tech}</li>
            ))}
            {techStack.length > shownTech.length && (
              <li style={chipStyle}>+{techStack.length - shownTech.length}</li>
            )}
          </ul>
        )}

        {/* Highlight */}
        {project.highlight && (
          <p className="font-mono" style={{ fontSize: 12, lineHeight: 1.6, color: "var(--accent)" }}>
            ✦ {project.highlight}
          </p>
        )}

        {/* Footer pinned to the bottom so cards in a row line up */}
        <div className="flex flex-col" style={{ gap: 16, marginTop: "auto", paddingTop: 4 }}>
          <div className="h-px w-full" style={{ background: "var(--border)" }} />
          <div className="flex items-center" style={{ gap: 10 }}>
            {github && (
              <IconLink href={github} label={`View ${project.title} on GitHub`}>
                <Github size={16} />
              </IconLink>
            )}
            {live && (
              <IconLink href={live} label={`View ${project.title} live`}>
                <ExternalLink size={16} />
              </IconLink>
            )}

            <Link
              to={`/projects/${project.id}`}
              className="group/link inline-flex items-center font-mono font-medium transition-colors duration-200
                text-(--text-secondary) hover:text-(--accent)"
              style={{ gap: 6, fontSize: 13, marginLeft: "auto", minHeight: 38 }}
              aria-label={`View details for ${project.title}`}
            >
              View details
              <ArrowRight size={14} className="transition-transform duration-200 group-hover/link:translate-x-1" />
            </Link>
          </div>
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
    const head = headRef.current;
    if (prefersReduced || !head) return;
    gsap.set(head, { y: 24, opacity: 0 });
    const trigger = ScrollTrigger.create({
      trigger: head,
      start: "top 90%",
      once: true,
      onEnter: () => gsap.to(head, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }),
    });
    return () => {
      trigger.kill();
      gsap.set(head, { clearProps: "transform,opacity" });
    };
  }, [prefersReduced]);

  return (
    <section
      className="relative"
      aria-labelledby="featured-projects-heading"
      style={{
        padding: "clamp(4rem, 8vw, 8rem) clamp(1rem, 5vw, 6rem)",
        background:
          "linear-gradient(180deg, var(--bg-base) 0%, var(--bg-surface) 30%, var(--bg-surface) 70%, var(--bg-base) 100%)",
      }}
    >
      {/* Top/bottom dividers */}
      <div
        aria-hidden="true"
        className="absolute top-0 h-px"
        style={{ left: "clamp(1rem, 5vw, 6rem)", right: "clamp(1rem, 5vw, 6rem)", background: "linear-gradient(90deg, transparent, var(--border), transparent)" }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 h-px"
        style={{ left: "clamp(1rem, 5vw, 6rem)", right: "clamp(1rem, 5vw, 6rem)", background: "linear-gradient(90deg, transparent, var(--border), transparent)" }}
      />

      <div className="max-w-7xl mx-auto flex flex-col" style={{ gap: "clamp(2.5rem, 4vw, 3.5rem)" }}>
        {/* Section header */}
        <div
          ref={headRef}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between"
          style={{ gap: 16 }}
        >
          <div className="flex flex-col" style={{ gap: 14 }}>
            <div className="flex items-center" style={{ gap: 12 }}>
              <div className="h-px" style={{ width: 24, background: "var(--accent)" }} />
              <span
                className="font-mono uppercase"
                style={{ fontSize: 12, letterSpacing: "0.15em", color: "var(--accent)" }}
              >
                // Selected work
              </span>
            </div>
            <h2
              id="featured-projects-heading"
              className="font-display font-extrabold"
              style={{
                fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                color: "var(--text-primary)",
              }}
            >
              Things I've{" "}
              <span
                style={{
                  background: "linear-gradient(125deg, #3B82F6 0%, #818cf8 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                built
              </span>
            </h2>
          </div>

          <Link
            to="/projects"
            className="group hidden sm:inline-flex items-center shrink-0 font-mono transition-colors duration-200
              text-(--text-muted) hover:text-(--accent)"
            style={{ gap: 8, fontSize: 14, paddingBottom: 6 }}
            aria-label="View all projects"
          >
            View all projects
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Cards grid: 1 → 2 → 3 columns, equal-height rows */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-stretch"
          style={{ gap: "clamp(16px, 2vw, 24px)" }}
        >
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Mobile "view all" */}
        <div className="flex justify-center sm:hidden">
          <Link
            to="/projects"
            className="inline-flex items-center font-mono transition-colors duration-200
              border border-(--border-bright) text-(--text-secondary) hover:border-(--accent) hover:text-(--accent)"
            style={{ gap: 8, padding: "14px 24px", borderRadius: 16, fontSize: 14, minHeight: 48 }}
          >
            View all projects
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
