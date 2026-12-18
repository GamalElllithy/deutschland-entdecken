export type StateInfo = {
  name: string;
  mapId: string;
  capital: string;
  area: string;
  kind: "Flächenland" | "Stadtstaat";
  note: string;
};

export const STATES: StateInfo[] = [
  {
    name: "Baden-Württemberg",
    mapId: "Baden_Württemberg",
    capital: "Stuttgart",
    area: "35.748",
    kind: "Flächenland",
    note: "Autos, Werkzeugmaschinen, Wein: Der Südwesten ist Industrieland und Ferienregion in einem.",
  },
  {
    name: "Bayern",
    mapId: "Bayern",
    capital: "München",
    area: "70.542",
    kind: "Flächenland",
    note: "Das größte Flächenland. Im Süden Alpen und Seen, im Norden Franken mit eigener Küche und eigenem Dialekt.",
  },
  {
    name: "Berlin",
    mapId: "Berlin",
    capital: "Berlin",
    area: "891",
    kind: "Stadtstaat",
    note: "Hauptstadt und größte Stadt des Landes. Seit 1990 wieder ein Ort, seit 1999 Sitz der Bundesregierung.",
  },
  {
    name: "Brandenburg",
    mapId: "Brandenburg",
    capital: "Potsdam",
    area: "29.654",
    kind: "Flächenland",
    note: "Rund um Berlin, dünn besiedelt, mit Seen, Kiefernwäldern und dem Spreewald.",
  },
  {
    name: "Bremen",
    mapId: "Bremen",
    capital: "Bremen",
    area: "420",
    kind: "Stadtstaat",
    note: "Zwei Städte, ein Land: Bremen und Bremerhaven, gut sechzig Kilometer auseinander.",
  },
  {
    name: "Hamburg",
    mapId: "Hamburg",
    capital: "Hamburg",
    area: "755",
    kind: "Stadtstaat",
    note: "Zweitgrößte Stadt des Landes und größter Seehafen Deutschlands.",
  },
  {
    name: "Hessen",
    mapId: "Hessen",
    capital: "Wiesbaden",
    area: "21.116",
    kind: "Flächenland",
    note: "Rhein-Main mit Flughafen und Finanzplatz, dazu Mittelgebirge im Norden und Osten.",
  },
  {
    name: "Mecklenburg-Vorpommern",
    mapId: "Mecklenburg-Vorpommern",
    capital: "Schwerin",
    area: "23.295",
    kind: "Flächenland",
    note: "Die geringste Bevölkerungsdichte, eine lange Ostseeküste und tausend Seen.",
  },
  {
    name: "Niedersachsen",
    mapId: "Niedersachsen",
    capital: "Hannover",
    area: "47.710",
    kind: "Flächenland",
    note: "Vom Harz bis zur Nordsee: das zweitgrößte Land, mit Hannover in der Mitte.",
  },
  {
    name: "Nordrhein-Westfalen",
    mapId: "Nordrhein-Westfalen",
    capital: "Düsseldorf",
    area: "34.113",
    kind: "Flächenland",
    note: "Das bevölkerungsreichste Land: Rheinschiene und Ruhrgebiet, rund 18 Millionen Menschen.",
  },
  {
    name: "Rheinland-Pfalz",
    mapId: "Rheinland-Pfalz",
    capital: "Mainz",
    area: "19.858",
    kind: "Flächenland",
    note: "Weinberge an Rhein und Mosel. Trier gilt als älteste Stadt Deutschlands.",
  },
  {
    name: "Saarland",
    mapId: "Saarland",
    capital: "Saarbrücken",
    area: "2.572",
    kind: "Flächenland",
    note: "Das kleinste Flächenland, lange von Kohle und Stahl geprägt, heute eng mit Frankreich verbunden.",
  },
  {
    name: "Sachsen",
    mapId: "Sachsen",
    capital: "Dresden",
    area: "18.450",
    kind: "Flächenland",
    note: "Dresden und Leipzig, Erzgebirge und Lausitz: das bevölkerungsreichste Flächenland im Osten.",
  },
  {
    name: "Sachsen-Anhalt",
    mapId: "Sachsen-Anhalt",
    capital: "Magdeburg",
    area: "20.467",
    kind: "Flächenland",
    note: "Zwischen Harz und Elbe: Lutherstädte, das Bauhaus in Dessau, romanische Kirchen.",
  },
  {
    name: "Schleswig-Holstein",
    mapId: "Schleswig-Holstein",
    capital: "Kiel",
    area: "15.804",
    kind: "Flächenland",
    note: "Zwischen Nord- und Ostsee: flaches Land, Deiche, Wind von zwei Seiten.",
  },
  {
    name: "Thüringen",
    mapId: "Thüringen",
    capital: "Erfurt",
    area: "16.202",
    kind: "Flächenland",
    note: "Wald, Weimar, Erfurt: Klassik und Bauhaus haben hier ihren Ausgangspunkt.",
  },
];

