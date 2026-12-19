export type CityPoint = { name: string; x: number; y: number };
export type StateInfo = { name: string; mapId: string; capital: string; info: string; cities: CityPoint[]; landmarks: string[] };

export const STATES: StateInfo[] = [
  {
    name: "Baden-Württemberg",
    mapId: "Baden_Württemberg",
    capital: "Stuttgart",
    info: "Zwischen Rhein und Donau: Industrie, Weinberge und der Schwarzwald.",
    cities: [{ name: "Stuttgart", x: 213.9, y: 655.6 }, { name: "Freiburg", x: 127.5, y: 730.8 }, { name: "Heidelberg", x: 182.4, y: 593.6 }],
    landmarks: ["Heidelberger Schloss", "Schwarzwald"],
  },
  {
    name: "Bayern",
    mapId: "Bayern",
    capital: "München",
    info: "Das größte Flächenland: Alpen, Seen und eine eigene Lebensart.",
    cities: [{ name: "München", x: 368.0, y: 717.5 }, { name: "Nürnberg", x: 335.9, y: 589.3 }, { name: "Regensburg", x: 401.8, y: 632.5 }],
    landmarks: ["Schloss Neuschwanstein", "Zugspitze"],
  },
  {
    name: "Berlin",
    mapId: "Berlin",
    capital: "Berlin",
    info: "Hauptstadt und Stadtstaat: Regierungssitz, Museen, drei Opern.",
    cities: [{ name: "Berlin", x: 485.8, y: 276.2 }],
    landmarks: ["Brandenburger Tor", "Museumsinsel"],
  },
  {
    name: "Brandenburg",
    mapId: "Brandenburg",
    capital: "Potsdam",
    info: "Rund um Berlin: Seen, Kiefern, Schlösser und der Spreewald.",
    cities: [{ name: "Potsdam", x: 463.9, y: 289.8 }, { name: "Cottbus", x: 545.3, y: 356.1 }],
    landmarks: ["Schloss Sanssouci", "Spreewald"],
  },
  {
    name: "Bremen",
    mapId: "Bremen",
    capital: "Bremen",
    info: "Zwei Städte, ein Land: Bremen und Bremerhaven an der Weser.",
    cities: [{ name: "Bremen", x: 189.4, y: 216.9 }, { name: "Bremerhaven", x: 175.1, y: 167.4 }],
    landmarks: ["Bremer Rathaus", "Übersee-Museum"],
  },
  {
    name: "Hamburg",
    mapId: "Hamburg",
    capital: "Hamburg",
    info: "Hafenstadt und Stadtstaat: Speicherstadt, Alster, Elbe.",
    cities: [{ name: "Hamburg", x: 266.1, y: 166.1 }],
    landmarks: ["Elbphilharmonie", "Speicherstadt"],
  },
  {
    name: "Hessen",
    mapId: "Hessen",
    capital: "Wiesbaden",
    info: "Rhein-Main mit Flughafen und Finanzplatz, dazu Mittelgebirge.",
    cities: [{ name: "Frankfurt am Main", x: 181.6, y: 523.9 }, { name: "Kassel", x: 233.8, y: 402.0 }, { name: "Wiesbaden", x: 153.2, y: 527.1 }],
    landmarks: ["Bergpark Wilhelmshöhe", "Frankfurter Römer"],
  },
  {
    name: "Mecklenburg-Vorpommern",
    mapId: "Mecklenburg-Vorpommern",
    capital: "Schwerin",
    info: "Ostseeküste, Seenplatte und weite Felder.",
    cities: [{ name: "Rostock", x: 401.7, y: 107.3 }, { name: "Schwerin", x: 356.8, y: 157.0 }],
    landmarks: ["Schweriner Schloss", "Kreideküste Jasmund"],
  },
  {
    name: "Niedersachsen",
    mapId: "Niedersachsen",
    capital: "Hannover",
    info: "Vom Harz bis zur Nordsee: das zweitgrößte Land.",
    cities: [{ name: "Hannover", x: 249.3, y: 291.5 }, { name: "Lüneburg", x: 293.0, y: 199.0 }],
    landmarks: ["Herrenhäuser Gärten", "Lüneburger Heide"],
  },
  {
    name: "Nordrhein-Westfalen",
    mapId: "Nordrhein-Westfalen",
    capital: "Düsseldorf",
    info: "Rheinschiene und Ruhrgebiet, dicht und industriell.",
    cities: [{ name: "Köln", x: 70.7, y: 440.3 }, { name: "Düsseldorf", x: 58.7, y: 410.6 }, { name: "Essen", x: 74.1, y: 387.2 }, { name: "Dortmund", x: 103.3, y: 381.2 }],
    landmarks: ["Kölner Dom", "Zeche Zollverein"],
  },
  {
    name: "Rheinland-Pfalz",
    mapId: "Rheinland-Pfalz",
    capital: "Mainz",
    info: "Weinberge an Rhein und Mosel, Römerstädte.",
    cities: [{ name: "Mainz", x: 155.4, y: 535.0 }, { name: "Trier", x: 49.9, y: 559.8 }, { name: "Koblenz", x: 111.6, y: 499.2 }],
    landmarks: ["Porta Nigra", "Loreley"],
  },
  {
    name: "Saarland",
    mapId: "Saarland",
    capital: "Saarbrücken",
    info: "Klein, waldreich, eng mit Frankreich verbunden.",
    cities: [{ name: "Saarbrücken", x: 73.1, y: 610.2 }],
    landmarks: ["Saarschleife"],
  },
  {
    name: "Sachsen",
    mapId: "Sachsen",
    capital: "Dresden",
    info: "Elbtal, Sandstein, Barock und eine lange Industriegeschichte.",
    cities: [{ name: "Dresden", x: 507.4, y: 428.8 }, { name: "Leipzig", x: 419.5, y: 399.1 }],
    landmarks: ["Bastei", "Frauenkirche Dresden"],
  },
  {
    name: "Sachsen-Anhalt",
    mapId: "Sachsen-Anhalt",
    capital: "Magdeburg",
    info: "Zwischen Harz und Elbe: Lutherstädte und Bauhaus.",
    cities: [{ name: "Magdeburg", x: 371.5, y: 318.3 }, { name: "Halle (Saale)", x: 393.4, y: 384.5 }, { name: "Lutherstadt Wittenberg", x: 437.2, y: 344.7 }],
    landmarks: ["Bauhaus Dessau", "Naumburger Dom"],
  },
  {
    name: "Schleswig-Holstein",
    mapId: "Schleswig-Holstein",
    capital: "Kiel",
    info: "Zwischen Nord- und Ostsee: flach, windig, maritim.",
    cities: [{ name: "Kiel", x: 275.5, y: 81.9 }, { name: "Lübeck", x: 310.6, y: 132.0 }],
    landmarks: ["Holstentor", "Wattenmeer"],
  },
  {
    name: "Thüringen",
    mapId: "Thüringen",
    capital: "Erfurt",
    info: "Wald, Klassik und Bauhaus: Weimar liegt mittendrin.",
    cities: [{ name: "Erfurt", x: 332.8, y: 436.2 }, { name: "Weimar", x: 352.1, y: 436.1 }, { name: "Jena", x: 368.7, y: 441.4 }],
    landmarks: ["Wartburg", "Bauhaus-Museum Weimar"],
  },
];

