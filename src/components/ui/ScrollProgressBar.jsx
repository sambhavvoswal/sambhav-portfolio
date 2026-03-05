import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollProgressBar() {
  const barRef = useRef(null);
  const { pathname } = useLocation();

  // Reset on route change
  useEffect(() => {
    if (barRef.current) barRef.current.style.width = "0%";
  }, [pathname]);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = `${pct}%`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={barRef}
      id="scroll-progress"
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        height: 2,
        background: "linear-gradient(90deg, var(--accent), #818cf8)",
        zIndex: 9997,
        width: "0%",
        transition: "width 0.08s linear",
        pointerEvents: "none",
      }}
    />
  );
}
