import { useEffect, useRef, useState } from "react";
import { gsap, lockScroll, prefersReduced } from "../lib/motion";

export const CHAPTERS = [
  { id: "entdecken", n: "01", label: "Entdecken", sub: "Sechzehn Länder und eine Karte" },
  { id: "regionen", n: "02", label: "Regionen", sub: "Fünf Regionen, fünf Temperamente" },
  { id: "staedte", n: "03", label: "Städte", sub: "Vier Städte, vier Erzählungen" },
  { id: "landmarks", n: "04", label: "Landmarks", sub: "Sechs Bauwerke" },
  { id: "natur", n: "05", label: "Natur", sub: "Fünf Landschaften" },
  { id: "kultur", n: "06", label: "Kultur", sub: "Was den Alltag zusammenhält" },
  { id: "geschichte", n: "07", label: "Geschichte", sub: "Fünf Daten" },
  { id: "geschichten", n: "08", label: "Reisegeschichten", sub: "Drei Reisen" },
];

function useActiveChapter() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      let cur = -1;
      for (let i = 0; i < CHAPTERS.length; i++) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.42) cur = i;
      }
      setIdx(cur < 0 ? 0 : cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return idx;
}

/* ---------------------------------------------------------------- opening */

export function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let played = false;
    try {
      played = Boolean(sessionStorage.getItem("lk-intro"));
    } catch {
      played = true;
    }
    if (prefersReduced() || played) {
      setGone(true);
      return;
    }

    lockScroll(true);
    const finish = () => {
      lockScroll(false);
      try {
        sessionStorage.setItem("lk-intro", "1");
      } catch {
        /* private mode: the curtain simply plays again next load */
      }
      window.dispatchEvent(new Event("lk:intro-done"));
      setGone(true);
    };

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" }, onComplete: finish })
        .from(".intro-line", { yPercent: 118, duration: 0.9, stagger: 0.1 }, 0.05)
        .from(".intro-rule", { scaleX: 0, duration: 0.95, ease: "power3.inOut" }, 0.1)
        .from(".intro-meta", { opacity: 0, y: 12, duration: 0.5, stagger: 0.08 }, 0.42)
        .to(".intro-word", { yPercent: -115, duration: 0.62, ease: "power3.in", stagger: 0.04 }, 1.0)
        .to(".intro-meta", { opacity: 0, duration: 0.3 }, 0.95)
        .to(".intro-panel", { yPercent: -101, duration: 0.85, ease: "power4.inOut", stagger: 0.07 }, 1.02)
        .to(el, { autoAlpha: 0, duration: 0.1 }, 1.78);
    }, el);

    return () => {
      ctx.revert();
      lockScroll(false);
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={root} className="intro fixed inset-0 z-[100] overflow-hidden" aria-hidden="true">
      <div className="intro-panel absolute inset-y-0 left-0 w-1/2 bg-ink" />
      <div className="intro-panel absolute inset-y-0 right-0 w-1/2 bg-ink" />
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-paper">
        <span className="intro-rule block h-px w-[min(46vw,380px)] origin-left bg-sun" />
        <p className="intro-meta label mt-6 text-sun">Ausgabe 01 · Dezember 2026</p>
        <p className="mt-5">
          <span className="line-mask">
            <span className="intro-line intro-word display block text-[clamp(2.6rem,8vw,6rem)] leading-[0.9]">
              Landeskunde
            </span>
          </span>
        </p>
        <p className="intro-meta label mt-6 text-paper/45">Ein Magazin über Deutschland</p>
      </div>
    </div>
  );
}

/* --------------------------------------------------------- scroll progress */