export type Region = { name: string; kicker: string; text: string; img: string; alt: string };
export const REGIONS: Region[] = [
  {
    name: "Der Norden",
    kicker: "Küste und Weite",
    text: "Zwischen Nordsee und Ostsee liegt das flachste Deutschland: Deiche, Marschen, Heide und ein Himmel, der größer wirkt als das Land. Die Küste ist hier keine Kulisse, sondern eine Arbeitslandschaft aus Werften, Fischerei und Windparks. Wer im Sommer ankommt, versteht, warum die Leute hier nach dem Wetter fragen, bevor sie nach dem Weg fragen.",
    img: "img/heide.jpg",
    alt: "Heidelandschaft mit Wacholderbüschen in der Lüneburger Heide",
  },
  {
    name: "Der Westen",
    kicker: "Rhein und Ruhr",
    text: "Der Westen ist das dichteste Stück des Landes: die Rheinschiene mit Köln, Düsseldorf und Bonn, daneben das Ruhrgebiet, dazu Weinberge an Mosel und Ahr. Industrie und Landwirtschaft liegen hier oft nur eine Straße auseinander. Man sieht beides gleichzeitig: stillgelegte Zechen und neue Bürotürme, Fachwerkdörfer und Autobahnkreuze.",
    img: "img/duesseldorf.jpg",
    alt: "Blick über den Rhein auf Düsseldorf mit Rheinturm und Brücken",
  },
  {
    name: "Die Mitte",
    kicker: "Harz und Fachwerk",
    text: "Die Mitte ist der waldreichste Teil Deutschlands: Harz, Thüringer Wald, Rhön, dazwischen Fachwerkstädte, in denen die Reformation angefangen hat. Hier liegen die kleinen Orte, die in keinem Reisekatalog stehen und trotzdem alles erklären, was dieses Land ausmacht: halb Handwerk, halb Geschichte.",
    img: "img/brocken.jpg",
    alt: "Blick über die Hochflächen des Harzes bei tief hängenden Wolken",
  },
  {
    name: "Der Osten",
    kicker: "Elbe und Sandstein",
    text: "Im Osten schneidet sich die Elbe durch Sandstein, dahinter liegen Seen, Kiefern und Städte, die in den letzten Jahren schneller gewachsen sind als der Rest des Landes. Dresden und Leipzig tragen ihre Geschichte offen: Barock neben Plattenbau, Passagen neben Baustellen. Wer hinschaut, sieht beides und nicht nur das eine.",
    img: "img/leipzig.jpg",
    alt: "Häuser am Markt in Leipzig",
  },
  {
    name: "Der Süden",
    kicker: "Alpen und Seen",
    text: "Der Süden hat die höchsten Berge, die wärmsten Seen und den meisten Wein. Zwischen Bodensee und Berchtesgaden liegen Landschaften, die unterschiedlicher nicht sein könnten: Obstwiesen am See, Hochmoor im Allgäu, Felswände über Garmisch. Und dazwischen Dörfer, in denen um sieben Uhr abends die Straßen leer sind.",
    img: "img/biergarten.jpg",
    alt: "Biergarten unter Kastanien am Abend",
  },
];

