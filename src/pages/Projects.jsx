import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { PROJECTS, PROJECT_FILTERS } from "../data/portfolio.data";

const STATUS_COLORS = {
  Completed: { bg: "rgba(52,211,153,0.1)", border: "rgba(52,211,153,0.3)", dot: "#34d399", text: "#34d399" },
  "In Progress": { bg: "rgba(251,191,36,0.1)", border: "rgba(251,191,36,0.3)", dot: "#fbbf24", text: "#fbbf24" },
};

function FilterChip({ active, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "min-h-[40px] px-4 rounded-xl border text-xs font-mono tracking-wide",
        "transition-all duration-200",
        active
          ? "border-(--accent) text-(--accent) bg-(--accent-glow)"
          : "border-(--border) text-(--text-secondary) hover:border-(--border-bright) hover:text-(--text-primary)",
      ].join(" ")}
      aria-pressed={active}
    >
      {label}
    </button>
  );
}

// A small "terminal window" that fills the visual half of each card with the
// project's highlights, so the panel isn't an empty block.
function ProjectTerminal({ project }) {
  const lines = (project.highlight || "").split("·").map((s) => s.trim()).filter(Boolean);
  return (
    <div
      className="w-full max-w-md rounded-2xl border border-(--border-bright) bg-black/60 backdrop-blur-sm
        shadow-[0_24px_60px_rgba(0,0,0,0.45)] overflow-hidden transition-transform duration-500
        group-hover:-translate-y-1"
      aria-hidden="true"
    >
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-(--border)">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]/80" />
        <span className="ml-3 font-mono text-[10px] text-(--text-muted) truncate">
          ~/projects/{project.shortTitle || project.id}
        </span>
      </div>
      <div className="px-4 py-4 font-mono text-[12px] leading-relaxed flex flex-col gap-1.5">
        <p className="text-(--text-muted)">
          <span className="text-(--accent)">$</span> cat highlights.txt
        </p>
        {lines.map((l) => (
          <p key={l} className="text-(--text-secondary)">
            <span className="text-[#34d399]">✓</span> {l}
          </p>
        ))}
        <p className="text-(--text-muted)">
          <span className="text-(--accent)">$</span>
          <span className="inline-block w-2 h-3.5 align-middle ml-1 bg-(--accent)/70 motion-safe:animate-pulse" />
        </p>
      </div>
    </div>
  );
}

