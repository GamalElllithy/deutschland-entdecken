import { useState } from "react";
import { STATES } from "../data/content";
import { MAP_PATHS, MAP_VIEWBOX } from "../data/mapPaths";
import { Chapter, Reveal } from "./ui";

export default function States() {
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const shown = hover ?? pinned;
  const current = STATES.find((s) => s.mapId === shown) ?? null;

  return (
    <Chapter
      id="laender"
      number="01"
      label="Länder"
      title="Sechzehn Länder, ein Staat"
      lead="Die Bundesrepublik ist ein Bundesstaat: Die Länder haben eigene Verfassungen, Parlamente und Regierungen. Drei von ihnen sind Stadtstaaten, dreizehn Flächenländer. Zusammen bilden sie einen Staat, der an vielen Stellen absichtlich uneinheitlich ist."
    >
      <div className="mx-auto mt-10 max-w-[1440px] px-5 md:mt-16 md:px-10">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <div className="md:sticky md:top-24">
              <Reveal>
                <svg
                  viewBox={MAP_VIEWBOX}
                  role="img"
                  aria-label="Karte der sechzehn Bundesländer"
                  className="mx-auto w-full max-w-[460px]"
                >
                  {STATES.map((s) => (
                    <path
                      key={s.mapId}
                      d={MAP_PATHS[s.mapId]}
                      className="map-path"
                      data-active={shown === s.mapId}
                      data-pinned={pinned === s.mapId}
                      style={
                        ["Berlin", "Bremen", "Hamburg"].includes(s.mapId)
                          ? { strokeWidth: 7 }
                          : undefined
                      }
                      role="button"
                      tabIndex={0}
                      aria-label={s.name}
                      onMouseEnter={() => setHover(s.mapId)}
                      onMouseLeave={() => setHover(null)}
                      onFocus={() => setHover(s.mapId)}
                      onBlur={() => setHover(null)}
                      onClick={() => setPinned(s.mapId)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setPinned(s.mapId);
                        }
                      }}
                    />
                  ))}
                </svg>
              </Reveal>

              <div className="mt-6 min-h-[9rem] border-t border-ink/30 pt-4">
                {current ? (
                  <>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-serif text-[1.5rem] leading-tight">
                        {current.name}
                      </h3>
                      <span className="label">{current.kind}</span>
                    </div>
                    <p className="label mt-2 tabular">
                      {current.capital} · {current.area} km²
                    </p>
                    <p className="mt-3 text-[0.95rem] leading-[1.55] text-ink-soft">
                      {current.note}
                    </p>
                  </>
                ) : (
                  <>
                    <h3 className="font-serif text-[1.5rem] leading-tight">
                      Sechzehn Länder
                    </h3>
                    <p className="label mt-2 tabular">zusammen 357.683 km²</p>
                    <p className="mt-3 text-[0.95rem] leading-[1.55] text-ink-soft">
                      Auf die Karte tippen oder ein Land in der Liste wählen. Die Flächen
                      sind auf ganze Quadratkilometer gerundet.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <ul>
              {STATES.map((s, i) => (
                <li key={s.mapId}>
                  <button
                    type="button"
                    onMouseEnter={() => setHover(s.mapId)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(s.mapId)}
                    onBlur={() => setHover(null)}
                    onClick={() => setPinned(s.mapId)}
                    aria-pressed={pinned === s.mapId}
                    className="group grid w-full grid-cols-[2rem_1fr_auto] items-baseline gap-3 border-b border-rule py-3 text-left md:grid-cols-[2.5rem_1fr_auto] md:py-3.5"
                  >
                    <span className="label tabular">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <span
                        className={`block font-serif text-[1.02rem] transition-colors md:text-[1.12rem] ${
                          shown === s.mapId ? "text-accent" : "text-ink"
                        }`}
                      >
                        {s.name}
                      </span>
                      <span className="label mt-1 block">
                        {s.capital} · {s.kind}
                      </span>
                    </span>
                    <span className="label tabular">{s.area} km²</span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.8rem] leading-[1.5] text-muted">
              Flächen nach Angaben der Statistischen Ämter des Bundes und der Länder,
              Gebietsstand 31. Dezember 2023.
            </p>
          </div>
        </div>
      </div>
    </Chapter>
  );
}
