import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function Experiences() {
  return (
    <div
      className="page-wrapper min-h-screen flex items-center"
      style={{ padding: "clamp(7rem, 12vw, 10rem) clamp(1.5rem, 6vw, 6rem) clamp(4rem, 8vw, 6rem)" }}
    >
      <div className="max-w-3xl mx-auto w-full">
        <div className="flex items-center gap-3" style={{ marginBottom: "1.25rem" }}>
          <div className="w-6 h-px bg-(--accent)" />
          <span className="font-mono text-xs text-(--accent) tracking-[0.15em] uppercase">// Experiences</span>
        </div>

        <h1
          className="font-display font-extrabold text-(--text-primary) leading-[1.05] tracking-tight"
          style={{ fontSize: "clamp(2.2rem, 6vw, 4rem)", marginBottom: "1.25rem" }}
        >
          Stories worth{" "}
          <span
            style={{
              background: "linear-gradient(125deg, #3B82F6 0%, #818cf8 50%, #a78bfa 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            re&#8209;watching
          </span>
        </h1>

        <p className="text-base sm:text-lg text-(--text-secondary) leading-relaxed" style={{ marginBottom: "2.5rem", maxWidth: 560 }}>
          Short stories from my life — events, mistakes and moments that shaped me. First entries coming soon.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl border border-(--border-bright) text-sm font-medium
            text-(--text-secondary) hover:text-(--text-primary) hover:border-(--accent) transition-all duration-200 min-h-[44px]"
          style={{ padding: "0 20px" }}
        >
          <ArrowLeft size={15} /> Back to home
        </Link>
      </div>
    </div>
  );
}