export type City = {
  name: string;
  region: string;
  meta: string;
  text: string;
  img: string;
  alt: string;
  size: "large" | "tall" | "small" | "wide";
};

export const CITIES: City[] = [
  {
    name: "Berlin",
    region: "Hauptstadt",
    meta: "3,9 Millionen Einwohner",
    text: "Berlin ist die einzige deutsche Stadt, in der die Teilung noch im Grundriss steckt. Wo bis 1989 die Mauer stand, verläuft heute eine doppelte Reihe Pflastersteine durch die Straßen. Seit 1990 ist die Stadt wieder vereint, seit 1999 ist sie Sitz von Bundestag und Bundesregierung. Geblieben ist ein Ort aus Brüchen: Mietshäuser neben Ministerien, Clubs in alten Kraftwerken, Baustellen, die länger dauern als eine Legislaturperiode. Wer hier ein Zentrum sucht, sucht lange. Es gibt mehrere, und sie liegen weit auseinander.",
    img: "img/berlin.jpg",
    alt: "Blick über die Spree auf die Berliner Mitte mit Fernsehturm am Abend",
    size: "large",
  },
  {
    name: "München",
    region: "Bayern",
    meta: "1,6 Millionen Einwohner",
    text: "München tut so, als sei es ein großes Dorf. Der Biergarten ist der beste Beweis: Man sitzt an langen Tischen unter Kastanien, darf das Essen mitbringen, und es gilt als normal, sich zu Fremden zu setzen. Hinter der Gemütlichkeit steht eine Industrie, die weltweit verkauft: BMW, Siemens, Allianz, dazu ein Maschinenbau, der seine Kunden in aller Welt findet.",
    img: "img/muenchen.jpg",
    alt: "Frauenkirche in München über den Dächern der Altstadt am Abend",
    size: "tall",
  },
  {
    name: "Hamburg",
    region: "Hafen",
    meta: "1,9 Millionen Einwohner",
    text: "Hamburg definiert sich über seine Arbeit. Die Speicherstadt ist seit 2015 Welterbe, direkt daneben steht seit 2017 die Elbphilharmonie auf einem alten Kaispeicher. Die Stadt ist reich und bleibt hanseatisch zurückhaltend: Wer hier Geld hat, zeigt es nicht, sondern stiftet eine Stiftung. Der Hafen ist der größte Deutschlands, und er ist längst keine reine Frachtmaschine mehr.",
    img: "img/hamburg.jpg",
    alt: "Speicherstadt in Hamburg bei Dämmerung, Backsteinfassaden am Wasser",
    size: "small",
  },
  {
    name: "Köln",
    region: "Rhein",
    meta: "1,1 Millionen Einwohner",
    text: "Der Dom ist das Wahrzeichen, aber Köln ist keine Stadt der stillen Andacht. Darunter liegt eine römische Stadt, und das merkt man: Köln ist älter als fast alles, was in Deutschland denkbar ist. In der Karnevalswoche kippt die Stadt für einige Tage in einen Ausnahmezustand, den man mögen muss. Der Ton ist laut, die Freundlichkeit auch.",
    img: "img/koeln.jpg",
    alt: "Rheinauhafen in Köln am Abend, im Hintergrund der Dom",
    size: "wide",
  },
];

export const MORE_CITIES = [
  {
    name: "Leipzig",
    text: "Leipzig war lange der wichtigste Handelsplatz Mitteldeutschlands, danach ein Zentrum des Buchdrucks. Johann Sebastian Bach war hier von 1723 bis zu seinem Tod 1750 Thomaskantor. 1989 gingen von der Nikolaikirche die Montagsdemonstrationen aus. Heute wächst die Stadt so schnell wie kaum eine andere in Deutschland, und sie bleibt dabei erstaunlich gelassen.",
  },
  {
    name: "Ruhrgebiet",
    text: "Das Ruhrgebiet ist kein Ort, sondern eine Region: elf Städte, die ineinander übergehen, ohne dass man es merkt. Ein Jahrhundert lang wurde hier Deutschland mit Kohle und Stahl reich. Seit die Zechen schließen, sucht die Region eine neue Erzählung: Die Zeche Zollverein ist seit 2001 Welterbe, aus Halden wurden Aussichtspunkte, aus Werkshallen Museen.",
  },
];

