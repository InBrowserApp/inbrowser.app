## Exportera bokmärken från Chrome, Edge eller Firefox

Öppna bokmärkeshanteraren i Chrome och välj **Exportera bokmärken** i menyn. Öppna Favoriter i Edge och välj **Exportera favoriter**. Öppna bokmärkesbiblioteket i Firefox och använd **Importera och säkerhetskopiera** för att exportera bokmärken som HTML. En säkerhetskopia från Firefox i JSON har ett annat format.

Släpp HTML-filen här. Granska Markdown-texten och kopiera den till en anteckning eller ladda ner `bookmarks.md`. Du kan öppna filen i Obsidian eller lägga till listan i en README-fil. Klistra in texten i [förhandsvisningen för Markdown](/sv/tools/markdown-previewer/) för att granska formateringen.

## Så blir mapparna en Markdown-lista

Varje mapp med ett namn blir en listpunkt i fetstil. Länkarna visas indragna under mappen i samma ordning som i exporten. Så här ser till exempel ett bokmärke med namnet MDN ut i mappen Läsning.

```text
- **Läsning**
  - [MDN](<https://developer.mozilla.org/>)
```

Upprepade länkar ligger kvar på sina platser. Om en länk saknar titel används adressen som länktext. Vinkelparenteserna runt adressen gör att vanliga parenteser i adressen ingår i länken. Använd [Bokmärken till CSV](/sv/tools/bookmarks-to-csv-converter/) för att få ett kalkylblad med mappsökvägar och datum.

## Vilka länkar tas med?

Använd en HTML-fil med bokmärken från webbläsaren i UTF-8 på högst 20 MiB. Mycket stora listor eller listor med många nivåer kan överskrida gränsen för konvertering. Bara HTTP- och HTTPS-adresser utan inbäddade inloggningsuppgifter tas med. Bokmärken med skript, lokala filer och webbläsarens inställningssidor hoppas över. Ikoner, beskrivningar och datum utelämnas.

Verktyget läser filen i webbläsaren utan att besöka sparade sidor eller hämta ikoner. Kontrollera om det finns privata länkar eller åtkomsttoken innan du delar Markdown-texten.