function ProjectRow({ project, index }) {
  const statusStyle = STATUS_COLORS[project.status] || STATUS_COLORS.Completed;
  const flipped = index % 2 === 1;

  return (
    <article
      className={[
        "group relative overflow-hidden rounded-3xl border border-(--border) bg-(--bg-surface)",
        "transition-colors duration-300 hover:border-(--border-bright)",
      ].join(" ")}
    >
      {/* subtle corner glow */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(59,130,246,0.25) 0%, transparent 65%)" }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        {/* Visual */}
        <div
          className={[
            "relative p-6 sm:p-8 min-h-[220px] lg:min-h-[320px]",
            "flex items-center border-b lg:border-b-0 lg:border-r border-(--border)",
            flipped ? "lg:order-2 lg:border-r-0 lg:border-l" : "",
          ].join(" ")}
        >
          <div className="absolute inset-0 dot-grid opacity-[0.25]" aria-hidden="true" />
          <div className="absolute inset-0 noise opacity-[0.3]" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background: flipped
                ? "radial-gradient(ellipse at 80% 20%, rgba(129,140,248,0.14) 0%, transparent 60%)"
                : "radial-gradient(ellipse at 20% 20%, rgba(59,130,246,0.16) 0%, transparent 60%)",
            }}
          />

          <div className="relative z-10 w-full flex flex-col gap-8">
            <ProjectTerminal project={project} />

            <div>
            <div className="flex items-center gap-3 mb-4">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono font-medium"
                style={{
                  background: statusStyle.bg,
                  border: `1px solid ${statusStyle.border}`,
                  color: statusStyle.text,
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: statusStyle.dot }} />
                {project.status}
              </span>
              <span className="font-mono text-[10px] text-(--text-muted) tracking-[0.16em] uppercase">
                {project.timeline}
              </span>
            </div>

            <div className="flex items-baseline gap-3">
              <span
                className="font-mono font-bold text-5xl sm:text-6xl leading-none select-none pointer-events-none"
                style={{ color: "var(--border)", fontVariantNumeric: "tabular-nums" }}
                aria-hidden="true"
              >
                {project.numLabel}
              </span>
              <p className="font-mono text-[11px] text-(--text-muted) tracking-wider uppercase">
                {project.type}
              </p>
            </div>

            </div>
          </div>
        </div>

        {/* Content */}
        <div className={["p-6 sm:p-8 lg:p-10", flipped ? "lg:order-1" : ""].join(" ")}>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-(--text-primary) leading-tight">
            {project.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-(--text-secondary) leading-relaxed">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.techStack.slice(0, 8).map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-xl text-[10px] font-mono border border-(--border) text-(--text-muted) bg-(--bg-elevated)"
              >
                {t}
              </span>
            ))}
            {project.techStack.length > 8 && (
              <span className="px-3 py-1 rounded-xl text-[10px] font-mono border border-(--border) text-(--text-muted) bg-(--bg-elevated)">
                +{project.techStack.length - 8}
              </span>
            )}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
            <Link
              to={`/projects/${project.id}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl
                bg-(--accent) text-white text-sm font-semibold
                hover:bg-blue-500 transition-all duration-200
                min-h-[48px]"
              aria-label={`View details for ${project.title}`}
            >
              View Details
              <ArrowRight size={16} />
            </Link>

            <div className="flex items-center gap-2">
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-12 h-12 rounded-2xl
                    border border-(--border) text-(--text-secondary)
                    hover:text-(--text-primary) hover:border-(--border-bright) hover:bg-(--bg-elevated)
                    transition-all duration-200"
                  aria-label={`Open ${project.title} GitHub`}
                >
                  <Github size={18} />
                </a>
              )}
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-12 h-12 rounded-2xl
                    border border-(--border) text-(--text-secondary)
                    hover:text-(--text-primary) hover:border-(--border-bright) hover:bg-(--bg-elevated)
                    transition-all duration-200"
                  aria-label={`Open ${project.title} live demo`}
                >
                  <ExternalLink size={18} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => {
    if (filter === "All") return PROJECTS;
    return PROJECTS.filter((p) => (p.filterTags || []).includes(filter));
  }, [filter]);

  return (
    <div className="page-wrapper px-4 sm:px-6 lg:px-16 py-12 sm:py-14">
      <div className="max-w-6xl mx-auto pt-8 sm:pt-12">
        <header className="mb-10 sm:mb-12">
          <p className="font-mono text-xs text-(--accent) tracking-widest uppercase mb-3">// MY WORK</p>
          <h1 className="font-display font-extrabold text-[clamp(2.1rem,6vw,4rem)] text-(--text-primary) leading-tight">
            Projects
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-(--text-secondary) leading-relaxed">
            A selection of things I’ve built—focused on real-world problems, clean UX, and practical engineering trade-offs.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {PROJECT_FILTERS.map((label) => (
              <FilterChip
                key={label}
                label={label}
                active={filter === label}
                onClick={() => setFilter(label)}
              />
            ))}
          </div>
        </header>

        <div className="flex flex-col gap-6 sm:gap-7">
          {filtered.map((p, i) => (
            <ProjectRow key={p.id} project={p} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-16 text-center">
            <p className="text-sm text-(--text-secondary)">No projects match that filter yet.</p>
            <button
              type="button"
              onClick={() => setFilter("All")}
              className="mt-4 inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl
                border border-(--border-bright) text-sm font-mono text-(--text-secondary)
                hover:border-(--accent) hover:text-(--accent) transition-all duration-200"
            >
              Clear filter
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
