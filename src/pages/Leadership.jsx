import { LEADERSHIP, LEADERSHIP_PAGE } from "../data/portfolio.data";

const isCurrent = (duration) => /present/i.test(duration);

function CurrentBadge() {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] font-mono
        border border-[#34d399]/30 bg-[#34d399]/10 text-[#34d399]"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#34d399]" />
      Current
    </span>
  );
}

// The main organisation: every role held there, newest first, as a ladder.
function FeaturedOrg({ org }) {
  return (
    <article
      className="relative overflow-hidden rounded-3xl p-px"
      style={{
        background:
          "linear-gradient(150deg, rgba(59,130,246,0.5), rgba(255,255,255,0.06) 45%, rgba(129,140,248,0.25))",
      }}
    >
      <div className="relative rounded-[23px] bg-(--bg-surface) p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-80 h-80 rounded-full blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(59,130,246,0.18) 0%, transparent 65%)" }}
        />

        <header className="relative flex items-start gap-4">
          <span
            className="w-12 h-12 rounded-2xl flex items-center justify-center border border-(--border-bright)
              bg-(--bg-elevated) text-xl shrink-0"
            aria-hidden="true"
          >
            {org.icon}
          </span>
          <div className="min-w-0">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-(--text-primary) leading-tight">
              {org.organization}
            </h2>
            {org.detail && <p className="mt-1 font-mono text-xs text-(--text-muted)">{org.detail}</p>}
            <p className="mt-1 font-mono text-xs text-(--accent)">{org.duration}</p>
          </div>
        </header>

        {org.summary && (
          <p className="relative mt-5 text-sm sm:text-[15px] text-(--text-secondary) leading-relaxed max-w-2xl">
            {org.summary}
          </p>
        )}

        <ol className="relative mt-8 flex flex-col">
          {org.roles.map((r, i) => {
            const top = i === 0;
            const last = i === org.roles.length - 1;
            return (
              <li key={r.role} className="relative pl-9 pb-6 last:pb-0">
                {!last && (
                  <span aria-hidden="true" className="absolute left-[7px] top-5 bottom-0 w-px bg-(--border-bright)" />
                )}
                <span
                  aria-hidden="true"
                  className={[
                    "absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-2",
                    top
                      ? "bg-(--accent) border-(--accent) shadow-[0_0_0_6px_rgba(59,130,246,0.15)]"
                      : "bg-(--bg-surface) border-(--border-bright)",
                  ].join(" ")}
                />
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6">
                  <h3
                    className={[
                      "font-display font-bold leading-snug text-(--text-primary)",
                      top ? "text-xl" : "text-base",
                    ].join(" ")}
                  >
                    {r.role}
                  </h3>
                  <span className="font-mono text-[11px] text-(--text-muted) shrink-0">{r.duration}</span>
                </div>
                {r.note && <p className="mt-1.5 text-sm text-(--text-secondary) leading-relaxed">{r.note}</p>}
              </li>
            );
          })}
        </ol>
      </div>
    </article>
  );
}

function OrgCard({ org }) {
  const role = org.roles[0];
  return (
    <article
      className="rounded-3xl border border-(--border) bg-(--bg-surface) p-6
        hover:border-(--border-bright) hover:-translate-y-0.5 transition-all duration-300 flex flex-col"
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className="w-10 h-10 rounded-xl flex items-center justify-center border border-(--border) bg-(--bg-elevated) text-lg"
          aria-hidden="true"
        >
          {org.icon}
        </span>
        {isCurrent(org.duration) && <CurrentBadge />}
      </div>
      <p className="mt-6 font-mono text-xs text-(--accent) tracking-wide">{org.organization}</p>
      <h3 className="mt-1.5 font-display font-bold text-lg text-(--text-primary) leading-snug">{role.role}</h3>
      <p className="mt-auto pt-4 font-mono text-[11px] text-(--text-muted)">{role.duration}</p>
    </article>
  );
}

export default function Leadership() {
  const featured = LEADERSHIP.filter((o) => o.featured);
  const others = LEADERSHIP.filter((o) => !o.featured);
  const roleCount = LEADERSHIP.reduce((n, o) => n + o.roles.length, 0);
  const startYear = Math.min(
    ...LEADERSHIP.map((o) => Number((o.duration.match(/\d{4}/) || [])[0]) || 9999)
  );
  const stats = [
    { value: LEADERSHIP_PAGE.highlight.value, label: LEADERSHIP_PAGE.highlight.label },
    { value: roleCount, label: "Roles held" },
    { value: LEADERSHIP.length, label: "Organisations" },
    { value: startYear < 9999 ? startYear : "—", label: "Since" },
  ];

  return (
    <div className="page-wrapper px-4 sm:px-6 lg:px-16 py-12 sm:py-14">
      <div className="max-w-6xl mx-auto pt-8 sm:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        <header className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="font-mono text-xs text-(--accent) tracking-widest uppercase mb-3">
              {LEADERSHIP_PAGE.sectionLabel}
            </p>
            <h1 className="font-display font-extrabold text-[clamp(2rem,3vw,2.3rem)] text-(--text-primary) leading-tight">
              {LEADERSHIP_PAGE.heading}
            </h1>
            <p className="mt-4 max-w-md text-sm sm:text-base text-(--text-secondary) leading-relaxed">
              {LEADERSHIP_PAGE.subtext}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-3 max-w-md">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col-reverse rounded-2xl border border-(--border) bg-(--bg-surface) p-4"
                >
                  <dt className="mt-2 text-[10px] font-mono text-(--text-muted) uppercase tracking-wide leading-snug">
                    {s.label}
                  </dt>
                  <dd className="font-display font-extrabold text-2xl text-(--text-primary) leading-none">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <div className="lg:col-span-8 flex flex-col gap-4">
          {featured.map((o) => (
            <FeaturedOrg key={o.id} org={o} />
          ))}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {others.map((o) => (
              <OrgCard key={o.id} org={o} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
