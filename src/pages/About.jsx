import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  MapPin,
  Compass,
  Gauge,
  Rocket,
  Users,
  GraduationCap,
  BadgeCheck,
} from "lucide-react";
import gsap from "../utils/gsap.config";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { ABOUT, ABOUT_PAGE, EDUCATION, CERTIFICATIONS, META } from "../data/portfolio.data";

const SEC = ABOUT_PAGE.sections;
const PRINCIPLE_ICONS = { compass: Compass, gauge: Gauge, rocket: Rocket, users: Users };

// Fade sections up as they scroll in. The hidden state is applied here, not in
// markup, so everything stays visible if GSAP never runs.
function useReveal(rootRef) {
  const prefersReduced = useReducedMotion();
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReduced) return;
    const els = root.querySelectorAll("[data-reveal]");
    gsap.set(els, { y: 28, opacity: 0 });
    const triggers = ScrollTrigger.batch(els, {
      start: "top 90%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "power3.out" }),
    });
    return () => {
      triggers.forEach((t) => t.kill());
      gsap.set(els, { clearProps: "transform,opacity" });
    };
  }, [rootRef, prefersReduced]);
}

// Shows the final number in markup; counts up from 0 when scrolled into view.
function StatNumber({ value, suffix }) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced) return;
    const obj = { v: 0 };
    const t = ScrollTrigger.create({
      trigger: el,
      start: "top 92%",
      once: true,
      onEnter: () =>
        gsap.to(obj, {
          v: value,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => (el.textContent = Math.round(obj.v)),
        }),
    });
    return () => t.kill();
  }, [value, prefersReduced]);
  return (
    <span className="font-display font-extrabold text-4xl sm:text-5xl text-(--text-primary) leading-none tabular-nums">
      <span ref={ref}>{value}</span>
      <span className="text-(--accent)">{suffix}</span>
    </span>
  );
}

function Eyebrow({ children }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="w-6 h-px bg-(--accent)" />
      <span className="font-mono text-xs text-(--accent) tracking-[0.15em] uppercase">{children}</span>
    </div>
  );
}

