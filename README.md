# Nordlicht – JavaScript Landing Page 

Ein Lernprojekt, um meine JavaScript-Kenntnisse aufzufrischen. Die Seite ist die Landing Page einer fiktiven Segelschule („Nordlicht“) mit einer Slideshow und einem Dunkelmodus. Gestaltet ist sie mit Tailwind CSS.

## Design und Ergebnis

**Ursprüngliches Design (Light)**

![Ursprüngliches Design der Landing Page](./src/assets/Landing%20Page%20Light.png)

**Ursprüngliches Design (Dark)**

![Ursprüngliches Design der Landing Page](./src/assets/Landing%20Page%20Dark.png)

**Meine Umsetzung (Light)**

![Screenshot der fertigen Landing Page](./src/assets/projekt-ergebnis-light.png)

**Meine Umsetzung (Dark)**

![Screenshot der fertigen Landing Page](./src/assets/projekt-ergebnis-dark.png)

## Was ich geübt habe

- JavaScript: Elemente mit `querySelector` auswählen, Klicks mit `addEventListener` behandeln, Inhalte und Klassen per `textContent` und `classList` ändern
- Slideshow: Folien als Array von Objekten, Vor- und Zurück-Pfeile mit Wechsel am Anfang und Ende, Anzeige der aktuellen Folie
- Dunkelmodus: `dark:`-Klassen in Tailwind, Umschalten per Klasse auf `<html>` und die Auswahl in `localStorage` speichern
- Flackern beim Laden im Dunkelmodus mit einem kleinen Inline-Skript im `<head>` verhindern
- Tailwind CSS: Utility-Klassen, Positionierung der Pfeile, Übergänge (Transitions) und responsives Layout mit Breakpoints

## Starten

```bash
npm install
npm run twcss
```

Danach `index.html` mit einem lokalen Server öffnen, zum Beispiel mit der VS-Code-Erweiterung „Live Server“.

## Struktur

- `index.html`: die Seite
- `src/css/input.css`: Tailwind-Einstiegspunkt
- `src/css/output.css`: generiertes CSS, nicht von Hand bearbeiten
- `src/script/slide.js`: Slideshow (Folien, Pfeile, Anzeige)
- `src/script/darkmode.js`: Dunkelmodus und Speichern der Auswahl
- `src/assets`: Bilder, Icons und Favicon