import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

let lenis: Lenis | null = null;

export function initSmoothScroll() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  lenis = new Lenis({ duration: 1.1, smoothWheel: true, wheelMultiplier: 0.9, touchMultiplier: 1.1 });
  lenis.on("scroll", ScrollTrigger.update);
  const raf = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(raf);
    lenis?.destroy();
    lenis = null;
  };
}

export function lockScroll(locked: boolean) {
  document.documentElement.classList.toggle("intro-lock", locked);
  if (!lenis) return;
  if (locked) lenis.stop();
  else lenis.start();
}

export function prefersReduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isDesktop() {
  return window.matchMedia("(min-width: 768px)").matches;
}

/** True on the very first visit of a session, i.e. when the opening curtain still runs. */
export function introPending() {
  if (prefersReduced()) return false;
  try {
    return !sessionStorage.getItem("lk-intro");
  } catch {
    return false;
  }
}
