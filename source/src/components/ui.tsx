import { useEffect, useRef, type ReactNode } from "react";
import { gsap, prefersReduced } from "../lib/motion";

export const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, "")}`;

export function useImageReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

export function RevealImage({ src, alt, className = "", sizes = "100vw", srcSet }: { src: string; alt: string; className?: string; sizes?: string; srcSet?: string }) {
  const ref = useImageReveal();
  return (
    <div ref={ref} className="reveal-img overflow-hidden">
      <img src={asset(src)} alt={alt} loading="lazy" sizes={sizes} srcSet={srcSet ?? `${asset(src.replace(".jpg", "-800.jpg"))} 800w, ${asset(src)} 1600w`} className={className} />
    </div>
  );
}

export function Lines({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return;
    const targets = el.querySelectorAll(".line-inner");
    gsap.set(targets, { yPercent: 110 });
    const st = gsap.to(targets, {
      yPercent: 0,
      duration: 1.1,
      ease: "power3.out",
      stagger: 0.08,
      delay,
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
    return () => { st.scrollTrigger?.kill(); st.kill(); };
  }, [delay]);
  return <div ref={ref} className={className}>{children}</div>;
}

export function MaskLine({ children }: { children: ReactNode }) {
  return (
    <span className="line-mask">
      <span className="line-inner">{children}</span>
    </span>
  );
}

export function SectionHead({ number, label, title, lead }: { number: string; label: string; title: ReactNode; lead?: string }) {
  const head = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = head.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="mx-auto max-w-[1500px] px-5 md:px-10">
      <div ref={head} className="hairline-head flex items-baseline justify-between pt-4">
        <span className="hairline-bar" aria-hidden="true" />
        <span className="label text-green">{number}</span>
        <span className="label">{label}</span>
      </div>
      <Lines className="mt-8 md:mt-12">
        <h2 className="display text-[clamp(2.6rem,6vw,5.4rem)] text-ink">{title}</h2>
      </Lines>
      {lead && (
        <p className="mt-7 max-w-[42rem] text-[1.02rem] leading-[1.7] text-ink/75 md:mt-9 md:text-[1.1rem]">{lead}</p>
      )}
    </div>
  );
}