export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(-1);
  const [inFooter, setInFooter] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      let cur = -1;
      for (let i = 0; i < CHAPTERS.length; i++) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.42) cur = i;
      }
      setIdx(cur);
      const foot = document.querySelector("footer");
      setInFooter(foot ? foot.getBoundingClientRect().top < window.innerHeight * 0.8 : false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const show = idx >= 0 && !inFooter;

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-ink/10" aria-hidden="true">
        <div ref={bar} className="h-full origin-left scale-x-0 bg-terra" />
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed bottom-6 left-10 z-40 hidden items-baseline gap-3 rounded-sm bg-paper/85 px-2.5 py-1.5 backdrop-blur-sm transition-opacity duration-500 lg:flex ${
          show ? "opacity-100" : "opacity-0"
        }`}
      >
        <span className="label text-terra">{show ? CHAPTERS[idx].n : "01"} / 08</span>
        <span className="label text-ink/55">{show ? CHAPTERS[idx].label : "Entdecken"}</span>
      </div>
    </>
  );
}

/* ------------------------------------------------------------ kapitelband */

export function Kapitelband() {
  const root = useRef<HTMLDivElement>(null);
  const active = useActiveChapter();

  useEffect(() => {
    if (prefersReduced()) return;
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from(".band-item", {
        y: 16,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.045,
        scrollTrigger: { trigger: el, start: "top 94%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <nav ref={root} aria-label="Kapitel" className="band relative hidden border-y border-ink/15 py-4 md:block">
      <ul className="mx-auto flex max-w-[1500px] items-baseline justify-between px-10">
        {CHAPTERS.map((c, i) => (
          <li key={c.id} className="band-item">
            <a
              href={`#${c.id}`}
              className={`black text-[clamp(0.95rem,1.45vw,1.25rem)] transition-colors duration-500 ${
                i === active ? "text-terra" : "text-ink/25 hover:text-ink/60"
              }`}
            >
              {c.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ---------------------------------------------------------------- inhalt */

export function Inhalt() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced()) return;
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from(".inhalt-row", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        stagger: 0.07,
        scrollTrigger: { trigger: el, start: "top 82%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="inhalt" ref={root} className="mx-auto max-w-[1500px] px-5 pt-16 md:px-10 md:pt-24">
      <div className="flex items-baseline justify-between border-b border-ink/20 pb-3">
        <p className="label text-green">Inhalt</p>
        <p className="label text-ink/40">Acht Kapitel</p>
      </div>
      <ul>
        {CHAPTERS.map((c) => (
          <li key={c.id} className="inhalt-row border-b border-ink/12">
            <a href={`#${c.id}`} className="inhalts-link group flex items-baseline gap-4 py-5 md:gap-8 md:py-6">
              <span className="label inhalt-num w-8 shrink-0 text-ink/35 transition-colors duration-300">{c.n}</span>
              <span className="display inhalt-title text-[clamp(1.7rem,4.2vw,3.2rem)] leading-[1] transition-transform duration-500">
                {c.label}
              </span>
              <span className="label ml-auto hidden text-right text-ink/40 transition-colors duration-300 sm:block">
                {c.sub}
              </span>
              <span className="inhalt-arrow label shrink-0 text-ink/25 transition-all duration-300" aria-hidden="true">
                →
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ----------------------------------------------------------------- count */

export function Count({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const raw = value;
    const m = raw.match(/^(\D*)([\d.,]+)(.*)$/);
    if (prefersReduced() || !m || raw.includes("/")) {
      el.textContent = raw;
      return;
    }
    const [, pre, num, post] = m;
    const decimals = num.includes(",") ? num.split(",")[1].length : 0;
    const target = parseFloat(num.replace(/\./g, "").replace(",", "."));
    if (!isFinite(target) || target === 0) {
      el.textContent = raw;
      return;
    }
    const fmt = (v: number) => {
      const s = v.toFixed(decimals);
      const [i, d] = s.split(".");
      const grouped = i.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
      return d ? `${grouped},${d}` : grouped;
    };
    const obj = { v: 0 };
    el.textContent = pre + fmt(0) + post;
    const tween = gsap.to(obj, {
      v: target,
      duration: 1.5,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
      onUpdate: () => {
        el.textContent = pre + fmt(obj.v) + post;
      },
      onComplete: () => {
        el.textContent = raw;
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      el.textContent = raw;
    };
  }, [value]);

  return <span ref={ref} className={className}>{value}</span>;
}
