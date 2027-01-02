## Eksporter bokmerker fra Chrome, Edge eller Firefox

Åpne bokmerkebehandleren i Chrome og velg **Eksporter bokmerker** i menyen. Åpne Favoritter i Edge og velg **Eksporter favoritter**. Åpne bokmerkebiblioteket i Firefox og bruk **Importer og sikkerhetskopier** for å eksportere bokmerkene som HTML. En JSON-sikkerhetskopi fra Firefox har et annet format.

Slipp HTML-filen her. Sjekk Markdown-teksten og kopier den til et notat eller last ned `bookmarks.md`. Du kan åpne filen i Obsidian eller legge listen i en README-fil. Lim inn teksten i [forhåndsvisningen for Markdown](/no/tools/markdown-previewer/) for å se formateringen.

## Slik blir mapper til en Markdown-liste

Hver mappe med navn blir et listepunkt i fet skrift. Lenkene står med innrykk under mappen i samme rekkefølge som i eksporten. Et bokmerke med navnet MDN i mappen Lesing ser for eksempel slik ut.

```text
- **Lesing**
  - [MDN](<https://developer.mozilla.org/>)
```

Gjentatte lenker beholder plassene sine. Hvis en lenke mangler tittel, brukes adressen som lenketekst. Vinkelparentesene rundt adressen sørger for at vanlige parenteser i adressen blir med i lenken. Bruk [Bokmerker til CSV](/no/tools/bookmarks-to-csv-converter/) for å få et regneark med mappestier og datoer.

## Hvilke lenker tas med?

Bruk en HTML-fil med bokmerker eksportert fra nettleseren, kodet i UTF-8 og på høyst 20 MiB. Svært store lister eller lister med mange nivåer kan overskride grensen for konvertering. Bare HTTP- og HTTPS-adresser uten innebygde påloggingsopplysninger tas med. Bokmerker med skript, lokale filer og nettleserens innstillingssider hoppes over. Ikoner, beskrivelser og datoer utelates.

Verktøyet leser filen i nettleseren uten å besøke de lagrede sidene eller hente ikoner. Se etter private lenker og tilgangstokener før du deler Markdown-teksten.