export type Landmark = { name: string; place: string; text: string; img: string; alt: string };
export const LANDMARKS: Landmark[] = [
  {
    name: "Brandenburger Tor",
    place: "Berlin",
    text: "Das Tor stand während der Teilung mitten in der Sperrzone und war jahrzehntelang nicht zu erreichen. Seit 1989 ist es wieder der Ort, an dem sich die Stadt trifft: für Konzerte, für Demonstrationen, für Fotos.",
    img: "img/tor.jpg",
    alt: "Brandenburger Tor in Berlin am Morgen",
  },
  {
    name: "Kölner Dom",
    place: "Köln",
    text: "Zwei Türme, die über der Altstadt stehen, und eine Baugeschichte, die über Jahrhunderte läuft: begonnen 1248, vollendet erst 1880. Seit 1996 gehört der Dom zum Welterbe.",
    img: "img/koelner-dom.jpg",
    alt: "Westfassade des Kölner Doms von unten",
  },
  {
    name: "Elbphilharmonie",
    place: "Hamburg",
    text: "Ein Konzerthaus auf einem alten Kaispeicher, eröffnet 2017. Die wellenförmige Fassade ist von weit draußen auf der Elbe zu sehen, und die Plaza dazwischen ist für alle offen.",
    img: "img/elbphilharmonie.jpg",
    alt: "Glasfassade der Elbphilharmonie in Hamburg",
  },
  {
    name: "Schloss Neuschwanstein",
    place: "Bayern",
    text: "Ludwig II. ließ das Schloss im Allgäu bauen, bewohnte es kaum und starb, bevor es fertig war. Berühmt wurde es als Bild: Die Silhouette über dem Tal gilt als Vorbild für das Dornröschenschloss.",
    img: "img/neuschwanstein.jpg",
    alt: "Schloss Neuschwanstein über dem Alpenvorland",
  },
  {
    name: "Zeche Zollverein",
    place: "Essen",
    text: "Ein stillgelegtes Steinkohlenbergwerk, das aussieht, als hätte es jemand für eine Ausstellung gebaut. Seit 2001 ist es Welterbe, heute sind darin ein Museum, ein Park und eine Schule für Gestaltung.",
    img: "img/ruhr.jpg",
    alt: "Förderturm der Zeche Zollverein in Essen bei Nacht",
  },
  {
    name: "Bastei",
    place: "Sächsische Schweiz",
    text: "Eine Felsformation über der Elbe, seit dem 19. Jahrhundert ein Ausflugsziel. Von der Brücke blickt man auf den Fluss und auf Tafelberge, die wie stehen gelassene Mauern wirken.",
    img: "img/sachsen.jpg",
    alt: "Sandsteinfelsen der Bastei über dem Elbtal",
  },
];

export type Nature = { name: string; region: string; text: string; img: string; alt: string; wide?: boolean };
export const NATURE: Nature[] = [
  {
    name: "Wattenmeer",
    region: "Nordsee",
    text: "Zweimal am Tag zieht sich die Nordsee zurück und legt einen Meeresboden frei, der zu den produktivsten Lebensräumen Europas gehört. Seit 2009 ist das Wattenmeer Welterbe; in Deutschland schützen drei Nationalparks den größten Teil davon. Wer bei Ebbe hinausläuft, sollte eine Führung mitmachen. Der Untergrund sieht harmlos aus und ist es nicht: Priele füllen sich schneller, als man zurücklaufen kann.",
    img: "img/wattenmeer.jpg",
    alt: "Wattflächen mit Prielen an der Nordseeküste bei Niedrigwasser",
  },
  {
    name: "Königsstuhl",
    region: "Rügen, Ostsee",
    text: "An der Küste von Jasmund ragt der Königsstuhl senkrecht aus der Ostsee. Die weiße Kreide stammt aus einer Zeit, in der hier ein warmes Meer stand; sie besteht aus den Schalen winziger Lebewesen und ist rund 70 Millionen Jahre alt. Über der Küste steht alter Buchenwald, der zum Welterbe gehört. Der Nationalpark Jasmund ist der kleinste Deutschlands.",
    img: "img/ostsee.jpg",
    alt: "Kreidefelsen Königsstuhl auf Rügen über der Ostsee",
  },
  {
    name: "Mittelrhein",
    region: "Rheinland-Pfalz",
    text: "Zwischen Bingen und Koblenz schneidet sich der Rhein in ein enges Tal, in dem Weinberge, Burgen und Dörfer auf wenigen Quadratkilometern Platz finden. Seit 2002 ist diese Kulturlandschaft Welterbe. Die Loreley ist ein Schieferfelsen über dem Fluss, an dem die Schiffe vorbeifahren; berühmt wurde sie im 19. Jahrhundert durch ein Gedicht Heinrich Heines.",
    img: "img/rhein.jpg",
    alt: "Rheinschleife bei der Loreley mit Weinbergen an den Hängen",
    wide: true,
  },
  {
    name: "Sächsische Schweiz",
    region: "Sachsen",
    text: "Sandstein, Wasser, Wald: Im Elbsandsteingebirge stehen Felsen wie Türme, dazwischen liegen Schluchten, und die Elbe hat sich tief in den Sandstein geschnitten. Die Schrammsteine ziehen sich als Kette von Felsen über dem Elbtal entlang. Heute ist das Gebiet Sachsens einziger Nationalpark, gemeinsam mit dem tschechischen Teil auf der anderen Seite der Grenze geschützt.",
    img: "img/schrammsteine.jpg",
    alt: "Felsmassiv der Schrammsteine über Feldern im Elbsandsteingebirge",
  },
  {
    name: "Zugspitze",
    region: "Alpen, Bayern",
    text: "Deutschlands Alpen sind ein schmaler Streifen im Süden, aber sie tragen den höchsten Punkt des Landes. Auf der Zugspitze stehen Gipfelkreuz, Wetterstation und Seilbahn dicht beieinander; 2.962 Meter sind es bis zum Meer. Wer im Sommer hinauf will, sollte früh starten: Am Nachmittag ziehen über dem Wettersteingebirge regelmäßig Gewitter auf.",
    img: "img/alpen.jpg",
    alt: "Gipfelkreuz der Zugspitze mit Wanderern auf dem Gipfelgrat",
  },
];