export type City = {
  name: string;
  region: string;
  meta: string;
  text: string;
  img: string;
  alt: string;
};

export const CITIES: City[] = [
  {
    name: "Berlin",
    region: "Hauptstadt",
    meta: "3,9 Millionen Einwohner",
    text: "Berlin ist die einzige deutsche Stadt, in der die Teilung noch im Grundriss steckt. Wo bis 1989 die Mauer stand, verläuft heute eine doppelte Reihe Pflastersteine durch die Straßen. Seit 1990 ist die Stadt wieder vereint, seit 1999 ist sie Sitz von Bundestag und Bundesregierung. Geblieben ist ein Ort aus Brüchen: Mietshäuser neben Ministerien, Clubs in alten Kraftwerken, Baustellen, die länger dauern als eine Legislaturperiode. Wer hier ein Zentrum sucht, sucht lange. Es gibt mehrere, und sie liegen weit auseinander.",
    img: "/img/berlin.jpg",
    alt: "Blick über die Spree auf die Berliner Mitte mit Fernsehturm am Abend",
  },
  {
    name: "Hamburg",
    region: "Hafen",
    meta: "1,9 Millionen Einwohner",
    text: "Hamburg definiert sich über seine Arbeit. Die Speicherstadt, 1888 als zollfreies Lagergebiet angelegt, ist seit 2015 Welterbe; direkt daneben steht seit 2017 die Elbphilharmonie auf einem alten Kaispeicher. Die Stadt ist reich und bleibt hanseatisch zurückhaltend: Wer hier Geld hat, zeigt es nicht, sondern stiftet eine Stiftung. Der Hafen ist der größte Deutschlands, und er ist längst keine reine Frachtmaschine mehr, sondern ein Ort, an dem die Stadt ihre Geschichte und ihre Gegenwart gleichzeitig zeigt.",
    img: "/img/hamburg.jpg",
    alt: "Speicherstadt in Hamburg bei Dämmerung, Backsteinfassaden am Wasser",
  },
  {
    name: "Köln",
    region: "Rhein",
    meta: "1,1 Millionen Einwohner",
    text: "Der Dom ist das Wahrzeichen, aber Köln ist keine Stadt der stillen Andacht. 632 Jahre wurde an der Kathedrale gebaut, von 1248 bis zur Vollendung im Jahr 1880; seit 1996 gehört sie zum Welterbe. Darunter liegt eine römische Stadt, und das merkt man: Köln ist älter als fast alles, was in Deutschland denkbar ist. In der Karnevalswoche kippt die Stadt für einige Tage in einen Ausnahmezustand, den man mögen muss. Der Ton ist laut, die Freundlichkeit auch.",
    img: "/img/koeln.jpg",
    alt: "Rheinauhafen in Köln am Abend, im Hintergrund der Dom",
  },
  {
    name: "Leipzig",
    region: "Sachsen",
    meta: "rund 630.000 Einwohner",
    text: "Leipzig war lange der wichtigste Handelsplatz Mitteldeutschlands, danach ein Zentrum des Buchdrucks. Johann Sebastian Bach war hier von 1723 bis zu seinem Tod 1750 Thomaskantor. 1989 gingen von der Nikolaikirche die Montagsdemonstrationen aus, die das Ende der DDR einleiteten. Heute wächst die Stadt so schnell wie kaum eine andere in Deutschland, und sie bleibt dabei erstaunlich gelassen: Die alten Passagen sind voll, die Mieten steigen, und trotzdem wird in Leipzig weiter gestritten, gelesen und musiziert.",
    img: "/img/leipzig.jpg",
    alt: "Marktplatz in Leipzig mit Barockfassade und Cafés",
  },
  {
    name: "München",
    region: "Bayern",
    meta: "1,6 Millionen Einwohner",
    text: "München tut so, als sei es ein großes Dorf. Der Biergarten ist der beste Beweis: Man sitzt an langen Tischen unter Kastanien, darf das Essen mitbringen, und es gilt als normal, sich zu Fremden zu setzen. Hinter der Gemütlichkeit steht eine Industrie, die weltweit verkauft: BMW, Siemens, Allianz, dazu ein Maschinenbau, der seine Kunden in aller Welt findet. München ist damit beides: Provinz und Weltstadt, je nachdem, wen man fragt.",
    img: "/img/muenchen.jpg",
    alt: "Frauenkirche in München über den Dächern der Altstadt am Abend",
  },
  {
    name: "Ruhrgebiet",
    region: "Nordrhein-Westfalen",
    meta: "rund 5 Millionen Einwohner",
    text: "Das Ruhrgebiet ist kein Ort, sondern eine Region: elf Städte, die ineinander übergehen, ohne dass man es merkt. Ein Jahrhundert lang wurde hier Deutschland mit Kohle und Stahl reich. Seit die Zechen schließen, sucht die Region eine neue Erzählung, und sie hat einen Teil davon gefunden: Die Zeche Zollverein in Essen ist seit 2001 Welterbe, aus Halden wurden Aussichtspunkte, aus Werkshallen Museen. Was bleibt, ist eine Mischung aus Stolz und Skepsis, die es so nur hier gibt.",
    img: "/img/ruhr.jpg",
    alt: "Förderturm der Zeche Zollverein in Essen bei Nacht",
  },
];

