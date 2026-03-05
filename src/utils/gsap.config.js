import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import ScrollToPlugin from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

gsap.defaults({ ease: "power3.out", duration: 0.7 });

ScrollTrigger.defaults({
    start: "top 88%",
    toggleActions: "play none none none",
});

export const killAllScrollTriggers = () =>
    ScrollTrigger.getAll().forEach((t) => t.kill());

export default gsap;
