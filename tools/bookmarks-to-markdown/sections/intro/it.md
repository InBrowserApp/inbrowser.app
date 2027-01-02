## Come esportare i segnalibri da Chrome, Edge o Firefox

In Chrome apri Gestione segnalibri e scegli **Esporta segnalibri** dal menu. In Edge apri Preferiti e scegli **Esporta preferiti**. In Firefox apri la libreria dei segnalibri e usa **Importa e salva** per esportarli in HTML. I backup JSON di Firefox hanno un formato diverso.

Rilascia qui il file HTML. Controlla il sorgente Markdown, poi copialo in una nota o scarica `bookmarks.md`. Puoi aprire il file in Obsidian o aggiungere l’elenco a un README. Per vedere il risultato, incolla il testo nell’[anteprima Markdown](/it/tools/markdown-previewer/).

## Come vengono organizzate le cartelle in Markdown

Ogni cartella con un nome diventa una voce in grassetto. I link compaiono sotto la cartella, con un rientro e nello stesso ordine del file esportato. Ecco come appare un segnalibro chiamato MDN nella cartella Letture.

```text
- **Letture**
  - [MDN](<https://developer.mozilla.org/>)
```

I link ripetuti restano al loro posto. Se manca il titolo, l’indirizzo diventa il testo del link. Le parentesi angolari attorno all’indirizzo impediscono che le parentesi tonde interrompano il link. Per ottenere un foglio di calcolo con i percorsi delle cartelle e le date, usa il [convertitore da segnalibri a CSV](/it/tools/bookmarks-to-csv-converter/).

## Quali link sono inclusi?

Usa un file HTML dei segnalibri esportato dal browser in UTF-8, fino a 20 MiB. Gli elenchi molto lunghi o con numerosi livelli possono superare il limite di conversione. Sono inclusi solo gli indirizzi HTTP e HTTPS senza credenziali di accesso incorporate. Sono esclusi i segnalibri che eseguono codice (bookmarklet), i file locali e le pagine delle impostazioni del browser. Le icone, le descrizioni e le date vengono omesse.

Il convertitore legge il file nel browser senza visitare le pagine salvate né scaricare le icone. Prima di condividere il Markdown, verifica se contiene link privati o token di accesso.
