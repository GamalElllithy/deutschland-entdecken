# Landeskunde — Ein Magazin über Deutschland

Ein redaktionelles Web-Magazin über Deutschland in acht Kapiteln: Entdecken, Regionen,
Städte, Landmarks, Natur, Kultur, Geschichte und Reisegeschichten. Gebaut als statische
Website ohne Backend.

**Live:** https://gamalelllithy.github.io/deutschland-entdecken/

## Was die Seite macht

- **01 Entdecken** — interaktive SVG-Karte der sechzehn Bundesländer (Hover, Klick, Tastatur),
  daneben Landeshauptstadt, Typ und Fläche; aus den Städten lässt sich eine Route
  zusammenstellen, die sich als Linie über die Karte zeichnet.
- **02 Regionen** — fünf Ausschnitte von der Küste bis zu den Alpen.
- **03 Städte** — Berlin, München, Hamburg, Köln, Leipzig und das Ruhrgebiet.
- **04 Landmarks** — Brandenburger Tor, Kölner Dom, Elbphilharmonie, Neuschwanstein,
  Zeche Zollverein, Bastei.
- **05 Natur** — Wattenmeer, Kreideküste, Mittelrhein, Sächsische Schweiz, Zugspitze.
- **06 Kultur** — Feierabend, Verein, Sonntag, Wald, Pfand, Karneval, Adventszeit.
- **07 Geschichte** — fünf Daten, nach denen dieses Land jeweils ein anderes war.
- **08 Reisegeschichten** — drei Wege durch das Land: mit dem Zug, im Watt, im Winter.
- **Zahlen** — zehn belegte Zahlen, jede mit Quelle und Stand.
- **Quellen, Bildnachweis, Impressum, Datenschutz** als Overlay im Fußbereich.

## Bewegung

Die Seite ist ein Magazin, also trägt die Bewegung die Struktur und nicht sich selbst:
ein kurzer Vorspann mit dem Titel, ein Inhaltsverzeichnis mit acht Kapiteln, ein
Kapitelband, der die Navigation übernimmt, während er im Bild ist, und eine
waagerecht laufende Landmarks-Strecke, die den Bildschirm hält, während die sechs
Bauwerke vorbeiziehen. Dazu kommen Zeilen, die aus Masken steigen, Bilder, die sich
aufziehen, eine Karte, die sich aufbaut, und Zahlen, die auf ihren belegten Wert
hochlaufen.

Umgesetzt mit GSAP, ScrollTrigger, Lenis und SplitType. `prefers-reduced-motion` wird
respektiert: dann gibt es keinen Vorspann, keine gepinnte Strecke und keine Zählung,
sondern die Seite steht still und bleibt vollständig lesbar.

## Technik

React 18, Vite, TypeScript, Tailwind CSS 4, GSAP + ScrollTrigger, Lenis. Kein Backend,
keine externen Einbettungen, keine Cookies, keine Analyse. Schriften und Bilder werden
lokal ausgeliefert; die Bilder liegen zusätzlich als 800-px-Variante mit `srcset` vor.
Der Build liegt bei rund 472 kB JavaScript (166 kB gzip) einschließlich der
Animationsbibliotheken.

```
npm install
npm run dev      # Entwicklung
npm run build    # Build nach dist/
```

Der Quellcode liegt im Ordner `source/`, der Build im Wurzelverzeichnis.

## Quellen

Alle Zahlen und Aussagen über Größen, Daten und Rekorde sind belegt; die vollständige
Liste steht auf der Seite unter **Quellen**. Grundlage sind unter anderem das Statistische
Bundesamt, die Deutsche UNESCO-Kommission, das Bundesumweltministerium, das Deutsche
Brotinstitut, das Deutsche Weininstitut und die Deutsche Bahn. Wo sich eine Angabe nicht
belegen ließ, steht sie nicht auf der Seite.

## Bilder

Alle Fotografien stammen von Wikimedia Commons und stehen unter freien Lizenzen
(CC BY, CC BY-SA, CC0). Urheber und Lizenz sind im **Bildnachweis** der Seite einzeln
genannt. Die Karte der Bundesländer stammt von David Liuzzo (CC BY-SA 2.0 de).

## Hinweis

Diese Website ist ein unabhängiges Gestaltungsprojekt: Konzept, Gestaltung und Umsetzung
von Gamal Ellithy. Sie ist kein redaktionelles Angebot.
