import { useEffect, useRef } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Explore from "./components/Explore";
import { Cities, Culture, History, Landmarks, Nature, Regions, Stories } from "./components/Sections";
import Footer from "./components/Footer";
import { Inhalt, Intro, Kapitelband, ScrollProgress } from "./components/Motion";
import { initSmoothScroll, ScrollTrigger } from "./lib/motion";

function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = dot.current;
    if (!el) return;
    const move = (e: MouseEvent) => {
      el.dataset.visible = "true";
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
      const t = e.target as HTMLElement;
      const big = Boolean(t.closest("a, button, .map-state, .city-card"));
      el.dataset.big = big ? "true" : "false";
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return <div ref={dot} className="cursor-dot hidden md:block" aria-hidden="true" />;
}

export default function App() {
  useEffect(() => {
    const cleanup = initSmoothScroll();
    const onLoad = () => ScrollTrigger.refresh();
    if (document.fonts?.ready) document.fonts.ready.then(onLoad);
    window.addEventListener("load", onLoad);
    return () => {
      window.removeEventListener("load", onLoad);
      cleanup();
    };
  }, []);

  return (
    <>
      <Intro />
      <ScrollProgress />
      <Cursor />
      <Header />
      <main>
        <Hero />
        <Kapitelband />
        <Inhalt />
        <Explore />
        <Regions />
        <Cities />
        <Landmarks />
        <Nature />
        <Culture />
        <History />
        <Stories />
      </main>
      <Footer />
    </>
  );
}
