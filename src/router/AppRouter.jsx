import { lazy, Suspense, useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import gsap from "../utils/gsap.config";
import { killAllScrollTriggers } from "../utils/gsap.config";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import CustomCursor from "../components/ui/CustomCursor";
import ScrollProgressBar from "../components/ui/ScrollProgressBar";

// Lazy-loaded pages (code splits per route)
const Home       = lazy(() => import("../pages/Home"));
const About      = lazy(() => import("../pages/About"));
const Projects   = lazy(() => import("../pages/Projects"));
const ProjectDetail = lazy(() => import("../pages/ProjectDetail"));
const Leadership = lazy(() => import("../pages/Leadership"));
const Contact    = lazy(() => import("../pages/Contact"));
const Experiences = lazy(() => import("../pages/Experiences"));
const NotFound   = lazy(() => import("../pages/NotFound"));
const QRCraft    = lazy(() => import("../pages/projects/QRCraftPage"));

function PageLoadingFallback() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: "var(--bg-base)" }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: "2px solid var(--border)",
          borderTopColor: "var(--accent)",
          animation: "spin 0.8s linear infinite",
        }}
      />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

// Page transition wrapper
function PageTransition({ children }) {
  const location = useLocation();
  const el = useRef(null);

  useEffect(() => {
    // Kill stale scroll triggers from previous page
    killAllScrollTriggers();
    // Reset scroll (force instant even if CSS enables smooth scrolling)
    const root = document.documentElement;
    const prevScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    // Verify on next frame and restore behavior
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      root.style.scrollBehavior = prevScrollBehavior;
    });
    // Animate new page in
    if (el.current) {
      gsap.fromTo(
        el.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }
      );
    }
  }, [location.pathname]);

  return <div ref={el}>{children}</div>;
}

// Inner router — must be inside <BrowserRouter> to use useLocation
function InnerRouter() {
  return (
    <>
      <CustomCursor />
      <ScrollProgressBar />
      <Navbar />
      <main id="main-content">
        <PageTransition>
          <Suspense fallback={<PageLoadingFallback />}>
            <Routes>
              <Route path="/"              element={<Home />} />
              <Route path="/about"         element={<About />} />
              <Route path="/projects"      element={<Projects />} />
              <Route path="/projects/:id"  element={<ProjectDetail />} />
              <Route path="/experiences"   element={<Experiences />} />
              <Route path="/leadership"    element={<Leadership />} />
              <Route path="/contact"       element={<Contact />} />
              <Route path="/projects/qrcraft" element={<QRCraft />} />
              <Route path="/project/qrcraft"  element={<Navigate to="/projects/qrcraft" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </PageTransition>
      </main>
      <Footer />
    </>
  );
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <InnerRouter />
    </BrowserRouter>
  );
}