export type Landscape = {
  name: string;
  region: string;
  text: string;
  img: string;
  alt: string;
  wide?: boolean;
};

export const LANDSCAPES: Landscape[] = [
  {
    name: "Wattenmeer",
    region: "Nordsee",
    text: "Zweimal am Tag zieht sich die Nordsee zurück und legt einen Meeresboden frei, der zu den produktivsten Lebensräumen Europas gehört. Seit 2009 ist das Wattenmeer Welterbe; in Deutschland schützen drei Nationalparks den größten Teil davon. Wer bei Ebbe hinausläuft, sollte eine Führung mitmachen. Der Untergrund sieht harmlos aus und ist es nicht: Priele füllen sich schneller, als man zurücklaufen kann.",
    img: "/img/wattenmeer.jpg",
    alt: "Wattflächen mit Prielen an der Nordseeküste bei Niedrigwasser",
  },
  {
    name: "Königsstuhl",
    region: "Rügen, Ostsee",
    text: "An der Küste von Jasmund ragt der Königsstuhl senkrecht aus der Ostsee. Die weiße Kreide stammt aus einer Zeit, in der hier ein warmes Meer stand; sie besteht aus den Schalen winziger Lebewesen und ist rund 70 Millionen Jahre alt. Über der Küste steht alter Buchenwald, der zum Welterbe gehört. Der Nationalpark Jasmund ist der kleinste Deutschlands.",
    img: "/img/ostsee.jpg",
    alt: "Kreidefelsen Königsstuhl auf Rügen über der Ostsee",
  },
  {
    name: "Mittelrhein",
    region: "Rheinland-Pfalz",
    text: "Zwischen Bingen und Koblenz schneidet sich der Rhein in ein enges Tal, in dem Weinberge, Burgen und Dörfer auf wenigen Quadratkilometern Platz finden. Seit 2002 ist diese Kulturlandschaft Welterbe. Die Loreley ist ein Schieferfelsen über dem Fluss, an dem die Schiffe vorbeifahren; berühmt wurde sie im 19. Jahrhundert durch ein Gedicht Heinrich Heines. Wer mit dem Schiff fährt, kommt an Burgen vorbei, die auf Felsen sitzen, weil unten kein Platz ist.",
    img: "/img/rhein.jpg",
    alt: "Rheinschleife bei der Loreley mit Weinbergen an den Hängen",
    wide: true,
  },
  {
    name: "Sächsische Schweiz",
    region: "Sachsen",
    text: "Sandstein, Wasser, Wald: Im Elbsandsteingebirge stehen Felsen wie Türme, dazwischen liegen Schluchten, und die Elbe hat sich tief in den Sandstein geschnitten. Von der Bastei blickt man auf den Fluss und die Tafelberge. Heute ist das Gebiet Sachsens einziger Nationalpark, gemeinsam mit dem tschechischen Teil auf der anderen Seite der Grenze geschützt.",
    img: "/img/sachsen.jpg",
    alt: "Sandsteinfelsen der Bastei im Elbsandsteingebirge",
  },
  {
    name: "Zugspitze",
    region: "Alpen, Bayern",
    text: "Deutschlands Alpen sind ein schmaler Streifen im Süden, aber sie tragen den höchsten Punkt des Landes. Auf der Zugspitze stehen Gipfelkreuz, Wetterstation und Seilbahn dicht beieinander; 2.962 Meter sind es bis zum Meer. Wer im Sommer hinauf will, sollte früh starten: Am Nachmittag ziehen über dem Wettersteingebirge regelmäßig Gewitter auf.",
    img: "/img/alpen.jpg",
    alt: "Gipfelkreuz der Zugspitze mit Wanderern auf dem Gipfelgrat",
  },
];