export type CultureItem = { name: string; text: string };
export const CULTURE: CultureItem[] = [
  {
    name: "Der Feierabend",
    text: "Feierabend ist mehr als das Ende der Arbeitszeit, er ist ein Versprechen. Wer ihn hat, arbeitet nicht weiter, und wer ihn anderen nimmt, macht sich unbeliebt. Die Idee dahinter ist alt und bürgerlich: Arbeit soll ein Teil des Lebens sein, nicht das ganze.",
  },
  {
    name: "Der Verein",
    text: "Es gibt kaum ein Dorf in Deutschland ohne Verein, vom Fußballclub bis zum Kaninchenzüchterverband. Der Verein ist die kleinste Form organisierter Gesellschaft: Man zahlt einen Beitrag, wählt einen Vorstand, trifft sich mittwochs. Für viele ist er der Ort, an dem das Land tatsächlich zusammenhält.",
  },
  {
    name: "Der Sonntag",
    text: "Der Sonntag ist geschützt, und zwar ausdrücklich: Artikel 139 der Weimarer Reichsverfassung, über Artikel 140 ins Grundgesetz übernommen, stellt Sonn- und Feiertage unter Schutz. Praktisch heißt das: Läden bleiben zu, und wer sonntags den Rasen mäht, riskiert Ärger mit der Hausverwaltung.",
  },
  {
    name: "Der Wald",
    text: "Ein Drittel Deutschlands ist bewaldet, und der Wald ist für alle da: Das Bundeswaldgesetz erlaubt ausdrücklich das Betreten zum Zweck der Erholung. Wald ist hier kein Reservat, sondern Alltag: Wanderweg, Pilzsuche, Sonntagsspaziergang.",
  },
  {
    name: "Das Pfand",
    text: "Auf fast jede Getränkeflasche und -dose wird ein Pfand erhoben: 25 Cent auf Einweg, 8 oder 15 Cent auf Mehrweg. Das System funktioniert, weil es überall Rückgabeautomaten gibt und weil es sich lohnt, die Flasche zurückzubringen. Der Pfand ist keine Ökosteuer, sondern ein Pfand im wörtlichen Sinn.",
  },
  {
    name: "Der Karneval",
    text: "In Köln, Mainz und Düsseldorf übernimmt im Winter für einige Wochen der Ausnahmezustand: Sitzungen, Umzüge, Kostüme, Büttenreden. Wer nicht mitfeiert, hat frei und sieht zu. Es ist die einzige Zeit im Jahr, in der die deutsche Öffentlichkeit ihre Zurückhaltung vollständig aufgibt.",
  },
  {
    name: "Die Adventszeit",
    text: "Ab Ende November stellen die Städte Weihnachtsmärkte auf, in den Wohnungen hängen Kränze mit vier Kerzen, und am Sonntagabend brennt eine mehr. Der Advent ist die ruhigste Form deutscher Geselligkeit: Glühwein im Stehen, Lebkuchen, ein paar Lieder, und niemand muss lange bleiben.",
  },
];

export type Era = { year: string; title: string; text: string };
export const HISTORY: Era[] = [
  {
    year: "1949",
    title: "Zwei Staaten",
    text: "Aus den westlichen Besatzungszonen entsteht die Bundesrepublik, im Osten die DDR. Das Grundgesetz tritt in Kraft, zunächst als Provisorium gedacht.",
  },
  {
    year: "1961",
    title: "Die Mauer",
    text: "In Berlin wird die Stadt geteilt. Aus einer provisorischen Absperrung wird eine Grenze mit Todesstreifen, die fast drei Jahrzehnte hält.",
  },
  {
    year: "1989",
    title: "Der Herbst",
    text: "Nach den Montagsdemonstrationen in Leipzig und anderen Städten öffnet sich am 9. November die Grenze. Die Mauer fällt, ohne dass ein Schuss fällt.",
  },
  {
    year: "1990",
    title: "Ein Staat",
    text: "Am 3. Oktober tritt die DDR der Bundesrepublik bei. Aus zwei Staaten wird einer, mit einer gemeinsamen Verfassung und zwei sehr unterschiedlichen Erfahrungen.",
  },
  {
    year: "1999",
    title: "Die Hauptstadt",
    text: "Bundestag und Bundesregierung ziehen von Bonn nach Berlin. Die Stadt, die jahrzehntelang am Rand lag, wird wieder das Zentrum des Landes.",
  },
];

