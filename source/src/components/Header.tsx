import { useEffect, useState } from "react";

const NAV = [
  { id: "entdecken", label: "Entdecken" },
  { id: "regionen", label: "Regionen" },
  { id: "staedte", label: "Städte" },
  { id: "landmarks", label: "Landmarks" },
  { id: "natur", label: "Natur" },
  { id: "kultur", label: "Kultur" },
  { id: "geschichte", label: "Geschichte" },
];

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [band, setBand] = useState(false);

  useEffect(() => {
    const el = document.querySelector(".band");
    if (!el) return;
    const io = new IntersectionObserver((entries) => setBand(entries[0].isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("top");
      const end = hero
        ? hero.offsetHeight > window.innerHeight * 1.5
          ? hero.offsetHeight - window.innerHeight
          : hero.offsetHeight - 120
        : 240;
      setSolid(window.scrollY > end);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid ? "border-b border-ink/10 bg-paper/95 py-3 backdrop-blur-md" : "border-b border-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 md:px-10">
          <a href="#top" className={`display text-[1.35rem] leading-none transition-colors md:text-[1.6rem] ${solid ? "text-ink" : "text-white"}`}>
            Landeskunde
          </a>
          <nav
            className={`hidden items-center gap-7 transition-opacity duration-500 lg:flex ${
              band ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
          >
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={`label transition-colors ${solid ? "text-ink/70 hover:text-terra" : "text-white/85 hover:text-white"}`}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <span className={`label hidden md:block ${solid ? "text-ink/45" : "text-white/60"}`}>Ausgabe 01</span>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen((v) => !v)}
              className={`label border px-3 py-1.5 transition-colors lg:hidden ${solid ? "border-ink/25 text-ink" : "border-white/40 text-white"}`}
            >
              {open ? "Schließen" : "Menü"}
            </button>
          </div>
        </div>
      </header>

      <div
        id="menu"
        className={`fixed inset-0 z-40 bg-ink text-paper transition-[opacity,visibility] duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav className="flex h-full flex-col justify-center gap-3 px-6">
          {NAV.map((n, i) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className="display flex items-baseline gap-4 text-[2.4rem] leading-none text-paper">
              <span className="label text-sun">{String(i + 1).padStart(2, "0")}</span>
              {n.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
