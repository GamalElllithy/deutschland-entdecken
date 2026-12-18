import { asset, Caption, Reveal } from "./ui";

export default function Hero() {
  return (
    <section id="top" className="pt-14 md:pt-16">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="pt-10 md:pt-20">
          <p className="label">Eine Bestandsaufnahme in sechs Kapiteln</p>
          <Reveal>
            <h1 className="mt-5 max-w-[15ch] font-serif text-[clamp(2.7rem,7.2vw,6.6rem)] leading-[0.94] tracking-[-0.025em]">
              Ein Land, das aus Ländern besteht
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-8 grid gap-6 border-t border-rule pt-5 md:mt-12 md:grid-cols-12 md:gap-8">
              <p className="text-[1.05rem] leading-[1.55] text-ink-soft md:col-span-6 md:text-[1.2rem]">
                Sechzehn Bundesländer, neun Nachbarn, eine Küste, die Ebbe und Flut kennt. Deutschland ist kleiner, als seine Wirtschaft vermuten lässt,
                und uneinheitlicher, als es von außen wirkt.
              </p>
              <div className="md:col-span-4 md:col-start-9 md:justify-self-end md:text-right">
                <p className="label">Ausgabe 01</p>
                <p className="label mt-1">Dezember 2026</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <figure className="mt-8 md:mt-12">
        <img
          src={asset("img/hero.jpg")}
          srcSet={`${asset("img/hero-800.jpg")} 800w, ${asset("img/hero.jpg")} 2400w`}
          sizes="100vw"
          width={2400}
          height={1350}
          alt="Wattflächen im nordfriesischen Wattenmeer aus der Luft, Priele und Sandbänke bei Niedrigwasser"
          className="h-[44vh] w-full object-cover md:h-[74vh]"
          fetchPriority="high"
        />
        <div className="mx-auto mt-1 max-w-[1440px] px-5 md:px-10">
          <Caption>
            Das Wattenmeer vor der nordfriesischen Küste. Bei Niedrigwasser fällt der
            Meeresboden auf weiten Flächen trocken; seit 2009 ist das Wattenmeer
            UNESCO-Welterbe.
          </Caption>
        </div>
      </figure>

      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <Reveal>
              <p className="dropcap text-[1.06rem] leading-[1.66] md:text-[1.14rem]">
                Deutschland ist ein Bundesstaat, und man merkt es an den kleinen Dingen.
                Schulferien beginnen in Hamburg zu anderen Terminen als in Bayern. Ein
                Feiertag, den Niedersachsen im Kalender hat, fehlt in Hessen. Selbst das
                Brot, das hundert Kilometer weiter verkauft wird, heißt anders und schmeckt
                anders.
              </p>
            </Reveal>
            <Reveal delay={60}>
              <p className="mt-5 text-[1.06rem] leading-[1.66] md:text-[1.14rem]">
                Das ist keine Panne, sondern Prinzip: Bildung, Kultur und Polizei liegen bei
                den Ländern. Der Bund regelt, was alle angeht, von der Außenpolitik bis zum
                Rahmen der Wirtschaft. Wer Deutschland verstehen will, kommt deshalb mit
                einer Landkarte nicht weit. Man muss auf die Details schauen.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-5 text-[1.06rem] leading-[1.66] md:text-[1.14rem]">
                Diese Ausgabe tut das in sechs Kapiteln: bei den Ländern, in sechs Städten,
                in fünf Landschaften, auf dem Tisch, im Alltag und in Zahlen. Wo eine Zahl
                nicht sicher zu belegen war, steht sie nicht hier.
              </p>
            </Reveal>
          </div>

          <aside className="border-t border-rule pt-4 md:col-span-3 md:col-start-10 md:self-start">
            <p className="label">Inhalt</p>
            <ol className="mt-3 space-y-2">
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
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