export type Story = { title: string; kicker: string; text: string; img: string; alt: string };
export const STORIES: Story[] = [
  {
    title: "Mit dem Zug durch das Rheintal",
    kicker: "Reisegeschichte",
    text: "Die Strecke zwischen Mainz und Koblenz gehört zu den wenigen Orten, an denen man im Zug das Fenster nicht schließen will. Links der Fluss, rechts die Hänge, dazwischen Burgen, die auf Felsen sitzen, weil unten kein Platz war. Wer in Sankt Goar aussteigt, steht direkt unter der Burg Rheinfels und kann den Rest zu Fuß gehen.",
    img: "img/rheintal.jpg",
    alt: "Burg Katz über dem Mittelrhein bei Sankt Goarshausen",
  },
  {
    title: "Eine Woche im Watt",
    kicker: "Reisegeschichte",
    text: "Im Wattenmeer verschiebt sich der Tag nach dem Wasser. Bei Ebbe läuft man hinaus, bei Flut sitzt man am Deich und sieht zu, wie das Land verschwindet. Wer eine Woche bleibt, lernt die Gezeiten wie eine Uhr zu lesen, und die Stille zwischen zwei Fluten wird zum eigentlichen Reiseerlebnis.",
    img: "img/wattwanderung.jpg",
    alt: "Gruppe bei einer Wattwanderung vor dem Leuchtturm",
  },
  {
    title: "Winter in den Alpen",
    kicker: "Reisegeschichte",
    text: "Im Winter sind die bayerischen Alpen leiser, als man denkt. Die Seilbahnen fahren, aber die Wege gehören den Schneeschuhgängern und den Einheimischen, die um sieben Uhr morgens mit dem Hund unterwegs sind. Wer oben ankommt, sieht ein Land, das unter Schnee seine Konturen verliert.",
    img: "img/winteralpen.jpg",
    alt: "Schloss Neuschwanstein im Schnee",
  },
];

export type Figure = { value: string; label: string; source: string };
export const FIGURES: Figure[] = [
  { value: "83,5", label: "Millionen Menschen lebten zum Jahresende 2025 in Deutschland.", source: "Statistisches Bundesamt" },
  { value: "357.683", label: "Quadratkilometer Gebietsfläche, vom Wattenmeer bis zur Zugspitze.", source: "Statistische Ämter des Bundes und der Länder, Gebietsstand 2023" },
  { value: "16", label: "Bundesländer, davon drei Stadtstaaten: Berlin, Hamburg und Bremen.", source: "Grundgesetz, Art. 20" },
  { value: "9", label: "Nachbarstaaten: Dänemark, Polen, Tschechien, Österreich, die Schweiz, Frankreich, Luxemburg, Belgien und die Niederlande.", source: "Auswärtiges Amt" },
  { value: "2.962", label: "Meter hoch ist die Zugspitze, der höchste Berg Deutschlands.", source: "Bundesamt für Kartographie und Geodäsie" },
  { value: "55", label: "UNESCO-Welterbestätten gibt es in Deutschland.", source: "Deutsche UNESCO-Kommission, 2026" },
  { value: "16", label: "Nationalparks, zusammen rund 1,05 Millionen Hektar.", source: "Bundesumweltministerium" },
  { value: "13", label: "Weinbaugebiete mit rund 102.000 Hektar Rebfläche im Jahr 2025.", source: "Deutsches Weininstitut, Statistisches Bundesamt" },
  { value: "1/3", label: "der Landesfläche ist bewaldet.", source: "Vierte Bundeswaldinventur" },
  { value: "63", label: "Euro kostet das Deutschlandticket im Monat; zum 1. Januar 2027 steigt der Preis auf 66,80 Euro.", source: "Deutsche Bahn, Stand Dezember 2026" },
];