function NowCard() {
  const now = ABOUT_PAGE.now;
  return (
    <div
      data-reveal
      className="relative rounded-3xl p-px"
      style={{
        background:
          "linear-gradient(140deg, rgba(59,130,246,0.55), rgba(129,140,248,0.15) 40%, rgba(255,255,255,0.06) 70%, rgba(249,115,22,0.35))",
      }}
    >
      <div className="relative overflow-hidden rounded-[23px] bg-(--bg-surface) p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(59,130,246,0.22) 0%, transparent 65%)" }}
        />
        <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none" aria-hidden="true" />

        <div className="relative">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[#34d399] tracking-widest uppercase">
              <span className="relative flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-[#34d399] motion-safe:animate-ping opacity-60" />
                <span className="relative w-2 h-2 rounded-full bg-[#34d399]" />
              </span>
              {now.label}
            </span>
            <span className="font-mono text-[11px] text-(--text-muted)">{now.since}</span>
          </div>

          <h2 className="mt-6 font-display font-extrabold text-2xl sm:text-[1.75rem] text-(--text-primary) leading-tight">
            {now.role}
          </h2>
          <p className="mt-2 font-mono text-sm text-(--accent)">{now.org}</p>
          <p className="mt-5 text-sm sm:text-[15px] text-(--text-secondary) leading-relaxed">{now.summary}</p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {now.stack.map((s) => (
              <li
                key={s}
                className="px-3 py-1.5 rounded-lg text-[11px] font-mono border border-(--border-bright)
                  bg-black/40 text-(--text-secondary)"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  const rootRef = useRef(null);
  useReveal(rootRef);

  return (
    <div ref={rootRef} className="page-wrapper px-4 sm:px-6 lg:px-16 py-12 sm:py-14 overflow-x-clip">
      <div className="max-w-6xl mx-auto pt-8 sm:pt-12">
        {/* ─── Hero ─────────────────────────────────────────── */}
        <section className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div
            aria-hidden="true"
            className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full blur-3xl pointer-events-none opacity-60"
            style={{ background: "radial-gradient(circle, rgba(129,140,248,0.12) 0%, transparent 65%)" }}
          />
          <div className="relative lg:col-span-7" data-reveal>
            <p className="font-mono text-xs text-(--accent) tracking-widest uppercase mb-5">{ABOUT.sectionLabel}</p>
            <h1 className="font-display font-extrabold text-[clamp(2.4rem,5vw,3.9rem)] text-(--text-primary) leading-[0.98] tracking-tight">
              {ABOUT.headingParts.plain}
              <br />
              <span className="gradient-text">{ABOUT.headingParts.gradient}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base sm:text-lg text-(--text-secondary) leading-relaxed">
              {ABOUT.bioShort}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-(--text-muted)">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-(--accent)" /> {ABOUT_PAGE.location}
              </span>
              {META.availableForWork && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34d399]" /> {META.availabilityLabel}
                </span>
              )}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:items-center">
              <Link
                to="/projects"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl
                  bg-(--accent) text-white text-sm font-semibold hover:bg-blue-500 transition-all duration-200
                  min-h-[48px] shadow-[0_10px_30px_rgba(59,130,246,0.25)]"
              >
                See what I’ve built
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <a
                href={META.resumeUrl}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl
                  border border-(--border-bright) text-sm font-mono text-(--text-secondary)
                  hover:border-(--accent) hover:text-(--text-primary) hover:bg-(--accent-glow)
                  transition-all duration-200 min-h-[48px]"
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume <Download size={16} />
              </a>
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <NowCard />
          </div>
        </section>

        {/* ─── Numbers ──────────────────────────────────────── */}
        <section
          data-reveal
          className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 rounded-3xl border border-(--border)
            bg-(--bg-surface) overflow-hidden"
          aria-label="In numbers"
        >
          {ABOUT_PAGE.stats.map((s, i) => (
            <div
              key={s.label}
              className={[
                "p-6 sm:p-8 flex flex-col gap-3",
                i % 2 === 0 ? "border-r border-(--border)" : "lg:border-r lg:border-(--border)",
                i < 2 ? "border-b border-(--border) lg:border-b-0" : "",
                i === 3 ? "lg:border-r-0" : "",
              ].join(" ")}
            >
              <StatNumber value={s.value} suffix={s.suffix} />
              <p className="text-xs sm:text-sm text-(--text-muted) leading-snug">{s.label}</p>
            </div>
          ))}
        </section>

        {/* ─── How I work ───────────────────────────────────── */}
        <section className="mt-20 sm:mt-28">
          <div data-reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <Eyebrow>{SEC.principles.label}</Eyebrow>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-(--text-primary) leading-tight">
                {SEC.principles.title}
              </h2>
            </div>
            <p className="max-w-sm text-sm text-(--text-secondary) leading-relaxed">
              {SEC.principles.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ABOUT_PAGE.principles.map((p, i) => {
              const Icon = PRINCIPLE_ICONS[p.icon] || Compass;
              return (
                <article
                  key={p.title}
                  data-reveal
                  className="group relative overflow-hidden rounded-3xl border border-(--border) bg-(--bg-surface) p-6
                    hover:border-(--accent)/40 hover:-translate-y-1 transition-all duration-300"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-20 -right-20 w-52 h-52 rounded-full blur-3xl opacity-0
                      group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{ background: "radial-gradient(circle, rgba(59,130,246,0.2) 0%, transparent 65%)" }}
                  />
                  <div className="relative flex items-center justify-between">
                    <span
                      className="w-11 h-11 rounded-2xl flex items-center justify-center border border-(--border)
                        bg-(--bg-elevated) text-(--accent) group-hover:border-(--accent)/40 transition-colors"
                    >
                      <Icon size={20} />
                    </span>
                    <span className="font-mono text-xs text-(--text-muted)">0{i + 1}</span>
                  </div>
                  <h3 className="relative mt-8 font-display font-bold text-lg text-(--text-primary) leading-snug">
                    {p.title}
                  </h3>
                  <p className="relative mt-3 text-sm text-(--text-secondary) leading-relaxed">{p.body}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* ─── Journey ──────────────────────────────────────── */}
        <section className="mt-20 sm:mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-4" data-reveal>
            <div className="lg:sticky lg:top-28">
              <Eyebrow>{SEC.journey.label}</Eyebrow>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-(--text-primary) leading-tight">
                {SEC.journey.title}
              </h2>
              <p className="mt-4 text-sm text-(--text-secondary) leading-relaxed max-w-sm">
                {SEC.journey.subtitle}
              </p>
            </div>
          </div>

          <ol className="lg:col-span-8 relative">
            <span
              aria-hidden="true"
              className="absolute left-[7px] top-2 bottom-2 w-px"
              style={{ background: "linear-gradient(to bottom, var(--accent), rgba(255,255,255,0.08) 70%)" }}
            />
            {ABOUT_PAGE.journey.map((j) => (
              <li key={j.title} data-reveal className="relative pl-10 pb-10 last:pb-0">
                <span
                  aria-hidden="true"
                  className={[
                    "absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-2",
                    j.current
                      ? "bg-(--accent) border-(--accent) shadow-[0_0_0_6px_rgba(59,130,246,0.15)]"
                      : "bg-(--bg-base) border-(--border-bright)",
                  ].join(" ")}
                />
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6">
                  <span
                    className={[
                      "font-display font-extrabold text-xl sm:text-2xl leading-none shrink-0 sm:w-28 tabular-nums",
                      j.current ? "text-(--accent)" : "text-(--text-muted)",
                    ].join(" ")}
                  >
                    {j.year}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-(--text-primary) leading-snug">
                      {j.title}
                      {j.current && (
                        <span className="ml-3 align-middle inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono
                          border border-[#34d399]/30 bg-[#34d399]/10 text-[#34d399]">
                          Now
                        </span>
                      )}
                    </h3>
                    <p className="mt-1.5 text-sm text-(--text-secondary) leading-relaxed">{j.place}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ─── Toolkit ──────────────────────────────────────── */}
        <section className="mt-20 sm:mt-28">
          <div data-reveal className="mb-10">
            <Eyebrow>{SEC.toolkit.label}</Eyebrow>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-(--text-primary) leading-tight">
              {SEC.toolkit.title}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ABOUT_PAGE.toolkit.map((g) => (
              <div
                key={g.category}
                data-reveal
                className="rounded-3xl border border-(--border) bg-(--bg-surface) p-6 sm:p-7
                  hover:border-(--border-bright) transition-colors duration-300"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display font-bold text-lg text-(--text-primary)">{g.category}</h3>
                  <span className="font-mono text-[11px] text-(--text-muted)">{g.items.length}</span>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <li
                      key={t}
                      className="px-3 py-1.5 rounded-lg text-xs border border-(--border) bg-(--bg-elevated)
                        text-(--text-secondary) hover:text-(--text-primary) hover:border-(--border-bright)
                        transition-colors duration-200"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Education + certifications ───────────────────── */}
        <section className="mt-20 sm:mt-28 grid grid-cols-1 lg:grid-cols-12 gap-4">
          {EDUCATION.map((e) => (
            <article
              key={e.degree}
              data-reveal
              className="lg:col-span-7 rounded-3xl border border-(--border) bg-(--bg-surface) p-6 sm:p-8"
            >
              <div className="flex items-center gap-3 text-(--accent)">
                <GraduationCap size={20} />
                <span className="font-mono text-xs tracking-widest uppercase">Education</span>
              </div>
              <h3 className="mt-5 font-display font-bold text-xl sm:text-2xl text-(--text-primary) leading-snug">
                {e.degree}
              </h3>
              <p className="mt-2 text-sm text-(--text-secondary)">{e.institution}</p>
              <p className="mt-1 font-mono text-xs text-(--text-muted)">
                {e.duration} · {e.status}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {e.courses.map((c) => (
                  <li
                    key={c}
                    className="px-3 py-1.5 rounded-lg text-xs border border-(--border) bg-(--bg-elevated) text-(--text-secondary)"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </article>
          ))}

          <div data-reveal className="lg:col-span-5 rounded-3xl border border-(--border) bg-(--bg-surface) p-6 sm:p-8">
            <div className="flex items-center gap-3 text-(--accent)">
              <BadgeCheck size={20} />
              <span className="font-mono text-xs tracking-widest uppercase">Certifications</span>
            </div>
            <ul className="mt-5 flex flex-col divide-y divide-(--border)">
              {CERTIFICATIONS.map((c) => (
                <li key={c.id} className="py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-(--text-primary) leading-snug">{c.title}</p>
                    <p className="mt-1 font-mono text-[11px] text-(--text-muted)">{c.issuer}</p>
                  </div>
                  {c.verifyUrl ? (
                    <a
                      href={c.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 inline-flex items-center gap-1 text-xs font-mono text-(--text-secondary)
                        hover:text-(--accent) transition-colors"
                      aria-label={`Verify ${c.title}`}
                    >
                      Verify <ArrowUpRight size={13} />
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ─── Closing CTA ──────────────────────────────────── */}
        <section
          data-reveal
          className="mt-20 sm:mt-28 relative overflow-hidden rounded-3xl border border-(--border) bg-(--bg-surface)
            p-8 sm:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at 0% 100%, rgba(59,130,246,0.18) 0%, transparent 55%)" }}
          />
          <h2 className="relative font-display font-extrabold text-2xl sm:text-3xl text-(--text-primary) leading-tight max-w-xl">
            {SEC.cta.title}
          </h2>
          <Link
            to="/contact"
            className="relative group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl
              bg-white text-black text-sm font-semibold hover:bg-white/90 transition-all duration-200 min-h-[48px] shrink-0"
          >
            {SEC.cta.button}
            <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </section>
      </div>
    </div>
  );
}
