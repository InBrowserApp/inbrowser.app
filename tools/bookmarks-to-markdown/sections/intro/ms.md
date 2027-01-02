## Cara mengeksport penanda halaman daripada Chrome, Edge atau Firefox

Dalam Chrome, buka Pengurus Penanda Halaman dan pilih **Eksport penanda halaman** daripada menunya. Dalam Edge, buka Kegemaran dan pilih **Eksport kegemaran**. Dalam Firefox, buka pustaka penanda halaman dan gunakan **Import dan Sandaran** untuk mengeksport penanda halaman sebagai HTML. Sandaran JSON Firefox menggunakan format yang berbeza.

Lepaskan fail HTML di sini. Semak teks sumber Markdown, kemudian salin ke dalam nota atau muat turun `bookmarks.md`. Anda boleh membuka fail dalam Obsidian atau menambahkan senarai pada README. Untuk menyemak rupa senarai, tampalkannya dalam [pratonton Markdown](/ms/tools/markdown-previewer/).

## Cara folder ditukar kepada senarai Markdown

Setiap folder yang mempunyai nama menjadi item senarai dengan teks tebal. Pautan di bawahnya diinden mengikut susunan dalam fail eksport. Contohnya, penanda halaman bernama MDN dalam folder Bacaan akan kelihatan seperti ini.

```text
- **Bacaan**
  - [MDN](<https://developer.mozilla.org/>)
```

Pautan berulang kekal di tempat asal. Jika pautan tiada tajuk, alamatnya digunakan sebagai label. Kurungan sudut yang mengapit alamat memastikan tanda kurung biasa di dalamnya kekal sebagai sebahagian daripada pautan. Untuk mendapatkan hamparan dengan laluan folder dan tarikh, gunakan [penukar penanda halaman kepada CSV](/ms/tools/bookmarks-to-csv-converter/).

## Pautan manakah yang disertakan?

Gunakan fail HTML penanda halaman yang dieksport daripada pelayar dengan pengekodan UTF-8 dan saiz sehingga 20 MiB. Senarai yang sangat besar atau mempunyai terlalu banyak aras mungkin melebihi had penukaran. Hanya alamat HTTP dan HTTPS tanpa maklumat log masuk terbenam disertakan. Penanda halaman yang menjalankan skrip, fail setempat dan halaman tetapan pelayar dilangkau. Ikon, perihalan dan tarikh tidak disertakan.

Penukar membaca fail dalam pelayar anda tanpa membuka halaman yang disimpan atau mengambil ikon. Semak sama ada terdapat pautan peribadi dan token akses sebelum berkongsi Markdown.
