import { useEffect, useRef, useState } from "react";
import { CITIES, CULTURE, HISTORY, LANDMARKS, MORE_CITIES, NATURE, REGIONS, STORIES } from "../data/content";
import { gsap, prefersReduced, ScrollTrigger } from "../lib/motion";
import { asset, Lines, RevealImage, SectionHead } from "./ui";

export function Regions() {
  return (
    <section id="regionen" className="pt-20 md:pt-28">
      <SectionHead
        number="02"
        label="Regionen"
        title={
          <>
            Fünf Regionen,
            <br />
            fünf Temperamente
          </>
        }
        lead="Deutschland ist kleiner als Frankreich und hat trotzdem Landschaften, die sich anfühlen wie verschiedene Länder. Fünf Ausschnitte, von der Küste bis zu den Alpen."
      />
      <div className="mx-auto mt-10 max-w-[1500px] px-5 md:mt-16 md:px-10">
        {REGIONS.map((r, i) => {
          const flip = i % 2 === 1;
          return (
            <article key={r.name} className="group mt-10 border-t border-ink/15 pt-6 md:mt-16 md:pt-8">
              <div className="grid items-center gap-6 md:grid-cols-12 md:gap-10">
                <div className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
                  <RevealImage
                    src={r.img}
                    alt={r.alt}
                    className="w-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.03]"
                    sizes="(max-width: 767px) 100vw, 58vw"
                  />
                  <div className="mt-3 flex items-baseline justify-between">
                    <p className="label text-ink/40">{r.kicker}</p>
                    <p className="label text-ink/40">
                      {String(i + 1).padStart(2, "0")} / {String(REGIONS.length).padStart(2, "0")}
                    </p>
                  </div>
                </div>
                <div className={`md:col-span-4 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-9"}`}>
                  <Lines>
                    <h3 className="display text-[clamp(2rem,3.6vw,3.2rem)] leading-[0.95]">{r.name}</h3>
                  </Lines>
                  <p className="mt-4 text-[1rem] leading-[1.72] text-ink/75">{r.text}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function Cities() {
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced()) return;
    const el = grid.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from(".city-card", {
        y: 34,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: el, start: "top 82%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="staedte" className="pt-20 md:pt-28">
      <SectionHead
        number="03"
        label="Städte"
        title={
          <>
            Vier Städte,
            <br />
            vier Erzählungen
          </>
        }
        lead="Deutschland hat keine einzige Metropole, sondern ein Netz aus Städten, die unterschiedlich groß, unterschiedlich reich und unterschiedlich selbstbewusst sind."
      />

      <div className="mx-auto mt-10 max-w-[1500px] px-5 md:mt-16 md:px-10">
        <div ref={grid} className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          {CITIES.map((c) => {
            const span =
              c.size === "large"
                ? "md:col-span-7"
                : c.size === "tall"
                ? "md:col-span-4 md:col-start-9 md:mt-24"
                : c.size === "small"
                ? "md:col-span-4"
                : "md:col-span-12";
            const ratio = c.size === "tall" ? "aspect-[3/4]" : c.size === "large" ? "aspect-[4/3]" : "aspect-[1/1]";

            if (c.size === "wide") {
              return (
                <article key={c.name} className={`city-card group ${span}`}>
                  <div className="grid items-end gap-6 md:grid-cols-12 md:gap-10">
                    <div className="md:col-span-7">
                      <div className="overflow-hidden">
                        <img
                          src={asset(c.img)}
                          srcSet={`${asset(c.img.replace(".jpg", "-800.jpg"))} 800w, ${asset(c.img)} 1600w`}
                          sizes="(max-width: 767px) 100vw, 55vw"
                          alt={c.alt}
                          loading="lazy"
                          className="aspect-[16/9] w-full object-cover"
                        />
                      </div>
                    </div>
                    <div className="md:col-span-4 md:col-start-9">
                      <p className="label text-terra">{c.region}</p>
                      <h3 className="display mt-2 pb-1 text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.02]">{c.name}</h3>
                      <p className="label mt-2 text-ink/45">{c.meta}</p>
                      <p className="mt-4 text-[0.99rem] leading-[1.72] text-ink/75">{c.text}</p>
                      <span className="city-arrow mt-5 inline-flex items-center gap-2 text-[0.9rem] font-semibold text-ink">
                        Mehr über {c.name}
                        <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article key={c.name} className={`city-card group ${span}`}>
                <div className="overflow-hidden bg-ink/5">
                  <img
                    src={asset(c.img)}
                    srcSet={`${asset(c.img.replace(".jpg", "-800.jpg"))} 800w, ${asset(c.img)} 1600w`}
                    sizes={c.size === "large" ? "(max-width: 767px) 100vw, 58vw" : "(max-width: 767px) 100vw, 32vw"}
                    alt={c.alt}
                    loading="lazy"
                    className={`w-full object-cover ${ratio}`}
                  />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="label text-terra">{c.region}</p>
                    <h3 className="city-name display mt-1.5 pb-1 text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.02]">{c.name}</h3>
                  </div>
                  <span className="city-arrow mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/25 text-[0.95rem] text-ink" aria-hidden="true">
                    →
                  </span>
                </div>
                <p className="label mt-3 text-ink/45">{c.meta}</p>
                <p className="mt-3 max-w-[34rem] text-[0.96rem] leading-[1.7] text-ink/75">{c.text}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-14 grid gap-8 border-t border-ink/15 pt-8 md:mt-20 md:grid-cols-2 md:gap-14">
          {MORE_CITIES.map((c) => (
            <div key={c.name}>
              <h4 className="display text-[1.6rem] leading-none">{c.name}</h4>
              <p className="mt-3 text-[0.95rem] leading-[1.7] text-ink/70">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Landmarks() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (prefersReduced()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const w = wrap.current;
      const t = track.current;
      if (!w || !t) return;
      w.classList.add("is-pinned");
      const dist = () => Math.max(0, t.scrollWidth - window.innerWidth + 40);
      const tween = gsap.to(t, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: w,
          start: "top top",
          end: () => `+=${Math.max(360, dist())}`,
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
            setStep(Math.min(LANDMARKS.length, 1 + Math.floor(self.progress * LANDMARKS.length)));
          },
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(t, { x: 0 });
        w.classList.remove("is-pinned");
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="landmarks" className="pt-20 md:pt-28">
      <SectionHead
        number="04"
        label="Landmarks"
        title={
          <>
            Bauwerke,
            <br />
            die man sofort erkennt
          </>
        }
        lead="Sechs Orte, an denen sich zeigt, was dieses Land bauen kann: ein Tor, ein Dom, ein Konzerthaus, ein Schloss, ein Bergwerk, ein Felsen."
      />
      <div ref={wrap} className="landmarks-pin relative mt-10 md:mt-16">
        <div className="mx-auto flex max-w-[1500px] items-baseline justify-between px-5 md:px-10">
          <p className="label text-ink/40">Sechs Beispiele</p>
          <div className="flex items-center gap-4">
            <div className="hidden h-px w-24 bg-ink/15 md:block" aria-hidden="true">
              <div ref={bar} className="h-px origin-left scale-x-0 bg-terra" />
            </div>
            <p className="label pin-hint text-ink/40">Seitwärts scrollen</p>
            <p className="label pin-count tabular text-ink/40">
              {String(step).padStart(2, "0")} / {String(LANDMARKS.length).padStart(2, "0")}
            </p>
          </div>
        </div>
        <div
          ref={track}
          className="landmarks-track mt-4 flex snap-x snap-mandatory scroll-pl-5 gap-5 overflow-x-auto px-5 pb-6 md:mt-8 md:gap-8 md:px-10 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {LANDMARKS.map((l, i) => (
            <article key={l.name} className="group w-[78vw] shrink-0 snap-start sm:w-[52vw] lg:w-[34vw]">
              <div className="overflow-hidden bg-ink/5">
                <img
                  src={asset(l.img)}
                  srcSet={`${asset(l.img.replace(".jpg", "-800.jpg"))} 800w, ${asset(l.img)} 1600w`}
                  sizes="(max-width: 767px) 78vw, 30vw"
                  alt={l.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-[1.1s] group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <p className="label text-terra">{l.place}</p>
                <p className="label text-ink/35">{String(i + 1).padStart(2, "0")}</p>
              </div>
              <h3 className="display mt-1 text-[1.7rem] leading-[0.98]">{l.name}</h3>
              <p className="mt-2 text-[0.92rem] leading-[1.65] text-ink/70">{l.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Nature() {
  const [first, ...rest] = NATURE;
  const lead = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReduced()) return;
    const el = lead.current;
    if (!el) return;
    const img = el.querySelector("img");
    if (!img) return;
    const tween = gsap.fromTo(
      img,
      { scale: 1.14 },
      {
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      }
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section id="natur" className="pt-20 md:pt-28">
      <SectionHead
        number="05"
        label="Natur"
        title={
          <>
            Landschaften,
            <br />
            die den Maßstab ändern
          </>
        }
        lead="Deutschland ist klein und hat trotzdem fast alles: Watt, Kreide, Mittelgebirge, Flusstal, Hochgebirge. Fünf Orte, an denen sich das Land in wenigen Stunden verwandelt."
      />
      <div className="mx-auto mt-10 max-w-[1500px] px-5 md:mt-16 md:px-10">
        <article ref={lead} className="natur-lead">
          <RevealImage
            src={first.img}
            alt={first.alt}
            className="aspect-[21/9] w-full object-cover"
            sizes="100vw"
          />
          <div className="mt-5 grid gap-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="label text-green">{first.region}</p>
              <h3 className="display mt-2 text-[clamp(2rem,3.6vw,3.2rem)] leading-[0.95]">{first.name}</h3>
            </div>
            <p className="text-[1rem] leading-[1.72] text-ink/75 md:col-span-6 md:col-start-7">{first.text}</p>
          </div>
        </article>

        <div className="mt-14 grid gap-x-10 gap-y-12 md:mt-20 md:grid-cols-2">
          {rest.map((n) => (
            <article key={n.name}>
              <RevealImage
                src={n.img}
                alt={n.alt}
                className="aspect-[4/3] w-full object-cover"
                sizes="(max-width: 767px) 100vw, 48vw"
              />
              <p className="label mt-4 text-green">{n.region}</p>
              <h3 className="display mt-1 text-[1.8rem] leading-[0.98] md:text-[2.1rem]">{n.name}</h3>
              <p className="mt-3 text-[0.96rem] leading-[1.7] text-ink/70">{n.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Culture() {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (prefersReduced()) return;
    const el = list.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from(".culture-row", {
        y: 22,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 84%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="kultur" className="pt-20 md:pt-28">
      <SectionHead
        number="06"
        label="Kultur"
        title={
          <>
            Was den Alltag
            <br />
            zusammenhält
          </>
        }
        lead="Manches, was Deutschland ausmacht, steht in keinem Reiseführer. Es steht im Grundgesetz, in der Hausordnung oder in der Vereinsordnung."
      />
      <div className="mx-auto mt-10 max-w-[1500px] px-5 md:mt-16 md:px-10">
        <ul ref={list}>
          {CULTURE.map((c, i) => (
            <li key={c.name} className="culture-row group border-t border-ink/15">
              <div className="grid gap-3 py-6 md:grid-cols-12 md:gap-8 md:py-8">
                <p className="label text-ink/35 md:col-span-1">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="display text-[1.7rem] leading-[1] transition-colors group-hover:text-terra md:col-span-4 md:text-[2.1rem]">
                  {c.name}
                </h3>
                <p className="text-[0.98rem] leading-[1.72] text-ink/70 md:col-span-6 md:col-start-7">{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function History() {
  const wrap = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced()) return;
    const ctx = gsap.context(() => {
      if (!line.current) return;
      gsap.fromTo(
        line.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: { trigger: wrap.current, start: "top 70%", end: "bottom 80%", scrub: 0.5 },
        }
      );
      gsap.utils.toArray<HTMLElement>(".era").forEach((era) => {
        ScrollTrigger.create({
          trigger: era,
          start: "top 62%",
          end: "bottom 38%",
          onToggle: (self) => era.classList.toggle("is-active", self.isActive),
        });
      });
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section id="geschichte" className="pt-20 md:pt-28">
      <SectionHead
        number="07"
        label="Geschichte"
        title={
          <>
            Fünf Daten,
            <br />
            die das Land erklären
          </>
        }
        lead="Man kann die deutsche Geschichte nicht in fünf Absätzen erzählen. Aber man kann fünf Momente zeigen, nach denen dieses Land jeweils ein anderes war."
      />
      <div ref={wrap} className="mx-auto mt-10 max-w-[1500px] px-5 md:mt-16 md:px-10">
        <div className="relative pl-8 md:pl-0">
          <div className="absolute left-0 top-0 h-full w-px bg-ink/15 md:left-1/2" />
          <div ref={line} className="absolute left-0 top-0 h-full w-px origin-top bg-terra md:left-1/2" />
          {HISTORY.map((h, i) => (
            <article key={h.year} className="era relative py-8 md:grid md:grid-cols-2 md:gap-16 md:py-12">
              <div className={`${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:order-2 md:pl-16"}`}>
                <p className="era-year black text-[clamp(2.2rem,4.4vw,4rem)] leading-none text-ink">{h.year}</p>
                <h3 className="display mt-2 text-[1.5rem] leading-none text-terra">{h.title}</h3>
              </div>
              <div className={`${i % 2 === 0 ? "md:order-2 md:pl-16" : "md:pr-16 md:text-right"}`}>
                <p className="mt-3 max-w-[26rem] text-[0.98rem] leading-[1.72] text-ink/70 md:mt-0 md:inline-block">
                  {h.text}
                </p>
              </div>
              <span className="era-dot absolute left-0 top-12 h-2 w-2 -translate-x-[3.5px] rounded-full bg-terra md:left-1/2 md:-translate-x-1" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Stories() {
  return (
    <section id="geschichten" className="pt-20 md:pt-28">
      <SectionHead
        number="08"
        label="Reisegeschichten"
        title={
          <>
            Drei Reisen,
            <br />
            die man machen kann
          </>
        }
        lead="Keine Empfehlungslisten, sondern drei Wege, wie sich das Land erleben lässt: mit dem Zug, zu Fuß im Watt und im Winter in den Bergen."
      />
      <div className="mx-auto mt-10 max-w-[1500px] px-5 md:mt-16 md:px-10">
        {STORIES.map((s, i) => {
          const flip = i % 2 === 1;
          return (
            <article key={s.title} className="group mt-10 border-t border-ink/15 pt-6 md:mt-16 md:pt-8">
              <div className="grid items-center gap-6 md:grid-cols-12 md:gap-10">
                <div className={`md:col-span-6 ${flip ? "md:order-2 md:col-start-7" : ""}`}>
                  <RevealImage
                    src={s.img}
                    alt={s.alt}
                    className={`aspect-[16/10] w-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.03] ${
                      ["object-[55%_45%]", "object-[50%_62%]", "object-[62%_35%]"][i] ?? ""
                    }`}
                    sizes="(max-width: 767px) 100vw, 50vw"
                  />
                </div>
                <div className={`md:col-span-5 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-8"}`}>
                  <p className="label text-green">{s.kicker}</p>
                  <Lines>
                    <h3 className="display mt-2 text-[clamp(1.8rem,3vw,2.8rem)] leading-[0.98]">{s.title}</h3>
                  </Lines>
                  <p className="mt-4 text-[0.99rem] leading-[1.72] text-ink/75">{s.text}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
