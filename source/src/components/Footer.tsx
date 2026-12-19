import { useEffect, useRef, useState } from "react";
import { CREDITS, SOURCES } from "../data/content";
import { gsap, prefersReduced } from "../lib/motion";

type Doc = "impressum" | "datenschutz" | "quellen" | "bildnachweis" | null;

const TITLES: Record<Exclude<Doc, null>, string> = {
  impressum: "Impressum",
  datenschutz: "Datenschutz",
  quellen: "Quellen",
  bildnachweis: "Bildnachweis",
};

function DocBody({ doc }: { doc: Exclude<Doc, null> }) {
  if (doc === "impressum") {
    return (
      <div className="space-y-5">
        <p>
          <strong className="font-semibold">Landeskunde</strong> — Ein Magazin über Deutschland.
          Ausgabe 01, Dezember 2026.
        </p>
        <p>
          Konzept, Gestaltung und Umsetzung: Gamal Ellithy.
          <br />
          Verantwortlich für den Inhalt: Gamal Ellithy.
        </p>
        <p>
          Diese Website ist ein unabhängiges Gestaltungsprojekt. Sie ist kein redaktionelles
          Angebot, verfolgt keine kommerziellen Zwecke und bildet keine realen redaktionellen
          Strukturen ab.
        </p>
        <p>
          Alle Texte wurden für dieses Projekt verfasst. Die verwendeten Fotografien stehen unter
          freien Lizenzen; die Urheber sind im Bildnachweis genannt.
        </p>
      </div>
    );
  }
  if (doc === "datenschutz") {
    return (
      <div className="space-y-5">
        <p>
          Diese Website erhebt keine personenbezogenen Daten. Es werden keine Cookies gesetzt,
          keine Analysewerkzeuge eingesetzt und keine Daten an Dritte übermittelt.
        </p>
        <p>
          Schriftarten und Bilder werden von diesem Server ausgeliefert. Es werden keine Inhalte
          von externen Anbietern nachgeladen, auch keine Karten oder Videos.
        </p>
        <p>
          Beim Aufruf der Seite verarbeitet der Hosting-Anbieter technisch notwendige
          Verbindungsdaten wie IP-Adresse, Zeitpunkt und abgerufene Datei. Diese Daten werden nicht
          mit anderen Quellen zusammengeführt und nicht zur Profilbildung genutzt.
        </p>
        <p>
          Weil keine Cookies gesetzt und keine Daten erhoben werden, gibt es auf dieser Website
          kein Cookie-Banner.
        </p>
      </div>
    );
  }
  if (doc === "quellen") {
    return (
      <div className="space-y-6">
        <p>
          Jede Zahl und jede Aussage über Größen, Daten und Rekorde auf dieser Website stammt aus
          einer der hier genannten Quellen. Wo sich eine Angabe nicht belegen ließ, steht sie nicht
          auf der Seite.
        </p>
        <ul className="space-y-4">
          {SOURCES.map((s, i) => (
            <li key={i} className="border-t border-ink/15 pt-3">
              <p className="label text-green">{s.chapter}</p>
              <p className="mt-1 text-[0.95rem]">{s.claim}</p>
              <p className="mt-1 text-[0.85rem] text-ink/55">{s.source}</p>
              {s.url && (
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-1 block break-words text-[0.75rem] text-ink/45 underline decoration-ink/20 underline-offset-2 hover:text-terra"
                >
                  {s.url}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    );
  }
  return (
    <div className="space-y-6">
      <p>
        Alle Fotografien stammen von Wikimedia Commons und stehen unter Creative-Commons-Lizenzen.
        Sie wurden für dieses Projekt zugeschnitten, nicht inhaltlich verändert.
      </p>
      <ul className="space-y-4">
        {CREDITS.map((c) => (
          <li key={c.title + c.file} className="border-t border-ink/15 pt-3">
            <p className="text-[0.95rem]">
              <span className="label mr-2 text-ink/40">{c.file}</span>
              {c.title} — {c.author}, {c.license}
            </p>
            <a
              href={c.url}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-1 block break-words text-[0.75rem] text-ink/45 underline decoration-ink/20 underline-offset-2 hover:text-terra"
            >
              {c.url}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const [doc, setDoc] = useState<Doc>(null);
  const panel = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (prefersReduced()) return;
    const el = mark.current;
    if (!el) return;
    const tween = gsap.fromTo(
      el,
      { y: 44, opacity: 0.35 },
      {
        y: 0,
        opacity: 1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "top 55%", scrub: 0.6 },
      }
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  useEffect(() => {
    if (!doc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDoc(null);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (panel.current && !prefersReduced()) {
      gsap.fromTo(panel.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" });
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [doc]);

  return (
    <footer className="mt-24 bg-ink text-paper md:mt-32">
      <div className="mx-auto max-w-[1500px] px-5 py-14 md:px-10 md:py-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label text-sun">Landeskunde · Ausgabe 01</p>
            <p ref={mark} className="display mt-3 text-[clamp(3rem,9vw,8rem)] leading-[0.85] tracking-[-0.03em]">
              Ein Magazin
              <br />
              über Deutschland
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 md:gap-16">
            <div>
              <p className="label text-paper/40">Kapitel</p>
              <ul className="mt-3 space-y-1.5">
                {[
                  ["01", "Entdecken", "entdecken"],
                  ["02", "Regionen", "regionen"],
                  ["03", "Städte", "staedte"],
                  ["04", "Landmarks", "landmarks"],
                  ["05", "Natur", "natur"],
                  ["06", "Kultur", "kultur"],
                  ["07", "Geschichte", "geschichte"],
                  ["08", "Reisen", "geschichten"],
                ].map(([n, label, id]) => (
                  <li key={id} className="flex items-baseline gap-2">
                    <span className="label text-paper/30">{n}</span>
                    <a href={`#${id}`} className="text-[0.92rem] text-paper/85 hover:text-sun">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label text-paper/40">Rechtliches</p>
              <ul className="mt-3 space-y-1.5">
                {(["impressum", "datenschutz", "quellen", "bildnachweis"] as const).map((key) => (
                  <li key={key}>
                    <button type="button" onClick={() => setDoc(key)} className="text-[0.92rem] text-paper/85 hover:text-sun">
                      {TITLES[key]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-paper/15 pt-5 md:flex-row md:items-baseline md:justify-between">
          <p className="label text-paper/45">Umsetzung: Gamal Ellithy</p>
          <p className="label text-paper/45">Alle Fotos: Wikimedia Commons · Quellen und Bildnachweis im Fußbereich</p>
        </div>
      </div>

      {doc && (
        <div
          className="fixed inset-0 z-[70] overflow-y-auto bg-ink/70 px-4 py-8 backdrop-blur-sm md:py-16"
          role="dialog"
          aria-modal="true"
          aria-label={TITLES[doc]}
          onClick={(e) => {
            if (e.target === e.currentTarget) setDoc(null);
          }}
        >
          <div ref={panel} className="mx-auto w-full max-w-[46rem] bg-paper px-6 py-8 text-ink md:px-10 md:py-10">
            <div className="flex items-baseline justify-between gap-4 border-b border-ink/20 pb-4">
              <h2 className="display text-[1.9rem] leading-none">{TITLES[doc]}</h2>
              <button
                type="button"
                onClick={() => setDoc(null)}
                className="label border border-ink/25 px-3 py-1.5 hover:border-ink"
              >
                Schließen
              </button>
            </div>
            <div className="mt-6 text-[0.97rem] leading-[1.68] text-ink/80">
              <DocBody doc={doc} />
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
