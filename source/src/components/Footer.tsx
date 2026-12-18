import { useEffect, useState } from "react";
import { CREDITS, SOURCES } from "../data/content";

type Doc = "impressum" | "datenschutz" | "bildnachweis" | "quellen" | null;

const TITLES: Record<Exclude<Doc, null>, string> = {
  impressum: "Impressum",
  datenschutz: "Datenschutz",
  bildnachweis: "Bildnachweis",
  quellen: "Quellen",
};

function DocBody({ doc }: { doc: Exclude<Doc, null> }) {
  if (doc === "impressum") {
    return (
      <div className="space-y-5">
        <p>
          <strong className="font-normal">Landeskunde</strong> — Ein Magazin über
          Deutschland. Ausgabe 01, Dezember 2026.
        </p>
        <p>
          Konzept, Gestaltung und Umsetzung: Gamal Ellithy.
          <br />
          Verantwortlich für den Inhalt: Gamal Ellithy.
        </p>
        <p>
          Diese Website ist ein unabhängiges Gestaltungsprojekt. Sie ist kein
          redaktionelles Angebot, verfolgt keine kommerziellen Zwecke und bildet keine
          realen redaktionellen Strukturen ab.
        </p>
        <p>
          Alle Texte wurden für dieses Projekt verfasst. Die verwendeten Fotografien
          stehen unter freien Lizenzen; die Urheber sind im Bildnachweis genannt.
        </p>
      </div>
    );
  }
  if (doc === "datenschutz") {
    return (
      <div className="space-y-5">
        <p>
          Diese Website erhebt keine personenbezogenen Daten. Es werden keine Cookies
          gesetzt, keine Analysewerkzeuge eingesetzt und keine Daten an Dritte übermittelt.
        </p>
        <p>
          Schriftarten und Bilder werden von diesem Server ausgeliefert. Es werden keine
          Inhalte von externen Anbietern nachgeladen, auch keine Karten oder Videos.
        </p>
        <p>
          Beim Aufruf der Seite verarbeitet der Hosting-Anbieter technisch notwendige
          Verbindungsdaten wie IP-Adresse, Zeitpunkt und abgerufene Datei. Diese Daten
          werden nicht mit anderen Quellen zusammengeführt und nicht zur Profilbildung
          genutzt.
        </p>
        <p>
          Weil keine Cookies gesetzt und keine Daten erhoben werden, gibt es auf dieser
          Website kein Cookie-Banner.
        </p>
      </div>
    );
  }
  if (doc === "quellen") {
    return (
      <div className="space-y-6">
        <p>
          Jede Zahl und jede Aussage über Größen, Daten und Rekorde auf dieser Website
          stammt aus einer der hier genannten Quellen. Wo sich eine Angabe nicht belegen
          ließ, steht sie nicht auf der Seite.
        </p>
        <ul className="space-y-4">
          {SOURCES.map((s, i) => (
            <li key={i} className="border-t border-rule pt-3">
              <p className="label">{s.chapter}</p>
              <p className="mt-1 text-[0.95rem]">{s.claim}</p>
              <p className="mt-1 text-[0.85rem] text-muted">{s.source}</p>
              {s.url && (
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-1 block break-words text-[0.75rem] text-muted underline decoration-rule underline-offset-2 hover:text-accent"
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
        Alle Fotografien stammen von Wikimedia Commons und stehen unter Creative
        Commons-Lizenzen. Sie wurden für dieses Projekt zugeschnitten, nicht inhaltlich
        verändert.
      </p>
      <ul className="space-y-4">
        {CREDITS.map((c) => (
          <li key={c.title} className="border-t border-rule pt-3">
            <p className="text-[0.95rem]">
              <span className="label mr-2">{c.file}</span>
              {c.title} — {c.author}, {c.license}
            </p>
            <a
              href={c.url}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-1 block break-words text-[0.78rem] text-muted underline decoration-rule underline-offset-2 hover:text-accent"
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

  useEffect(() => {
    if (!doc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDoc(null);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [doc]);

  return (
    <footer className="mt-20 border-t border-ink/30 md:mt-28">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-12 md:grid-cols-12 md:px-10 md:py-16">
        <div className="md:col-span-5">
          <p className="font-serif text-[1.6rem] leading-none">Landeskunde</p>
          <p className="mt-4 max-w-[22rem] text-[0.95rem] leading-[1.6] text-ink-soft">
            Ein Magazin über Deutschland. Sechzehn Länder, sechs Städte, fünf Landschaften
            und der Versuch, ein Land nicht in einem Satz zu erklären.
          </p>
        </div>

        <nav className="md:col-span-4">
          <p className="label">Kapitel</p>
          <ul className="mt-3 space-y-2">
            {[
              ["01", "Länder", "laender"],
              ["02", "Städte", "staedte"],
              ["03", "Landschaften", "landschaften"],
              ["04", "Küche", "kueche"],
              ["05", "Eigenheiten", "eigenheiten"],
              ["06", "Zahlen", "zahlen"],
            ].map(([n, label, id]) => (
              <li key={id} className="flex items-baseline gap-3">
                <span className="label tabular">{n}</span>
                <a href={`#${id}`} className="text-[0.95rem] hover:text-accent">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="label">Rechtliches</p>
          <ul className="mt-3 space-y-2">
            {(["impressum", "datenschutz", "quellen", "bildnachweis"] as const).map((key) => (
              <li key={key}>
                <button
                  type="button"
                  onClick={() => setDoc(key)}
                  className="text-left text-[0.95rem] hover:text-accent"
                >
                  {TITLES[key]}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-rule">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-baseline justify-between gap-3 px-5 py-5 md:px-10">
          <p className="label">Konzept, Gestaltung und Umsetzung: Gamal Ellithy</p>
          <p className="label">Ausgabe 01 · Dezember 2026</p>
        </div>
      </div>

      {doc && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-ink/40 px-4 py-8 backdrop-blur-sm md:py-16"
          role="dialog"
          aria-modal="true"
          aria-label={TITLES[doc]}
          onClick={(e) => {
            if (e.target === e.currentTarget) setDoc(null);
          }}
        >
          <div className="w-full max-w-[42rem] bg-paper px-6 py-8 md:px-10 md:py-10">
            <div className="flex items-baseline justify-between gap-4 border-b border-ink/30 pb-4">
              <h2 className="font-serif text-[1.8rem] leading-none">{TITLES[doc]}</h2>
              <button
                type="button"
                onClick={() => setDoc(null)}
                className="label border border-rule px-3 py-1.5 text-ink hover:border-ink"
              >
                Schließen
              </button>
            </div>
            <div className="mt-6 text-[0.98rem] leading-[1.62] text-ink-soft">
              <DocBody doc={doc} />
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
