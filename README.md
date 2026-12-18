# Landeskunde — Ein Magazin über Deutschland

Ein redaktionelles Web-Magazin über Deutschland in sechs Kapiteln: Länder, Städte,
Landschaften, Küche, Eigenheiten und Zahlen. Gebaut als statische Website ohne Backend.

**Live:** https://gamalelllithy.github.io/deutschland-entdecken/

## Was die Seite macht

- **Länder** — interaktive SVG-Karte der sechzehn Bundesländer (Hover, Klick, Tastatur),
  daneben die Liste mit Landeshauptstadt, Typ und Fläche.
- **Städte** — Berlin, Hamburg, Köln, Leipzig, München und das Ruhrgebiet.
- **Landschaften** — Wattenmeer, Kreideküste Rügen, Mittelrhein, Sächsische Schweiz, Zugspitze.
- **Küche** — Brot, Spargel, Bier, Kaffee und Kuchen.
- **Eigenheiten** — Feierabend, Verein, Sonntag, Wald, Pfand.
- **Zahlen** — zehn belegte Zahlen, jede mit Quelle und Stand.
- **Quellen, Bildnachweis, Impressum, Datenschutz** als Overlay im Fußbereich.

## Technik

React 18, Vite, TypeScript, Tailwind CSS 4. Kein Backend, keine externen Einbettungen,
keine Cookies, keine Analyse. Schriften und Bilder werden lokal ausgeliefert; die
Bilder liegen zusätzlich als 800-px-Variante mit `srcset` vor.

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
