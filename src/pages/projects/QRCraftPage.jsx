import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import QRCraft from "./QRCraft";

const STEPS = ["Paste a link", "Pick your stack", "Choose a theme", "Export PNG"];

export default function QRCraftPage() {
  return (
    <div className="page-wrapper px-4 sm:px-6 lg:px-16 py-12 sm:py-14">
      <div className="max-w-6xl mx-auto pt-8 sm:pt-12">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-xs font-mono text-(--text-muted)
            hover:text-(--accent) transition-colors"
        >
          <ArrowLeft size={14} /> All projects
        </Link>

        <header className="mt-6 mb-8 sm:mb-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <p className="font-mono text-xs text-(--accent) tracking-widest uppercase mb-3">// TOOL · LIVE DEMO</p>
            <h1 className="font-display font-extrabold text-[clamp(2.1rem,6vw,4rem)] text-(--text-primary) leading-tight">
              QRCraft
            </h1>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-(--text-secondary) leading-relaxed">
              Make a shareable QR card for any link, with your tech stack in the header and a caption underneath.
              Everything runs in your browser.
            </p>
          </div>

          <ol className="flex flex-wrap gap-2">
            {STEPS.map((s, i) => (
              <li
                key={s}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-(--border)
                  bg-(--bg-surface) text-[11px] font-mono text-(--text-secondary)"
              >
                <span className="text-(--accent)">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </header>

        <div
          className="relative rounded-3xl border border-(--border) overflow-hidden
            shadow-[0_30px_80px_rgba(0,0,0,0.5)]"
          style={{ minHeight: 620 }}
        >
          <div
            aria-hidden="true"
            className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-64 rounded-full blur-3xl pointer-events-none z-10 opacity-60"
            style={{ background: "radial-gradient(ellipse, rgba(59,130,246,0.12) 0%, transparent 70%)" }}
          />
          <div className="h-full" style={{ minHeight: 620, display: "flex" }}>
            <QRCraft />
          </div>
        </div>
      </div>
    </div>
  );
}
