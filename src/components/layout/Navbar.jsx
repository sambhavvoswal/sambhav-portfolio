import { useState, useEffect, useRef, useCallback } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { X, Menu, Github, Linkedin, Mail } from "lucide-react";
import { ROUTES, META } from "../../data/portfolio.data";
import gsap from "../../utils/gsap.config";
import { useTouchDevice } from "../../hooks/useTouchDevice";
import ResumeModal from "../ui/ResumeModal";

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef(null);
  const overlayRef = useRef(null);
  const menuItemsRef = useRef([]);
  const logoRef = useRef(null);
  const location = useLocation();
  const isTouch = useTouchDevice();
  const [resumeOpen, setResumeOpen] = useState(false);
  const hireBtnRef = useRef(null);
  const mobileHireRef = useRef(null);
  const resumeTriggerRef = useRef(null);

  const openResume = (triggerRef) => {
    resumeTriggerRef.current = triggerRef.current;
    setIsOpen(false);
    setResumeOpen(true);
  };
  const closeResume = useCallback(() => setResumeOpen(false), []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Initial navbar entrance animation
  useEffect(() => {
    if (!navRef.current) return;
    gsap.fromTo(
      navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, delay: 0.4, ease: "power3.out" }
    );
  }, []);

  // Mobile menu open/close animation
  useEffect(() => {
    const overlay = overlayRef.current;
    const items = menuItemsRef.current.filter(Boolean);
    if (!overlay) return;

    if (isOpen) {
      // Lock body scroll
      document.body.style.overflow = "hidden";
      gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(
        items,
        { x: 40, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.08, delay: 0.15, duration: 0.4, ease: "power3.out" }
      );
    } else {
      document.body.style.overflow = "";
      gsap.to(overlay, { opacity: 0, duration: 0.25 });
    }
  }, [isOpen]);

  // ESC key to close menu
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Text scramble on logo click
  const scrambleLogo = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$";
    const original = "SO";
    const el = logoRef.current;
    if (!el) return;
    let iteration = 0;
    const max = 10;
    const interval = setInterval(() => {
      el.textContent = original
        .split("")
        .map((c, i) => {
          if (i < iteration) return original[i];
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join("");
      if (iteration >= original.length + 3) {
        clearInterval(interval);
        el.textContent = original;
      }
      iteration += 0.5;
    }, 40);
  };

  const socials = [
    { label: "GitHub", href: META.github, icon: "github" },
    { label: "LinkedIn", href: META.linkedin, icon: "linkedin" },
    { label: "Email", href: `mailto:${META.email}`, icon: "mail" },
  ];

  return (
    <>
      {/* ── Main Nav Bar ─────────────────────────────────── */}
      <nav
        ref={navRef}
        style={{ opacity: 0 }}
        className={[
          "fixed top-0 left-0 right-0 z-50 h-14 lg:h-16",
          "flex items-center justify-between px-4 sm:px-6 lg:px-10",
          "transition-all duration-300",
          isScrolled || isOpen
            ? "bg-black/80 backdrop-blur-xl border-b border-[#222]"
            : "bg-transparent lg:bg-transparent bg-black/80 backdrop-blur-xl",
        ].join(" ")}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <NavLink
          to="/"
          className="font-display font-bold text-xl tracking-wide text-(--text-primary) select-none"
          aria-label="Sambhav Oswal — Home"
          onClick={scrambleLogo}
        >
          <span ref={logoRef}>SO</span>
        </NavLink>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-8" role="list">
          {ROUTES.map((route) => (
            <li key={route.path}>
              <NavLink
                to={route.path}
                className={({ isActive }) =>
                  [
                    "relative text-sm font-medium tracking-wide transition-colors duration-200",
                    "after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:bg-(--accent)",
                    "after:transition-all after:duration-300",
                    isActive
                      ? "text-(--accent) after:w-full"
                      : "text-(--text-secondary) hover:text-(--text-primary) after:w-0 hover:after:w-full",
                  ].join(" ")
                }
              >
                {route.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <button
          ref={hireBtnRef}
          type="button"
          onClick={() => openResume(hireBtnRef)}
          className="hire-cta hidden lg:inline-flex items-center gap-1 rounded-lg border border-(--border-bright) text-sm font-medium text-(--text-secondary) hover:text-(--text-primary) hover:border-(--accent) hover:bg-(--accent-glow) transition-all duration-200"
          style={{ padding: "8px 16px" }}
          aria-label="Hire Sambhav Oswal — view resume"
          aria-haspopup="dialog"
        >
          <span>Hire me</span>
          <span className="hire-q" aria-hidden="true">?</span>
        </button>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen((o) => !o)}
          className="lg:hidden flex items-center justify-center w-11 h-11 rounded-lg text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--bg-elevated) transition-colors"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* ── Mobile Overlay Menu ──────────────────────────── */}
      <div
        ref={overlayRef}
        className={[
          "fixed inset-0 z-40 flex flex-col justify-between px-6 py-8",
          "bg-black/95 backdrop-blur-lg lg:hidden",
          isOpen ? "pointer-events-auto" : "pointer-events-none opacity-0",
        ].join(" ")}
        aria-hidden={!isOpen}
        role="dialog"
        aria-label="Mobile navigation menu"
      >
        {/* Nav links */}
        <ul className="flex flex-col gap-1 mt-20" role="list">
          {ROUTES.map((route, i) => (
            <li
              key={route.path}
              ref={(el) => (menuItemsRef.current[i] = el)}
            >
              <NavLink
                to={route.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  [
                    "block text-4xl font-display font-bold py-3 border-b border-(--border)",
                    "transition-colors duration-200",
                    isActive
                      ? "text-(--accent)"
                      : "text-(--text-primary) hover:text-(--accent)",
                  ].join(" ")
                }
              >
                {route.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile Hire me? */}
        <button
          ref={mobileHireRef}
          type="button"
          onClick={() => openResume(mobileHireRef)}
          className="hire-cta self-start inline-flex items-center gap-1.5 rounded-xl border border-(--border-bright) text-lg font-display font-bold text-(--text-primary) hover:border-(--accent) transition-colors"
          style={{ padding: "12px 20px", marginTop: 24 }}
          aria-label="Hire Sambhav Oswal — view resume"
          aria-haspopup="dialog"
        >
          <span>Hire me</span>
          <span className="hire-q" aria-hidden="true">?</span>
        </button>

        {/* Bottom social row */}
        <div
          ref={(el) => (menuItemsRef.current[ROUTES.length] = el)}
          className="flex items-center gap-6 mt-8"
        >
          {socials.map(({ label, href, icon }) => {
            const Icon = SOCIAL_ICONS[icon];
            return (
              <a
                key={label}
                href={href}
                target={icon !== "mail" ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="text-(--text-secondary) hover:text-(--accent) transition-colors"
              >
                <Icon size={22} />
              </a>
            );
          })}
        </div>
      </div>

      <ResumeModal open={resumeOpen} onClose={closeResume} returnFocusRef={resumeTriggerRef} />

      <style>{`
        .hire-q {
          display: inline-block;
          font-family: "Syne", sans-serif;
          font-weight: 800;
          font-size: 1.25em;
          line-height: 1;
          background: linear-gradient(135deg, #3B82F6 0%, #a78bfa 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 0 6px rgba(129,140,248,0.55));
          animation: hire-q-pulse 2.4s ease-in-out infinite;
          transform-origin: 50% 70%;
        }
        .hire-cta:hover .hire-q { animation-duration: 1.2s; }
        @keyframes hire-q-pulse {
          0%, 100% { transform: scale(1) rotate(0deg); filter: drop-shadow(0 0 4px rgba(129,140,248,0.35)); }
          50%      { transform: scale(1.15) rotate(8deg); filter: drop-shadow(0 0 10px rgba(167,139,250,0.75)); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hire-q { animation: none; }
        }
      `}</style>
    </>
  );
}
