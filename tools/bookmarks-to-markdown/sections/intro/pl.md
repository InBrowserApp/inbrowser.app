## Jak wyeksportować zakładki z Chrome, Edge lub Firefoksa?

W Chrome otwórz menedżera zakładek i wybierz z menu **Eksportuj zakładki**. W Edge otwórz Ulubione i wybierz **Eksportuj ulubione**. W bibliotece zakładek Firefoksa użyj opcji **Importowanie i kopie zapasowe**, aby wyeksportować zakładki do HTML. Kopia zapasowa Firefoksa w formacie JSON ma inną strukturę.

Upuść tutaj plik HTML. Sprawdź kod Markdown, a następnie skopiuj go do notatki lub pobierz `bookmarks.md`. Plik możesz otworzyć w Obsidianie lub dodać listę do pliku README. Aby sprawdzić wygląd listy, wklej tekst do [podglądu Markdown](/pl/tools/markdown-previewer/).

## Jak foldery tworzą listę Markdown?

Każdy folder z nazwą staje się pogrubioną pozycją listy. Pod nim pojawiają się linki z wcięciem w tej samej kolejności co w eksporcie. Tak wygląda na przykład zakładka o nazwie MDN w folderze Czytanie.

```text
- **Czytanie**
  - [MDN](<https://developer.mozilla.org/>)
```

Powtarzające się linki pozostają na swoich miejscach. Jeśli link nie ma tytułu, jego tekstem jest adres. Nawiasy ostre wokół adresu sprawiają, że nawiasy okrągłe wewnątrz niego pozostają częścią linku. Aby uzyskać arkusz ze ścieżkami folderów i datami, użyj [konwertera zakładek do CSV](/pl/tools/bookmarks-to-csv-converter/).

## Które linki trafiają na listę?

Użyj pliku HTML z zakładkami wyeksportowanymi z przeglądarki w kodowaniu UTF-8 o rozmiarze do 20 MiB. Bardzo duże lub głęboko zagnieżdżone listy mogą przekroczyć limit konwersji. Na listę trafiają tylko adresy HTTP i HTTPS bez osadzonych danych logowania. Konwerter pomija zakładki uruchamiające skrypty, pliki lokalne i strony ustawień przeglądarki. Pomija też ikony, opisy i daty.

Konwerter odczytuje plik w przeglądarce bez otwierania zapisanych stron i pobierania ikon. Przed udostępnieniem tekstu Markdown sprawdź, czy zawiera prywatne linki lub tokeny dostępu.
