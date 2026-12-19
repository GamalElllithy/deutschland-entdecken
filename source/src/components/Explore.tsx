import { useEffect, useMemo, useRef, useState } from "react";
import { FIGURES, STATES } from "../data/content";
import { MAP_LABELS, MAP_PATHS, MAP_VIEWBOX } from "../data/mapPaths";
import { gsap, prefersReduced } from "../lib/motion";
import { Count } from "./Motion";
import { SectionHead } from "./ui";

export default function Explore() {
  const [hover, setHover] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [route, setRoute] = useState<string[]>([]);
  const lineRef = useRef<SVGPolylineElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const active = STATES.find((s) => s.mapId === (hover ?? selected)) ?? null;
  const chosen = STATES.find((s) => s.mapId === selected) ?? null;

  const points = useMemo(() => {
    const all = STATES.flatMap((s) => s.cities);
    return route
      .map((n) => all.find((c) => c.name === n))
      .filter((c): c is { name: string; x: number; y: number } => Boolean(c));
  }, [route]);

  useEffect(() => {
    const el = lineRef.current;
    if (!el || points.length < 2 || prefersReduced()) return;
    const len = el.getTotalLength();
    el.style.strokeDasharray = `${len}`;
    el.style.strokeDashoffset = `${len}`;
    const tween = gsap.to(el, { strokeDashoffset: 0, duration: 1.3, ease: "power2.out" });
    return () => {
      tween.kill();
    };
  }, [points]);

  useEffect(() => {
    if (prefersReduced()) return;
    const el = mapRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from(".map-state", {
        opacity: 0,
        y: 12,
        duration: 0.75,
        ease: "power2.out",
        stagger: { each: 0.03, from: "start" },
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
      gsap.from(".map-label, .map-mark", {
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.02,
        delay: 0.45,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const el = panelRef.current;
    if (!el || prefersReduced()) return;
    const tween = gsap.fromTo(el, { opacity: 0.35, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" });
    return () => {
      tween.kill();
    };
  }, [selected]);

  const toggleCity = (name: string) =>
    setRoute((r) => (r.includes(name) ? r.filter((x) => x !== name) : [...r, name]));

  return (
    <section id="entdecken" className="pt-20 md:pt-28">
      <SectionHead
        number="01"
        label="Deutschland entdecken"
        title={
          <>
            Sechzehn Länder,
            <br />
            ein Staat
          </>
        }
        lead="Die Bundesrepublik ist ein Bundesstaat: Die Länder haben eigene Verfassungen, Parlamente und Regierungen. Drei von ihnen sind Stadtstaaten, dreizehn Flächenländer. Wähle ein Land, sieh dir Städte und Landmarks an, und stelle dir aus den Städten eine Route zusammen."
      />

      <div className="mx-auto mt-12 max-w-[1500px] px-5 md:mt-20 md:px-10">
        <div className="grid items-start gap-10 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-6 md:sticky md:top-24 md:self-start">
            <div ref={mapRef}>
              <div className="flex items-baseline justify-between border-b border-ink/15 pb-2">
                <p className="label text-terra">{active ? active.name : "Land wählen"}</p>
                <p className="label text-ink/40">16 Länder</p>
              </div>
              <p className="mt-3 min-h-[2.6rem] max-w-[30rem] text-[0.86rem] leading-[1.5] text-ink/60">
                {active ? active.info : "Zeiger auf ein Land oder antippen zeigt Namen und Hauptstadt. Klick öffnet die Region."}
              </p>
              <svg
                viewBox={MAP_VIEWBOX}
                role="img"
                aria-label="Karte der sechzehn Bundesländer"
                className="mx-auto mt-4 w-full max-w-[560px]"
              >
                {STATES.map((s) => (
                  <path
                    key={s.mapId}
                    d={MAP_PATHS[s.mapId]}
                    className="map-state"
                    data-state={s.mapId}
                    data-active={hover === s.mapId}
                    data-selected={selected === s.mapId}
                    role="button"
                    tabIndex={0}
                    aria-label={s.name}
                    aria-pressed={selected === s.mapId}
                    onMouseEnter={() => setHover(s.mapId)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(s.mapId)}
                    onBlur={() => setHover(null)}
                    onClick={() => setSelected((cur) => (cur === s.mapId ? null : s.mapId))}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelected((cur) => (cur === s.mapId ? null : s.mapId));
                      }
                    }}
                  />
                ))}

                {chosen?.cities.map((c) => (
                  <circle key={c.name} cx={c.x} cy={c.y} r={3.4} className="city-dot" />
                ))}

                {points.length > 1 && (
                  <polyline
                    ref={lineRef}
                    points={points.map((p) => `${p.x},${p.y}`).join(" ")}
                    className="route-line"
                  />
                )}
                {points.map((p, i) => (
                  <g key={`${p.name}-${i}`}>
                    <circle cx={p.x} cy={p.y} r={4.2} fill="#bb6244" stroke="#f4f0e7" strokeWidth={1.4} />
                    <text
                      x={p.x + 6}
                      y={p.y - 5}
                      fontSize="7.5"
                      fill="#1d2937"
                      fontFamily="Manrope, sans-serif"
                      fontWeight="700"
                    >
                      {i + 1}
                    </text>
                  </g>
                ))}
                {MAP_LABELS.map((l) => {
                  const on = hover === l.mapId || selected === l.mapId;
                  return l.dot ? (
                    <circle
                      key={l.mapId}
                      cx={l.x}
                      cy={l.y}
                      r={4}
                      className="map-mark"
                      data-on={on}
                      data-sel={selected === l.mapId}
                    />
                  ) : (
                    <text
                      key={l.mapId}
                      x={l.x}
                      y={l.y}
                      className="map-label"
                      data-on={on}
                      data-sel={selected === l.mapId}
                    >
                      {l.code}
                    </text>
                  );
                })}
              </svg>
            </div>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <div ref={panelRef} className="border-t border-ink/20 pt-5">
              {chosen ? (
                <>
                  <p className="label text-green">{chosen.capital} · Landeshauptstadt</p>
                  <h3 className="display mt-2 text-[clamp(2rem,3.4vw,3rem)] leading-[0.95]">
                    {chosen.name}
                  </h3>
                  <p className="mt-3 text-[0.98rem] leading-[1.65] text-ink/70">{chosen.info}</p>

                  <p className="label mt-8 text-ink/45">Städte · zur Route hinzufügen</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {chosen.cities.map((c) => {
                      const on = route.includes(c.name);
                      return (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => toggleCity(c.name)}
                          aria-pressed={on}
                          className={`label border px-3 py-2 transition-colors ${
                            on
                              ? "border-terra bg-terra text-paper"
                              : "border-ink/20 text-ink hover:border-terra hover:text-terra"
                          }`}
                        >
                          {c.name}
                        </button>
                      );
                    })}
                  </div>

                  <p className="label mt-8 text-ink/45">Landmarks</p>
                  <ul className="mt-3 space-y-1.5">
                    {chosen.landmarks.map((l) => (
                      <li key={l} className="flex items-baseline gap-3 text-[0.95rem] text-ink/80">
                        <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-sun" />
                        {l}
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <>
                  <p className="label text-green">Karte</p>
                  <h3 className="display mt-2 text-[clamp(2rem,3.4vw,3rem)] leading-[0.95]">
                    Sechzehn Länder
                  </h3>
                  <p className="mt-3 text-[0.98rem] leading-[1.65] text-ink/70">
                    Tippe auf ein Land, um seine Städte und Landmarks zu sehen. Jede Stadt lässt sich
                    zur Route machen; die Linie zeichnet sich dann über die Karte.
                  </p>
                  <p className="mt-6 text-[0.85rem] leading-[1.6] text-ink/45">
                    Flächen auf ganze Quadratkilometer gerundet. Belege im Fußbereich unter Quellen.
                  </p>
                </>
              )}

              <div className="mt-8 border-t border-ink/20 pt-4">
                <div className="flex items-baseline justify-between">
                  <p className="label text-ink/45">Alle Länder</p>
                  <p className="label text-ink/30">Auswahl</p>
                </div>
                <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1">
                  {STATES.map((s) => {
                    const on = selected === s.mapId;
                    return (
                      <li key={s.mapId}>
                        <button
                          type="button"
                          onClick={() => setSelected(on ? null : s.mapId)}
                          onMouseEnter={() => setHover(s.mapId)}
                          onMouseLeave={() => setHover(null)}
                          onFocus={() => setHover(s.mapId)}
                          onBlur={() => setHover(null)}
                          aria-pressed={on}
                          className={`w-full text-left text-[0.88rem] leading-[1.7] transition-colors ${
                            on ? "text-terra" : "text-ink/70 hover:text-terra"
                          }`}
                        >
                          {s.name}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {route.length > 0 && (
                <div className="mt-8 border-t border-ink/20 pt-4">
                  <div className="flex items-baseline justify-between">
                    <p className="label text-terra">Route · {route.length} Stationen</p>
                    <button
                      type="button"
                      onClick={() => setRoute([])}
                      className="label text-ink/50 underline underline-offset-4 hover:text-terra"
                    >
                      Zurücksetzen
                    </button>
                  </div>
                  <ol className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                    {route.map((r, i) => (
                      <li key={r} className="text-[0.9rem] text-ink/75">
                        <span className="label mr-1 text-ink/40">{String(i + 1).padStart(2, "0")}</span>
                        {r}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-20 md:mt-28">
          <div className="hairline flex items-baseline justify-between pt-4">
            <p className="label text-green">Deutschland in Zahlen</p>
            <p className="label">belegt</p>
          </div>
          <dl className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
            {FIGURES.map((f, i) => (
              <div key={`${f.value}-${i}`} className="border-t border-ink/15 pt-3">
                <dd className="display tabular text-[clamp(1.9rem,3.4vw,2.7rem)] leading-none">
                  <Count value={f.value} />
                </dd>
                <dt className="mt-2 text-[0.86rem] leading-[1.5] text-ink/70">{f.label}</dt>
                <p className="label mt-2 text-ink/40">{f.source}</p>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
