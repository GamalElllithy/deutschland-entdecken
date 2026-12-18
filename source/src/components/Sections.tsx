import { CITIES, FIGURES, FOOD, LANDSCAPES, TRAITS } from "../data/content";
import { asset, Caption, Chapter, Reveal } from "./ui";

export function Cities() {
  return (
    <Chapter
      id="staedte"
      number="02"
      label="Städte"
      title="Sechs Orte, sechs Geschichten"
      lead="Deutschland hat keine einzige Metropole, sondern ein Netz aus Städten, die unterschiedlich groß, unterschiedlich reich und unterschiedlich selbstbewusst sind. Sechs davon zeigen, wie das Land funktioniert."
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {CITIES.map((city, i) => {
          const flip = i % 2 === 1;
          return (
            <article key={city.name} className="mt-12 border-t border-rule pt-6 md:mt-20 md:pt-8">
              <div className="grid items-start gap-6 md:grid-cols-12 md:gap-10">
                <figure className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
                  <Reveal>
                    <img
                      src={asset(city.img)}
                      srcSet={`${asset(city.img.replace(".jpg", "-800.jpg"))} 800w, ${asset(city.img)} 1600w`}
                      sizes="(max-width: 767px) 100vw, 58vw"
                      alt={city.alt}
                      loading="lazy"
                      width={1600}
                      height={1200}
                      className="w-full object-cover"
                      style={{ aspectRatio: city.name === "Leipzig" ? "4 / 5" : "4 / 3" }}
                    />
                  </Reveal>
                </figure>
                <div
                  className={`md:col-span-4 md:self-center ${
                    flip ? "md:order-1 md:col-start-1" : "md:col-start-9"
                  }`}
                >
                  <Reveal delay={80}>
                    <p className="label">
                      {String(i + 1).padStart(2, "0")} · {city.region}
                    </p>
                    <h3 className="mt-2 font-serif text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.02] tracking-[-0.015em]">
                      {city.name}
                    </h3>
                    <p className="label mt-3 tabular">{city.meta}</p>
                    <p className="mt-5 text-[1rem] leading-[1.62] text-ink-soft md:text-[1.02rem]">
                      {city.text}
                    </p>
                  </Reveal>
                </div>
              </div>
            </article>
          );
        })}
        <p className="mt-10 max-w-[46rem] text-[0.8rem] leading-[1.5] text-muted">
          Einwohnerzahlen gerundet, Stand 31. Dezember 2024. Belege für alle Angaben in
          diesem Kapitel: siehe Quellen im Fußbereich.
        </p>
      </div>
    </Chapter>
  );
}

export function Landscapes() {
  return (
    <Chapter
      id="landschaften"
      number="03"
      label="Landschaften"
      title="Fünf Landschaften, fünf Maßstäbe"
      lead="Deutschland ist klein und hat trotzdem fast alles: Watt, Kreide, Mittelgebirge, Flusstal, Hochgebirge. Fünf Orte, an denen sich das Land in wenigen Stunden verwandelt."
    >
      <div className="mx-auto mt-10 max-w-[1440px] px-5 md:mt-16 md:px-10">
        <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
          {LANDSCAPES.map((land) => (
            <article
              key={land.name}
              className={land.wide ? "md:col-span-2" : ""}
            >
              <Reveal>
                <figure>
                  <img
                    src={asset(land.img)}
                    srcSet={`${asset(land.img.replace(".jpg", "-800.jpg"))} 800w, ${asset(land.img)} 1600w`}
                    sizes={land.wide ? "(max-width: 767px) 100vw, 100vw" : "(max-width: 767px) 100vw, 48vw"}
                    alt={land.alt}
                    loading="lazy"
                    className="w-full object-cover"
                    style={{ aspectRatio: land.wide ? "2.6 / 1" : "4 / 3" }}
                  />
                </figure>
                <p className="label mt-4">{land.region}</p>
                <h3 className="mt-1 font-serif text-[1.7rem] leading-tight md:text-[2rem]">
                  {land.name}
                </h3>
                <p
                  className={`mt-3 text-[0.98rem] leading-[1.6] text-ink-soft ${
                    land.wide ? "max-w-[52rem]" : ""
                  }`}
                >
                  {land.text}
                </p>
              </Reveal>
            </article>
          ))}
        </div>
        <p className="mt-10 max-w-[46rem] text-[0.8rem] leading-[1.5] text-muted">
          Angaben zu Schutzgebieten, Welterbe und Höhen: siehe Quellen im Fußbereich.
        </p>
      </div>
    </Chapter>
  );
}

