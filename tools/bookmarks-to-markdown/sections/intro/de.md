## Lesezeichen aus Chrome, Edge oder Firefox exportieren

Öffne in Chrome den Lesezeichenmanager und wähle im Menü **Lesezeichen exportieren**. Öffne in Edge die Favoriten und wähle **Favoriten exportieren**. In der Firefox-Bibliothek kannst du über **Importieren und Sichern** die Lesezeichen als HTML exportieren. Eine JSON-Sicherung von Firefox hat ein anderes Format.

Ziehe die HTML-Datei hierher. Prüfe den Markdown-Quelltext und kopiere ihn in eine Notiz oder lade `bookmarks.md` herunter. Du kannst die Datei in Obsidian öffnen oder die Liste in eine README-Datei einfügen. Wie die Liste formatiert aussieht, siehst du in der [Markdown-Vorschau](/de/tools/markdown-previewer/).

## Wie werden Ordner zu einer Markdown-Liste?

Jeder benannte Ordner erscheint als fett gedruckter Listenpunkt. Darunter stehen die Links eingerückt in der Reihenfolge des Exports. Ein Lesezeichen namens MDN im Ordner Leseliste sieht zum Beispiel so aus.

```text
- **Leseliste**
  - [MDN](<https://developer.mozilla.org/>)
```

Mehrfach vorhandene Links bleiben an ihren Positionen. Fehlt der Titel, dient die Adresse als Linktext. Die spitzen Klammern um die Adresse sorgen dafür, dass runde Klammern darin zum Link gehören. Für eine Tabelle mit Ordnerpfaden und Datumsangaben nutze [Lesezeichen in CSV umwandeln](/de/tools/bookmarks-to-csv-converter/).

## Welche Links werden übernommen?

Verwende einen HTML-Export deiner Browser-Lesezeichen in UTF-8 mit höchstens 20 MiB. Sehr große oder tief verschachtelte Listen können die Grenzen der Konvertierung überschreiten. Nur HTTP- und HTTPS-Adressen ohne eingebettete Anmeldedaten werden übernommen. Bookmarklets, lokale Dateien und Einstellungsseiten des Browsers werden übersprungen. Symbole, Beschreibungen und Datumsangaben entfallen.

Der Konverter liest die Datei in deinem Browser, ohne gespeicherte Seiten aufzurufen oder Symbole zu laden. Prüfe den Markdown-Text vor dem Teilen auf private Links und Zugriffstoken.
