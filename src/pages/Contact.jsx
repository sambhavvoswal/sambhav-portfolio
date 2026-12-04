import { useEffect, useMemo, useState } from "react";
import { Mail, Linkedin, Github, Copy, Check, ArrowRight } from "lucide-react";
import { CONTACT } from "../data/portfolio.data";

const ICONS = { mail: Mail, linkedin: Linkedin, github: Github };

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older browsers
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

function MethodCard({ method, onCopied, copied, primary }) {
  const Icon = ICONS[method.icon] || Mail;
  const external = method.icon !== "mail";
  return (
    <div
      className={[
        "group relative overflow-hidden rounded-3xl border bg-(--bg-surface) p-5 sm:p-6",
        "transition-colors duration-200 hover:border-(--border-bright)",
        primary ? "border-(--accent)/40" : "border-(--border)",
      ].join(" ")}
    >
      {primary && (
        <div
          aria-hidden="true"
          className="absolute -top-20 -left-20 w-64 h-64 rounded-full blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(59,130,246,0.22) 0%, transparent 65%)" }}
        />
      )}
      <div className="relative flex items-center gap-4">
        <div
          className={[
            "w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 transition-colors",
            primary
              ? "border-(--accent)/40 bg-(--accent-glow) text-(--accent)"
              : "border-(--border) bg-(--bg-elevated) text-(--text-secondary) group-hover:text-(--accent)",
          ].join(" ")}
          aria-hidden="true"
        >
          <Icon size={20} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-mono text-[11px] text-(--text-muted) tracking-widest uppercase">
            {method.label}
            {primary && <span className="ml-2 text-(--accent)">· fastest</span>}
          </p>
          {/* Stretched link: the whole card is clickable, the copy button sits above it. */}
          <a
            href={method.href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="mt-1 block font-display font-bold text-base sm:text-lg text-(--text-primary) truncate
              after:absolute after:inset-0 after:content-['']"
            title={method.value}
          >
            {method.value}
          </a>
        </div>

        {method.copyable ? (
          <button
            type="button"
            onClick={async () => {
              const ok = await copyText(method.copyValue || method.value);
              if (ok) onCopied(method.label);
            }}
            className="relative z-10 shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-xl
              border border-(--border) bg-(--bg-elevated)
              text-(--text-secondary) hover:text-(--text-primary) hover:border-(--border-bright)
              transition-all duration-200"
            aria-label={`Copy ${method.label}`}
          >
            {copied ? <Check size={17} className="text-[#34d399]" /> : <Copy size={17} />}
          </button>
        ) : null}

        <span
          className="shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-xl
            text-(--text-muted) group-hover:text-(--accent) transition-colors"
          aria-hidden="true"
        >
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </span>
      </div>
    </div>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(null);
  const methods = useMemo(() => CONTACT.methods, []);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(null), 1400);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <div className="page-wrapper px-4 sm:px-6 lg:px-16 py-12 sm:py-14">
      <div className="max-w-6xl mx-auto pt-8 sm:pt-12">
        <header className="mb-10 sm:mb-12">
          <p className="font-mono text-xs text-(--accent) tracking-widest uppercase mb-3">
            {CONTACT.sectionLabel}
          </p>
          <h1 className="font-display font-extrabold text-[clamp(2.1rem,6vw,4rem)] text-(--text-primary) leading-tight">
            {CONTACT.heading}
          </h1>
          <p className="mt-3 max-w-3xl text-sm sm:text-base text-(--text-secondary) leading-relaxed">
            {CONTACT.subtext}
          </p>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <div className="flex flex-col gap-3">
              {methods.map((m, i) => (
                <MethodCard
                  key={m.label}
                  primary={i === 0}
                  method={m}
                  copied={copied === m.label}
                  onCopied={setCopied}
                />
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-3xl border border-(--border) bg-(--bg-surface) overflow-hidden">
              <div className="p-6 sm:p-7 border-b border-(--border)">
                <p className="font-mono text-xs text-(--text-muted) tracking-widest uppercase">
                  What to include
                </p>
                <ul className="mt-4 flex flex-col gap-2 text-sm text-(--text-secondary)">
                  <li className="rounded-2xl border border-(--border) bg-(--bg-elevated) px-4 py-3">
                    Your name + a short context
                  </li>
                  <li className="rounded-2xl border border-(--border) bg-(--bg-elevated) px-4 py-3">
                    What you’re building / need help with
                  </li>
                  <li className="rounded-2xl border border-(--border) bg-(--bg-elevated) px-4 py-3">
                    Timeline + preferred contact method
                  </li>
                </ul>
              </div>
              <div className="p-6 sm:p-7">
                <p className="font-mono text-xs text-(--text-muted) tracking-widest uppercase">
                  Response time
                </p>
                <p className="mt-3 text-sm text-(--text-secondary) leading-relaxed">
                  I try to respond within 24–48 hours. If it’s urgent, email is best.
                </p>
              </div>
            </div>
          </aside>
        </section>

        {/* Toast */}
        <div
          className={[
            "fixed left-1/2 -translate-x-1/2 bottom-6 z-60",
            "px-4 py-3 rounded-2xl border border-(--border-bright) bg-black/80 backdrop-blur-xl",
            "text-sm font-mono text-(--text-primary) transition-all duration-200",
            copied ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none",
          ].join(" ")}
          role="status"
          aria-live="polite"
        >
          Copied {copied}
        </div>
      </div>
    </div>
  );
}
