## Cara mengekspor bookmark dari Chrome, Edge, atau Firefox

Di Chrome, buka Pengelola Bookmark dan pilih **Ekspor bookmark** dari menunya. Di Edge, buka Favorit dan pilih **Ekspor favorit**. Di Firefox, buka pustaka bookmark dan gunakan **Impor dan Cadangan** untuk mengekspor markah ke HTML. Cadangan JSON Firefox menggunakan format berbeda.

Letakkan file HTML di sini. Periksa teks sumber Markdown, lalu salin ke catatan atau unduh `bookmarks.md`. Anda bisa membuka file di Obsidian atau menambahkan daftar ke README. Untuk memeriksa tampilannya, tempelkan daftar ke [pratinjau Markdown](/id/tools/markdown-previewer/).

## Cara folder diubah menjadi daftar Markdown

Setiap folder yang memiliki nama menjadi butir daftar dengan teks tebal. Tautan di bawahnya menjorok ke dalam sesuai urutan dalam file ekspor. Misalnya, bookmark bernama MDN di folder Bacaan akan terlihat seperti ini.

```text
- **Bacaan**
  - [MDN](<https://developer.mozilla.org/>)
```

Tautan duplikat tetap di tempatnya. Jika tautan tidak memiliki judul, alamatnya digunakan sebagai label. Tanda kurung sudut yang mengapit alamat membuat tanda kurung biasa di dalamnya tetap menjadi bagian dari tautan. Untuk membuat spreadsheet dengan jalur folder dan tanggal, gunakan [konverter bookmark ke CSV](/id/tools/bookmarks-to-csv-converter/).

## Tautan apa saja yang disertakan?

Gunakan file HTML bookmark hasil ekspor browser dengan pengodean UTF-8 dan ukuran maksimal 20 MiB. Daftar yang sangat besar atau memiliki terlalu banyak tingkat bisa melampaui batas konversi. Hanya alamat HTTP dan HTTPS tanpa informasi login tertanam yang disertakan. Bookmarklet, file lokal, dan halaman setelan browser akan dilewati. Ikon, deskripsi, dan tanggal tidak disertakan.

Konverter membaca file di browser tanpa membuka halaman yang disimpan atau mengambil ikon. Periksa apakah ada tautan pribadi dan token akses sebelum membagikan Markdown.