export type Food = {
  name: string;
  text: string;
};

export const FOOD: Food[] = [
  {
    name: "Brot",
    text: "Deutschland ist ein Brotland. Mehr als 3.200 Brotspezialitäten sind im Deutschen Brotregister eingetragen, und die deutsche Brotkultur steht seit 2014 im bundesweiten Verzeichnis des immateriellen Kulturerbes. Entscheidend ist der Sauerteig: Er macht das Brot haltbar, säuerlich und schwer, und er ist der Grund, warum deutsches Brot im Ausland oft vermisst wird.",
  },
  {
    name: "Spargel",
    text: "Von Mitte April bis zum 24. Juni ist Spargelsaison, und in Niedersachsen und Brandenburg stehen dann ganze Landstriche unter weißer Folie. Der deutsche Spargel wird gestochen, nicht geschnitten, und traditionell mit zerlassener Butter, Kartoffeln und Schinken gegessen. Nach dem Johannistag endet die Saison nicht aus Aberglauben, sondern weil die Pflanze Zeit braucht, um für das nächste Jahr Kraft zu sammeln.",
  },
  {
    name: "Bier",
    text: "Bier ist in Deutschland ein Grundnahrungsmittel mit eigener Rechtsgeschichte: Das bayerische Reinheitsgebot von 1516 schrieb vor, dass Bier nur aus Wasser, Gerste und Hopfen bestehen darf. Im Jahr 2024 gab es in Deutschland 1.459 Brauereien, die meisten davon klein und regional. Die Vielfalt ist größer als der Ruf: Neben Pils und Weißbier gibt es Kölsch, Alt, Berliner Weisse und hunderte Landbiere, die kaum über ihre Region hinauskommen.",
  },
  {
    name: "Kaffee und Kuchen",
    text: "Am Nachmittag wird in Deutschland Kaffee getrunken, und zwar mit Kuchen. Die Tradition heißt schlicht „Kaffee und Kuchen“ und hat ihren festen Platz am Sonntag: Streuselkuchen, Pflaumenkuchen, Käsekuchen, je nach Region und Jahreszeit. In Ostfriesland kommt der Tee dazu, mit Kluntje und Sahne, und wer ihn umrührt, hat die Zeremonie nicht verstanden.",
  },
];

