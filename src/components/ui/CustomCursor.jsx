import { useEffect, useRef, useState } from "react";
import { useTouchDevice } from "../../hooks/useTouchDevice";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const isTouch = useTouchDevice();
  const posRef = useRef({ mouseX: 0, mouseY: 0, ringX: 0, ringY: 0 });
  const animRef = useRef(null);
  const isHoveringRef = useRef(false);

  useEffect(() => {
    if (isTouch) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const onMouseMove = (e) => {
      posRef.current.mouseX = e.clientX;
      posRef.current.mouseY = e.clientY;

      if (!isVisible) setIsVisible(true);

      // Snap dot immediately
      dot.style.transform = `translate(${e.clientX - 5}px, ${e.clientY - 5}px)`;
    };

    const animateRing = () => {
      const { mouseX, mouseY } = posRef.current;
      posRef.current.ringX += (mouseX - posRef.current.ringX) * 0.1;
      posRef.current.ringY += (mouseY - posRef.current.ringY) * 0.1;
      ring.style.transform = `translate(${posRef.current.ringX - 18}px, ${posRef.current.ringY - 18}px)`;
      animRef.current = requestAnimationFrame(animateRing);
    };

    const onHoverStart = () => {
      isHoveringRef.current = true;
      dot.style.width = "14px";
      dot.style.height = "14px";
      dot.style.background = "var(--accent)";
      dot.style.boxShadow = "0 0 12px var(--accent), 0 0 24px rgba(59,130,246,0.4)";
      dot.style.marginLeft = "-2px";
      dot.style.marginTop = "-2px";
      ring.style.width = "28px";
      ring.style.height = "28px";
      ring.style.borderColor = "rgba(59,130,246,0.8)";
    };

    const onHoverEnd = () => {
      isHoveringRef.current = false;
      dot.style.width = "10px";
      dot.style.height = "10px";
      dot.style.background = "var(--text-primary)";
      dot.style.boxShadow = "none";
      dot.style.marginLeft = "0";
      dot.style.marginTop = "0";
      ring.style.width = "36px";
      ring.style.height = "36px";
      ring.style.borderColor = "rgba(255,255,255,0.25)";
    };

    window.addEventListener("mousemove", onMouseMove);
    animRef.current = requestAnimationFrame(animateRing);

    // Observe body for dynamically added elements
    const attachHovers = () => {
      document.querySelectorAll("a, button, [role='button'], input, textarea").forEach((el) => {
        el.addEventListener("mouseenter", onHoverStart);
        el.addEventListener("mouseleave", onHoverEnd);
      });
    };
    attachHovers();

    const observer = new MutationObserver(attachHovers);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animRef.current);
      observer.disconnect();
    };
  }, [isTouch, isVisible]);

  if (isTouch) return null;

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: "var(--text-primary)",
          pointerEvents: "none",
          zIndex: 9999,
          willChange: "transform",
          opacity: isVisible ? 1 : 0,
          transition: "width 0.2s, height 0.2s, background 0.2s, box-shadow 0.2s, opacity 0.3s",
        }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 36,
          height: 36,
          borderRadius: "50%",
          border: "1.5px solid rgba(255,255,255,0.25)",
          pointerEvents: "none",
          zIndex: 9998,
          willChange: "transform",
          opacity: isVisible ? 0.8 : 0,
          transition: "width 0.25s, height 0.25s, border-color 0.2s, opacity 0.3s",
        }}
      />
    </>
  );
}