export function Food() {
  return (
    <Chapter
      id="kueche"
      number="04"
      label="Küche"
      title="Was auf den Tisch kommt"
      lead="Die deutsche Küche ist keine Küche, sondern viele. Was in Schleswig-Holstein als Essen gilt, wäre in Oberbayern eine Beilage. Vier Dinge, die fast überall dazugehören."
    >
      <div className="mx-auto mt-10 max-w-[1440px] px-5 md:mt-16 md:px-10">
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {[
            { src: "/img/spargel.jpg", alt: "Weißer Spargel mit hellgrüner Suppe auf Leinentuch", cap: "Spargelsuppe: Im Frühjahr steht Spargel fast täglich auf dem Tisch." },
            { src: "/img/biergarten.jpg", alt: "Biergarten unter Kastanien am Abend", cap: "Biergarten: lange Tische, eigenes Essen erlaubt." },
            { src: "/img/brot.jpg", alt: "Sauerteigbrote auf einem Tuch", cap: "Sauerteig, nicht Hefe: das deutsche Brot." },
          ].map((img) => (
            <figure key={img.src}>
              <Reveal>
                <img
                  src={asset(img.src)}
                  srcSet={`${asset(img.src.replace(".jpg", "-800.jpg"))} 800w, ${asset(img.src)} 1600w`}
                  sizes="(max-width: 767px) 100vw, 32vw"
                  alt={img.alt}
                  loading="lazy"
                  className="aspect-[3/2] w-full object-cover md:aspect-[4/5]"
                />
                <Caption>{img.cap}</Caption>
              </Reveal>
            </figure>
          ))}
        </div>

        <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {FOOD.map((item, i) => (
            <Reveal key={item.name}>
              <div className="border-t border-ink/30 pt-4">
                <p className="label tabular">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-serif text-[1.5rem] leading-tight">{item.name}</h3>
                <p className="mt-3 text-[0.99rem] leading-[1.62] text-ink-soft">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Chapter>
  );
}

export function Traits() {
  return (
    <Chapter
      id="eigenheiten"
      number="05"
      label="Eigenheiten"
      title="Fünf Selbstverständlichkeiten"
      lead="Manches, was Deutschland ausmacht, steht in keinem Reiseführer. Es steht im Grundgesetz, in der Hausordnung oder in der Vereinsordnung."
    >
      <figure className="mt-10 md:mt-16">
        <img
          src={asset("img/wald.jpg")}
          srcSet={`${asset("img/wald-800.jpg")} 800w, ${asset("img/wald.jpg")} 1900w`}
          sizes="100vw"
          alt="Weg durch einen herbstlichen Buchenwald"
          loading="lazy"
          className="h-[38vh] w-full object-cover md:h-[62vh]"
        />
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <Caption>
            Ein Drittel der Landesfläche ist bewaldet. Betreten ist ausdrücklich erlaubt:
            Das Bundeswaldgesetz nennt die Erholung als Grund.
          </Caption>
        </div>
      </figure>

      <div className="mx-auto mt-12 max-w-[1440px] px-5 md:mt-16 md:px-10">
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {TRAITS.map((trait, i) => (
            <Reveal key={trait.name} delay={i * 40}>
              <div className="border-t border-rule pt-4">
                <p className="label tabular">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-serif text-[1.5rem] leading-tight">{trait.name}</h3>
                <p className="mt-3 text-[0.99rem] leading-[1.62] text-ink-soft">
                  {trait.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Chapter>
  );
}

export function Numbers() {
  return (
    <Chapter
      id="zahlen"
      number="06"
      label="Zahlen"
      title="Zehn Zahlen"
      lead="Alle Angaben mit Stand und Quelle. Wo eine Zahl nicht sicher zu belegen war, steht sie nicht hier."
    >
      <div className="mx-auto mt-10 max-w-[1440px] px-5 md:mt-16 md:px-10">
        <dl>
          {FIGURES.map((fig, i) => (
            <Reveal key={`${fig.value}-${i}`}>
              <div className="grid grid-cols-[4.5rem_1fr] items-baseline gap-x-4 gap-y-1 border-t border-rule py-5 md:grid-cols-12 md:gap-8 md:py-6">
                <dd className="tabular font-serif text-[clamp(2rem,4vw,3.1rem)] leading-none md:col-span-3">
                  {fig.value}
                </dd>
                <dt className="text-[0.98rem] leading-[1.55] text-ink-soft md:col-span-6 md:text-[1.02rem]">
                  {fig.label}
                </dt>
                <p className="label col-start-2 md:col-span-3 md:text-right">{fig.source}</p>
              </div>
            </Reveal>
          ))}
        </dl>
        <p className="mt-6 max-w-[46rem] text-[0.82rem] leading-[1.55] text-muted">
          Bevölkerungsstand und Fläche nach den Statistischen Ämtern des Bundes und der
          Länder; Welterbestätten nach der Deutschen UNESCO-Kommission; Nationalparks nach
          dem Bundesumweltministerium; Weinbau nach dem Deutschen Weininstitut; Wald nach
          der vierten Bundeswaldinventur; Deutschlandticket nach Angaben der Deutschen Bahn
          vom Dezember 2026.
        </p>
      </div>
    </Chapter>
  );
}