export type Trait = {
  name: string;
  text: string;
};

export const TRAITS: Trait[] = [
  {
    name: "Der Feierabend",
    text: "Feierabend ist mehr als das Ende der Arbeitszeit, er ist ein Versprechen. Wer ihn hat, arbeitet nicht weiter, und wer ihn anderen nimmt, macht sich unbeliebt. Die Idee dahinter ist alt und bürgerlich: Arbeit soll ein Teil des Lebens sein, nicht das ganze. In kaum einem anderen Land wird so konsequent zwischen Arbeitszeit und übriger Zeit unterschieden, und kaum ein Wort lässt sich so schlecht übersetzen.",
  },
  {
    name: "Der Verein",
    text: "Es gibt kaum ein Dorf in Deutschland ohne Verein, vom Fußballclub bis zum Kaninchenzüchterverband. Der Verein ist die kleinste Form organisierter Gesellschaft: Man zahlt einen Beitrag, wählt einen Vorstand, trifft sich mittwochs. Für viele ist er der Ort, an dem das Land tatsächlich zusammenhält. Nicht in Berlin, sondern im Vereinsheim.",
  },
  {
    name: "Der Sonntag",
    text: "Der Sonntag ist geschützt, und zwar ausdrücklich. Artikel 139 der Weimarer Reichsverfassung, über Artikel 140 ins Grundgesetz übernommen, stellt Sonn- und Feiertage unter Schutz. Praktisch heißt das: Läden bleiben zu, Baumärkte auch, und wer sonntags den Rasen mäht, riskiert Ärger mit der Hausverwaltung. Ausnahmen gibt es, aber sie sind geregelt.",
  },
  {
    name: "Der Wald",
    text: "Ein Drittel Deutschlands ist bewaldet, und der Wald ist für alle da: Das Bundeswaldgesetz erlaubt ausdrücklich das Betreten zum Zweck der Erholung. Wald ist hier kein Reservat, sondern Alltag: Wanderweg, Pilzsuche, Sonntagsspaziergang. Dass dabei mehr Bäume nachwachsen als gefällt werden, ist eine Folge jahrzehntelanger Forstwirtschaft, und der Klimawandel setzt ihr gerade schwer zu.",
  },
  {
    name: "Das Pfand",
    text: "Auf fast jede Getränkeflasche und -dose in Deutschland wird ein Pfand erhoben: 25 Cent auf Einweg, 8 oder 15 Cent auf Mehrweg. Das System funktioniert, weil es überall Rückgabeautomaten gibt und weil es sich lohnt, die Flasche zurückzubringen. Der Pfand ist keine Ökosteuer, sondern ein Pfand im wörtlichen Sinn: Man bekommt das Geld zurück.",
  },
];

export type Figure = {
  value: string;
  label: string;
  source: string;
};

