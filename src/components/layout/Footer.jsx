import { NavLink } from "react-router-dom";
import { Github, Linkedin, Mail } from "lucide-react";
import { FOOTER, ROUTES } from "../../data/portfolio.data";

const ICON_MAP = { github: Github, linkedin: Linkedin, mail: Mail };

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-(--border) bg-(--bg-surface) py-10 px-4 sm:px-6 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Brand */}
          <div className="text-center md:text-left">
            <span className="font-display font-bold text-xl text-(--text-primary) tracking-wide">SO</span>
            <p className="mt-1 text-xs text-(--text-muted) font-mono">
              {FOOTER.text}
            </p>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-4 md:gap-6">
              {ROUTES.map((r) => (
                <li key={r.path}>
                  <NavLink
                    to={r.path}
                    className="text-xs text-(--text-muted) hover:text-(--accent) transition-colors duration-200 font-mono"
                  >
                    {r.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            {FOOTER.socials.map(({ label, href, icon }) => {
              const Icon = ICON_MAP[icon];
              return (
                <a
                  key={label}
                  href={href}
                  target={icon !== "mail" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-(--text-muted) hover:text-(--accent) transition-colors duration-200"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-(--text-muted) font-mono">
          © {year} Sambhav Oswal. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
