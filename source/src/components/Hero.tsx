import { useEffect, useRef, useState } from "react";
import { gsap, introPending, prefersReduced } from "../lib/motion";
import { asset, MaskLine } from "./ui";

const SCENES = [
  {
    img: "img/alpen.jpg",
    alt: "Gipfelkreuz der Zugspitze mit Wanderern auf dem Grat",
    place: "Zugspitze · Bayern",
    info: "2.962 Meter. Der höchste Punkt des Landes, mit Blick über vier Länder.",
    tag: "Landschaft",
  },
  {
    img: "img/berlin.jpg",
    alt: "Berliner Mitte mit Fernsehturm über der Spree",
    place: "Berlin · Mitte",
    info: "Regierungssitz seit 1999. Eine Stadt, die aus Brüchen besteht und das offen zeigt.",
    tag: "Stadt",
  },
  {
    img: "img/koeln.jpg",
    alt: "Kölner Dom über dem Rhein am Abend",
    place: "Kölner Dom · Köln",
    info: "Begonnen 1248, vollendet 1880. Seit 1996 gehört der Dom zum Welterbe.",
    tag: "Bauwerk",
  },
];

export default function Hero() {
  const wrap = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState(0);

  useEffect(() => {
    if (prefersReduced()) return;
    const el = wrap.current;
    if (!el) return;
    const delay = introPending() ? 1.85 : 0.12;
    const ctx = gsap.context(() => {
      const scenes = gsap.utils.toArray<HTMLElement>(".hero-scene");
      const metas = gsap.utils.toArray<HTMLElement>(".hero-meta");
      const inner = gsap.utils.toArray<HTMLElement>(".hero-img");
      const mm = gsap.matchMedia();

      gsap.from(".hero-title .line-inner", {
        yPercent: 116,
        duration: 1.1,
        ease: "power3.out",
        stagger: 0.09,
        delay,
      });
      gsap.from(".hero-bottom", { opacity: 0, y: 18, duration: 0.9, ease: "power3.out", delay: delay + 0.45 });
      gsap.from(".hero-cards", { opacity: 0, y: 14, duration: 0.9, ease: "power3.out", delay: delay + 0.6 });

      mm.add("(min-width: 768px)", () => {
        gsap.set(scenes.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.7,
            onUpdate: (self) => {
              const p = self.progress;
              setScene(p < 0.28 ? 0 : p < 0.7 ? 1 : 2);
            },
          },
        });
        tl.to(".hero-title", { yPercent: -14, opacity: 0, ease: "none", duration: 0.3 }, 0);
        tl.to(inner[0], { scale: 1.12, ease: "none", duration: 1 }, 0);
        for (let i = 1; i < scenes.length; i++) {
          const at = (i - 1) * 0.45 + 0.2;
          tl.to(scenes[i], { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut", duration: 0.4 }, at);
          tl.fromTo(inner[i], { scale: 1.18 }, { scale: 1, ease: "none", duration: 0.6 }, at);
          tl.fromTo(metas[i], { y: 24, opacity: 0 }, { y: 0, opacity: 1, ease: "power2.out", duration: 0.25 }, at + 0.14);
          tl.to(metas[i - 1], { y: -18, opacity: 0, ease: "power2.in", duration: 0.2 }, at);
        }
        tl.to(".hero-cards", { y: -70, ease: "none", duration: 1 }, 0);

        gsap.to([".hero-bottom", ".hero-cards"], {
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: el, start: "bottom 100%", end: "bottom 55%", scrub: true },
        });
      });

      mm.add("(max-width: 767px)", () => {
        gsap.fromTo(".hero-meta", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: delay + 0.3 });
        gsap.fromTo(".hero-strip-item", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".hero-strip", start: "top 88%" } });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <>
    <section id="top" ref={wrap} className="relative h-[100svh] md:h-[340vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-ink">
        {SCENES.map((s, i) => (
          <div key={s.img} className={`hero-scene absolute inset-0 overflow-hidden ${i === 0 ? "" : "hidden md:block"}`}>
            <img
              src={asset(s.img)}
              alt={s.alt}
              className="hero-img h-full w-full object-cover"
              fetchPriority={i === 0 ? "high" : "low"}
              loading={i === 0 ? "eager" : "lazy"}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/45" />
          </div>
        ))}

        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between px-5 pb-8 pt-24 text-white md:px-10 md:pb-12 md:pt-28">
          <div className="flex items-start justify-between">
            <p className="label text-sun">Deutschland · 47° bis 55° Nord</p>
            <div className="hero-cards pointer-events-auto hidden items-start gap-4 md:flex">
              <figure className="w-[124px] rotate-[-3deg] border border-white/40 bg-ink/45 p-1.5 backdrop-blur-md">
                <img src={asset("img/brot.jpg")} alt="Sauerteigbrote" className="h-[86px] w-full object-cover" loading="lazy" />
                <figcaption className="label mt-1.5 text-white">Brot</figcaption>
              </figure>
              <figure className="mt-8 w-[124px] rotate-[2deg] border border-white/40 bg-ink/45 p-1.5 backdrop-blur-md">
                <img src={asset("img/hamburg.jpg")} alt="Speicherstadt in Hamburg" className="h-[86px] w-full object-cover" loading="lazy" />
                <figcaption className="label mt-1.5 text-white">Hafen</figcaption>
              </figure>
            </div>
          </div>

          <div className="max-w-[1180px]">
            <h1 className="hero-title display text-[clamp(3.2rem,10.5vw,10rem)] leading-[0.86] tracking-[-0.03em]">
              <MaskLine>Deutschland</MaskLine>
              <MaskLine>
                <span className="text-sun">entdecken</span>
              </MaskLine>
            </h1>
          </div>

          <div className="hero-bottom mt-6 flex flex-col gap-6 md:mt-0 md:flex-row md:items-end md:justify-between">
            <div className="relative w-full max-w-[26rem] md:h-[86px]">
              {SCENES.map((s, i) => (
                <div key={s.place} className={`hero-meta inset-x-0 bottom-0 ${i === 0 ? "relative" : "absolute hidden opacity-0 md:block"}`}>
                  <p className="label text-sun">{s.tag}</p>
                  <p className="mt-1 font-sans text-[0.95rem] font-semibold text-white">{s.place}</p>
                  <p className="mt-1 text-[0.9rem] leading-[1.55] text-white/75">{s.info}</p>
                </div>
              ))}
            </div>

            <div className="flex items-end gap-8">
              <div className="hidden items-center gap-3 md:flex" aria-hidden="true">
                {SCENES.map((s, i) => (
                  <span
                    key={s.place}
                    className={`block h-px transition-all duration-700 ease-out ${
                      i === scene ? "w-12 bg-sun" : "w-7 bg-white/35"
                    }`}
                  />
                ))}
                <span className="label ml-1 text-white/70">
                  {String(scene + 1).padStart(2, "0")} / {String(SCENES.length).padStart(2, "0")}
                </span>
              </div>

              <div className="scroll-cue mb-1 flex items-center gap-3 md:flex-col md:items-center md:gap-2">
                <span className="label text-white">Scrollen</span>
                <span className="block h-[34px] w-px bg-white/30 md:h-[56px]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div className="hero-strip bg-paper px-5 pb-4 pt-8 md:hidden">
      <div className="flex items-baseline justify-between">
        <p className="label text-ink/45">Drei Ansichten</p>
        <p className="label text-ink/45">01 / 03</p>
      </div>
      <div className="mt-4 flex snap-x snap-mandatory scroll-pl-5 gap-3 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {SCENES.map((s) => (
          <figure key={s.img} className="hero-strip-item w-[68vw] shrink-0 snap-start">
            <div className="overflow-hidden bg-ink/5">
              <img src={asset(s.img)} alt={s.alt} className="aspect-[4/5] w-full object-cover" loading="lazy" />
            </div>
            <figcaption className="mt-2">
              <p className="label text-terra">{s.tag}</p>
              <p className="mt-0.5 text-[0.95rem] font-semibold text-ink">{s.place}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
    </>
  );
}