export const FIGURES: Figure[] = [
  {
    value: "83,5",
    label: "Millionen Menschen lebten zum Jahresende 2025 in Deutschland.",
    source: "Statistisches Bundesamt",
  },
  {
    value: "357.683",
    label: "Quadratkilometer Gebietsfläche, vom Wattenmeer bis zur Zugspitze.",
    source: "Statistische Ämter des Bundes und der Länder, Gebietsstand 2023",
  },
  {
    value: "16",
    label: "Bundesländer, davon drei Stadtstaaten: Berlin, Hamburg und Bremen.",
    source: "Grundgesetz, Art. 20",
  },
  {
    value: "9",
    label: "Nachbarstaaten: Dänemark, Polen, Tschechien, Österreich, die Schweiz, Frankreich, Luxemburg, Belgien und die Niederlande.",
    source: "Auswärtiges Amt",
  },
  {
    value: "2.962",
    label: "Meter hoch ist die Zugspitze, der höchste Berg Deutschlands.",
    source: "Bundesamt für Kartographie und Geodäsie",
  },
  {
    value: "55",
    label: "UNESCO-Welterbestätten gibt es in Deutschland.",
    source: "Deutsche UNESCO-Kommission, 2026",
  },
  {
    value: "16",
    label: "Nationalparks, zusammen rund 1,05 Millionen Hektar.",
    source: "Bundesumweltministerium",
  },
  {
    value: "13",
    label: "Weinbaugebiete mit rund 102.000 Hektar Rebfläche im Jahr 2025.",
    source: "Deutsches Weininstitut, Statistisches Bundesamt",
  },
  {
    value: "1/3",
    label: "der Landesfläche ist bewaldet.",
    source: "Vierte Bundeswaldinventur",
  },
  {
    value: "63",
    label: "Euro kostet das Deutschlandticket im Monat; zum 1. Januar 2027 steigt der Preis auf 66,80 Euro.",
    source: "Deutsche Bahn, Stand Dezember 2026",
  },
];

export type Credit = {
  file: string;
  title: string;
  author: string;
  license: string;
  url: string;
};

export const CREDITS: Credit[] = [
  {
    file: "Auftakt",
    title: "Nordfriesisches Wattenmeer",
    author: "Ralf Roletschek",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:13-09-29-nordfriesisches-wattenmeer-RalfR-15.jpg",
  },
  {
    file: "Berlin",
    title: "Berlin Mitte, Juni 2023",
    author: "ArildV",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Berlin_Mitte_June_2023_01.jpg",
  },
  {
    file: "Hamburg",
    title: "Speicherstadt, Wasserschloss",
    author: "Dietmar Rabich",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Hamburg,_Speicherstadt,_Wasserschloss_--_2016_--_3223-9.jpg",
  },
  {
    file: "Köln",
    title: "Kranhäuser, April 2018",
    author: "Martin Falbisoner",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Kranh%C3%A4user_Cologne,_April_2018_-01.jpg",
  },
  {
    file: "Leipzig",
    title: "Markt 7, Leipzig",
    author: "Krzysztof Golik",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Markt_7_in_Leipzig_(2).jpg",
  },
  {
    file: "München",
    title: "Frauenkirche, März 2013",
    author: "Martin Falbisoner",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Frauenkirche_Munich_March_2013.JPG",
  },
  {
    file: "Ruhrgebiet",
    title: "Zeche Zollverein, Schacht 12",
    author: "Michael A. Döring",
    license: "CC BY-SA 2.0",
    url: "https://commons.wikimedia.org/wiki/File:Zeche-Zollverein-Schacht-12-2012.jpg",
  },
  {
    file: "Wattenmeer",
    title: "Watt der Elbmündung am Trischendamm",
    author: "16Exul82",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Watt_der_Elbm%C3%BCndung_am_Trischendamm_im_Schleswig-Holsteinisches_Wattenmeer.jpg",
  },
  {
    file: "Königsstuhl",
    title: "Königsstuhl Rügen",
    author: "Felix König",
    license: "CC BY 3.0",
    url: "https://commons.wikimedia.org/wiki/File:K%C3%B6nigsstuhl_R%C3%BCgen_2012.JPG",
  },
  {
    file: "Mittelrhein",
    title: "Loreleyblick Maria Ruh",
    author: "Jörg Braukmann",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Loreleyblick_Maria_Ruh_2025.jpg",
  },
  {
    file: "Sächsische Schweiz",
    title: "Bastei im Nationalpark Sächsische Schweiz",
    author: "Lukas Beck",
    license: "CC BY 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Nationalpark_S%C3%A4chsische_Schweiz_Bastei_lub_2025-09-06_img01.jpg",
  },
  {
    file: "Zugspitze",
    title: "Zugspitze Gipfelkreuz",
    author: "Otto Domes",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Zugspitze_Gipfelkreuz_(2023).jpg",
  },
  {
    file: "Spargel",
    title: "Spargelsuppe",
    author: "Petar Milošević",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Asparagus_soup_(spargelsuppe).jpg",
  },
  {
    file: "Biergarten",
    title: "Biergarten bei Nacht",
    author: "Martin Falbisoner",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Biergarten_at_Night_2.JPG",
  },
  {
    file: "Brot",
    title: "Sauerteigbrot",
    author: "Tomascastelazo",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Home_made_sour_dough_bread.jpg",
  },
  {
    file: "Wald",
    title: "Waldweg in Dülmen-Börnste",
    author: "Dietmar Rabich",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:D%C3%BClmen,_B%C3%B6rnste,_Waldweg_--_2015_--_4649.jpg",
  },
  {
    file: "Karte",
    title: "Karte Deutsche Bundesländer (nummeriert)",
    author: "David Liuzzo",
    license: "CC BY-SA 2.0 de",
    url: "https://commons.wikimedia.org/wiki/File:Karte_Deutsche_Bundesl%C3%A4nder_(nummeriert).svg",
  },
];

