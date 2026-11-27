# Beispiele

Ein vollständiges Szenario in beiden Sprachen, erzeugt mit diesem Editor aus der
`.mvm`-Datei des Original-Werkzeugs:

| Datei | Was |
| --- | --- |
| [`wrecking-crew.de.json`](wrecking-crew.de.json) | Szenario im Editor-Format, deutscher Text (aus der `.mvm` übernommen) |
| [`wrecking-crew.en.json`](wrecking-crew.en.json) | dasselbe Szenario, englischer Text |
| [`wrecking-crew.dossier.de.pdf`](wrecking-crew.dossier.de.pdf) | gedrucktes Dossier, 7 Seiten |
| [`wrecking-crew.dossier.en.pdf`](wrecking-crew.dossier.en.pdf) | gedrucktes Dossier, 9 Seiten |

Inhalt: *Wrecking Crew* von Barci, Bobelix, DaMichPloe und TimBo — ein
beschädigter Boss, der in die Schule geschoben werden muss, während die Minions
ihn reparieren wollen.

## Ausprobieren

1. Editor öffnen (lokal `./serve.sh`, online die GitHub-Pages-Adresse).
2. **Load** → eine der `.json`-Dateien wählen.
3. **Print dossier** erzeugt die PDF-Fassung; **Save .mvm** gibt das Szenario im
   Format des Original-Werkzeugs zurück.

Die beiden PDFs sind genau das, was **Print dossier** ausgibt — inklusive
Kompass, Karte, Regelabschnitten, verwendeten Platten und Board-Setup.

## Umfang

Die JSON-Dateien enthalten das eingebettete Setup-Bild als Data-URL und sind
deshalb rund 370 KB groß. Karte und Marker sind identisch, nur die Texte
unterscheiden sich.
