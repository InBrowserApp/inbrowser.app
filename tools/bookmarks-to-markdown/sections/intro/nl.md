## Bladwijzers exporteren uit Chrome, Edge of Firefox

Open in Chrome Bladwijzerbeheer en kies in het menu **Bladwijzers exporteren**. Open in Edge Favorieten en kies **Favorieten exporteren**. Open in Firefox de bladwijzerbibliotheek en gebruik **Importeren en reservekopie maken** om je bladwijzers als HTML te exporteren. Een JSON-reservekopie van Firefox heeft een andere indeling.

Sleep het HTML-bestand hierheen. Controleer de Markdown-broncode en kopieer die naar een notitie of download `bookmarks.md`. Je kunt het bestand openen in Obsidian of de lijst toevoegen aan een README-bestand. Plak de tekst in de [Markdown-voorbeeldweergave](/nl/tools/markdown-previewer/) om de opmaak te bekijken.

## Hoe worden mappen een Markdown-lijst?

Elke map met een naam wordt een vetgedrukt lijstitem. De links staan ingesprongen onder de map in dezelfde volgorde als in de export. Een bladwijzer met de naam MDN in de map Lezen ziet er bijvoorbeeld zo uit.

```text
- **Lezen**
  - [MDN](<https://developer.mozilla.org/>)
```

Dubbele links blijven op hun plek staan. Bij een link zonder titel wordt het adres de linktekst. De punthaken rond het adres zorgen ervoor dat ronde haakjes in het adres bij de link horen. Gebruik [Bladwijzers naar CSV](/nl/tools/bookmarks-to-csv-converter/) voor een spreadsheet met mappaden en datums.

## Welke links komen in de lijst?

Gebruik een HTML-export van je browserbladwijzers in UTF-8 van maximaal 20 MiB. Zeer grote of diep geneste lijsten kunnen de conversielimiet overschrijden. Alleen HTTP- en HTTPS-adressen zonder ingesloten inloggegevens komen in de lijst. Bookmarklets, lokale bestanden en instellingenpagina’s van de browser worden overgeslagen. Pictogrammen, beschrijvingen en datums worden weggelaten.

De omzetter leest het bestand in je browser zonder opgeslagen pagina’s te bezoeken of pictogrammen op te halen. Controleer de Markdown op privélinks en toegangstokens voordat je de tekst deelt.
