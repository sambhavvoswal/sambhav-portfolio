import HeroSection from "../sections/home/HeroSection";
import AboutPreview from "../sections/home/AboutPreview";
import FeaturedProjects from "../sections/home/FeaturedProjects";
import CallToAction from "../sections/home/CallToAction";

export default function Home() {
  return (
    <div className="page-wrapper" style={{ paddingTop: 0 }}>
      <HeroSection />
      <AboutPreview />
      <FeaturedProjects />
      <CallToAction />
    </div>
  );
}
