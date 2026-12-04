import { useParams, Link } from "react-router-dom";
import { PROJECTS } from "../data/portfolio.data";
import { ArrowLeft } from "lucide-react";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = PROJECTS.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="page-wrapper flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="font-display font-extrabold text-[clamp(2.5rem,8vw,4rem)] text-(--text-primary) mb-4">404</h1>
          <p className="text-(--text-secondary) mb-6">Project not found.</p>
          <Link to="/projects" className="text-(--accent) hover:underline">← Back to Projects</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper py-16 px-4 sm:px-6 lg:px-16">
      <div className="max-w-4xl mx-auto">
        <Link to="/projects" className="inline-flex items-center gap-2 text-(--text-muted) hover:text-(--accent) text-sm mb-10 transition-colors">
          <ArrowLeft size={16} /> Back to Projects
        </Link>
        <span className="font-mono text-6xl font-bold text-(--border) block mb-2">{project.numLabel}</span>
        <h1 className="font-display font-bold text-4xl sm:text-5xl text-(--text-primary) mb-4">{project.title}</h1>
        <p className="text-(--text-secondary) mb-8 leading-relaxed">{project.descriptionLong}</p>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((t) => (
            <span key={t} className="px-3 py-1 rounded-lg text-xs font-mono border border-(--border) text-(--text-muted) bg-(--bg-elevated)">{t}</span>
          ))}
        </div>
        <p className="mt-6 text-xs font-mono text-(--accent)">{project.highlight}</p>
      </div>
    </div>
  );
}