export type Source = {
  chapter: string;
  claim: string;
  source: string;
  url?: string;
};

export const SOURCES: Source[] = [
  {
    chapter: "01 — Länder",
    claim: "Flächen der Bundesländer, auf ganze Quadratkilometer gerundet",
    source: "Statistische Ämter des Bundes und der Länder, Gebietsstand 31. Dezember 2023",
  },
  {
    chapter: "01 — Länder",
    claim: "Rund 18 Millionen Einwohner in Nordrhein-Westfalen",
    source: "Statistisches Bundesamt, Bevölkerungsstand 31. Dezember 2024",
  },
  {
    chapter: "02 — Städte",
    claim: "Einwohnerzahlen der sechs Städte und Regionen",
    source: "Statistisches Bundesamt, Bevölkerungsstand 31. Dezember 2024 (gerundet); Ruhrgebiet: Regionalverband Ruhr",
  },
  {
    chapter: "02 — Städte",
    claim: "Speicherstadt seit 2015, Zeche Zollverein seit 2001 und Dom zu Köln seit 1996 Welterbe",
    source: "Deutsche UNESCO-Kommission, Welterbestätten in Deutschland",
    url: "https://www.unesco.de/orte/welterbe/welterbestaetten-in-deutschland/",
  },
  {
    chapter: "02 — Städte",
    claim: "Bauzeit des Kölner Doms 1248 bis 1880; Bach als Thomaskantor 1723 bis 1750; Montagsdemonstrationen ab 1989",
    source: "Kölner Dom, Dombauverwaltung; Bach-Archiv Leipzig; Nikolaikirche Leipzig",
  },
  {
    chapter: "03 — Landschaften",
    claim: "Wattenmeer seit 2009 Welterbe, drei Nationalparks an der deutschen Küste",
    source: "UNESCO World Heritage Centre; Nationalpark Wattenmeer",
  },
  {
    chapter: "03 — Landschaften",
    claim: "Kreide rund 70 Millionen Jahre alt; Jasmund ist der kleinste Nationalpark Deutschlands",
    source: "Nationalpark Jasmund",
    url: "https://www.nationalpark-jasmund.de/",
  },
  {
    chapter: "03 — Landschaften",
    claim: "Oberes Mittelrheintal seit 2002 Welterbe; Loreley und Heines Gedicht von 1824",
    source: "UNESCO World Heritage Centre; Heinrich-Heine-Institut",
  },
  {
    chapter: "03 — Landschaften",
    claim: "Sächsische Schweiz ist Sachsens einziger Nationalpark",
    source: "Nationalpark Sächsische Schweiz",
    url: "https://www.nationalpark-saechsische-schweiz.de/",
  },
  {
    chapter: "03 — Landschaften",
    claim: "Zugspitze 2.962 Meter",
    source: "Bundesamt für Kartographie und Geodäsie, über das Statistische Bundesamt",
    url: "https://www.destatis.de/DE/Themen/Laender-Regionen/Tabellen/bodenerhebungen.html",
  },
  {
    chapter: "04 — Küche",
    claim: "Mehr als 3.200 Brotspezialitäten im Deutschen Brotregister; Brotkultur seit 2014 immaterielles Kulturerbe",
    source: "Deutsches Brotinstitut",
    url: "https://www.brotinstitut.de/brotkultur/",
  },
  {
    chapter: "04 — Küche",
    claim: "1.459 Brauereien im Jahr 2024",
    source: "Statistisches Bundesamt, Zahl der Woche Nr. 17/2025",
    url: "https://www.destatis.de/DE/Presse/Pressemitteilungen/Zahl-der-Woche/2025/PD25_17_p002.html",
  },
  {
    chapter: "04 — Küche",
    claim: "Reinheitsgebot von 1516; Saisonende am Johannistag, 24. Juni",
    source: "Bayerisches Reinheitsgebot; traditionelles Saisonende im Spargelanbau",
  },
  {
    chapter: "05 — Eigenheiten",
    claim: "Sonn- und Feiertagsschutz nach Artikel 139 der Weimarer Reichsverfassung in Verbindung mit Artikel 140 des Grundgesetzes",
    source: "Grundgesetz für die Bundesrepublik Deutschland",
  },
  {
    chapter: "05 — Eigenheiten",
    claim: "Betreten des Waldes zum Zweck der Erholung",
    source: "Bundeswaldgesetz, § 14",
  },
  {
    chapter: "05 — Eigenheiten",
    claim: "25 Cent Pfand auf Einweg, 8 oder 15 Cent auf Mehrweg",
    source: "Verpackungsgesetz; Bundesumweltministerium",
  },
  {
    chapter: "06 — Zahlen",
    claim: "83,5 Millionen Einwohner zum Jahresende 2025",
    source: "Statistisches Bundesamt, GENESIS-Online, Tabelle 12411-0001, Stand 31. Dezember 2025",
  },
  {
    chapter: "06 — Zahlen",
    claim: "16 Nationalparks mit rund 1,05 Millionen Hektar",
    source: "Bundesumweltministerium",
    url: "https://www.bundesumweltministerium.de/themen/naturschutz/gebietsschutz-und-vernetzung/nationale-naturlandschaften/nationalparke",
  },
  {
    chapter: "06 — Zahlen",
    claim: "13 Weinbaugebiete, rund 102.000 Hektar Rebfläche 2025",
    source: "Deutsches Weininstitut",
    url: "https://www.deutscheweine.de/regionen",
  },
  {
    chapter: "06 — Zahlen",
    claim: "Rund ein Drittel der Landesfläche ist bewaldet",
    source: "Bundesministerium für Landwirtschaft, Ernährung und Heimat, Vierte Bundeswaldinventur",
    url: "https://www.bmleh.de/DE/themen/wald/wald-in-deutschland/bundeswaldinventur.html",
  },
  {
    chapter: "06 — Zahlen",
    claim: "Deutschlandticket 63 Euro, ab 1. Januar 2027 66,80 Euro",
    source: "Deutsche Bahn, Stand Dezember 2026",
    url: "https://www.bahn.de/angebot/regio/deutschland-ticket",
  },
];