export type Source = { chapter: string; claim: string; source: string; url?: string };
export const SOURCES: Source[] = [
  { chapter: "Länder", claim: "Flächen der Bundesländer, auf ganze Quadratkilometer gerundet", source: "Statistische Ämter des Bundes und der Länder, Gebietsstand 31. Dezember 2023" },
  { chapter: "Länder", claim: "Rund 18 Millionen Einwohner in Nordrhein-Westfalen", source: "Statistisches Bundesamt, Bevölkerungsstand 31. Dezember 2024" },
  { chapter: "Städte", claim: "Einwohnerzahlen der Städte", source: "Statistisches Bundesamt, Bevölkerungsstand 31. Dezember 2024 (gerundet); Ruhrgebiet: Regionalverband Ruhr" },
  { chapter: "Städte", claim: "Speicherstadt seit 2015, Zeche Zollverein seit 2001 und Dom zu Köln seit 1996 Welterbe", source: "Deutsche UNESCO-Kommission, Welterbestätten in Deutschland", url: "https://www.unesco.de/orte/welterbe/welterbestaetten-in-deutschland/" },
  { chapter: "Städte", claim: "Bauzeit des Kölner Doms 1248 bis 1880; Bach als Thomaskantor 1723 bis 1750; Montagsdemonstrationen ab 1989", source: "Kölner Dom, Dombauverwaltung; Bach-Archiv Leipzig; Nikolaikirche Leipzig" },
  { chapter: "Landmarks", claim: "Elbphilharmonie eröffnet 2017; Schloss Neuschwanstein von Ludwig II. begonnen; Zollverein seit 2001 Welterbe", source: "Elbphilharmonie Hamburg; Bayerische Schlösserverwaltung; UNESCO" },
  { chapter: "Natur", claim: "Wattenmeer seit 2009 Welterbe, drei Nationalparks an der deutschen Küste", source: "UNESCO World Heritage Centre; Nationalpark Wattenmeer" },
  { chapter: "Natur", claim: "Kreide rund 70 Millionen Jahre alt; Jasmund ist der kleinste Nationalpark Deutschlands", source: "Nationalpark Jasmund", url: "https://www.nationalpark-jasmund.de/" },
  { chapter: "Natur", claim: "Oberes Mittelrheintal seit 2002 Welterbe; Loreley und Heines Gedicht von 1824", source: "UNESCO World Heritage Centre; Heinrich-Heine-Institut" },
  { chapter: "Natur", claim: "Sächsische Schweiz ist Sachsens einziger Nationalpark", source: "Nationalpark Sächsische Schweiz", url: "https://www.nationalpark-saechsische-schweiz.de/" },
  { chapter: "Natur", claim: "Zugspitze 2.962 Meter", source: "Bundesamt für Kartographie und Geodäsie, über das Statistische Bundesamt", url: "https://www.destatis.de/DE/Themen/Laender-Regionen/Tabellen/bodenerhebungen.html" },
  { chapter: "Kultur", claim: "Sonn- und Feiertagsschutz nach Artikel 139 der Weimarer Reichsverfassung in Verbindung mit Artikel 140 des Grundgesetzes", source: "Grundgesetz für die Bundesrepublik Deutschland" },
  { chapter: "Kultur", claim: "Betreten des Waldes zum Zweck der Erholung", source: "Bundeswaldgesetz, § 14" },
  { chapter: "Kultur", claim: "25 Cent Pfand auf Einweg, 8 oder 15 Cent auf Mehrweg", source: "Verpackungsgesetz; Bundesumweltministerium" },
  { chapter: "Geschichte", claim: "1949 Grundgesetz und Gründung beider Staaten; 1961 Bau der Mauer; 1989 Öffnung der Grenze; 1990 Deutsche Einheit; 1999 Umzug von Bundestag und Regierung", source: "Bundeszentrale für politische Bildung; Bundesstiftung zur Aufarbeitung der SED-Diktatur; Deutscher Bundestag" },
  { chapter: "Zahlen", claim: "83,5 Millionen Einwohner zum Jahresende 2025", source: "Statistisches Bundesamt, GENESIS-Online, Tabelle 12411-0001, Stand 31. Dezember 2025" },
  { chapter: "Zahlen", claim: "16 Nationalparks mit rund 1,05 Millionen Hektar", source: "Bundesumweltministerium", url: "https://www.bundesumweltministerium.de/themen/naturschutz/gebietsschutz-und-vernetzung/nationale-naturlandschaften/nationalparke" },
  { chapter: "Zahlen", claim: "13 Weinbaugebiete, rund 102.000 Hektar Rebfläche 2025", source: "Deutsches Weininstitut", url: "https://www.deutscheweine.de/regionen" },
  { chapter: "Zahlen", claim: "Rund ein Drittel der Landesfläche ist bewaldet", source: "Bundesministerium für Landwirtschaft, Ernährung und Heimat, Vierte Bundeswaldinventur", url: "https://www.bmleh.de/DE/themen/wald/wald-in-deutschland/bundeswaldinventur.html" },
  { chapter: "Zahlen", claim: "Deutschlandticket 63 Euro, ab 1. Januar 2027 66,80 Euro", source: "Deutsche Bahn, Stand Dezember 2026", url: "https://www.bahn.de/angebot/regio/deutschland-ticket" },
];

