import { useEffect, useState } from "react";

const ITEMS = [
  { id: "laender", label: "Länder" },
  { id: "staedte", label: "Städte" },
  { id: "landschaften", label: "Landschaften" },
  { id: "kueche", label: "Küche" },
  { id: "eigenheiten", label: "Eigenheiten" },
  { id: "zahlen", label: "Zahlen" },
];

export default function Header() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? Math.min(1, h.scrollTop / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = ITEMS.map((i) => document.getElementById(i.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-paper/92 backdrop-blur-[6px]">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-5 md:h-16 md:px-10">
        <a href="#top" className="flex items-baseline gap-3">
          <span className="font-serif text-[1.16rem] tracking-[-0.01em] md:text-[1.32rem]">
            Landeskunde
          </span>
          <span className="label hidden sm:inline">Ein Magazin über Deutschland</span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`label transition-colors hover:text-ink ${
                active === item.id ? "text-accent" : ""
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="label border border-rule px-3 py-1.5 text-ink lg:hidden"
        >
          {open ? "Schließen" : "Inhalt"}
        </button>
      </div>

      <div className="relative h-px bg-rule/70">
        <div
          className="h-px origin-left bg-accent"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {open && (
        <nav id="mobile-nav" className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-rule bg-paper px-5 py-4 lg:hidden">
          {ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className="label text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
