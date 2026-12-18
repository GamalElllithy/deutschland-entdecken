import { useEffect, useRef, useState, type ReactNode } from "react";

export const asset = (p: string) =>
  `${import.meta.env.BASE_URL}${p.replace(/^\//, "")}`;

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${seen ? "in" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

export function Chapter({
  id,
  number,
  label,
  title,
  lead,
  children,
}: {
  id: string;
  number: string;
  label: string;
  title: string;
  lead: string;
  children?: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-16 pt-16 md:pt-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex items-baseline justify-between border-t border-ink/30 pt-4">
          <span className="label text-ink">Kapitel {number}</span>
          <span className="label">{label}</span>
        </div>
        <Reveal>
          <h2 className="mt-8 max-w-[20ch] font-serif text-[clamp(2.1rem,5vw,3.9rem)] leading-[1.02] tracking-[-0.015em] md:mt-12">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={90}>
          <p className="mt-6 max-w-[44rem] text-[1.02rem] leading-[1.62] text-ink-soft md:mt-8 md:text-[1.14rem]">
            {lead}
          </p>
        </Reveal>
      </div>
      {children}
    </section>
  );
}

export function Caption({ children }: { children: ReactNode }) {
  return (
    <figcaption className="label mt-3 flex gap-3">
      <span aria-hidden="true" className="text-accent">
        —
      </span>
      <span className="max-w-[46rem] normal-case tracking-normal text-[0.78rem] leading-[1.5] text-muted">
        {children}
      </span>
    </figcaption>
  );
}