export type Credit = { file: string; title: string; author: string; license: string; url: string };
export const CREDITS: Credit[] = [
  { file: "Auftakt", title: "Nordfriesisches Wattenmeer", author: "Ralf Roletschek", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:13-09-29-nordfriesisches-wattenmeer-RalfR-15.jpg" },
  { file: "Berlin", title: "Berlin Mitte, Juni 2023", author: "ArildV", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Berlin_Mitte_June_2023_01.jpg" },
  { file: "Hamburg", title: "Speicherstadt, Wasserschloss", author: "Dietmar Rabich", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Hamburg,_Speicherstadt,_Wasserschloss_--_2016_--_3223-9.jpg" },
  { file: "Köln", title: "Kranhäuser, April 2018", author: "Martin Falbisoner", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Kranh%C3%A4user_Cologne,_April_2018_-01.jpg" },
  { file: "Leipzig", title: "Markt 7, Leipzig", author: "Krzysztof Golik", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Markt_7_in_Leipzig_(2).jpg" },
  { file: "München", title: "Frauenkirche, März 2013", author: "Martin Falbisoner", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Frauenkirche_Munich_March_2013.JPG" },
  { file: "Ruhrgebiet", title: "Zeche Zollverein, Schacht 12", author: "Michael A. Döring", license: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Zeche-Zollverein-Schacht-12-2012.jpg" },
  { file: "Wattenmeer", title: "Watt der Elbmündung am Trischendamm", author: "16Exul82", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Watt_der_Elbm%C3%BCndung_am_Trischendamm_im_Schleswig-Holsteinisches_Wattenmeer.jpg" },
  { file: "Königsstuhl", title: "Königsstuhl Rügen", author: "Felix König", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:K%C3%B6nigsstuhl_R%C3%BCgen_2012.JPG" },
  { file: "Mittelrhein", title: "Loreleyblick Maria Ruh", author: "Jörg Braukmann", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Loreleyblick_Maria_Ruh_2025.jpg" },
  { file: "Sächsische Schweiz", title: "Bastei im Nationalpark Sächsische Schweiz", author: "Lukas Beck", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Nationalpark_S%C3%A4chsische_Schweiz_Bastei_lub_2025-09-06_img01.jpg" },
  { file: "Zugspitze", title: "Zugspitze Gipfelkreuz", author: "Otto Domes", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Zugspitze_Gipfelkreuz_(2023).jpg" },
  { file: "Spargel", title: "Spargelsuppe", author: "Petar Milošević", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Asparagus_soup_(spargelsuppe).jpg" },
  { file: "Biergarten", title: "Biergarten bei Nacht", author: "Martin Falbisoner", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Biergarten_at_Night_2.JPG" },
  { file: "Brot", title: "Sauerteigbrot", author: "Tomascastelazo", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Home_made_sour_dough_bread.jpg" },
  { file: "Wald", title: "Waldweg in Dülmen-Börnste", author: "Dietmar Rabich", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:D%C3%BClmen,_B%C3%B6rnste,_Waldweg_--_2015_--_4649.jpg" },
  { file: "Brandenburger Tor", title: "Brandenburger Tor morgens", author: "Thomas Wolf", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Brandenburger_Tor_morgens.jpg" },
  { file: "Schloss Neuschwanstein", title: "Neuschwanstein Castle", author: "Wilfredo Rodríguez", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Neuschwanstein_Castle_2024-02.jpg" },
  { file: "Elbphilharmonie", title: "Elbphilharmonie, 2023", author: "Dietmar Rabich", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Hamburg,_Elbphilharmonie_--_2023_--_6565.jpg" },
  { file: "Harz", title: "Milseburg-Brocken", author: "Jörg Braukmann", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Milseburg-Brocken_2025.jpg" },
  { file: "Lüneburger Heide", title: "Lüneburger Heide bei Wilsede", author: "Daniel Ossenkop", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:L%C3%BCneburger_Heide_bei_Wilsede.JPG" },
  { file: "Düsseldorf", title: "Düsseldorf am Rheinknie mit Rhein und Rheinturm", author: "BAW, Bundesanstalt für Wasserbau", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:D%C3%BCsseldorf_am_Rheinknie_(51721137656).jpg" },
  { file: "Rheintal", title: "Burg Katz und Loreley über dem Mittelrhein", author: "Jörg Braukmann", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Burg_Katz_und_Loreley.jpg" },
  { file: "Schrammsteine", title: "Schrammsteine in der Sächsischen Schweiz", author: "Brücke-Osteuropa", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Schrammsteine_S%C3%A4chsische_Schweiz_2.JPG" },
  { file: "Wattwanderung", title: "Wattwanderung auf Norderney", author: "Stephan Sprinz", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Wattwanderung_auf_Norderney_01.jpg" },
  { file: "Winteralpen", title: "Schloss Neuschwanstein im Winter", author: "Gliwi", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Schloss_Neuschwanstein_im_Winter.jpg" },
  { file: "Kölner Dom", title: "Westfassade des Kölner Doms", author: "WDWensky", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:K%C3%B6lner_Dom,_Fassade_2.jpg" },
  { file: "Karte", title: "Karte Deutsche Bundesländer (nummeriert)", author: "David Liuzzo", license: "CC BY-SA 2.0 de", url: "https://commons.wikimedia.org/wiki/File:Karte_Deutsche_Bundesl%C3%A4nder_(nummeriert).svg" },
];
