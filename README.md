# Mathe – Mein Lernskript

Deutschsprachige Lernwebsite für die Analysis-Prüfung im 2. Semester und Statistik und Optimierung im 3. Semester mit vorgerenderten LaTeX-Formeln, mobiloptimiertem Layout, Hell-/Dunkelmodus und Druckansicht.

**Quellen:** Aus `lernskript.md` entstehen `index.html` (Analysis) und `formelsammlung.html` (Formelübersicht für Analysis). `mathe-3-semester.md` ist die Quelle für die STOP-Klausuraufgaben und ihre Lösungswege in `mathe-3-semester.html`. Die Formelübersicht übernimmt die allgemeinen Formelblöcke aus dem Analysis-Lernskript automatisch.

## Bearbeiten

- `##` Kapitel, `###` Abschnitt, `$...$` Inline-Mathematik, `$$...$$` Formelzeile, `!$$...$$` hervorgehobenes Ergebnis, `@source` Quellenhinweis. `@formulas` und `@endformulas` begrenzen die allgemeine Formelsammlung eines Kapitels; `@rule` kennzeichnet einzelne Regeln. `@visual telescope`, `@visual quotient` und `@visual taylor-pattern`, `@visual taylor-derivatives` erzeugen farblich codierte Rechendiagramme.
- `@table Titel` und `@endtable` begrenzen Lerntabellen. Die erste Zeile enthält die Spaltentitel, die Zellen werden durch ` | ` getrennt.
- `npm install` und `npm run build` ausführen. Bei Änderungen am STOP-Lernskript genügt `npm run build:semester`. Die bearbeitete Markdown-Quelle und die geänderten HTML-Seiten gemeinsam committen.
- `template.html` enthält das gemeinsame Layout. `build.cjs` erzeugt eigenständige HTML-Seiten mit vorgerenderten MathJax-Formeln. Jede Seite funktioniert ohne externe Bibliotheken.

## Veröffentlichung

GitHub Pages: Settings → Pages → Deploy from a branch → `main` / `(root)`.

Die Website ist öffentlich. Keine privaten Daten, Prüfungsdaten oder Originalprüfungsdateien veröffentlichen.
