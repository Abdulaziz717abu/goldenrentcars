import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

// Lenis scroll gsap ticker orqali ishlaydi: bitta animatsiya sikli, ScrollTrigger bilan sinxron
export function smoothScroll() {
  const lenis = new Lenis({ lerp: 0.1 });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => { gsap.ticker.remove(tick); lenis.destroy(); };
}

// elementlar ekranga kirganda ketma-ket paydo bo'ladi
export function reveal(selector) {
  const triggers = ScrollTrigger.batch(selector, {
    start: "top 92%",
    once: true,
    onEnter: (els) => gsap.fromTo(els, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.08, overwrite: true }),
  });
  gsap.set(selector, { opacity: 0 });
  return () => triggers.forEach((t) => t.kill());
}
