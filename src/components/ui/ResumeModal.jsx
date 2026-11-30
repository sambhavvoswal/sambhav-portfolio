import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { X, Download, ExternalLink, Mail, ArrowRight } from "lucide-react";
import gsap from "../../utils/gsap.config";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { META } from "../../data/portfolio.data";

const PDF_URL = "/Sambhav_Oswal_Resume.pdf";
const PREVIEW_URL = "/resume-preview.png";

export default function ResumeModal({ open, onClose, returnFocusRef }) {
  const backdropRef = useRef(null);
  const panelRef = useRef(null);
  const closeBtnRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const prefersReduced = useReducedMotion();

  // Body scroll lock, focus in, Esc to close, focus trap, focus return
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const trigger = returnFocusRef?.current;
    closeBtnRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey, true);

    return () => {
      window.removeEventListener("keydown", onKey, true);
      document.body.style.overflow = prevOverflow;
      if (trigger && typeof trigger.focus === "function") trigger.focus();
    };
  }, [open, onClose, returnFocusRef]);

  // Entrance animation
  useEffect(() => {
    if (!open || prefersReduced) return;
    const tl = gsap.timeline();
    tl.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power2.out" })
      .fromTo(
        panelRef.current,
        { opacity: 0, y: 24, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: "power3.out" },
        "-=0.1"
      );
    return () => tl.kill();
  }, [open, prefersReduced]);

  if (!open) return null;

  const btnBase =
    "inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium rounded-xl transition-all duration-200 min-h-[40px]";

  return createPortal(
    <div
      ref={backdropRef}
      className="fixed inset-0 flex items-center justify-center"
      style={{
        zIndex: 70,
        background: "rgba(0,0,0,0.72)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        padding: "clamp(0.5rem, 3vw, 2rem)",
      }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        className="relative flex flex-col w-full rounded-2xl overflow-hidden"
        style={{
          maxWidth: 880,
          maxHeight: "min(90vh, 100%)",
          height: "100%",
          background: "rgba(15,15,15,0.96)",
          border: "1px solid #333",
          boxShadow: "0 40px 120px rgba(0,0,0,0.6), 0 0 0 1px rgba(59,130,246,0.08)",
        }}
      >
        {/* Header */}
        <div
          className="flex flex-wrap items-start justify-between gap-3"
          style={{ padding: "1rem 1.25rem", borderBottom: "1px solid #222" }}
        >
          <div className="min-w-0">
            <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-(--accent)">// Resume</span>
            <h2
              id="resume-modal-title"
              className="font-display font-bold text-lg sm:text-xl text-(--text-primary) leading-tight"
              style={{ marginTop: 4 }}
            >
              Sambhav Oswal — AI Engineer
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={PDF_URL}
              download
              className={`${btnBase} text-white`}
              style={{
                padding: "0 14px",
                background: "linear-gradient(135deg, #3B82F6 0%, #6366f1 100%)",
                boxShadow: "0 6px 24px rgba(59,130,246,0.35)",
              }}
            >
              <Download size={15} /> Download PDF
            </a>
            <a
              href={PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btnBase} text-(--text-secondary) hover:text-(--text-primary) border border-(--border-bright) hover:border-(--accent)`}
              style={{ padding: "0 12px" }}
            >
              <ExternalLink size={14} /> Open in new tab
            </a>
            <a
              href={`mailto:${META.email}`}
              className={`${btnBase} text-(--text-secondary) hover:text-(--text-primary) border border-(--border-bright) hover:border-(--accent)`}
              style={{ padding: "0 12px" }}
            >
              <Mail size={14} /> Email me
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="flex items-center justify-center w-10 h-10 rounded-xl text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--bg-elevated) transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div
          data-lenis-prevent
          className="flex-1 overflow-y-auto overscroll-contain"
          style={{ padding: "clamp(0.75rem, 3vw, 1.5rem)", background: "#0a0a0a" }}
        >
          <div
            className="relative w-full rounded-xl overflow-hidden"
            style={{ background: "#fff", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}
          >
            {!loaded && (
              <div aria-hidden="true" className="w-full" style={{ aspectRatio: "1 / 1.35", padding: "8%" }}>
                {[70, 40, 100, 90, 95, 60, 100, 85, 92, 50].map((w, i) => (
                  <div
                    key={i}
                    style={{
                      height: i === 0 ? 22 : 10,
                      width: `${w}%`,
                      margin: i === 0 ? "0 auto 28px" : "0 0 16px",
                      borderRadius: 6,
                      background: "linear-gradient(90deg, #eee 0%, #f6f6f6 50%, #eee 100%)",
                      backgroundSize: "200% 100%",
                      animation: prefersReduced ? "none" : "resume-skeleton 1.4s linear infinite",
                    }}
                  />
                ))}
              </div>
            )}
            <img
              src={PREVIEW_URL}
              alt="Resume of Sambhav Oswal"
              loading="lazy"
              decoding="async"
              onLoad={() => setLoaded(true)}
              className="block w-full h-auto"
              style={loaded ? undefined : { position: "absolute", opacity: 0, pointerEvents: "none" }}
            />
          </div>
        </div>

        {/* Footer nudge */}
        <div
          className="flex flex-wrap items-center justify-between gap-2"
          style={{ padding: "0.85rem 1.25rem", borderTop: "1px solid #222" }}
        >
          <p className="text-sm text-(--text-secondary)">
            Like what you see? I'm open to <span className="text-(--text-primary)">FDE &amp; AI Engineer</span> roles.
          </p>
          <Link
            to="/contact"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-(--accent) hover:gap-2.5 transition-all"
          >
            Get in touch <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes resume-skeleton {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </div>,
    document.body
  );
}
